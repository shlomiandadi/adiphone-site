import { contentCache, SEO_AGENT_CACHE_TAG } from '../lib/contentCache';
import { readDbRow, readDbState, replaceDbState, writeDbState } from './db';
import { readSeoAgentBlobState as readBlobState, writeSeoAgentBlobState as writeBlobState } from './store';
import type { SeoAgentPageOverride, SeoAgentStoreState } from './types';
import { hasPageOverride, resolveSeoAgentPageOverride } from './override';

const EMPTY: SeoAgentStoreState = { pages: {}, redirects: [], llms: '' };

export function hasStoredContent(state: SeoAgentStoreState | null | undefined): boolean {
  if (!state) return false;
  if (state.llms.trim()) return true;
  // An undo can leave no overrides at all. That is not an empty store to refill from Blobs.
  if (state.changes?.length) return true;
  if (state.redirects.some((item) => item?.from && item?.to)) return true;
  return Object.values(state.pages).some((page) => hasPageOverride(page));
}

function cloneState(state: SeoAgentStoreState): SeoAgentStoreState {
  return {
    pages: { ...(state.pages || {}) },
    redirects: Array.isArray(state.redirects) ? [...state.redirects] : [],
    llms: state.llms || '',
  };
}

/**
 * Neon is the source of truth (same DATABASE_URL the rest of the site uses).
 * Netlify Blobs are a mirror for Edge redirects and a one-time import of
 * overrides written before this store existed. Page rendering must not depend
 * on Blobs: static generation and ISR on Netlify often have no Blobs context,
 * and a failed read used to fall back to the hardcoded title.
 */
async function readSeoAgentStateUncached(): Promise<SeoAgentStoreState> {
  const db = await readDbState();
  if (db && hasStoredContent(db)) return cloneState(db);

  let blobs: SeoAgentStoreState = EMPTY;
  try {
    blobs = await readBlobState();
  } catch {
    blobs = EMPTY;
  }

  if (hasStoredContent(blobs)) {
    try {
      await writeDbState(blobs);
    } catch (error) {
      console.warn('seo-agent: could not import Blobs into Neon', error);
    }
    return cloneState(blobs);
  }

  return cloneState(db || EMPTY);
}

export const readSeoAgentState = contentCache(
  'seo-agent-state',
  [SEO_AGENT_CACHE_TAG],
  readSeoAgentStateUncached
);

const SAVE_TRIES = 6;

/**
 * Changes the stored state. `change` gets the row read straight from Neon, never the page
 * cache, and returns the state to save (null saves nothing). When another request saved in
 * between, it runs again on the new row, so two changes at once cannot drop each other.
 */
export async function updateSeoAgentState<T extends { save: SeoAgentStoreState | null }>(
  change: (current: SeoAgentStoreState) => T
): Promise<T> {
  for (let attempt = 0; attempt < SAVE_TRIES; attempt += 1) {
    const row = await readDbRow();
    const stored = hasStoredContent(row.state);
    const result = change(stored ? row.state : await readSeoAgentStateUncached());
    if (!result.save) return result;
    if (row.raw === null || !stored) {
      await writeSeoAgentState(result.save);
      return result;
    }
    if (await replaceDbState(row.raw, result.save)) {
      await mirrorToBlobs(result.save);
      return result;
    }
  }
  throw new Error('SEO agent state kept changing; nothing was saved, try again');
}

async function mirrorToBlobs(state: SeoAgentStoreState): Promise<void> {
  try {
    await writeBlobState(state);
  } catch (error) {
    console.warn('seo-agent: Blobs mirror failed; Neon copy was saved', error);
  }
}

export async function writeSeoAgentState(state: SeoAgentStoreState): Promise<void> {
  await writeDbState(state);
  await mirrorToBlobs(state);
}

export { resolveSeoAgentPageOverride };

export async function getSeoAgentPageOverride(path: string): Promise<SeoAgentPageOverride | null> {
  const state = await readSeoAgentState();
  return resolveSeoAgentPageOverride(path, state.pages);
}

export async function getSeoAgentLlmsAddition(): Promise<string> {
  const state = await readSeoAgentState();
  return state.llms.trim();
}

export async function syncSeoAgentStore(): Promise<{ imported: boolean; paths: string[] }> {
  const db = await readDbState();
  if (db && hasStoredContent(db)) {
    return { imported: false, paths: Object.keys(db.pages) };
  }

  let blobs: SeoAgentStoreState = EMPTY;
  try {
    blobs = await readBlobState();
  } catch {
    blobs = EMPTY;
  }
  if (!hasStoredContent(blobs)) return { imported: false, paths: [] };

  await writeDbState(blobs);
  const paths = Object.keys(blobs.pages);
  if (blobs.llms.trim()) paths.push('/llms.txt');
  for (const redirect of blobs.redirects) {
    if (redirect?.from) paths.push(redirect.from);
  }
  return { imported: true, paths };
}
