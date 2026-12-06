import { pageMetadata } from '../../lib/seo';
import PageIntro from '../../components/sections/PageIntro';
import Location from '../../components/sections/Location';
import Gallery from '../../components/sections/Gallery';
import { address } from '../../lib/links';
const description = `Find the listed Superior Parking address in Downtown Bakersfield at ${address}.`;

export const metadata = pageMetadata('Location and Directions', description, '/location/');

export default function Page() {
  return (
    <>
      <PageIntro title="Location and directions" description="Get directions to the listed Downtown Bakersfield address and check where to enter the garage." />
      <Location standalone />
      <Gallery />
    </>
  );
}
