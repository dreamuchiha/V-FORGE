export type AgentId = 'scanner' | 'strategist' | 'finder' | 'form' | 'rep' | 'assistant';

/** Every agent implements this with its own input and output types. */
export interface Agent<I, O> {
  id: AgentId;
  systemPrompt: string;
  validate(input: unknown): input is I;
  run(input: I): Promise<O>;
}

export type AgentResult<O> = { ok: true; data: Readonly<O> } | { ok: false; error: string };

export async function execute<I, O>(agent: Agent<I, O>, input: unknown): Promise<AgentResult<O>> {
  if (!agent.validate(input)) return { ok: false, error: `Invalid input for ${agent.id}` };
  try {
    return { ok: true, data: Object.freeze(await agent.run(input)) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Agent failed' };
  }
}
