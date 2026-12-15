import { MARQUEE_EN, MARQUEE_HE } from './content';

function Row({ items, lang, reverse }: { items: string[]; lang: 'he' | 'en'; reverse?: boolean }) {
  // Two copies make the loop seamless; only the first is exposed to readers and crawlers.
  return (
    <div className={`tws-marquee__row${reverse ? ' is-reverse' : ''}${lang === 'en' ? ' is-en' : ''}`}>
      <div className="tws-marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="tws-marquee__list" aria-hidden={copy === 1 ? true : undefined} lang={lang}>
            {items.map((item) => (
              <li key={item} dir={lang === 'he' ? 'rtl' : 'ltr'}>
                <span>{item}</span>
                <i className="tws-marquee__star" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function KineticMarquee() {
  return (
    <section className="tws-marquee" aria-label="תחומי ההתמחות של Top Webstack">
      <Row items={MARQUEE_HE} lang="he" />
      <Row items={MARQUEE_EN} lang="en" reverse />
    </section>
  );
}
