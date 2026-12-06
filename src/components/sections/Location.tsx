import CopyAddress from '../client/CopyAddress';
import { MapPin, Navigation, Phone } from 'lucide-react';
import { business } from '../../data/business';
import { directions, telephone } from '../../lib/links';

interface Props { standalone?: boolean }

export default function Location({ standalone = false }: Props) {
  return (
    <section className="section location-panel" aria-labelledby="location-heading">
      <div className="wrap location-grid">
        <div>
          <p className="eyebrow"><span></span>{business.district}</p>
          <h2 id="location-heading">Find Superior Parking</h2>
          <address>{business.address.street}<br />{business.address.city}, {business.address.state} {business.address.zip}</address>
          {!business.address.entranceConfirmed && <p>Call to confirm the vehicle entrance before you visit.</p>}
          <div className="actions">
            <a className="button" href={directions}><Navigation size={18} aria-hidden="true" /> Get directions</a>
            {standalone
              ? <CopyAddress />
              : <a className="button outline" href="/location/">Location details</a>}
          </div>
        </div>
        <div className="hours-card">
          <MapPin size={30} aria-hidden="true" />
          <h3>Parking hours</h3>
          <p>{business.hours.confirmed ? business.hours.reported : 'Call for current hours.'}</p>
          <a className="text-link" href={telephone}><Phone size={17} aria-hidden="true" /> {business.phone.label}</a>
        </div>
      </div>
    </section>
  );
}
