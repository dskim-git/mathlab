// /learn 로 넘어가는 순간 바로 보이는 뼈대 화면.
// 서버가 교과·단원 목록을 준비하는 동안 버튼을 눌렀는데 아무 반응이 없는 것처럼
// 보이지 않게 한다(Link 프리페치가 이 화면까지 미리 받아 둔다).
export default function LearnLoading() {
  return (
    <main className="min-h-screen px-6 py-10" aria-busy="true">
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="text-sm font-semibold text-cyan-300">수업 자료</p>
          <h1 className="mt-2 text-3xl font-bold">교과 학습</h1>
          <p className="mt-2 text-sm text-slate-400">교과와 단원을 불러오는 중…</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/[0.04]"
            />
          ))}
        </div>
        <div className="mt-6 h-64 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />
      </div>
    </main>
  );
}
