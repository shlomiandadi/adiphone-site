import { PRICING_PACKAGES } from '../../../lib/pricing';
import { t } from '../../t8/cx';

/**
 * Page-specific hero stages from the 8.1 design. All decorative: the hero wraps them in aria-hidden.
 * They only repeat words and numbers that are already on the site.
 */
/** Static stage markup (already t8- prefixed). Hero3D renders it straight into `.t8-stg`. */

const CONTACT = "<div class=\"t8-dig\"><div class=\"t8-rw\" data-d=\"30\"><span class=\"t8-d t8-hl\" style=\"--i:0\">0</span><span class=\"t8-d t8-hl\" style=\"--i:1\">5</span><span class=\"t8-d t8-hl\" style=\"--i:2\">0</span><span class=\"t8-d t8-sp\" style=\"--i:3\">–</span><span class=\"t8-d\" style=\"--i:4\">9</span><span class=\"t8-d\" style=\"--i:5\">1</span><span class=\"t8-d\" style=\"--i:6\">5</span><span class=\"t8-d\" style=\"--i:7\">9</span><span class=\"t8-d\" style=\"--i:8\">9</span><span class=\"t8-d\" style=\"--i:9\">5</span><span class=\"t8-d\" style=\"--i:10\">1</span></div><div class=\"t8-cards\" data-d=\"14\"><div class=\"t8-cd t8-ck\"><div class=\"t8-clk7 t8-m\" role=\"img\" aria-label=\"מענה תוך שעתיים בשעות הפעילות\"><svg viewBox=\"-100 -100 200 200\" aria-hidden=\"true\"><path class=\"t8-sct\" fill=\"#1F4FE0\" d=\"M0 0 L0 -92 A92 92 0 0 1 79.67 -46 Z\"/></svg><div class=\"t8-tk\"><i style=\"transform:rotate(0deg)\"></i><i style=\"transform:rotate(30deg)\"></i><i style=\"transform:rotate(60deg)\"></i><i style=\"transform:rotate(90deg)\"></i><i style=\"transform:rotate(120deg)\"></i><i style=\"transform:rotate(150deg)\"></i><i style=\"transform:rotate(180deg)\"></i><i style=\"transform:rotate(210deg)\"></i><i style=\"transform:rotate(240deg)\"></i><i style=\"transform:rotate(270deg)\"></i><i style=\"transform:rotate(300deg)\"></i><i style=\"transform:rotate(330deg)\"></i></div><div class=\"t8-hh\"></div><div class=\"t8-mh\"></div><div class=\"t8-cc\"></div><div class=\"t8-lb\"><b>2</b><span>שעות</span></div></div></div><div class=\"t8-cd t8-dk\"><b class=\"t8-ltr\"><bdi dir=\"ltr\">9:00–18:00</bdi></b><span>א׳–ה׳ · זמיר 95, פרדס חנה</span></div></div></div>";
const SERVICES = "<div class=\"t8-orb\"><div class=\"t8-core\" data-d=\"10\">21</div><div class=\"t8-rg\" data-d=\"24\"><span class=\"t8-it t8-b\" style=\"--a:0;--t:-12;left:-250px;top:-170px\">בניית אתרים</span><span class=\"t8-it\" style=\"--a:60;--t:-12;left:-40px;top:-240px\">קידום אתרים</span><span class=\"t8-it\" style=\"--a:120;--t:-12;left:170px;top:-200px\">חנויות אינטרנט</span><span class=\"t8-it\" style=\"--a:180;--t:-12;left:250px;top:-40px\">פתרונות AI</span><span class=\"t8-it\" style=\"--a:240;--t:-12;left:150px;top:160px\">קמפיינים ממומנים</span><span class=\"t8-it\" style=\"--a:300;--t:-12;left:-210px;top:120px\">מערכת CRM מותאמת</span></div><div class=\"t8-rg t8-r2\" data-d=\"34\"><span class=\"t8-it t8-c\" style=\"--a:30;--t:22;left:-120px;top:-80px\">קידום במנועי AI (AEO/GEO)</span><span class=\"t8-it\" style=\"--a:102;--t:22;left:90px;top:-110px\">אוטומציה לעסקים</span><span class=\"t8-it\" style=\"--a:174;--t:22;left:-40px;top:230px\">מודעות ב-ChatGPT</span><span class=\"t8-it\" style=\"--a:246;--t:22;left:-290px;top:30px\">פיתוח אפליקציות</span><span class=\"t8-it\" style=\"--a:318;--t:22;left:60px;top:70px\">כרטיס ביקור דיגיטלי</span></div></div>";
const CHECK = "<div class=\"t8-scan\"><div class=\"t8-pg\" data-d=\"14\"><div class=\"t8-blk t8-h\"></div><div class=\"t8-blk t8-t\"></div><div class=\"t8-blk t8-s\"></div><div class=\"t8-grid\"><div class=\"t8-blk\"></div><div class=\"t8-blk\"></div><div class=\"t8-blk\"></div></div><div class=\"t8-blk t8-t\"></div><div class=\"t8-blk\"></div><div class=\"t8-blk t8-s\"></div><div class=\"t8-line\"></div></div><div class=\"t8-res t8-r1\" data-d=\"30\"><i>01</i>מהירות ומובייל</div><div class=\"t8-res t8-r2\" data-d=\"38\"><i>02</i>נראות בגוגל וב-AI</div><div class=\"t8-res t8-r3\" data-d=\"26\"><i>03</i>חסמי המרה ולידים</div></div>";
const FAQ = "<div class=\"t8-qm\"><div class=\"t8-q\" data-d=\"18\">?</div><span class=\"t8-tag t8-t1\" data-d=\"34\">מי זה Top Webstack ומה אתם עושים?</span><span class=\"t8-tag t8-t2\" data-d=\"44\">מה זה SEO?</span><span class=\"t8-tag t8-t3\" data-d=\"30\">מה זה אתר תדמית?</span><div class=\"t8-n\" data-d=\"24\"><b>535</b><span>שאלות ותשובות</span></div></div>";

export const contactStageHtml = CONTACT;
export const servicesStageHtml = (count: number) => SERVICES.replace('data-d="10">21<', `data-d="10">${count}<`);
export const checkStageHtml = CHECK;
export const faqStageHtml = (total?: number) => (total ? FAQ.replace('<b>535</b>', `<b>${total}</b>`) : FAQ);

const SHORT: Record<string, string> = { landing: 'דף נחיתה', brochure: 'אתר תדמית', store: 'חנות', custom: 'פיתוח מותאם' };

export function PricingStage() {
  const max = Math.max(...PRICING_PACKAGES.map((p) => p.startingPrice));
  return (
    <div className={t('bars')} data-d="16">
      {PRICING_PACKAGES.map((p, i) => (
        <div key={p.id} className={t('bar')}>
          <div className={t('pz')}>
            {p.startingPrice.toLocaleString('en-US')} ₪<small>החל מ-</small>
          </div>
          <div
            className={t('tw3')}
            style={{ height: Math.round(200 + 220 * Math.sqrt(p.startingPrice / max)), ['--i' as string]: i }}
          />
          <div className={t('nm')}>{SHORT[p.id] || p.name}</div>
        </div>
      ))}
    </div>
  );
}

const ROT = [
  'translate(-260px,-150px) rotate(-8deg)',
  'translate(40px,-200px) rotate(5deg)',
  'translate(-40px,20px) rotate(-3deg)',
  'translate(230px,-40px) rotate(7deg)',
  'translate(-250px,170px) rotate(4deg)',
  'translate(190px,170px) rotate(-6deg)',
];

type StageProject = { name: string; image?: string };

/** Rotating wall of real project shots (images) and names (type cards), alternating. */
export function PortfolioStage({ items }: { items: StageProject[] }) {
  const shots = items.filter((p) => p.image).slice(0, 3);
  const names = items.filter((p) => !shots.includes(p)).slice(0, 3);
  const cells: StageProject[] = [];
  for (let i = 0; i < 3; i++) {
    if (shots[i]) cells.push(shots[i]);
    if (names[i]) cells.push({ name: names[i].name });
  }
  return (
    <div className={t('car')}>
      <div className={t('rt')} data-d="20">
        {cells.slice(0, 6).map((c, i) => (
          <div
            key={c.name + i}
            className={t('it', !c.image && 'ty', !c.image && c.name.length > 10 && 'w2')}
            style={{ ['--a' as string]: i * 45, transform: ROT[i] }}
          >
            {c.image ? <img src={c.image} alt="" loading="lazy" width={600} height={396} /> : c.name}
          </div>
        ))}
      </div>
    </div>
  );
}

const MAGS = ['m1', 'm2', 'm3', 'm4'];

type StagePost = { slug: string; title: string; category: string; createdAt: string };

/** Magazines standing in depth: the latest real posts. */
export function BlogStage({ posts }: { posts: StagePost[] }) {
  const fmt = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <div className={t('mag3')} data-d="20">
      {posts.slice(0, 4).map((p, i) => (
        <div key={p.slug} className={t('mg', MAGS[i])}>
          <small>{p.category}</small>
          <b>{p.title}</b>
          <i>{fmt.format(new Date(p.createdAt))}</i>
        </div>
      ))}
    </div>
  );
}
