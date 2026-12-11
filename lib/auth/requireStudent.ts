import { cache } from "react";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth/authUser";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type StudentGuardProfile = {
  id: string;
  login_id: string;
  name: string;
  role: string;
  status: string;
};

/**
 * 학생 서버 페이지의 공통 가드. 학생 또는 관리자(슈퍼유저) 통과.
 * 승인되지 않은 사용자는 /student/login 으로 보낸다.
 */
// cache: 같은 요청 안에서 layout·page 가 함께 불러도 확인은 한 번만 한다.
export const requireStudent = cache(async function requireStudent() {
  const supabase = await createServerSupabaseClient();

  // 토큰을 서버 안에서 검증(getClaims) — Auth 서버 왕복 없음. lib/auth/authUser.ts 참고.
  const user = await getAuthUser(supabase);

  if (!user) {
    redirect("/student/login");
  }

  const { data } = await supabase
    .from("profiles")
    .select("id, login_id, name, role, status")
    .eq("id", user.id)
    .maybeSingle();

  const profile = data as StudentGuardProfile | null;

  if (
    !profile ||
    profile.status !== "approved" ||
    (profile.role !== "student" && profile.role !== "admin")
  ) {
    redirect("/student/login");
  }

  return { supabase, user, profile };
});
