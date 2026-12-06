import { ArrowUpRight, MapPin, Phone, Ticket } from 'lucide-react';
import { directions, telephone } from '../../lib/links';
const steps = [
  { icon: Ticket, title: 'Check rates', copy: 'Compare hourly and monthly prices before heading downtown.', href: '/parking-rates/', label: 'Parking rates' },
  { icon: MapPin, title: 'Get directions', copy: 'Find the listed address and call to confirm the vehicle entrance.', href: directions, label: 'Open Google Maps' },
  { icon: Phone, title: 'Ask about payment', copy: 'Call ahead or check with garage staff about payment when you arrive.', href: telephone, label: 'Call Superior Parking' },
];

export default function Visit() {
  return (
    <section className="section visit" aria-labelledby="visit-heading">
      <div className="wrap">
        <h2 id="visit-heading">Plan your visit</h2>
        <div className="visit-grid">
          {steps.map(({ icon: Icon, title, copy, href, label }) => <article key={title}>
            <Icon size={24} aria-hidden="true" />
            <h3>{title}</h3><p>{copy}</p>
            <a className="text-link" href={href}>{label} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>)}
        </div>
      </div>
    </section>
  );
}
