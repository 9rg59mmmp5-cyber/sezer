import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../data/types';
import { whatsappUrl } from '../data/site';
import { useEscape, useScrollLock } from '../hooks';
import { largest, srcFor } from './Img';
import { ChevronLeft, ChevronRight, CloseIcon, WhatsAppIcon } from './Icons';

interface Props {
  items: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

/** Tam ekran, en yüksek çözünürlüklü görüntüleyici: klavye, kaydırma (swipe) ve ön yükleme destekli. */
export default function Lightbox({ items, index, onIndex, onClose }: Props) {
  const photo = items[index];
  const [hiLoaded, setHiLoaded] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(true);
  useEscape(true, onClose);

  const go = (d: number) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Komşu fotoğrafları önceden yükle → geçişler anında olur
  useEffect(() => {
    setHiLoaded(false);
    [1, -1].forEach((d) => {
      const n = items[(index + d + items.length) % items.length];
      const img = new Image();
      img.src = largest(n);
    });
  }, [index, items]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Fotoğraf görüntüleyici"
      onClick={onClose}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
        touch.current = null;
      }}
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__count">
          {index + 1} / {items.length}
        </span>
        <button ref={closeRef} type="button" className="lightbox__btn" onClick={onClose} aria-label="Kapat">
          <CloseIcon size={24} />
        </button>
      </div>

      <figure className="lightbox__figure" key={photo.slug}>
        {/* Düşük çözünürlüklü önizleme, yüksek çözünürlük gelene kadar görünür */}
        <img className="lightbox__img lightbox__img--lo" src={srcFor(photo, 1080)} alt="" aria-hidden />
        <img
          className={`lightbox__img lightbox__img--hi ${hiLoaded ? 'is-loaded' : ''}`}
          src={largest(photo)}
          alt={photo.alt}
          onLoad={() => setHiLoaded(true)}
          onClick={(e) => e.stopPropagation()}
          draggable={false}
        />
      </figure>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          go(-1);
        }}
        aria-label="Önceki fotoğraf"
      >
        <ChevronLeft size={30} />
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
        aria-label="Sonraki fotoğraf"
      >
        <ChevronRight size={30} />
      </button>

      <div className="lightbox__footer" onClick={(e) => e.stopPropagation()}>
        <p className="lightbox__caption">{photo.alt}</p>
        <a
          className="btn btn--whatsapp btn--sm"
          href={whatsappUrl(
            `Merhaba Sezer Ünlü Medya, sitenizde gördüğüm “${photo.alt}” fotoğrafındaki gibi bir çekim için bilgi almak istiyorum.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={16} /> Bu tarz çekim için bilgi al
        </a>
      </div>
    </div>
  );
}
