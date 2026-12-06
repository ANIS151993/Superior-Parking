'use client';

import { ArrowLeft, ArrowRight, Maximize2, Play, X } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import Picture from '../Picture';

export type GalleryPhoto = {
  kind: 'photo';
  title: string;
  description: string;
  source: StaticImageData;
};

export type GalleryVideo = {
  kind: 'video';
  title: string;
  description: string;
  source: string;
  webm: string;
  poster: string;
};

type GalleryItem = GalleryPhoto | GalleryVideo;
const imageWidths = [360, 540, 768, 1080];

export default function GalleryViewer({ items }: { items: [GalleryPhoto, ...GalleryItem[]] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = items[activeIndex];
  const photos = items.filter((item): item is GalleryPhoto => item.kind === 'photo');

  function step(direction: number) {
    setActiveIndex((index) => (index + direction + items.length) % items.length);
  }

  function stepPhoto(direction: number) {
    if (current.kind !== 'photo') return;
    const photo = photos[(photos.indexOf(current) + direction + photos.length) % photos.length];
    setActiveIndex(items.indexOf(photo));
  }

  function onArrowKey(event: KeyboardEvent<HTMLElement>, move: (direction: number) => void) {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        (event.target instanceof HTMLElement && event.target.closest('video'))) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function onPhotoTouchStart(event: PointerEvent<HTMLDivElement>) {
    touchStart.current = event.pointerType === 'touch' ? { x: event.clientX, y: event.clientY } : null;
  }

  function onPhotoTouchEnd(event: PointerEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.pointerType !== 'touch') return;
    const deltaX = event.clientX - start.x;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(event.clientY - start.y)) {
      step(deltaX > 0 ? -1 : 1);
    }
  }

  return (
    <div className="garage-gallery">
      <div className="gallery-feature" onKeyDown={(event) => onArrowKey(event, step)}>
        <figure>
          {current.kind === 'photo' ? (
            <div className="gallery-stage gallery-photo-stage" onPointerDown={onPhotoTouchStart}
              onPointerUp={onPhotoTouchEnd} onPointerCancel={() => { touchStart.current = null; }}>
              <Picture src={current.source} widths={imageWidths}
                sizes="(max-width: 860px) 94vw, (max-width: 1250px) 67vw, 840px"
                alt={current.description} loading="lazy" />
              <button type="button" className="gallery-expand" ref={expand} onClick={() => dialog.current?.showModal()}>
                <Maximize2 size={17} aria-hidden="true" /> Enlarge photo
              </button>
            </div>
          ) : (
            <div className="gallery-stage">
              <video aria-label={current.title} aria-describedby="gallery-caption-detail" controls playsInline
                preload="none" poster={current.poster}>
                <source src={current.webm} type="video/webm" />
                <source src={current.source} type="video/mp4" />
                <a href={current.source}>Open the garage walkthrough video</a>
              </video>
            </div>
          )}
          <figcaption className="gallery-caption">
            <div aria-live="polite">
              <h3>{current.title}</h3>
              <p id="gallery-caption-detail">{current.kind === 'video' ? current.description : `Photo ${photos.indexOf(current) + 1} of ${photos.length}`}</p>
            </div>
            <div className="gallery-arrows">
              <button type="button" className="gallery-icon-button" aria-label="Previous gallery item" onClick={() => step(-1)}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="gallery-icon-button" aria-label="Next gallery item" onClick={() => step(1)}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          </figcaption>
        </figure>
      </div>

      <div className="gallery-selectors" role="group" aria-label="Choose a garage view">
        {items.map((item, index) => (
          <button key={item.title} type="button" className="gallery-selection" aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)} onKeyDown={(event) => onArrowKey(event, step)}>
            <span className="gallery-thumbnail">
              {item.kind === 'photo' ? (
                <Picture src={item.source} widths={[360]} sizes="(max-width: 560px) 44vw, 110px" alt="" loading="lazy" />
              ) : (
                <>
                  <img src={item.poster} width="640" height="360" alt="" loading="lazy" />
                  <Play size={23} aria-hidden="true" />
                </>
              )}
            </span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-dialog-title"
        onClose={() => expand.current?.focus()} onKeyDown={(event) => onArrowKey(event, stepPhoto)}>
        {current.kind === 'photo' && (
          <>
            <div className="gallery-dialog-bar">
              <h3 id="gallery-dialog-title">{current.title}</h3>
              <button type="button" className="gallery-icon-button" aria-label="Close photo" onClick={() => dialog.current?.close()}>
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            <Picture src={current.source} widths={imageWidths} sizes="95vw" alt={current.description} loading="lazy" />
            <div className="gallery-dialog-bar">
              <p aria-live="polite">Photo {photos.indexOf(current) + 1} of {photos.length}</p>
              <div className="gallery-arrows">
                <button type="button" className="gallery-icon-button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className="gallery-icon-button" aria-label="Next photo" onClick={() => stepPhoto(1)}>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
