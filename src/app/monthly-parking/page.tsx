import { pageMetadata } from '../../lib/seo';
import { Phone, Mail } from 'lucide-react';
import PageIntro from '../../components/sections/PageIntro';
import { business, monthlyRate } from '../../data/business';
import { email, telephone } from '../../lib/links';
import { priceLabel } from '../../lib/pricing';
const description = 'Ask about monthly parking at Superior Parking for work and frequent trips to Downtown Bakersfield.';

export const metadata = pageMetadata('Monthly Parking in Bakersfield', description, '/monthly-parking/');

export default function Page() {
  return (
    <>
      <PageIntro title="Monthly parking" description={description}>
        <div className="actions"><a className="button accent" href={telephone}><Phone size={18} aria-hidden="true" /> Call about monthly parking</a></div>
      </PageIntro>
      <section className="section">
        <div className="wrap location-grid">
          <div className="content-block">
            <h2>For regular trips downtown</h2>
            <p>If you park downtown for work, appointments or other recurring visits, call to ask about current availability and monthly terms.</p>
            {business.email.confirmed && <p><a className="text-link" href={email}><Mail size={18} aria-hidden="true" /> Email about monthly parking</a> (opens your email app)</p>}
            <a className="text-link" href="/location/">View the garage location</a>
          </div>
          <div className="hours-card">
            <h3>Listed monthly rate</h3>
            <p className="rate-amount"><strong>{priceLabel(monthlyRate.cents)}</strong> / month</p>
            {!business.ratesConfirmed && <p>Call to confirm current rates and terms.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
