import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  SEBTEUK_SYSTEM_PROMPT,
  SEBTEUK_MODELS,
  DEFAULT_SEBTEUK_MODEL,
} from "@/lib/ai/sebteukPrompt";
import {
  getEnabledSebteukModels,
  getEnabledSebteukModelsForTeacher,
} from "@/lib/ai/enabledModels";
import {
  charCount,
  lengthInstruction,
  lengthWindow,
  neisBytes,
  normalizeBody,
  pickFinal,
  revisionInstruction,
} from "@/lib/ai/sebteukLength";
import { applyWordingRules } from "@/lib/ai/sebteukWording";
import { combinedFor, combinedInstruction } from "@/lib/ai/sebteukCombined";

/**
 * POST /api/teacher/sebteuk/generate
 * body: { studentRecord: string, targetBytes?: number, subject?: string, model?: string,
 *         combinedWith?: string }  — combinedWith: 합산 세특의 앞 과목(lib/ai/sebteukCombined)
 *
 * 보안: 호출자 = ai_sebteuk_enabled=true 인 교사(또는 관리자) 인지 검증.
 * Anthropic Messages API 직접 호출 (SDK 없이 fetch). prompt caching 적용.
 */

const ANTHROPIC_VERSION = "2023-06-01";
// 5.5 세대는 생각(thinking)이 항상 켜져 있고, max_tokens 는 생각 + 본문을 합친 상한이다.
// 본문은 1~2천 토큰이지만 생각 몫까지 넉넉히 둔다(상한일 뿐, 쓴 만큼만 과금).
const MAX_TOKENS = 16000;
// 생각의 깊이. 세특 한 문단 작성에는 medium 이 품질·비용 균형점(Opus 5.5 의 기본값).
const EFFORT = "medium";
// 분량을 고쳐 쓰는 후속 요청의 생각 깊이. 처음엔 low 였으나, 줄여 쓴 결과가 최종본이 되는
// 경우가 많고 그때 문장이 거칠어질 수 있어(비문·목적어 누락) 초안과 같은 medium 으로 올렸다.
const REVISION_EFFORT = "medium";
// 범위(목표의 95~100%)를 벗어났을 때 고쳐 쓰게 하는 최대 횟수.
const MAX_REVISIONS = 2;
// 안전 분류기 거절 시 서버가 다른 모델로 자동 재시도하는 기능(beta).
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

// 초안 + 고쳐 쓰기 최대 2번이 한 요청 안에서 돈다 — 플랫폼 기본 제한보다 넉넉히.
export const maxDuration = 300;

type AllowedModel = (typeof SEBTEUK_MODELS)[number]["id"];

function isAllowedModel(m: string): m is AllowedModel {
  return SEBTEUK_MODELS.some((x) => x.id === m);
}

export async function POST(req: Request) {
  // 1) 호출자 검증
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
  if (p.role === "teacher") {
    const { data: teacherRow } = await supabase
      .from("teachers")
      .select("ai_sebteuk_enabled")
      .eq("profile_id", user.id)
      .maybeSingle();
    const t = teacherRow as { ai_sebteuk_enabled: boolean } | null;
    if (!t?.ai_sebteuk_enabled) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "AI세특 사용 권한이 없습니다. 관리자에게 권한을 요청해 주세요.",
        },
        { status: 403 }
      );
    }
  }

  // 2) API 키 확인
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "ANTHROPIC_API_KEY 가 설정되지 않았습니다. .env.local 에 추가 후 dev 서버를 재시작하세요.",
      },
      { status: 500 }
    );
  }

  // 3) body 파싱
  let body: {
    studentRecord?: string;
    teacherNote?: string;
    targetBytes?: number;
    subject?: string;
    model?: string;
    /** 합산 세특이면 앞 과목 이름(예: 공통수학1). 설정표와 맞을 때만 인정한다. */
    combinedWith?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "잘못된 요청 본문입니다." },
      { status: 400 }
    );
  }
  const record = body.studentRecord?.trim();
  if (!record) {
    return NextResponse.json(
      { ok: false, error: "학생 활동 기록(studentRecord)이 비어있습니다." },
      { status: 400 }
    );
  }
  const teacherNote = (body.teacherNote ?? "").trim();
  const targetBytes = Math.min(Math.max(body.targetBytes ?? 1500, 300), 4000);
  const subject = (body.subject ?? "수학").trim();
  const combinedCfg = combinedFor(subject);
  const combined =
    combinedCfg && body.combinedWith === combinedCfg.partner ? combinedCfg : null;
  const requestedModel: AllowedModel =
    body.model && isAllowedModel(body.model)
      ? body.model
      : DEFAULT_SEBTEUK_MODEL;

  // 허용 목록 검증 — 관리자는 글로벌, 교사는 글로벌 ∩ 본인 허용
  const enabledModels =
    p.role === "admin"
      ? await getEnabledSebteukModels(supabase)
      : await getEnabledSebteukModelsForTeacher(supabase, user.id);
  if (!enabledModels.includes(requestedModel)) {
    return NextResponse.json(
      {
        ok: false,
        error: `해당 모델은 관리자가 허용하지 않았습니다. 허용 모델: ${enabledModels.join(", ")}`,
      },
      { status: 403 }
    );
  }
  const model: AllowedModel = requestedModel;

  // 4) Anthropic Messages API 호출 (prompt caching 적용)
  // teacherNote(교사 비공개 메모)는 학생 활동 기록 위에 별도 섹션으로 함께 보낸다.
  // 시스템 프롬프트(캐시 대상)는 손대지 않고, 사용자 메시지에 합쳐 캐시 히트율 유지.
  const win = lengthWindow(targetBytes);
  const noteBlock = teacherNote
    ? `[담당 교사 비공개 메모 — 세특 작성 시 참고]\n${teacherNote}\n\n`
    : "";
  const subjectLine = combined
    ? `과목: ${combined.label} 합산\n${combinedInstruction(subject, combined)}\n`
    : `과목: ${subject}\n`;
  const userMessage =
    subjectLine +
    `${lengthInstruction(win)}\n\n` +
    noteBlock +
    `[학생 활동 기록]\n${record}`;

  const useFallback =
    SEBTEUK_MODELS.find((m) => m.id === model)?.serverFallback ?? false;

  // 초안 → 바이트 측정 → 범위(95~100%)를 벗어나면 숫자를 알려 주고 최대 2번 고쳐 쓰기.
  // 고쳐 쓰기는 같은 대화에 이어 붙인다(assistant 응답은 thinking 블록까지 그대로 되돌려 보냄).
  const messages: { role: "user" | "assistant"; content: unknown }[] = [
    { role: "user", content: userMessage },
  ];
  const candidates: string[] = [];
  const usage = { model, input: 0, output: 0, cache_read: 0, cache_write: 0 };

  for (let attempt = 0; attempt <= MAX_REVISIONS; attempt++) {
    const r = await callClaude({
      apiKey,
      model,
      // 분량만 고치는 단계는 생각을 짧게(빠르게)
      effort: attempt === 0 ? EFFORT : REVISION_EFFORT,
      useFallback,
      messages,
    });
    if (r.usage) {
      usage.input += r.usage.input_tokens ?? 0;
      usage.output += r.usage.output_tokens ?? 0;
      usage.cache_read += r.usage.cache_read_input_tokens ?? 0;
      usage.cache_write += r.usage.cache_creation_input_tokens ?? 0;
    }
    if (!r.ok) {
      // 첫 초안이 실패하면 오류를 그대로 보여 준다.
      // 고쳐 쓰기가 실패하면 이미 받은 본문들 중에서 고른다.
      if (candidates.length === 0) {
        return NextResponse.json({ ok: false, error: r.error }, { status: 502 });
      }
      break;
    }
    // 낱말 고정(견주다→비교하다, 까닭→이유)을 분량 측정 전에 적용한다.
    const text = normalizeBody(applyWordingRules(r.text));
    candidates.push(text);

    const instruction = revisionInstruction(
      neisBytes(text),
      charCount(text),
      win
    );
    if (!instruction || attempt === MAX_REVISIONS) break;
    messages.push({ role: "assistant", content: r.content });
    messages.push({ role: "user", content: instruction });
  }

  const final = pickFinal(candidates, win);
  const text = final.text;

  // 사용량 로그 — 실패해도 사용자에게 영향 X (조용히 무시)
  // 본인 행만 INSERT 가능한 RLS 정책으로 보호.
  try {
    await supabase.from("ai_usage_log").insert({
      teacher_id: user.id,
      feature: "sebteuk",
      model,
      input_tokens: usage.input,
      output_tokens: usage.output,
      cache_read_tokens: usage.cache_read,
      cache_write_tokens: usage.cache_write,
    });
  } catch {
    // 로깅 실패는 응답에 영향 X
  }

  return NextResponse.json({
    ok: true,
    text,
    usage,
    length: {
      target: win.hi,
      lower: win.lo,
      bytes: final.bytes,
      revisions: candidates.length - 1,
      removedSentences: final.removedSentences,
      overLimit: final.overLimit,
    },
  });
}

type AnthropicResp = {
  // thinking 블록이 text 앞에 올 수 있다 — type 으로 골라 읽는다.
  content: { type: string; text?: string }[];
  stop_reason?: string;
  stop_details?: { category?: string | null } | null;
  usage?: {
    input_tokens?: number;
    output_tokens?: number;
    cache_creation_input_tokens?: number;
    cache_read_input_tokens?: number;
  };
};

type CallResult =
  | {
      ok: true;
      text: string;
      /** 다음 턴에 assistant 메시지로 그대로 되돌려 보낼 원본 블록 */
      content: unknown;
      usage?: AnthropicResp["usage"];
    }
  | { ok: false; error: string; usage?: AnthropicResp["usage"] };

async function callClaude(args: {
  apiKey: string;
  model: string;
  effort: string;
  useFallback: boolean;
  messages: { role: "user" | "assistant"; content: unknown }[];
}): Promise<CallResult> {
  const apiBody = {
    model: args.model,
    max_tokens: MAX_TOKENS,
    output_config: { effort: args.effort },
    ...(args.useFallback ? { fallbacks: "default" } : {}),
    system: [
      {
        type: "text",
        text: SEBTEUK_SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: args.messages,
  };

  let res: Response;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": args.apiKey,
        "anthropic-version": ANTHROPIC_VERSION,
        "content-type": "application/json",
        ...(args.useFallback ? { "anthropic-beta": FALLBACK_BETA } : {}),
      },
      body: JSON.stringify(apiBody),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, error: `Anthropic 호출 실패: ${msg}` };
  }

  const respText = await res.text();
  if (!res.ok) {
    return {
      ok: false,
      error: `Anthropic 오류 (${res.status}): ${respText.slice(0, 500)}`,
    };
  }

  let parsed: AnthropicResp;
  try {
    parsed = JSON.parse(respText) as AnthropicResp;
  } catch {
    return { ok: false, error: "응답 파싱 실패" };
  }

  const text = parsed.content
    .filter((c) => c.type === "text" && typeof c.text === "string")
    .map((c) => c.text as string)
    .join("\n")
    .trim();

  // 거절(안전 분류기)·길이 초과는 본문이 없거나 잘린 상태라 초안으로 쓰지 않는다.
  if (parsed.stop_reason === "refusal") {
    const category = parsed.stop_details?.category;
    return {
      ok: false,
      usage: parsed.usage,
      error: `모델이 이 요청에 대한 응답을 거절했습니다 (stop_reason: refusal${
        category ? `, category: ${category}` : ""
      }).`,
    };
  }
  if (parsed.stop_reason === "max_tokens") {
    return {
      ok: false,
      usage: parsed.usage,
      error: `응답이 최대 토큰(${MAX_TOKENS})에 도달해 잘렸습니다 (stop_reason: max_tokens).`,
    };
  }
  if (!text) {
    return {
      ok: false,
      usage: parsed.usage,
      error: `응답에 본문이 없습니다 (stop_reason: ${parsed.stop_reason ?? "없음"}).`,
    };
  }
  return { ok: true, text, content: parsed.content, usage: parsed.usage };
}
