import { revalidatePath, revalidateTag } from 'next/cache';
import { LLMS_CACHE_TAG, revalidateContentTags } from '../lib/contentCache';
import {
  isSeoAgentApplyPayload,
  isSeoAgentArticlePayload,
  reduceSeoAgentState,
  revalidatePlan,
} from './reduce';
import { recordSeoAgentChange, revertSeoAgentChange, unsupportedTextPath } from './changes';
import { updateSeoAgentState } from './state';
import type { SeoAgentApplyPayload } from './types';

export const SEO_AGENT_PROTECTED_SKIP = 'skipped: protected path';

export { isSeoAgentApplyPayload, isSeoAgentArticlePayload };

export function revalidateSeoAgentPaths(paths: string[]) {
  for (const call of revalidatePlan(paths)) {
    try {
      if (call.type) revalidatePath(call.path, call.type);
      else revalidatePath(call.path);
    } catch (error) {
      console.warn('seo-agent: revalidatePath failed', call.path, call.type || '', error);
    }
  }
  try {
    revalidateTag('seo-agent-apply');
  } catch (error) {
    console.warn('seo-agent: revalidateTag failed', error);
  }
  if (paths.includes('/llms.txt')) {
    revalidateContentTags([LLMS_CACHE_TAG]);
  }
}

export const SEO_AGENT_UNKNOWN_CHANGE = 'unknown change: nothing was reverted';
export const SEO_AGENT_NO_TEXT_SLOT = 'this page has no place for a short answer or FAQ';

async function revertSeoAgentPayload(changeId: string) {
  const { reverted } = await updateSeoAgentState((current) => {
    const result = revertSeoAgentChange(current, changeId);
    return { reverted: result, save: result && !result.already ? result.state : null };
  });
  if (!reverted) return { success: false as const, status: 404, error: SEO_AGENT_UNKNOWN_CHANGE };
  revalidateSeoAgentPaths(reverted.touched);
  return {
    success: true as const,
    id: changeId,
    reverted: { changeId, already: reverted.already, restored: reverted.restored, kept: reverted.kept },
    revalidated: reverted.touched,
    storage: 'neon' as const,
  };
}

export async function applySeoAgentPayload(payload: SeoAgentApplyPayload) {
  const action = String(payload.action || payload.type || 'apply').toLowerCase();
  const changeId = String(payload.changeId || '').trim();
  if (action === 'revert_change') return revertSeoAgentPayload(changeId);
  if (unsupportedTextPath(payload)) {
    return { success: false as const, status: 422, error: SEO_AGENT_NO_TEXT_SLOT };
  }
  const { reduced, pageWrites, wrotePagesOrStore } = await updateSeoAgentState((current) => {
    const reduced = reduceSeoAgentState(current, payload);
    const pageWrites = reduced.touched.filter((path) => path !== '/llms.txt');
    const wrotePagesOrStore =
      pageWrites.length > 0 || reduced.redirectsUpdated || reduced.llmsUpdated;
    const save =
      action !== 'revalidate' && wrotePagesOrStore
        ? recordSeoAgentChange(current, reduced.state, changeId)
        : null;
    return { reduced, pageWrites, wrotePagesOrStore, save };
  });

  if (action !== 'revalidate' && !wrotePagesOrStore && reduced.skippedProtected.length > 0) {
    return {
      success: false as const,
      status: 403,
      error: SEO_AGENT_PROTECTED_SKIP,
      paths: reduced.skippedProtected,
      storage: 'neon' as const,
    };
  }

  if (reduced.touched.length > 0) {
    revalidateSeoAgentPaths(reduced.touched);
  }

  return {
    success: true as const,
    ...(changeId ? { id: changeId } : {}),
    applied: {
      pages: pageWrites,
      redirects: reduced.redirectsUpdated ? reduced.state.redirects.length : 0,
      llms: reduced.llmsUpdated,
    },
    skipped: reduced.skippedProtected.length ? SEO_AGENT_PROTECTED_SKIP : undefined,
    skippedPaths: reduced.skippedProtected,
    revalidated: reduced.touched,
    storage: 'neon' as const,
  };
}
