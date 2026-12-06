import { pageMetadata } from '../../lib/seo';
import PageIntro from '../../components/sections/PageIntro';
import Rates from '../../components/sections/Rates';
import ParkingEstimator from '../../components/client/ParkingEstimator';
const description = 'Compare regular hourly, lunch, after-5 PM and monthly parking rates in Downtown Bakersfield.';

export const metadata = pageMetadata('Parking Rates in Bakersfield', description, '/parking-rates/');

export default function Page() {
  return (
    <>
      <PageIntro title="Parking rates" description={description} />
      <Rates standalone />
      <section className="section">
        <div className="wrap content-block">
          <h2>Estimate your parking cost</h2>
          <p>Use this example for regular hourly or monthly parking. Call to confirm what you’ll pay if lunch or evening rates may apply.</p>
          <ParkingEstimator />
        </div>
      </section>
    </>
  );
}
