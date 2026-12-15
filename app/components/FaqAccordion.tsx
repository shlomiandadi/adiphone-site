import type { FaqItem } from '../../lib/faq';
import { t } from '../t8/cx';
import { pad2 } from '../t8/ui';

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className={t('acc6 fqa8')}>
      {items.map((item, i) => (
        <details key={item.id}>
          <summary>
            <span className={t('no')} aria-hidden="true">
              {pad2(i + 1)}
            </span>
            <h2 className={t('q')}>{item.question}</h2>
          </summary>
          <div className={t('ans')}>
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
