import { useEffect, useMemo, useState } from 'react';
import { CONTENT, PHOTOS, photoBySlug, whatsappUrl } from '../data/site';
import type { Photo } from '../data/types';
import { preload, srcFor, srcSetFor } from './Img';
import { ChevronDown, WhatsAppIcon } from './Icons';
import Rich from './Rich';

const SLIDE_MS = 3000;
const MAX_SLIDES = 7;

function usePortrait() {
  const mq = typeof window !== 'undefined' ? window.matchMedia('(orientation: portrait)') : null;
  const [portrait, setPortrait] = useState(() => mq?.matches ?? false);
  useEffect(() => {
    if (!mq) return;
    const h = () => setPortrait(mq.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, [mq]);
  return portrait;
}

/** Kapak slaytları: seçilen kapak + aynı yöndeki (dikey/yatay) ilk fotoğraflar, portfolyo sırasıyla. */
function slidesFor(portrait: boolean): Photo[] {
  const t = CONTENT.hero;
  const first = photoBySlug(portrait ? t.mobilePhoto : t.desktopPhoto, 0);
  const rest = PHOTOS.filter((p) => p.slug !== first.slug);
  // Telefonda dikey, bilgisayarda önce yatay fotoğraflar; yetmezse diğerleriyle tamamlanır.
  const pref = rest.filter((p) => (portrait ? p.h > p.w : p.w > p.h));
  const other = rest.filter((p) => !pref.includes(p));
  return [first, ...pref, ...other].slice(0, MAX_SLIDES);
}

const pickSrc = (p: Photo, portrait: boolean) => {
  const need = (portrait ? window.innerWidth : window.innerWidth) * Math.min(window.devicePixelRatio || 1, 3);
  const w = p.widths.find((x) => x >= need) ?? p.widths[p.widths.length - 1];
  return srcFor(p, w);
};

export default function Hero() {
  const t = CONTENT.hero;
  const portrait = usePortrait();
  const slides = useMemo(() => slidesFor(portrait), [portrait]);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    setIndex(0);
    setReady(new Set([0]));
  }, [slides]);

  // Bir sonraki fotoğrafı önceden indir; hazır olunca yumuşak geçişle değiştir
  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = (index + 1) % slides.length;
    let alive = true;
    const loaded = preload(pickSrc(slides[next], portrait)).then(() => alive && setReady((r) => new Set(r).add(next)));
    const timer = window.setTimeout(async () => {
      await loaded;
      if (alive) setIndex(next);
    }, SLIDE_MS);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [index, slides, portrait]);

  return (
    <section id="top" className="hero" aria-label="Giriş">
      <div className="hero__media">
        {slides.map((p, i) =>
          i === 0 || ready.has(i) ? (
            <img
              key={p.slug}
              className={`hero__slide ${i === index ? 'is-active' : ''}`}
              src={i === 0 ? srcFor(p, p.widths[Math.min(2, p.widths.length - 1)]) : pickSrc(p, portrait)}
              srcSet={i === 0 ? srcSetFor(p) : undefined}
              sizes="100vw"
              alt={i === 0 ? p.alt : ''}
              aria-hidden={i !== 0}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
              style={{ backgroundColor: p.color }}
            />
          ) : null,
        )}
      </div>
      <div className="hero__shade" />

      <div className="container hero__content">
        <h1 className="hero__title">
          <span className="hero__slogan">{t.slogan}</span>
          <span className="hero__sub">
            <Rich text={t.title} />
          </span>
        </h1>
        <p className="hero__lead">{t.text}</p>

        <div className="hero__cta">
          <a href="#portfolyo" className="btn btn--light btn--lg">
            {t.buttonPrimary}
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--glass btn--lg">
            <WhatsAppIcon size={18} className="wa-green" /> {t.buttonWhatsapp}
          </a>
        </div>
      </div>

      <a href="#portfolyo" className="hero__scroll" aria-label="Portfolyoya kaydır">
        <ChevronDown size={26} />
      </a>
    </section>
  );
}
