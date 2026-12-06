import GalleryViewer from '../client/GalleryViewer';
import type { GalleryPhoto, GalleryVideo } from '../client/GalleryViewer';
import front from '../../assets/media/garage-front.webp';
import exterior from '../../assets/media/garage-exterior.webp';
import deck from '../../assets/media/upper-deck.webp';
import level from '../../assets/media/parking-level.webp';

const views: [GalleryPhoto, ...(GalleryPhoto | GalleryVideo)[]] = [
  { kind: 'photo', source: front, title: 'Front of the garage', description: 'The front of the garage with large parking lettering above a gated driveway' },
  { kind: 'photo', source: exterior, title: 'Street view', description: 'Concrete garage exterior seen from the street' },
  { kind: 'photo', source: deck, title: 'Upper deck', description: 'Open-air parking deck beside downtown buildings' },
  { kind: 'photo', source: level, title: 'Inside the garage', description: 'Marked parking spaces alongside concrete columns on an interior level' },
  {
    kind: 'video',
    title: 'Garage walkthrough',
    description: 'Silent video. The camera pans across the open-air deck, then cuts to marked spaces and concrete columns on an interior level.',
    source: '/walkthrough/garage-walkthrough.mp4',
    webm: '/walkthrough/garage-walkthrough.webm',
    poster: '/walkthrough/garage-walkthrough.webp',
  },
];

export default function Gallery() {
  return (
    <section id="garage-gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow"><span></span>Garage gallery</p><h2 id="gallery-title">Explore the garage</h2></div>
        </div>
        <GalleryViewer items={views} />
      </div>
    </section>
  );
}
