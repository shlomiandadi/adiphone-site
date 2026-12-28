import { normalizeSeoAgentPath } from './paths.ts';
import type {
  SeoAgentApplyPayload,
  SeoAgentChange,
  SeoAgentFieldChange,
  SeoAgentPageOverride,
  SeoAgentStoreState,
} from './types';

/** Reported by GET /api/seo-agent/webhook, so the sender knows what this site can really do. */
export const SEO_AGENT_CAPABILITIES = ['short_answer', 'visible_faq', 'revert_change'] as const;

/** Pages that have a place for the short answer and the FAQ. `*` is one path segment. */
export const SEO_AGENT_TEXT_PATHS = {
  include: ['/blog/*'],
  exclude: ['/blog/kama-oleh-bniyat-atar-2026'],
};

const MAX_CHANGES = 60;

export function hasTextSlot(rawPath: string | null | undefined): boolean {
  const path = normalizeSeoAgentPath(rawPath);
  return /^\/blog\/[^/]+$/.test(path) && !SEO_AGENT_TEXT_PATHS.exclude.includes(path);
}

/** A short answer sent to a page that would never show it must fail, not report success. */
export function unsupportedTextPath(payload: SeoAgentApplyPayload): boolean {
  const carriesText = (value: { shortAnswer?: unknown; faq?: unknown } | null | undefined) =>
    Boolean(value?.shortAnswer) || (Boolean(payload.changeId) && Array.isArray(value?.faq) && value.faq.length > 0);
  const own = payload.path || payload.url || payload.override?.path || payload.override?.url;
  if ((carriesText(payload) || carriesText(payload.override)) && !hasTextSlot(own)) return true;
  if (Object.entries(payload.overrides || {}).some(([path, value]) => carriesText(value) && !hasTextSlot(path))) return true;
  return Array.isArray(payload.pages) && payload.pages.some((page) => carriesText(page) && !hasTextSlot(page.path || page.url));
}

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

type Fields = Record<string, unknown>;
const fieldsOf = (page: SeoAgentPageOverride | undefined): Fields => (page || {}) as Fields;

/** Keeps the first `before` when the same change is sent again after a timeout. */
function mergeField(earlier: SeoAgentFieldChange | undefined, next: SeoAgentFieldChange | undefined) {
  if (!next) return earlier;
  return earlier ? { ...(earlier.before === undefined ? {} : { before: earlier.before }), after: next.after } : next;
}

function diff(before: unknown, after: unknown): SeoAgentFieldChange | undefined {
  if (same(before, after)) return undefined;
  return { ...(before === undefined ? {} : { before }), ...(after === undefined ? {} : { after }) };
}

/** Adds what `next` changed compared with `current` to the history. No change id, no history row. */
export function recordSeoAgentChange(
  current: SeoAgentStoreState,
  next: SeoAgentStoreState,
  changeId: string,
  now: Date = new Date()
): SeoAgentStoreState {
  const history = current.changes || [];
  if (!changeId) return { ...next, changes: history };
  const earlier = history.find((change) => change.changeId === changeId && !change.revertedAt);
  const change: SeoAgentChange = { changeId, at: earlier?.at || now.toISOString(), pages: { ...(earlier?.pages || {}) } };

  for (const path of Array.from(new Set([...Object.keys(current.pages), ...Object.keys(next.pages)]))) {
    const before = fieldsOf(current.pages[path]);
    const after = fieldsOf(next.pages[path]);
    const fields: Record<string, SeoAgentFieldChange> = { ...(change.pages[path] || {}) };
    for (const key of Array.from(new Set([...Object.keys(before), ...Object.keys(after)]))) {
      const merged = mergeField(fields[key], diff(before[key], after[key]));
      if (merged) fields[key] = merged;
    }
    if (Object.keys(fields).length) change.pages[path] = fields;
  }
  const redirects = mergeField(earlier?.redirects, diff(current.redirects, next.redirects));
  const llms = mergeField(earlier?.llms, diff(current.llms, next.llms));
  if (redirects) change.redirects = redirects;
  if (llms) change.llms = llms;

  return {
    ...next,
    changes: [...history.filter((row) => row.changeId !== changeId), change].slice(-MAX_CHANGES),
  };
}

export type SeoAgentRevertResult = {
  state: SeoAgentStoreState;
  touched: string[];
  /** `path field` values put back to what they were before the change. */
  restored: string[];
  /** Values a later change has replaced since. They stay as they are. */
  kept: string[];
  already: boolean;
};

/** Puts back exactly what one change wrote. Null when this store has no such change. */
export function revertSeoAgentChange(
  current: SeoAgentStoreState,
  changeId: string,
  now: Date = new Date()
): SeoAgentRevertResult | null {
  const index = (current.changes || []).findIndex((row) => row.changeId === changeId);
  if (!changeId || index < 0) return null;
  const changes = structuredClone(current.changes || []);
  const change = changes[index];
  const state: SeoAgentStoreState = {
    pages: { ...current.pages },
    redirects: [...current.redirects],
    llms: current.llms,
    changes,
  };
  const touched = new Set<string>(Object.keys(change.pages));
  if (change.llms) touched.add('/llms.txt');
  const restored: string[] = [];
  const kept: string[] = [];
  if (change.revertedAt) return { state: current, touched: Array.from(touched), restored, kept, already: true };
  const later = changes.slice(index + 1).filter((row) => !row.revertedAt);

  for (const [path, fields] of Object.entries(change.pages)) {
    const page: Fields = { ...fieldsOf(state.pages[path]) };
    for (const [key, value] of Object.entries(fields)) {
      if (same(page[key], value.after)) {
        if (value.before === undefined) delete page[key];
        else page[key] = value.before;
        restored.push(`${path} ${key}`);
        continue;
      }
      kept.push(`${path} ${key}`);
      // The later change must now undo to the value that stood before this one.
      const next = later.find((row) => row.pages[path]?.[key])?.pages[path][key];
      if (next && same(next.before, value.after)) {
        if (value.before === undefined) delete next.before;
        else next.before = value.before;
      }
    }
    if (Object.keys(page).length) state.pages[path] = page as SeoAgentPageOverride;
    else delete state.pages[path];
  }
  if (change.redirects) {
    if (same(state.redirects, change.redirects.after)) {
      state.redirects = (change.redirects.before as SeoAgentStoreState['redirects']) || [];
      restored.push('redirects');
    } else kept.push('redirects');
  }
  if (change.llms) {
    if (same(state.llms, change.llms.after)) {
      state.llms = String(change.llms.before || '');
      restored.push('llms');
    } else kept.push('llms');
  }
  change.revertedAt = now.toISOString();
  return { state, touched: Array.from(touched), restored, kept, already: false };
}
