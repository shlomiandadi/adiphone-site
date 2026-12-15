import type { ReactNode } from 'react';
import { t, words } from './cx';

export function Stars({ label }: { label?: string }) {
  return (
    <span className={t('st')} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#FBBC04" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
        </svg>
      ))}
    </span>
  );
}

/** Masked word reveal, rendered on the server (the prototype split the text with JS). */
export function Split({ text }: { text: string }) {
  const w = words(text);
  return (
    <>
      {w.map((word, i) => (
        <span key={i}>
          <span className={t('wd')}>
            <span className={t('wi')} style={{ ['--i' as string]: i }}>
              {word}
            </span>
          </span>
          {i < w.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

/** Words that light up one by one as the block crosses the screen. */
export function LitWords({ text, highlight }: { text: string; highlight?: RegExp }) {
  const w = words(text);
  return (
    <>
      {w.map((word, i) => (
        <span key={i}>
          <span className={t('w2', highlight && highlight.test(word) && 'hl')}>{word}</span>
          {i < w.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

/** Section head: outline index number, kicker, title (h2 or a look-alike), side text. */
export function SectionHead({
  index,
  kicker,
  title,
  as = 'h2',
  id,
  side,
  small,
}: {
  index?: string;
  kicker?: string;
  title: ReactNode;
  as?: 'h2' | 'p' | 'h1';
  id?: string;
  side?: ReactNode;
  small?: boolean;
}) {
  const Tag = as;
  return (
    <div className={t('zh rz')}>
      {index ? (
        <div className={t('ix')} aria-hidden="true">
          {index}
        </div>
      ) : null}
      <div className={t('hb')}>
        {kicker ? <div className={t('kk')}>{kicker}</div> : null}
        <Tag id={id} className={t(as === 'p' && 'h2x', small && 'm')}>
          {title}
        </Tag>
      </div>
      {side ? <div className={t('side')}>{side}</div> : null}
    </div>
  );
}

export const Arrow = () => (
  <span className={t('ar')} aria-hidden="true">
    ←
  </span>
);

export const pad2 = (n: number) => String(n).padStart(2, '0');
