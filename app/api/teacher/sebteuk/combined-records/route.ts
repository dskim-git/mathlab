import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { combinedFor } from "@/lib/ai/sebteukCombined";

/**
 * POST /api/teacher/sebteuk/combined-records
 * body: { courseId: string, studentId: string }
 *
 * 합산 세특(예: 공통수학1·2)에서 앞 과목(partner) 기록을 돌려준다.
 *
 * 왜 서버에서 읽나: 앞 과목 기록의 RLS 는 그 과목 담당 교사에게만 열려 있다.
 * 1학기 공통수학1 과 2학기 공통수학2 담당이 다르면, 2학기 교사는 브라우저에서 1학기
 * 기록을 읽을 수 없다. 그래서 service_role 로 읽되, 아래를 모두 확인한 뒤에만 준다.
 *   1) 요청자 = 승인된 교사(AI세특 허용) 또는 관리자
 *   2) courseId 의 과목이 합산 host 과목(COMBINED_SEBTEUK)
 *   3) 요청자가 그 수업의 담당 교사(관리자는 생략)
 *   4) studentId 가 그 수업의 수강생
 * 돌려주는 범위: 그 학생 · 같은 학년도 · partner 과목 기록만.
 * 교사 비공개 메모(teacher_student_notes)는 교사 개인 것이라 넘기지 않는다.
 */
export async function POST(req: Request) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "로그인이 필요합니다." },
      { status: 401 }
    );
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status")
    .eq("id", user.id)
    .maybeSingle();
  const p = profile as { role: string; status: string } | null;
  if (
    !p ||
    p.status !== "approved" ||
    (p.role !== "teacher" && p.role !== "admin")
  ) {
    return NextResponse.json(
      { ok: false, error: "교사·관리자 권한이 필요합니다." },
      { status: 403 }
    );
  }
  const isAdmin = p.role === "admin";
  if (!isAdmin) {
    const { data: teacherRow } = await supabase
      .from("teachers")
      .select("ai_sebteuk_enabled")
      .eq("profile_id", user.id)
      .maybeSingle();
    const t = teacherRow as { ai_sebteuk_enabled: boolean } | null;
    if (!t?.ai_sebteuk_enabled) {
      return NextResponse.json(
        { ok: false, error: "AI세특 사용 권한이 없습니다." },
        { status: 403 }
      );
    }
  }

  let body: { courseId?: string; studentId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "잘못된 요청 본문입니다." },
      { status: 400 }
    );
  }
  const courseId = (body.courseId ?? "").trim();
  const studentId = (body.studentId ?? "").trim();
  if (!courseId || !studentId) {
    return NextResponse.json(
      { ok: false, error: "courseId 와 studentId 가 필요합니다." },
      { status: 400 }
    );
  }

  const admin = createAdminSupabaseClient();

  const { data: courseRow, error: courseErr } = await admin
    .from("courses")
    .select("id, school_year, subject")
    .eq("id", courseId)
    .maybeSingle();
  if (courseErr) {
    return NextResponse.json(
      { ok: false, error: `수업 조회 실패: ${courseErr.message}` },
      { status: 500 }
    );
  }
  const course = courseRow as
    | { id: string; school_year: number; subject: string }
    | null;
  if (!course) {
    return NextResponse.json(
      { ok: false, error: "수업을 찾을 수 없습니다." },
      { status: 404 }
    );
  }
  const combined = combinedFor(course.subject);
  if (!combined) {
    return NextResponse.json(
      { ok: false, error: `${course.subject} 는 합산 세특 과목이 아닙니다.` },
      { status: 400 }
    );
  }

  const [teachRes, enrollRes] = await Promise.all([
    isAdmin
      ? Promise.resolve({ data: [{ profile_id: user.id }], error: null })
      : admin
          .from("course_teachers")
          .select("profile_id")
          .eq("course_id", courseId)
          .eq("profile_id", user.id),
    admin
      .from("course_students")
      .select("student_id")
      .eq("course_id", courseId)
      .eq("student_id", studentId),
  ]);
  if (teachRes.error || enrollRes.error) {
    return NextResponse.json(
      {
        ok: false,
        error: `권한 확인 실패: ${(teachRes.error ?? enrollRes.error)?.message}`,
      },
      { status: 500 }
    );
  }
  if ((teachRes.data ?? []).length === 0) {
    return NextResponse.json(
      { ok: false, error: "이 수업의 담당 교사가 아닙니다." },
      { status: 403 }
    );
  }
  if ((enrollRes.data ?? []).length === 0) {
    return NextResponse.json(
      { ok: false, error: "이 학생은 이 수업의 수강생이 아닙니다." },
      { status: 403 }
    );
  }

  const year = course.school_year;
  const partner = combined.partner;
  const [recRes, legacyRes, surveyRes, draftRes] = await Promise.all([
    admin
      .from("activity_responses")
      .select(
        "id, subject, semester, activity_slug, reflection_data, created_at, activities ( title )"
      )
      .eq("student_id", studentId)
      .eq("school_year", year)
      .eq("subject", partner)
      .order("created_at", { ascending: false }),
    admin
      .from("legacy_reflections")
      .select(
        "id, source_subject, subject, activity_label, payload, legacy_created_at"
      )
      .eq("student_id", studentId)
      .eq("school_year", year)
      .eq("subject", partner)
      .order("legacy_created_at", { ascending: false, nullsFirst: false }),
    admin
      .from("survey_responses")
      .select("id, subject, answers, legacy_created_at, surveys(title, kind)")
      .eq("student_id", studentId)
      .eq("school_year", year)
      .eq("subject", partner)
      .order("created_at", { ascending: false }),
    admin
      .from("sebteuk_drafts")
      .select(
        "id, body, status, semester, updated_at, finalized_at, profiles!teacher_id ( name )"
      )
      .eq("student_id", studentId)
      .eq("school_year", year)
      .eq("subject", partner)
      .order("updated_at", { ascending: false }),
  ]);
  const firstErr =
    recRes.error ?? legacyRes.error ?? surveyRes.error ?? draftRes.error;
  if (firstErr) {
    return NextResponse.json(
      { ok: false, error: `${partner} 기록 조회 실패: ${firstErr.message}` },
      { status: 500 }
    );
  }

  const records = (recRes.data ?? []) as { id: string }[];
  // 학생이 별표(생기부 후보)로 고른 partner 활동
  let markedIds: string[] = [];
  if (records.length > 0) {
    const { data: prio, error: prioErr } = await admin
      .from("reflection_priority")
      .select("activity_response_id")
      .eq("student_id", studentId)
      .eq("marked", true)
      .in(
        "activity_response_id",
        records.map((r) => r.id)
      );
    if (prioErr) {
      return NextResponse.json(
        { ok: false, error: `별표 조회 실패: ${prioErr.message}` },
        { status: 500 }
      );
    }
    markedIds = ((prio ?? []) as { activity_response_id: string }[]).map(
      (r) => r.activity_response_id
    );
  }

  type DraftRaw = {
    id: string;
    body: string;
    status: string;
    semester: number | null;
    updated_at: string;
    finalized_at: string | null;
    profiles: { name: string | null } | null;
  };
  const drafts = ((draftRes.data ?? []) as unknown as DraftRaw[])
    .filter((d) => d.body.trim())
    .map((d) => ({
      id: d.id,
      body: d.body,
      status: d.status,
      semester: d.semester,
      updated_at: d.updated_at,
      finalized_at: d.finalized_at,
      teacher_name: d.profiles?.name ?? null,
    }));

  return NextResponse.json({
    ok: true,
    partner,
    label: combined.label,
    records: recRes.data ?? [],
    markedIds,
    legacy: legacyRes.data ?? [],
    surveys: surveyRes.data ?? [],
    drafts,
  });
}
