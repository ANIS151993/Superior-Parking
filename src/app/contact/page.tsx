import { pageMetadata } from '../../lib/seo';
import { Mail, Phone } from 'lucide-react';
import PageIntro from '../../components/sections/PageIntro';
import Location from '../../components/sections/Location';
import FAQ from '../../components/sections/FAQ';
import { business } from '../../data/business';
import { email, telephone } from '../../lib/links';
const description = 'Contact Superior Parking in Bakersfield to ask about current garage hours, rates and monthly parking.';

export const metadata = pageMetadata('Contact Superior Parking', description, '/contact/');

export default function Page() {
  return (
    <>
      <PageIntro title="Contact us" description="Call about garage hours, parking rates or monthly parking.">
        <div className="actions">
          <a className="button accent" href={telephone}><Phone size={18} aria-hidden="true" /> {business.phone.label}</a>
          {business.email.confirmed && <a className="button light-outline" href={email}><Mail size={18} aria-hidden="true" /> Open your email app</a>}
        </div>
      </PageIntro>
      <Location />
      <FAQ />
    </>
  );
}
