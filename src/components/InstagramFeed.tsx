import { useEffect, useRef, useState, type RefObject } from 'react';
import { CONTACT, photoBySlug } from '../data/site';
import { useEscape, useScrollLock } from '../hooks';
import Img from './Img';
import { ChevronLeft, ChevronRight, CloseIcon, InstagramIcon, PlayIcon, StackIcon } from './Icons';

export interface InstaItem {
  id: string;
  type: 'image' | 'video';
  album?: boolean;
  image: string;
  video: string | null;
  permalink: string;
  caption: string;
  timestamp?: string;
}

/** Instagram yapılandırılmamışsa/erişilemezse gösterilecek yerel kareler */
const FALLBACK = [
  'sahil-gun-batimi',
  'sutunlar-gozluklu',
  'kirmizi-perde-tac',
  'sapkali-gelin-kosk',
  'gelin-tac-sutun',
  'eldiven-detay',
];

function useInstagram(target: RefObject<HTMLElement | null>) {
  const [items, setItems] = useState<InstaItem[] | null>(null);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      fetch('/api/instagram')
        .then((r) => (r.ok ? r.json() : { ok: false, items: [] }))
        .then((d) => setItems(d?.ok && Array.isArray(d.items) ? d.items : []))
        .catch(() => setItems([]));
    };
    // Bölüme yaklaşınca yükle (ilk açılışı yavaşlatmaz)
    const io = new IntersectionObserver((e) => e[0].isIntersecting && (load(), io.disconnect()), {
      rootMargin: '600px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return items;
}

const timeAgo = (iso?: string) => {
  if (!iso) return '';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return 'Bugün';
  if (days < 7) return `${days} gün önce`;
  if (days < 30) return `${Math.floor(days / 7)} hafta önce`;
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
};

function Viewer({ items, index, onIndex, onClose }: { items: InstaItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const it = items[index];
  useScrollLock(true);
  useEscape(true, onClose);
  const go = (d: number) => onIndex((index + d + items.length) % items.length);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Instagram gönderisi"
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__count">
          {index + 1} / {items.length}
        </span>
        <button type="button" className="lightbox__btn" onClick={onClose} aria-label="Kapat" autoFocus>
          <CloseIcon size={24} />
        </button>
      </div>

      <figure className="lightbox__figure" key={it.id} onClick={(e) => e.stopPropagation()}>
        {it.type === 'video' && it.video ? (
          <video
            className="lightbox__img lightbox__video"
            src={it.video}
            poster={it.image}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          <img className="lightbox__img is-loaded" src={it.image} alt={it.caption || 'Instagram gönderisi'} referrerPolicy="no-referrer" />
        )}
      </figure>

      <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Önceki">
        <ChevronLeft size={30} />
      </button>
      <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Sonraki">
        <ChevronRight size={30} />
      </button>

      <div className="lightbox__footer" onClick={(e) => e.stopPropagation()}>
        {it.caption && <p className="lightbox__caption">{it.caption}</p>}
        <a className="btn btn--insta btn--sm" href={it.permalink} target="_blank" rel="noopener noreferrer">
          <InstagramIcon size={16} /> Instagram’da aç
        </a>
      </div>
    </div>
  );
}

export default function InstagramFeed() {
  const ref = useRef<HTMLElement>(null);
  const items = useInstagram(ref);
  const [open, setOpen] = useState<number | null>(null);
  const live = items && items.length > 0;

  return (
    <section id="instagram" className="section insta-feed" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">
            <span className="live-dot" aria-hidden /> Instagram’dan canlı
          </p>
          <h2 className="section-title">
            En yeni <em>hikâyeler</em>
          </h2>
          <p className="section-lead">Son çekimlerimiz, kamera arkası ve kısa filmler — paylaştığımız anda burada.</p>
        </div>

        {items === null && (
          <div className="insta-grid" aria-busy="true">
            {Array.from({ length: 6 }, (_, i) => (
              <div className="insta-cell insta-cell--skeleton" key={i} />
            ))}
          </div>
        )}

        {live && (
          <div className="insta-grid">
            {items.map((it, i) => (
              <button type="button" key={it.id} className="insta-cell" onClick={() => setOpen(i)} aria-label={it.caption || 'Instagram gönderisini aç'}>
                <img src={it.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                {it.type === 'video' && (
                  <span className="insta-cell__badge">
                    <PlayIcon size={18} />
                  </span>
                )}
                {it.album && it.type !== 'video' && (
                  <span className="insta-cell__badge">
                    <StackIcon size={18} />
                  </span>
                )}
                <span className="insta-cell__hover">
                  <span>{timeAgo(it.timestamp)}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {items !== null && !live && (
          <a className="insta-grid" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram profilimizi açın">
            {FALLBACK.map((s) => (
              <span className="insta-cell" key={s}>
                <Img photo={photoBySlug(s)} sizes="(min-width: 900px) 220px, 33vw" />
              </span>
            ))}
          </a>
        )}

        <div className="insta-cta">
          <a className="btn btn--insta btn--lg" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={20} /> {CONTACT.instagramHandle} · Takip edin
          </a>
        </div>
      </div>

      {open !== null && live && <Viewer items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
