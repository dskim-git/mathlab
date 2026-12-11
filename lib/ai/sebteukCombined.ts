// 두 과목을 합쳐 세특 한 편으로 기재하는 경우(합산 세특).
//
// 근거: 「2026학년도 학교생활기록부 기재요령(고등학교)」 — 2022 개정 교육과정 공통과목은
//   1·2 를 합산해 500자(「고교학점제 운영 개선 대책」 2025.9.25.). NEIS 는 한글 1자 3바이트라
//   500자 = 1,500바이트.
//
// 운영 방식
//   - 합산 세특은 뒤 과목(host) 수업에서 작성·저장한다. 예: 2학기 공통수학2 수업.
//   - 앞 과목(partner) 기록은 서버(/api/teacher/sebteuk/combined-records)가 불러 준다.
//     앞 과목을 다른 교사가 가르쳤어도, 요청자가 host 수업의 담당 교사이고 학생이 그
//     수업 수강생이면 조회를 허용한다(RLS 는 앞 과목 담당 교사에게만 열려 있으므로).
//   - 같은 학년도의 앞 과목 기록만 합친다(학기는 묻지 않는다 — 편성이 학교마다 다를 수 있다).
//
// 새 짝(예: 다른 공통과목)이 생기면 아래 표에 한 줄 추가하면 된다.

export type CombinedSebteuk = {
  /** 함께 합칠 앞 과목 이름(subjects.name) */
  partner: string;
  /** 화면·프롬프트에 쓰는 합산 이름 */
  label: string;
  /** 합산 세특 한 편의 NEIS 상한(바이트) */
  maxBytes: number;
};

export const COMBINED_SEBTEUK: Record<string, CombinedSebteuk> = {
  공통수학2: { partner: "공통수학1", label: "공통수학1·2", maxBytes: 1500 },
};

/** host 과목이면 합산 설정, 아니면 null */
export function combinedFor(subject: string | null | undefined): CombinedSebteuk | null {
  if (!subject) return null;
  return COMBINED_SEBTEUK[subject] ?? null;
}

/** 앞 과목(partner)이면 그 합산 세특을 작성하는 host 과목 이름, 아니면 null */
export function combinedHostOf(subject: string | null | undefined): string | null {
  if (!subject) return null;
  for (const [host, c] of Object.entries(COMBINED_SEBTEUK)) {
    if (c.partner === subject) return host;
  }
  return null;
}

/** 합산 세특 생성 시 사용자 메시지에 덧붙이는 지시 */
export function combinedInstruction(host: string, c: CombinedSebteuk): string {
  return (
    `이 세특은 ${c.partner}, ${host} 두 과목을 합쳐 한 편으로 기재하는 합산 세특이다. ` +
    `두 과목의 기록을 함께 살펴 작성 원칙의 단락 규칙대로 활동마다 단락을 나누어 쓰고, 앞 과목 활동부터 차례로 쓴다. 과목명을 머리말처럼 붙이지 않는다. ` +
    `한쪽 과목의 기록이 적거나 없으면 있는 기록만으로 쓰고, 없는 과목의 활동을 지어내지 않는다. ` +
    `'앞 과목 세특 초안'이 함께 주어지면 교사가 검토한 기록이므로 근거로 삼되, 두 과목을 아우르도록 다시 구성한다.`
  );
}
