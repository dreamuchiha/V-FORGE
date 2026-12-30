import type { AgentId } from './types';

export const AGENTS: { id: AgentId; name: string; phase: number; match?: RegExp }[] = [
  { id: 'scanner', name: 'Food Scanner', phase: 5, match: /\b(scan|photo|camera)\b/i },
  { id: 'finder', name: 'Budget Protein Finder', phase: 7, match: /\b(amazon|buy|price|cheap\w*|afford\w*|rupees?)\b|₹/i },
  { id: 'form', name: 'Form Coach', phase: 11, match: /\b(form|posture|alignment)\b/i },
  { id: 'rep', name: 'Rep Coach', phase: 12, match: /\b(reps?|sets?|progression|plateau)\b/i },
  { id: 'strategist', name: 'Protein Strategist', phase: 6, match: /\b(protein|meals?|eat|food|dal|hostel)\b/i },
  { id: 'assistant', name: 'Fitness Assistant', phase: 6 }
];

/** First match wins; order puts narrower intents before broader ones. */
export const route = (text: string): AgentId =>
  AGENTS.find(a => a.match?.test(text))?.id ?? 'assistant';
