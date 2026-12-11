// 미니활동 코드(청크)를 내려받는 동안 잠깐 보이는 자리표시.
// registry.ts 가 활동마다 next/dynamic 으로 지연 로딩하면서 loading 으로 쓴다.
export default function ActivityLoading() {
  return (
    <section
      aria-busy="true"
      className="flex min-h-48 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 p-6"
    >
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
        활동을 불러오는 중…
      </div>
    </section>
  );
}
