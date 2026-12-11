import ServiceDemosStrip from '../../components/ServiceDemosStrip';
import WebDevelopmentView from './WebDevelopmentView';
import { getWebsitePortfolioProjects } from '../../../lib/website-projects';

export default async function WebDevelopmentPage() {
  const projects = await getWebsitePortfolioProjects();
  return (
    <WebDevelopmentView projects={projects}>
      <ServiceDemosStrip
        slugs={['cyber', 'winery', 'arch', 'retreat']}
        headingId="webdev-demos-heading"
        heading="דוגמאות"
        intro="אתרי תדמית דמו — דוגמאות עבודה בדיוניות של Top Webstack, לא לקוחות אמיתיים. הסרטון נטען רק אחרי לחיצה."
      />
    </WebDevelopmentView>
  );
}
