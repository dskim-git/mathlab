// 세특 분량 제어 — 목표 바이트 "이하"를 보장하고 목표의 95~100% 에 들게 한다.
//
// 근거
// - 바이트는 화면(SebteukWorkflow·SebteukList)과 같은 UTF-8 기준으로 센다
//   (new Blob([body]).size 와 동일: 한글 3, 공백·숫자·영문·마침표 1).
// - 저장된 세특 193건 실측(2026-12): 공백 포함 1글자 ≈ 2.46바이트
//   (p10 2.43 / p90 2.50 / 최대 2.52), 한 문장 평균 약 100자.
//   예전 안내 "목표 ÷ 3 = 한글 글자 수"는 공백·문장부호(1바이트)를 빼먹은 환산이었다.
// - 모델은 바이트를 정확히 세지 못한다. 그래서 프롬프트에는 글자 수·문장 수로 안내하고,
//   서버가 결과를 직접 세서 범위를 벗어나면 숫자를 알려 주고 다시 쓰게 한다.
//   그래도 넘치면 마지막 수단으로 끝 문장부터 통째로 덜어 상한을 지킨다.
// - 본문은 활동별 단락으로 나뉜다(줄바꿈 한 번, 1바이트). 정리·덜기 모두 단락을 유지한다.

export const BYTES_PER_CHAR = 2.46;
export const LOWER_RATIO = 0.95;
/** 목표 범위의 가운데(97.5%)를 겨냥한다. */
const AIM_RATIO = (LOWER_RATIO + 1) / 2;
// 가독성 우선(2026-12): 프롬프트가 한 문장을 80자 안팎(최대 100자)으로 쓰게 하므로
// 문장 수 안내도 그 길이에 맞춘다(옛 실측 평균 100자는 문장이 너무 길었다).
const CHARS_PER_SENTENCE = 75;

export function neisBytes(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function charCount(text: string): number {
  return Array.from(text).length;
}

/**
 * 본문 정리 — 활동별 단락(줄바꿈 한 번)은 살리고, 빈 줄·줄 앞뒤 공백·겹친 공백은 없앤다.
 * 줄바꿈 하나는 1바이트로 센다(neisBytes 와 화면의 Blob 크기 모두 동일).
 */
export function normalizeBody(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0)
    .join("\n");
}

export type LengthWindow = {
  /** 하한(바이트, 목표의 95%) */
  lo: number;
  /** 상한(바이트, = 목표) */
  hi: number;
  /** 겨냥할 글자 수(공백 포함) */
  aimChars: number;
  /** 겨냥할 문장 수 */
  aimSentences: number;
};

export function lengthWindow(targetBytes: number): LengthWindow {
  const aimChars = Math.round((targetBytes * AIM_RATIO) / BYTES_PER_CHAR);
  return {
    lo: Math.ceil(targetBytes * LOWER_RATIO),
    hi: targetBytes,
    aimChars,
    aimSentences: Math.max(1, Math.round(aimChars / CHARS_PER_SENTENCE)),
  };
}

export function inWindow(bytes: number, w: LengthWindow): boolean {
  return bytes >= w.lo && bytes <= w.hi;
}

/** 첫 요청의 분량 안내 줄. */
export function lengthInstruction(w: LengthWindow): string {
  return (
    `목표 분량: ${w.lo}~${w.hi}바이트. ${w.hi}바이트를 절대 넘지 않는다. ` +
    `공백 포함 약 ${w.aimChars}자, ${w.aimSentences}문장 안팎에 해당한다(줄바꿈도 1바이트).`
  );
}

/** 범위를 벗어난 본문을 고쳐 쓰게 하는 후속 요청. 범위 안이면 null. */
export function revisionInstruction(
  bytes: number,
  chars: number,
  w: LengthWindow
): string | null {
  const aimBytes = Math.round(w.hi * AIM_RATIO);
  const head =
    `[분량 조정] 방금 쓴 본문은 ${bytes}바이트(공백 포함 ${chars}자)로, ` +
    `목표 범위 ${w.lo}~${w.hi}바이트`;
  // 늘리고 줄일 글자 수는 "지금 글자 수 ↔ 겨냥 글자 수" 차이로 — 안내문의 두 숫자가 서로 맞게.
  // (본문의 공백 비율이 유난해 그 차이가 0 이하로 나오면 바이트 차이로 환산)
  if (bytes > w.hi) {
    const cut =
      chars > w.aimChars
        ? chars - w.aimChars
        : Math.max(1, Math.ceil((bytes - aimBytes) / BYTES_PER_CHAR));
    return (
      `${head}보다 ${bytes - w.hi}바이트 많다. 약 ${cut}자를 줄여 ` +
      `공백 포함 약 ${w.aimChars}자로 고쳐 써라. 덜 중요한 문장을 통째로 빼거나 ` +
      `겹치는 표현을 덜어내되, 핵심 활동과 드러난 역량은 남긴다. 문장을 이어 붙여 ` +
      `길게 만들지 말고, 활동별 단락 구분(줄바꿈)을 유지한다. ` +
      `줄인 뒤에도 문장마다 목적어가 있고 주어가 학생으로 일정한지 문장 점검 항목으로 다시 확인한다. ` +
      `작성 원칙을 그대로 지키고 고친 본문만 출력한다.`
    );
  }
  if (bytes < w.lo) {
    const add =
      chars < w.aimChars
        ? w.aimChars - chars
        : Math.max(1, Math.ceil((aimBytes - bytes) / BYTES_PER_CHAR));
    return (
      `${head}보다 ${w.lo - bytes}바이트 적다. 약 ${add}자를 늘려 ` +
      `공백 포함 약 ${w.aimChars}자로 고쳐 써라. 단 학생 활동 기록에 실제로 있는 ` +
      `내용으로만 보충하고 없는 내용은 지어내지 않는다. 보충할 근거가 없으면 ` +
      `지금 본문을 그대로 다시 출력한다. 활동별 단락 구분(줄바꿈)을 유지하고, ` +
      `덧붙인 문장도 문장 점검 항목(목적어, 주어 일정, 100자 이내)을 지키며, ` +
      `작성 원칙을 그대로 따라 본문만 출력한다.`
    );
  }
  return null;
}

/** 마침표 뒤 공백에서 문장을 나눈다(소수점 0.5 처럼 뒤에 공백이 없으면 나누지 않음). */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** 단락(줄)마다 문장으로 나눈다. 반환: 단락별 문장 배열. */
function splitParagraphs(text: string): string[][] {
  return text
    .split("\n")
    .map((p) => splitSentences(p))
    .filter((p) => p.length > 0);
}

/** 앞에서부터 keep 개 문장만 남기고 단락 구분을 살려 다시 잇는다. */
function joinFirstSentences(paragraphs: string[][], keep: number): string {
  const out: string[] = [];
  let left = keep;
  for (const p of paragraphs) {
    if (left <= 0) break;
    const take = p.slice(0, left);
    out.push(take.join(" "));
    left -= take.length;
  }
  return out.join("\n");
}

/**
 * 상한을 넘으면 끝 문장부터 통째로 덜어 상한 안으로 맞춘다.
 * 단락(활동별 줄바꿈)은 유지하고, 마지막 단락의 문장이 모두 빠지면 그 단락도 사라진다.
 * 한 문장만 남아도 넘치면(덜 수 없으면) null.
 */
export function trimToBytes(
  text: string,
  maxBytes: number
): { text: string; removedSentences: number } | null {
  if (neisBytes(text) <= maxBytes) return { text, removedSentences: 0 };
  const paragraphs = splitParagraphs(text);
  const total = paragraphs.reduce((n, p) => n + p.length, 0);
  for (let keep = total - 1; keep >= 1; keep--) {
    const candidate = joinFirstSentences(paragraphs, keep);
    if (neisBytes(candidate) <= maxBytes) {
      return { text: candidate, removedSentences: total - keep };
    }
  }
  return null;
}

export type FinalBody = {
  text: string;
  bytes: number;
  /** 끝 문장을 덜어낸 개수(0 이면 모델이 쓴 그대로) */
  removedSentences: number;
  /** 상한을 지키지 못함(한 문장조차 상한보다 긴 극단적 경우) */
  overLimit: boolean;
};

/**
 * 시도한 본문들 중 최종본을 고른다.
 * 1) 범위 안(95~100%)에 든 본문이 있으면 그중 가장 긴 것
 * 2) 없으면 상한 이하로 만든 것(그대로 or 끝 문장 덜기) 중 가장 긴 것,
 *    같은 길이면 덜어내지 않은 쪽
 * 3) 어느 것도 상한 이하로 못 만들면 가장 짧은 본문(overLimit)
 */
export function pickFinal(candidates: string[], w: LengthWindow): FinalBody {
  const fitted: FinalBody[] = [];
  for (const c of candidates) {
    const t = trimToBytes(c, w.hi);
    if (t) {
      fitted.push({
        text: t.text,
        bytes: neisBytes(t.text),
        removedSentences: t.removedSentences,
        overLimit: false,
      });
    }
  }
  const untrimmedIn = fitted.filter(
    (f) => f.removedSentences === 0 && inWindow(f.bytes, w)
  );
  const pool = untrimmedIn.length > 0 ? untrimmedIn : fitted;
  if (pool.length > 0) {
    return pool.reduce((best, f) =>
      f.bytes > best.bytes ||
      (f.bytes === best.bytes && f.removedSentences < best.removedSentences)
        ? f
        : best
    );
  }
  const shortest = candidates.reduce((a, b) =>
    neisBytes(b) < neisBytes(a) ? b : a
  );
  return {
    text: shortest,
    bytes: neisBytes(shortest),
    removedSentences: 0,
    overLimit: true,
  };
}
