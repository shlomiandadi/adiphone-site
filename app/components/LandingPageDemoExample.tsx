import ServicePageDemoExample from './ServicePageDemoExample';
import ServiceDemosStrip from './ServiceDemosStrip';

export default function LandingPageDemoExample() {
  return (
    <>
      <ServicePageDemoExample
        slug="landing"
        headingId="landing-demo-heading"
        heading="דוגמה לדף נחיתה שבנינו"
        intro="דף נחיתה חי עם מסר אחד, טופס לידים לדמו, ומצלמה שעולה על קיר טיפוס לאורך ההרשמה."
      />
      <ServiceDemosStrip
        slugs={['drive', 'pilates', 'mortgage', 'aligners']}
        headingId="landing-more-demos-heading"
        heading="דוגמאות"
        intro="עוד דפי נחיתה דמו — עסקים בדיוניים, דוגמת עבודה של Top Webstack. הסרטון נטען רק אחרי לחיצה."
      />
    </>
  );
}
