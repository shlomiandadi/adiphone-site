import { t } from '../t8/cx';

/** Answer sentences from the article aio-summary. Hidden when the post has none. */
export default function BlogKeyTakeaways({ items }: { items: string[] }) {
  if (!items.length) return null;

  return (
    <aside
      className={t('bkt8')}
      aria-label="נקודות עיקריות"
    >
      <p className={t('bkh8')}>נקודות עיקריות</p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span className={t('bkd8')} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
