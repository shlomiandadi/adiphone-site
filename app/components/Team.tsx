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
      <BandHead index={3} title="הצוות שלנו" />
      <div className={t('tm8')}>
        {team.map((member, index) => (
          <div key={index} className={t('tmc8 rz')}>
            <span className={t('tmi8')} aria-hidden="true">
              <svg aria-hidden="true">
                <use href={`/images/tech-sprite.svg#${member.leadIcon}`} />
              </svg>
            </span>
            <h3>{member.name}</h3>
            <p className={t('tmr8')}>{member.role}</p>
            <p className={t('tmb8')}>{member.bio}</p>
            <div className={t('tms8')}>
              {member.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <svg aria-hidden="true">
                    <use href={`/images/tech-sprite.svg#${skill.iconId}`} />
                  </svg>
                  <span>{skill.text}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Band>
  );
}
