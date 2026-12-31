export const TABS = [
  { id: 'home', label: 'Home', icon: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z' },
  { id: 'train', label: 'Train', icon: 'M3 9v6M7 6v12M7 12h10M17 6v12M21 9v6' },
  { id: 'food', label: 'Food', icon: 'M3 11h18a9 9 0 01-18 0zM9 3v4M15 3v4' },
  { id: 'coach', label: 'Coach', icon: 'M4 4h16v12H10l-6 5z' }
] as const;

export type Tab = (typeof TABS)[number]['id'];

export const Nav = ({ active }: { active: Tab }) => (
  <nav className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-black/90 pb-[env(safe-area-inset-bottom)] backdrop-blur">
    <div className="mx-auto grid max-w-md grid-cols-4">
      {TABS.map(t => (
        <a key={t.id} href={`#${t.id}`} aria-current={active === t.id ? 'page' : undefined}
          className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${active === t.id ? 'text-lime' : 'text-ash'}`}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={t.icon} /></svg>
          {t.label}
        </a>
      ))}
    </div>
  </nav>
);
