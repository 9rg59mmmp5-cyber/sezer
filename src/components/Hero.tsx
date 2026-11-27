import { CONTACT, photoBySlug, whatsappUrl } from '../data/site';
import { srcSetFor, srcFor } from './Img';
import { ChevronDown, WhatsAppIcon } from './Icons';

const landscape = photoBySlug('plato-ruzgar-degirmeni');
const portrait = photoBySlug('plato-antik-salon');

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Giriş">
      <picture className="hero__media">
        <source media="(orientation: portrait)" srcSet={srcSetFor(portrait)} sizes="100vw" />
        <img
          src={srcFor(landscape, 1600)}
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
        <p className="eyebrow eyebrow--light">Düğün · Nişan · Plato &amp; Dış Çekim</p>
        <h1 className="hero__title">
          <span className="hero__slogan">Sizin Hikâyeniz</span>
          <span className="hero__sub">
            En özel gününüz, <em>ömür boyu saklanacak</em> karelerde.
          </span>
        </h1>
        <p className="hero__lead">{CONTACT.city} · Profesyonel düğün ve nişan fotoğrafçılığı</p>

        <div className="hero__cta">
          <a href="#portfolyo" className="btn btn--light btn--lg">
            Çalışmalarımızı görün
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg">
            <WhatsAppIcon size={18} /> Tarihinizi sorun
          </a>
        </div>
      </div>

      <a href="#portfolyo" className="hero__scroll" aria-label="Portfolyoya kaydır">
        <ChevronDown size={26} />
      </a>
    </section>
  );
}
