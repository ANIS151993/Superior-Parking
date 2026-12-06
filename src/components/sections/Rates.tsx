import { ArrowRight, CalendarDays, Clock3, Moon, Sun } from 'lucide-react';
import { business } from '../../data/business';
import { priceLabel } from '../../lib/pricing';
import { telephone } from '../../lib/links';

interface Props { standalone?: boolean }

const icons = { hourly: Clock3, monthly: CalendarDays, lunch: Sun, evening: Moon };

export default function Rates({ standalone = false }: Props) {
  return (
    <section className={standalone ? 'section rates rates-standalone' : 'section rates'} aria-labelledby="rates-heading">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span></span>Parking options</p>
            <h2 id="rates-heading">Parking rates</h2>
          </div>
          {!standalone && <a className="text-link" href="/parking-rates/">See rate details <ArrowRight size={18} aria-hidden="true" /></a>}
        </div>
        <div className="rate-grid">
          {business.rates.map((rate) => {
            const Icon = icons[rate.id];
            return <article key={rate.id} className={rate.id === 'monthly' ? 'rate-card rate-featured' : 'rate-card'}>
              <div className="rate-icon"><Icon size={21} aria-hidden="true" /></div>
              <h3>{rate.label}</h3>
              <p className="rate-amount"><strong>{priceLabel(rate.cents)}</strong> {rate.unit && <span>{rate.unit}</span>}</p>
              <p>{rate.description}</p>
              {rate.id === 'monthly' && <a className="text-link" href="/monthly-parking/">Monthly parking <ArrowRight size={16} aria-hidden="true" /></a>}
            </article>;
          })}
        </div>
        {!business.ratesConfirmed && <p className="rate-note"><a href={telephone}>Call to confirm</a> current rates and when they apply.</p>}
      </div>
    </section>
  );
}
