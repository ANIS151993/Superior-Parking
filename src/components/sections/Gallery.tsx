import Picture from '../Picture';
import exterior from '../../assets/media/garage-exterior.webp';
import deck from '../../assets/media/upper-deck.webp';
import level from '../../assets/media/parking-level.webp';
const photos = [
  { src: exterior, alt: 'Concrete garage exterior seen from the street', caption: 'Street view' },
  { src: deck, alt: 'Open-air parking deck beside downtown buildings', caption: 'Upper deck' },
  { src: level, alt: 'Marked parking spaces alongside interior concrete columns', caption: 'Inside the garage' },
];

export default function Gallery() {
  return (
    <section className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow"><span></span>Photo gallery</p><h2 id="gallery-title">A look at the garage</h2></div>
        </div>
        <div className="gallery-grid">
          {photos.map(({ src, alt, caption }) => <figure key={caption}>
            <Picture src={src} widths={[360, 540, 768]} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 32vw, 380px" alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  );
}
