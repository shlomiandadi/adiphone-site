import type { SeoAgentChange, SeoAgentStoreState } from './types';

export function parseSeoAgentPayload(payload: unknown): SeoAgentStoreState | null {
  if (!payload) return null;
  let value: unknown = payload;
  if (typeof payload === 'string') {
    try {
      value = JSON.parse(payload);
    } catch {
      return null;
    }
  }
  if (!value || typeof value !== 'object') return null;
  const row = value as Partial<SeoAgentStoreState>;
  return {
    pages: row.pages && typeof row.pages === 'object' ? { ...row.pages } : {},
    redirects: Array.isArray(row.redirects) ? [...row.redirects] : [],
    llms: typeof row.llms === 'string' ? row.llms : '',
    ...(Array.isArray(row.changes) ? { changes: [...row.changes] as SeoAgentChange[] } : {}),
  };
}

export function serializeSeoAgentState(state: SeoAgentStoreState): string {
  return JSON.stringify({
    pages: state.pages || {},
    redirects: state.redirects || [],
    llms: state.llms || '',
    ...(state.changes?.length ? { changes: state.changes } : {}),
  });
}
