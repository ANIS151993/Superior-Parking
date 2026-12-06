import { Navigation, Phone } from 'lucide-react';
import { directions, telephone } from '../../lib/links';

export default function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Parking actions">
      <a href={telephone}><Phone size={18} aria-hidden="true" /> Call</a>
      <a href={directions}><Navigation size={18} aria-hidden="true" /> Directions</a>
    </nav>
  );
}
