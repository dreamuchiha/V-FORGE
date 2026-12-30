# V-FORGE

## Phone setup (Chrome only)
1. Sign up at github.com. Create a **public** repository `v-forge` with a README.
2. Add file > Upload files > choose `v-forge.zip` > Commit.
3. Code > Codespaces > Create codespace on main. (Free monthly quota; stop it when done.)
4. Menu > Terminal > New Terminal, then run:
   `unzip -o v-forge.zip && rm v-forge.zip && npm install && npm test && npm run dev -- --host`
5. Open the Ports tab and tap the link for port 5173.
6. In the repo on github.com: Settings > Pages > Source: **GitHub Actions**.
7. Back in the terminal press Ctrl+C, then:
   `git add -A && git commit -m "Phase 1" && git push`
8. When the Actions run is green, open `https://YOUR-NAME.github.io/v-forge/`
   and choose Chrome menu > Add to Home screen.

Backup: each commit is a backup. Also use Code > Download ZIP after each phase.

## Architecture
UI (React) > agent registry > one specialist agent > typed, frozen result > UI.
Agents never import each other. Data lives in IndexedDB (Dexie, Phase 4).

| Agent | Engine | Offline |
|---|---|---|
| Food Scanner | on-device image model as a suggestion, you confirm; manual picker fallback | yes, after model download |
| Protein Strategist | rules + food composition table | yes |
| Budget Finder | protein-per-rupee calculator + Amazon search links, prices you enter | calculator only |
| Form Coach | MediaPipe Pose + per-exercise angle rules | yes, after model download |
| Rep Coach | rules over your history, fatigue and technique | yes |
| Fitness Assistant | local curated answers; a free remote model only if optional | yes |

## Folders
    .github/workflows/   deploy
    public/              icons
    src/agents/          types, registry, later one folder per agent
                         (prompt.ts, schema.ts, agent.ts, agent.test.ts, View.tsx)
    src/db/              Dexie (Phase 4)
    src/features/        dashboard, profile, nutrition, gym, home,
                         calisthenics, recovery, analytics
    src/data/            foods, exercises
    src/components/      shared UI

## Dependencies
All free: React, TypeScript, Vite, Tailwind, vite-plugin-pwa, Vitest.
Added when needed: Dexie (4), MediaPipe (5, 11), Recharts (12).

## Phases
1 setup (this) · 2 design + navigation · 3 dashboard + profile · 4 database + tracker ·
5 scanner · 6 strategist · 7 finder · 8 gym · 9 home · 10 calisthenics ·
11 form coach · 12 analytics + rep coach · 13 testing · 14 install + deploy polish
