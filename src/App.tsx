import { useState } from 'react';
import { AGENTS, route } from './agents/registry';

export default function App() {
  const [q, setQ] = useState('');
  const picked = q.trim() ? route(q) : null;
  return (
    <main className="mx-auto max-w-md px-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-10">
      <h1 className="text-5xl font-black italic tracking-tight"><span className="text-lime">V</span>-FORGE</h1>
      <p className="mt-2 text-ash">Ask something and see which specialist takes it.</p>
      <input value={q} onChange={e => setQ(e.target.value)} aria-label="Your question"
        placeholder="What should I eat today?"
        className="mt-6 w-full rounded-xl bg-coal p-4 outline-none focus:ring-2 focus:ring-lime" />
      <ul className="mt-6">
        {AGENTS.map(a => (
          <li key={a.id} aria-current={picked === a.id}
            className={`flex justify-between border-l-4 py-3 pl-4 transition-colors ${picked === a.id ? 'border-lime text-lime' : 'border-coal'}`}>
            <span className="font-semibold">{a.name}</span>
            <span className="text-sm text-ash">Phase {a.phase}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
