import Picture from '../Picture';
import { ArrowRight, Navigation, Phone } from 'lucide-react';
import exterior from '../../assets/media/garage-exterior.webp';
import { business } from '../../data/business';
import { directions, telephone } from '../../lib/links';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Picture src={exterior} widths={[480, 768, 1080, 1440, 1800]} sizes="(max-width: 760px) 100vw, 65vw" alt="Street-level view of the Superior Parking garage" loading="eager" fetchPriority="high" />
      </div>
      <div className="wrap hero-inner">
        <p className="eyebrow"><span></span>{business.district}, CA</p>
        <h1 id="hero-title">Downtown parking<br className="desktop-break" /> <em>made simple.</em></h1>
        <p className="hero-intro">Find hourly, daily and monthly parking options in Downtown Bakersfield. Check rates and plan your visit.</p>
        <div className="actions">
          <a className="button accent" href="/parking-rates/">View parking rates <ArrowRight size={19} aria-hidden="true" /></a>
          <a className="button light-outline" href={directions}><Navigation size={17} aria-hidden="true" /> Get directions</a>
        </div>
        <a className="hero-phone" href={telephone}><Phone size={16} aria-hidden="true" /> {business.phone.label}</a>
      </div>
    </section>
  );
}
