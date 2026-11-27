import { CONTENT, photoBySlug, whatsappUrl } from '../data/site';
import { srcSetFor, srcFor } from './Img';
import { ChevronDown, WhatsAppIcon } from './Icons';
import Rich from './Rich';

export default function Hero() {
  const t = CONTENT.hero;
  const landscape = photoBySlug(t.desktopPhoto, 0);
  const portrait = photoBySlug(t.mobilePhoto, 0);

  return (
    <section id="top" className="hero" aria-label="Giriş">
      <picture className="hero__media">
        <source media="(orientation: portrait)" srcSet={srcSetFor(portrait)} sizes="100vw" />
        <img
          src={srcFor(landscape, landscape.widths[Math.min(2, landscape.widths.length - 1)])}
          srcSet={srcSetFor(landscape)}
          sizes="100vw"
          alt={landscape.alt}
          fetchPriority="high"
          decoding="async"
          style={{ backgroundColor: landscape.color }}
        />
      </picture>
      <div className="hero__shade" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--light hero__eyebrow">{t.eyebrow}</p>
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
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg">
            <WhatsAppIcon size={18} /> {t.buttonWhatsapp}
          </a>
        </div>
      </div>

      <a href="#portfolyo" className="hero__scroll" aria-label="Portfolyoya kaydır">
        <ChevronDown size={26} />
      </a>
    </section>
  );
}
