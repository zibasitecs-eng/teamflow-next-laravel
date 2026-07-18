const tasks = [
  ["Design onboarding flow", "In review", "Maya", "Today", "bg-amber-100 text-amber-700"],
  ["Ship billing webhooks", "In progress", "Omid", "Sep 24", "bg-blue-100 text-blue-700"],
  ["Customer interview notes", "Done", "Nora", "Sep 22", "bg-emerald-100 text-emerald-700"],
  ["Q4 product roadmap", "In progress", "Alex", "Sep 28", "bg-blue-100 text-blue-700"],
];

export default function Home() {
  return <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
    <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-[#111827] p-6 text-white lg:block">
        <div className="mb-10 flex items-center gap-3 text-xl font-bold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500">T</span>TeamFlow</div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-slate-500">Workspace</p>
        {['Overview','My tasks','Projects','Calendar','Reports'].map((item,i)=><div key={item} className={`mb-2 rounded-xl px-4 py-3 text-sm ${i===0?'bg-white/10 font-semibold':'text-slate-400'}`}>{item}</div>)}
        <div className="mt-10 rounded-2xl bg-indigo-500/15 p-4"><p className="font-semibold">Upgrade your plan</p><p className="mt-1 text-xs leading-5 text-slate-400">Unlock advanced reports and unlimited projects.</p><button className="mt-4 w-full rounded-lg bg-indigo-500 py-2 text-sm font-semibold">View plans</button></div>
      </aside>
      <section className="p-5 md:p-9">
        <header className="mb-8 flex items-center justify-between"><div><p className="text-sm text-slate-500">Monday, September 23</p><h1 className="text-3xl font-bold tracking-tight">Good morning, Sam 👋</h1></div><button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200">+ New task</button></header>
        <div className="mb-7 grid gap-4 md:grid-cols-4">{[['24','Tasks completed','+12%'],['7','In progress','3 due soon'],['5','Team members','All active'],['82%','Productivity','Great work']].map(([n,l,s])=><article key={l} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="text-2xl font-bold">{n}</div><div className="mt-1 text-sm font-medium">{l}</div><div className="mt-3 text-xs text-emerald-600">{s}</div></article>)}</div>
        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6 flex items-center justify-between"><div><h2 className="font-bold">Sprint progress</h2><p className="text-sm text-slate-500">Website redesign · Sprint 08</p></div><span className="text-2xl font-bold text-indigo-600">68%</span></div><div className="h-3 rounded-full bg-slate-100"><div className="h-3 w-[68%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" /></div><div className="mt-7 grid grid-cols-3 text-center"><div><b>16</b><p className="text-xs text-slate-500">Completed</p></div><div><b>7</b><p className="text-xs text-slate-500">In progress</p></div><div><b>4</b><p className="text-xs text-slate-500">Remaining</p></div></div></article>
          <article className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200"><p className="text-sm text-indigo-100">Weekly focus</p><h2 className="mt-2 text-xl font-bold">You are on a roll.</h2><p className="mt-3 text-sm leading-6 text-indigo-100">18 focused hours this week. That is 4 hours more than last week.</p><div className="mt-5 flex gap-1">{[45,65,40,82,72,35,58].map((h,i)=><span key={i} className="flex-1 self-end rounded bg-white/30" style={{height:h/2}} />)}</div></article>
        </div>
        <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 p-6"><div><h2 className="font-bold">Recent tasks</h2><p className="text-sm text-slate-500">Your team’s latest activity</p></div><button className="text-sm font-semibold text-indigo-600">View all</button></div><div className="divide-y divide-slate-100">{tasks.map(([title,status,owner,due,color])=><div key={title} className="grid items-center gap-3 p-4 text-sm md:grid-cols-[1fr_130px_90px_90px]"><b>{title}</b><span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{status}</span><span className="text-slate-600">{owner}</span><span className="text-slate-500">{due}</span></div>)}</div></article>
      </section>
    </div>
  </main>;
}
