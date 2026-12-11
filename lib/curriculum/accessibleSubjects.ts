import type { SupabaseClient } from "@supabase/supabase-js";
import type { UserProfile } from "@/lib/auth/requireUser";

export type AccessibleSubject = { name: string; order_index: number | null };

function distinct(values: (string | null | undefined)[]): string[] {
  return Array.from(new Set(values.filter((v): v is string => !!v)));
}

function subjectsOf(rows: unknown[] | null): string[] {
  return (rows ?? []).map((r) => (r as { subject: string }).subject);
}

// 로그인 사용자가 접근 가능한 교과명을 역할별로 산출한다.
//  - admin   : 전체 교과
//  - teacher : 내 teacher_permissions 의 과목(담당 학급 기준) ∪ teacher_subject_permissions(개인 부여) + 그룹 멤버 교과
//  - student : 내 학급에 부여된 class_subject_permissions + 그룹 멤버 교과
//  - general : 내게 부여된 general_subject_permissions + 그룹 멤버 교과
//  - 모두    : 개설 수업(courses)에 배정된 교과 (courses RLS = 담당 교사 OR 수강생)
// 학생/일반인 권한 테이블은 RLS('본인만 읽기')가 이미 행을 제한하므로 전체 select 후 distinct 한다.
// study_group_subjects 도 RLS('자기 그룹만') 로 제한되어 같은 방식.
//
// 속도(2026-12): 예전엔 조회 5~6개를 하나씩 차례로 기다렸다. 서로 독립이라 한꺼번에 보낸다
// (교사의 teachers → teacher_permissions 두 단계만 순서가 있다).
async function getAccessibleSubjectNames(
  supabase: SupabaseClient,
  user: { id: string },
  profile: UserProfile
): Promise<string[] | "all"> {
  if (profile.role === "admin") return "all";

  const teacherBase = async (): Promise<string[]> => {
    const { data: teacherRow } = await supabase
      .from("teachers")
      .select("id")
      .eq("profile_id", user.id)
      .maybeSingle();
    if (!teacherRow) return [];
    const { data } = await supabase
      .from("teacher_permissions")
      .select("subject")
      .eq("teacher_id", (teacherRow as { id: string }).id);
    return subjectsOf(data);
  };
  const selectSubjects = async (table: string): Promise<string[]> => {
    const { data } = await supabase.from(table).select("subject");
    return subjectsOf(data);
  };

  const roleQueries: Promise<string[]>[] =
    profile.role === "teacher"
      ? [
          teacherBase(),
          // 담당 학반과 무관하게 개인 부여된 교과 (RLS 가 본인 행만 반환)
          selectSubjects("teacher_subject_permissions"),
        ]
      : profile.role === "student"
      ? [selectSubjects("class_subject_permissions")]
      : [selectSubjects("general_subject_permissions")];

  const lists = await Promise.all([
    ...roleQueries,
    // 그룹 멤버이면 그룹의 교과 (RLS 가 자기 그룹으로 제한)
    selectSubjects("study_group_subjects"),
    // 배정된 개설 수업의 교과 — 수업 배정이 곧 교과 접근 권한
    selectSubjects("courses"),
  ]);
  return distinct(lists.flat());
}

// 접근 교과를 교육과정 순서(order_index → 이름)로 정렬해 반환.
// subjects 는 작은 표라 전체를 함께 받아 걸러낸다 — 이름 산출을 기다렸다 다시 조회하지 않는다.
export async function getAccessibleSubjects(
  supabase: SupabaseClient,
  user: { id: string },
  profile: UserProfile
): Promise<AccessibleSubject[]> {
  const [names, subjectsRes] = await Promise.all([
    getAccessibleSubjectNames(supabase, user, profile),
    supabase.from("subjects").select("name, order_index"),
  ]);
  const all = (subjectsRes.data ?? []) as AccessibleSubject[];
  const allowed = names === "all" ? null : new Set(names);
  return all
    .filter((s) => allowed === null || allowed.has(s.name))
    .sort((a, b) => {
      // order_index 오름차순, null 은 뒤로(기존 nullsFirst: false 와 같음), 같으면 이름순
      if (a.order_index !== b.order_index) {
        if (a.order_index === null) return 1;
        if (b.order_index === null) return -1;
        return a.order_index - b.order_index;
      }
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
}
