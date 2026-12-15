/**
 * 8.1 design classes are prefixed `t8-` (see app/t8/t8.css, generated from the approved design),
 * so nothing global can catch another component. `t('zs dk sheet')` -> 't8-zs t8-dk t8-sheet'.
 */
export function t(names: string | false | null | undefined, ...more: (string | false | null | undefined)[]): string {
  return [names, ...more]
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((c) => `t8-${c}`)
    .join(' ');
}

/** Selector helper for scripts: q('.zs .rz') -> '.t8-zs .t8-rz'. */
export function q(selector: string): string {
  return selector.replace(/\.(-?[a-zA-Z_][\w-]*)/g, '.t8-$1');
}

/** Split text into words for the masked word reveal, rendered on the server (no DOM rewriting later). */
export function words(text: string): string[] {
  return text.trim().split(/\s+/);
}
