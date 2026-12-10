import ServiceDemosStrip from '../../components/ServiceDemosStrip';
import EcommerceView from './EcommerceView';

export default function EcommercePage() {
  return (
    <EcommerceView>
      <ServiceDemosStrip
        slugs={['coffee', 'shop', 'scent', 'kids']}
        headingId="ecommerce-demos-heading"
        heading="דוגמאות"
        intro="חנויות דמו — דוגמאות עבודה בדיוניות של Top Webstack, לא חנויות אמיתיות. הסרטון נטען רק אחרי לחיצה."
      />
    </EcommerceView>
  );
}
