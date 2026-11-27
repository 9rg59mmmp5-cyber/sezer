import { useEffect, useMemo, useState } from 'react';
import { CATEGORY_LABELS, PORTFOLIO } from '../data/site';
import type { Photo, PhotoCategory } from '../data/types';
import Img from './Img';
import Lightbox from './Lightbox';
import { ExpandIcon } from './Icons';

type Filter = 'all' | PhotoCategory;
const FILTERS: Filter[] = ['all', 'plato', 'dis', 'portre'];

function useColumns() {
  const get = () => (window.innerWidth >= 1100 ? 3 : 2);
  const [cols, setCols] = useState(() => (typeof window === 'undefined' ? 3 : get()));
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

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const cols = useColumns();
  const initial = cols === 3 ? 15 : 10;

  const items = useMemo(
    () => (filter === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.cat === filter)),
    [filter],
  );
  const visible = expanded ? items : items.slice(0, initial);
  const columns = useMemo(() => distribute(visible, cols), [visible, cols]);
  const sizes = cols === 3 ? '(min-width: 1320px) 420px, 32vw' : '50vw';

  return (
    <section id="portfolyo" className="section portfolio">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Portfolyo</p>
          <h2 className="section-title">
            Her kare, <em>sizin hikâyeniz</em>
          </h2>
          <p className="section-lead">
            Gerçek çiftlerimizden seçtiğimiz kareler. Büyük boyutta incelemek için fotoğrafa dokunun.
          </p>
        </div>

        <div className="filters" role="tablist" aria-label="Portfolyo kategorileri">
          <div className="filters__track">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`filter ${filter === f ? 'is-active' : ''}`}
              onClick={() => {
                setFilter(f);
                setExpanded(false);
              }}
            >
              {CATEGORY_LABELS[f]}
              <span className="filter__count">
                {f === 'all' ? PORTFOLIO.length : PORTFOLIO.filter((p) => p.cat === f).length}
              </span>
            </button>
          ))}
          </div>
        </div>

        <div className="masonry" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} key={filter}>
          {columns.map((col, ci) => (
            <div className="masonry__col" key={ci}>
              {col.map(({ photo, index }) => (
                <button
                  type="button"
                  key={photo.slug}
                  className="tile"
                  onClick={() => setOpen(index)}
                  aria-label={`${photo.alt} — büyüt`}
                  style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
                >
                  <Img photo={photo} sizes={sizes} />
                  <span className="tile__overlay">
                    <span className="tile__caption">{photo.alt}</span>
                    <ExpandIcon size={18} />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {items.length > visible.length && (
          <div className="more">
            <button type="button" className="btn btn--ghost-dark btn--lg" onClick={() => setExpanded(true)}>
              Tüm fotoğrafları göster ({items.length})
            </button>
          </div>
        )}
      </div>

      {open !== null && (
        <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
