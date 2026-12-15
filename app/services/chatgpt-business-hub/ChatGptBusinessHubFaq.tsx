import { isolateLatinPhrases } from '../../../lib/bidi';
import { FAQ } from './content';
import FaqTopicMoreLink from '../../components/FaqTopicMoreLink';
import { Accordion, Band, BandHead } from '../../t8/inner';
import { t } from '../../t8/cx';

export default function ChatGptBusinessHubFaq() {
  return (
    <Band tone="wt">
      <BandHead title="שאלות נפוצות" />
      <Accordion
        items={FAQ.map((item) => ({
          q: isolateLatinPhrases(item.question),
          a: <p>{isolateLatinPhrases(item.answer)}</p>,
        }))}
      />
      <div className={t('fqm8')}>
        <FaqTopicMoreLink servicePath="/services/chatgpt-business-hub" />
      </div>
    </Band>
  );
}
