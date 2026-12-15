import { t } from '../t8/cx';
import { Band, BandHead } from '../t8/inner';

const team = [
  {
    name: 'עדי',
    role: 'מנכ"לית ומנהלת קריאייטיב',
    leadIcon: 'palette',
    skills: [
      { iconId: 'palette', text: 'עיצוב חווית משתמש' },
      { iconId: 'chart-line', text: 'אנליטיקס ואופטימיזציה' },
      { iconId: 'magic', text: 'עיצובים דינמיים' },
    ],
    bio: 'מומחית בעיצוב חווית משתמש ואנליטיקס, עם יכולת ייחודית לשלב בין אסתטיקה לביצועים. מובילה את החזון היצירתי של החברה ומתמחה בפיתוח פתרונות דיגיטליים חדשניים.',
  },
  {
    name: 'שלומי',
    role: 'מפתח Full Stack ומנהל פרויקטים',
    leadIcon: 'code',
    skills: [
      { iconId: 'code', text: 'פיתוח Full Stack' },
      { iconId: 'robot', text: 'AI ואוטומציה' },
      { iconId: 'lightbulb', text: 'פתרונות מורכבים' },
    ],
    bio: 'מפתח Full Stack בעל ניסיון עשיר בפיתוח מערכות מורכבות, מתמחה באינטגרציית AI ואוטומציה. מוביל פרויקטים טכנולוגיים מאתגרים ומפתח פתרונות חדשניים.',
  },
];

export default function Team() {
  return (
    <Band tone="dk">
      <BandHead index={2} kicker="האנשים" title="הצוות שלנו" />
      <div className={t('tm7')}>
        {team.map((member) => (
          <div key={member.name} className={t('pr rz')}>
            <div className={t('ini')} aria-hidden="true">
              {member.name.charAt(0)}
            </div>
            <div className={t('bd')}>
              <h3>{member.name}</h3>
              <div className={t('rl')}>{member.role}</div>
              <p>{member.bio}</p>
              <div className={t('sl')}>{member.skills.map((x) => x.text).join(' / ')}</div>
            </div>
          </div>
        ))}
      </div>
    </Band>
  );
}
