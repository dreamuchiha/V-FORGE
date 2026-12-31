import { Component, type ReactNode } from 'react';

export const Logo = () => (
  <h1 className="flex items-center gap-2 text-2xl font-black italic">
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      <path d="M3 5h8l5 13 5-13h8L19 28h-6z" fill="#B6FF2E" />
    </svg>
    V-FORGE
  </h1>
);

export const Card = ({ children }: { children: ReactNode }) => (
  <section className="rounded-2xl border border-white/5 bg-gradient-to-br from-coal to-black p-5">{children}</section>
);

export const Empty = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => (
  <Card>
    <h2 className="text-lg font-bold">{title}</h2>
    <p className="mt-1 text-ash">{text}</p>
    {children}
  </Card>
);

export class ErrorState extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Empty title="This screen didn’t load" text="Reload the app to try again.">
        <button onClick={() => location.reload()} className="mt-4 min-h-12 rounded-xl bg-lime px-5 font-bold text-black">Reload</button>
      </Empty>
    );
  }
}
