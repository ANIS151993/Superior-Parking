import { pageMetadata } from '../../lib/seo';
import PageIntro from '../../components/sections/PageIntro';
import { business } from '../../data/business';
import { telephone } from '../../lib/links';
const description = 'How the Superior Parking website handles information when you visit or contact the garage.';

export const metadata = pageMetadata('Website Privacy', description, '/privacy/');

export default function Page() {
  return (
    <>
      <PageIntro title="Website privacy" description={description} />
      <section className="section">
        <div className="wrap content-block prose">
          <h2>Visiting the site</h2>
          <p>This site serves static pages. It has no accounts, contact forms, advertising cookies or analytics scripts. Parking estimates are calculated in your browser.</p>
          <h2>Hosting</h2>
          <p>The hosting provider may process technical request information, such as IP addresses, browser details and requested pages, to deliver and protect the site.</p>
          <h2>Maps and contact links</h2>
          <p>Directions links open Google Maps, which handles information under Google’s own privacy practices. Phone links open the dialer on supported devices. If you contact Superior Parking directly, the information you share can be used to respond to your inquiry.</p>
          <p>For questions about this site, call <a href={telephone}>{business.phone.label}</a>.</p>
        </div>
      </section>
    </>
  );
}
