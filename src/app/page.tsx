import { businessSchema, pageMetadata } from '../lib/seo';
import Hero from '../components/sections/Hero';
import Rates from '../components/sections/Rates';
import Visit from '../components/sections/Visit';
import Monthly from '../components/sections/Monthly';
import Gallery from '../components/sections/Gallery';
import Location from '../components/sections/Location';
import FAQ from '../components/sections/FAQ';
const description = 'Compare hourly, daily and monthly parking options at Superior Parking in Downtown Bakersfield. View rates, find directions or call us.';

export const metadata = pageMetadata('Downtown Bakersfield Parking', description, '/');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, '\u003c') }} />
      <Hero />
      <Rates />
      <Visit />
      <Monthly />
      <Gallery />
      <Location />
      <FAQ />
    </>
  );
}
