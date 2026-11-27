import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../data/types';
import { SITE_URL, whatsappUrl } from '../data/site';
import { useEscape, useScrollLock } from '../hooks';
import { bestSrc, preload } from './Img';
import { ChevronLeft, ChevronRight, CloseIcon, WhatsAppIcon } from './Icons';

interface Props {
  items: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

/** Fotoğrafın ekranda kaplayacağı genişliğe göre en keskin kaynağı seçer. */
export function lightboxSrc(p: Photo) {
  const mobile = window.innerWidth <= 700;
  const boxW = window.innerWidth - (mobile ? 0 : 144);
  const boxH = window.innerHeight - (mobile ? 150 : 140);
  const width = Math.min(boxW, boxH * (p.w / p.h));
  return bestSrc(p, width, 1000); // görüntüleyicide en az ~1000 px: her ekranda net
}

interface Layer {
  key: string;
  src: string;
  alt: string;
}

/**
 * Tam ekran görüntüleyici.
 * Bulanık önizleme YOK: fotoğraf tam çözünürlükte indirilip çözüldükten sonra
 * yumuşak bir geçişle gösterilir; önceki fotoğraf o ana kadar ekranda kalır.
 */
export default function Lightbox({ items, index, onIndex, onClose }: Props) {
  const photo = items[index];
  const [layers, setLayers] = useState<Layer[]>([]);
  const [loading, setLoading] = useState(false);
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

  useEffect(() => closeRef.current?.focus(), []);

  // Adres çubuğunda paylaşılabilir bağlantı (#foto=...)
  useEffect(() => {
    history.replaceState(null, '', `#foto=${photo.slug}`);
  }, [photo.slug]);
  useEffect(
    () => () => {
      if (location.hash.startsWith('#foto=')) history.replaceState(null, '', location.pathname + location.search);
    },
    [],
  );

  // Seçili fotoğrafı tam çözünürlükte hazırla, hazır olunca geçiş yap
  useEffect(() => {
    let alive = true;
    const src = lightboxSrc(photo);
    const spinner = window.setTimeout(() => alive && setLoading(true), 180);
    preload(src).then(() => {
      if (!alive) return;
      window.clearTimeout(spinner);
      setLoading(false);
      setLayers((prev) => [...prev.filter((l) => l.key !== photo.slug).slice(-1), { key: photo.slug, src, alt: photo.alt }]);
    });
    // Komşuları arka planda hazırla → sonraki geçiş anında olur
    [1, -1].forEach((d) => preload(lightboxSrc(items[(index + d + items.length) % items.length])));
    return () => {
      alive = false;
      window.clearTimeout(spinner);
    };
  }, [photo, index, items]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Fotoğraf görüntüleyici"
      onClick={onClose}
      onTouchStart={(e) => {
        if (e.touches.length === 1) touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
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

      <div className="lightbox__stage">
        {layers.map((l, i) => (
          <img
            key={l.key}
            className={`lightbox__img ${i === layers.length - 1 ? 'is-front' : 'is-back'}`}
            src={l.src}
            alt={l.alt}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
          />
        ))}
        {loading && <span className="lightbox__spinner" aria-label="Yükleniyor" />}
      </div>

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
        <a
          className="btn btn--wa-light"
          href={whatsappUrl(
            `Merhaba Sezer Ünlü Medya, sitenizdeki bu fotoğraftaki gibi bir çekim için bilgi almak istiyorum: ${SITE_URL}/#foto=${photo.slug}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={18} className="wa-green" /> Bu tarz çekim için bilgi al
        </a>
      </div>
    </div>
  );
}
