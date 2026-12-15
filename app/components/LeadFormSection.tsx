import LeadForm from './LeadForm';
import { t } from '../t8/cx';

type Props = {
  formName: string;
  title?: string;
};

export default function LeadFormSection({
  formName,
  title = 'השאירו פרטים להצעת מחיר',
}: Props) {
  return (
    <section id="lead-form" className={t('zs mi lfs8')}>
      <div className={t('w')}>
        <div className={t('lfw8')}>
          <h2>{title}</h2>
          <p className={t('sub8')}>מענה תוך שעתיים בשעות הפעילות</p>
          <div className={t('form')}>
            <LeadForm formName={formName} />
          </div>
        </div>
      </div>
    </section>
  );
}
