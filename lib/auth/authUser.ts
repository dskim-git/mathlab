import type { SupabaseClient } from "@supabase/supabase-js";

/** 서버에서 확인한 로그인 사용자(가드가 돌려주는 최소 정보). */
export type AuthUser = {
  id: string;
  /** JWT 의 session_id — 세션 단위 캐시 키로 쓴다(proxy 의 비밀번호 변경 확인 등) */
  sessionId: string | null;
};

/**
 * 요청 쿠키의 세션 토큰을 검증해 로그인 사용자를 돌려준다. 없으면 null.
 *
 * getUser() 대신 getClaims() 를 쓰는 이유(2026-12 속도 개선):
 *  - getUser() 는 부를 때마다 Supabase Auth 서버에 왕복한다(proxy·가드에서 요청마다 2번).
 *  - 이 프로젝트는 비대칭 서명 키(ES256)를 쓰므로 getClaims() 는 JWKS(캐시)로
 *    서명·만료를 서버 안에서 검증한다 — 보통 네트워크 왕복이 없다.
 *  - 만료가 임박하면 getClaims() 가 먼저 세션을 갱신한다(proxy 의 토큰 갱신 역할 유지).
 *  한계: 로그아웃된 세션의 토큰도 만료(기본 1시간) 전까지는 유효하게 본다 — 실제 데이터
 *  접근은 RLS 가 토큰으로 다시 판정한다.
 */
export async function getAuthUser(
  supabase: SupabaseClient
): Promise<AuthUser | null> {
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims?.sub) return null;
  return {
    id: claims.sub,
    sessionId: typeof claims.session_id === "string" ? claims.session_id : null,
  };
}
