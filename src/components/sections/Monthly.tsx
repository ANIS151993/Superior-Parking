import { ArrowRight, Phone } from 'lucide-react';
import { monthlyRate } from '../../data/business';
import { telephone } from '../../lib/links';
import { priceLabel } from '../../lib/pricing';

export default function Monthly() {
  return (
    <section className="section" aria-labelledby="monthly-heading">
      <div className="wrap">
        <div className="monthly-panel">
          <div>
            <p className="eyebrow"><span></span>Monthly parking</p>
            <h2 id="monthly-heading">Do you park downtown often?</h2>
            <p>Ask about monthly parking for work, regular appointments or frequent trips downtown.</p>
            <div className="actions">
              <a className="button accent" href={telephone}><Phone size={17} aria-hidden="true" /> Call about monthly parking</a>
              <a className="text-link" href="/monthly-parking/">Monthly details <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <p className="monthly-price"><strong>{priceLabel(monthlyRate.cents)}</strong><span>per month</span><small>Call to confirm current rates.</small></p>
        </div>
      </div>
    </section>
  );
}
