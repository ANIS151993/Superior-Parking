import { business } from '../../data/business';
import { directions, telephone } from '../../lib/links';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a href="/"><img src="/brand/logo-white.svg" width="200" height="61" alt="Superior Parking home" loading="lazy" /></a>
          <p>Parking in {business.district}.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="/parking-rates/">Parking rates</a>
          <a href="/monthly-parking/">Monthly parking</a>
          <a href="/location/">Location</a>
          <a href="/contact/">Contact</a>
        </nav>
        <address>
          <a href={directions}>{business.address.street}<br />{business.address.city}, {business.address.state} {business.address.zip}</a>
          <a href={telephone}>{business.phone.label}</a>
        </address>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} <a href="https://marcbd.com/">Md Anisur Rahman Chowdhury</a></p>
        <a href="/privacy/">Privacy</a>
      </div>
    </footer>
  );
}
