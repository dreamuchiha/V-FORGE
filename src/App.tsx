import { useEffect, useState } from 'react';
import { AGENTS, route } from './agents/registry';
import { Card, Empty, ErrorState, Logo } from './components/ui';
import { Nav, TABS, type Tab } from './components/Nav';
import { loadProfile } from './db/db';
import { Dashboard } from './features/dashboard/Dashboard';
import { ProfileScreen } from './features/profile/ProfileScreen';
import type { Profile } from './features/profile/profile';

type View = Tab | 'profile';
const readView = (): View => location.hash === '#profile' ? 'profile' : TABS.find(t => `#${t.id}` === location.hash)?.id ?? 'home';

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
          <li key={a.id} className={`border-l-4 py-3 pl-4 font-semibold ${picked === a.id ? 'border-lime text-lime' : 'border-white/10'}`}>{a.name}</li>
        ))}
      </ul>
    </Card>
  );
}

export default function App() {
  const [view, setView] = useState(readView);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    loadProfile().then(setProfile).catch(() => setFailed(true));
    const onHash = () => { setView(readView()); window.scrollTo(0, 0); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const needsProfile = (screen: (p: Profile) => JSX.Element) =>
    failed ? <Empty title="Couldn’t open saved data" text="Close the app and open it again." />
      : profile ? screen(profile) : <p className="animate-pulse text-ash">Loading…</p>;

  return (
    <>
      <main className="mx-auto max-w-md px-5 pb-28 pt-[calc(env(safe-area-inset-top)+1.5rem)]">
        <Logo />
        <div key={view} className="page mt-6">
          <ErrorState>
            {view === 'home' && needsProfile(p => <Dashboard profile={p} />)}
            {view === 'profile' && needsProfile(p => <ProfileScreen initial={p} onSaved={setProfile} />)}
            {view === 'train' && <Empty title="No workouts yet" text="Gym, home and calisthenics plans arrive in Phases 8 to 10." />}
            {view === 'food' && <Empty title="No meals yet" text="Meal tracking arrives in Phase 4 and the food scanner in Phase 5." />}
            {view === 'coach' && <Coach />}
          </ErrorState>
        </div>
      </main>
      <Nav active={view === 'profile' ? 'home' : view} />
    </>
  );
}
