import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth/authUser";

// Phase 3a: 매 요청마다 Supabase 세션 토큰을 갱신해 쿠키에 다시 기록한다.
// 서버 컴포넌트(createServerSupabaseClient)가 신선한 세션으로 조회할 수 있게 하기 위함.
// (Next 16에서 middleware는 proxy로 개명됨 — 기능 동일, 기본 Node.js 런타임)
//
// 주의: proxy는 인증의 "본 해결책"이 아니라 토큰 갱신 + optimistic 체크용이다.
// 실제 접근 제어는 각 페이지의 서버측 확인 + (이후) RLS가 담당한다.
export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // 환경변수가 없으면 토큰 갱신을 건너뛰고 요청을 그대로 통과시킨다.
  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // createServerClient 직후 다른 로직 없이 바로 세션 확인을 호출해야 한다(supabase 권장).
  // getClaims() 는 만료 임박 토큰을 갱신하고(setAll 로 쿠키 재기록) 서명을 서버 안에서
  // 검증한다 — getUser() 와 달리 Auth 서버 왕복이 없다(lib/auth/authUser.ts 참고).
  // 이 proxy 는 페이지 이동·프리페치 등 모든 요청 앞에서 돌기 때문에 왕복 하나가 곧 체감 속도다.
  const user = await getAuthUser(supabase);

  // 첫 로그인 강제 비밀번호 변경 가드 — must_change_password=true 인 사용자가
  // /change-password 외 경로로 가면 그 페이지로 redirect. 무한 루프 회피를 위해
  // /change-password 자체와 인증·정적 경로는 제외. RLS 상 본인 행만 SELECT 허용.
  //
  // 속도: 예전엔 요청마다 profiles 를 조회했다. 이제 "이 세션은 변경 필요 없음"을 확인하면
  // 세션 id 를 쿠키에 기억해 같은 세션 동안은 다시 조회하지 않는다.
  // (다시 로그인하면 세션 id 가 바뀌어 새로 확인한다. 로그인해 있는 동안 관리자가
  //  비밀번호를 초기화한 경우는 다음 로그인 때 변경 화면이 뜬다.)
  if (user) {
    const path = request.nextUrl.pathname;
    const isExempt =
      path.startsWith("/change-password") ||
      path.startsWith("/api") ||
      path.startsWith("/auth"); // 향후 reset 페이지 등
    const alreadyChecked =
      user.sessionId !== null &&
      request.cookies.get(PW_CHECKED_COOKIE)?.value === user.sessionId;
    if (!isExempt && !alreadyChecked) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("must_change_password")
        .eq("id", user.id)
        .maybeSingle();
      if (
        (profile as { must_change_password?: boolean } | null)
          ?.must_change_password === true
      ) {
        const url = request.nextUrl.clone();
        url.pathname = "/change-password";
        return NextResponse.redirect(url);
      }
      if (profile && user.sessionId) {
        supabaseResponse.cookies.set(PW_CHECKED_COOKIE, user.sessionId, {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
        });
      }
    }
  }

  return supabaseResponse;
}

// 이 세션에서 비밀번호 변경 필요 여부를 이미 확인했다는 표시(값 = 세션 id).
const PW_CHECKED_COOKIE = "ml_pw_checked";

export const config = {
  matcher: [
    // 정적 파일·이미지 최적화·favicon·흔한 이미지 확장자는 제외하고 모든 경로에서 실행.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
