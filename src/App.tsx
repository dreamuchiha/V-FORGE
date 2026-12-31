import { useEffect, useState } from 'react';
import { AGENTS, route } from './agents/registry';
import { Card, Empty, ErrorState, Logo } from './components/ui';
import { Nav, TABS, type Tab } from './components/Nav';

const readTab = (): Tab => TABS.find(t => `#${t.id}` === location.hash)?.id ?? 'home';

function Coach() {
  const [q, setQ] = useState('');
  const picked = q.trim() ? route(q) : null;
  return (
    <Card>
      <label className="text-ash" htmlFor="q">Type a question to see which specialist takes it. Replies arrive in later phases.</label>
      <input id="q" value={q} onChange={e => setQ(e.target.value)} placeholder="What should I eat today?"
        className="mt-4 w-full rounded-xl bg-black p-4 outline-none focus:ring-2 focus:ring-lime" />
      <ul className="mt-4">
        {AGENTS.map(a => (
          <li key={a.id} className={`border-l-4 py-3 pl-4 font-semibold transition-colors ${picked === a.id ? 'border-lime text-lime' : 'border-white/10'}`}>{a.name}</li>
        ))}
      </ul>
    </Card>
  );
}

const screens: Record<Tab, () => JSX.Element> = {
  home: () => (
    <Empty title="Nothing logged yet" text="Your workout, protein and recovery will show here once tracking is built (Phases 3 and 4).">
      <a href="#coach" className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-lime px-5 font-bold text-black">Try the coach router</a>
    </Empty>
  ),
  train: () => <Empty title="No workouts yet" text="Gym, home and calisthenics plans arrive in Phases 8 to 10." />,
  food: () => <Empty title="No meals yet" text="Meal tracking arrives in Phase 4 and the food scanner in Phase 5." />,
  coach: Coach
};

export default function App() {
  const [tab, setTab] = useState(readTab);
  useEffect(() => {
    const onHash = () => { setTab(readTab()); window.scrollTo(0, 0); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  const Screen = screens[tab];
  return (
    <>
      <main className="mx-auto max-w-md px-5 pb-28 pt-[calc(env(safe-area-inset-top)+1.5rem)]">
        <Logo />
        <div key={tab} className="page mt-6">
          <ErrorState><Screen /></ErrorState>
        </div>
      </main>
      <Nav active={tab} />
    </>
  );
}
