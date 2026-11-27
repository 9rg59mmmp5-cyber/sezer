import { useEffect, useMemo, useState } from 'react';
import { CONTENT, PHOTOS } from '../data/site';
import type { Photo } from '../data/types';
import Img, { preload } from './Img';
import Lightbox, { lightboxSrc } from './Lightbox';
import Rich from './Rich';

function useLayout() {
  const get = () => (window.innerWidth >= 1100 ? 3 : window.innerWidth >= 700 ? 2 : 1);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const h = () => setCols(get());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return cols;
}

/** Fotoğrafları soldan sağa okunacak şekilde en kısa sütuna yerleştirir (dengeli masonry). */
function distribute(items: Photo[], cols: number) {
  const out: { photo: Photo; index: number }[][] = Array.from({ length: cols }, () => []);
  const heights = new Array(cols).fill(0);
  items.forEach((photo, index) => {
    const c = heights.indexOf(Math.min(...heights));
    out[c].push({ photo, index });
    heights[c] += photo.h / photo.w;
  });
  return out;
}

/** Mobil editoryal düzen: 1 büyük kare, ardından yan yana 2 kare (tekrarlar). */
function editorialRows(items: Photo[]) {
  const rows: { photo: Photo; index: number }[][] = [];
  let i = 0;
  while (i < items.length) {
    rows.push([{ photo: items[i], index: i }]);
    i += 1;
    if (i < items.length) {
      rows.push(items.slice(i, i + 2).map((photo, k) => ({ photo, index: i + k })));
      i += 2;
    }
  }
  return rows;
}

export default function Portfolio() {
  const t = CONTENT.portfolio;
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const cols = useLayout();
  const initial = cols === 3 ? 15 : cols === 2 ? 12 : 9;

  // Paylaşılan bağlantıyla (#foto=...) doğrudan fotoğrafı aç
  useEffect(() => {
    const m = location.hash.match(/^#foto=([a-z0-9-]+)/);
    if (!m) return;
    const i = PHOTOS.findIndex((p) => p.slug === m[1]);
    if (i >= 0) {
      setExpanded(true);
      setOpen(i);
    }
  }, []);

  const visible = useMemo(() => (expanded ? PHOTOS : PHOTOS.slice(0, initial)), [expanded, initial]);
  const columns = useMemo(() => (cols > 1 ? distribute(visible, cols) : []), [visible, cols]);
  const rows = useMemo(() => (cols === 1 ? editorialRows(visible) : []), [visible, cols]);

  const tile = (photo: Photo, index: number, sizes: string) => (
    <button
      type="button"
      key={photo.slug}
      className="tile"
      onClick={() => setOpen(index)}
      // Dokunur dokunmaz büyük hâlini indirmeye başla → açıldığında hazır olsun
      onPointerDown={() => preload(lightboxSrc(photo))}
      onPointerEnter={(e) => e.pointerType === 'mouse' && preload(lightboxSrc(photo))}
      aria-label={`Fotoğrafı büyüt (${index + 1}/${PHOTOS.length})`}
      style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
    >
      <Img photo={photo} sizes={sizes} />
    </button>
  );

  return (
    <section id="portfolyo" className="section portfolio">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            <Rich text={t.title} />
          </h2>
          <p className="section-lead">{t.text}</p>
        </div>

        {cols === 1 ? (
          <div className="editorial">
            {rows.map((row, ri) => (
              <div className={`editorial__row editorial__row--${row.length}`} key={ri}>
                {row.map(({ photo, index }) => tile(photo, index, row.length === 1 ? '100vw' : '50vw'))}
              </div>
            ))}
          </div>
        ) : (
          <div className="masonry" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {columns.map((col, ci) => (
              <div className="masonry__col" key={ci}>
                {col.map(({ photo, index }) => tile(photo, index, cols === 3 ? '(min-width: 1320px) 420px, 32vw' : '50vw'))}
              </div>
            ))}
          </div>
        )}

        {PHOTOS.length > visible.length && (
          <div className="more">
            <button type="button" className="btn btn--ghost-dark btn--lg" onClick={() => setExpanded(true)}>
              Tüm fotoğrafları göster ({PHOTOS.length})
            </button>
          </div>
        )}
      </div>

      {open !== null && <Lightbox items={PHOTOS} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
