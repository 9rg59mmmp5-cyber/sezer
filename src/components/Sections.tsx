import { useRef, useState } from 'react';
import { CONTACT, CONTENT, PHOTOS, photoBySlug, whatsappUrl } from '../data/site';
import Img from './Img';
import Rich from './Rich';
import { ArrowRight, ChevronDown, InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export function Services() {
  const t = CONTENT.services;
  return (
    <section id="hizmetler" className="section section--tint">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            <Rich text={t.title} />
          </h2>
        </div>
        <div className="services" role="list">
          {t.items.map((s, i) => (
            <article role="listitem" className="service reveal" key={s.title + i} style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="service__media">
                <Img photo={photoBySlug(s.photo, i)} sizes="(min-width: 900px) 33vw, 85vw" />
              </div>
              <div className="service__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a
                  className="link-arrow"
                  href={whatsappUrl(`Merhaba Sezer Ünlü Medya, ${s.title.toLowerCase()} için bilgi ve fiyat almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bilgi ve fiyat alın <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureBand() {
  const t = CONTENT.band;
  const p = photoBySlug(t.photo, 1);
  return (
    <section className="band" aria-label="Öne çıkan kare">
      <Img photo={p} sizes="100vw" className="band__img" />
      <div className="band__shade" />
      <div className="container band__content reveal">
        <p className="band__script">{t.script}</p>
        <p className="band__quote">{t.text}</p>
        <a href="#iletisim" className="btn btn--light btn--lg">
          {t.button} <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export function Process() {
  const t = CONTENT.process;
  return (
    <section id="surec" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            <Rich text={t.title} />
          </h2>
        </div>
        <ol className="steps">
          {t.items.map((s, i) => (
            <li className="step reveal" key={s.title + i} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  const t = CONTENT.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sss" className="section section--tint">
      <div className="container container--narrow">
        <div className="section-head reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            <Rich text={t.title} />
          </h2>
        </div>
        <div className="faq">
          {t.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={f.q + i}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{f.q}</span>
                  <ChevronDown size={20} />
                </button>
                <div className="faq__a" id={`faq-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Instagram hesabına yönlendiren sabit bant (yerel fotoğraflarla) */
export function InstagramBand() {
  const t = CONTENT.instagram;
  const thumbs = PHOTOS.slice(-6);
  return (
    <section className="insta" aria-label="Instagram">
      <a className="insta__grid" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
        {thumbs.map((p) => (
          <span className="insta__cell" key={p.slug}>
            <Img photo={p} sizes="(min-width: 900px) 17vw, 33vw" />
          </span>
        ))}
      </a>
      <div className="insta__cta">
        <InstagramIcon size={28} />
        <p>
          {t.title}
          <br />
          <strong>{CONTACT.instagramHandle}</strong>
        </p>
        <a className="btn btn--insta" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
          <InstagramIcon size={18} /> {t.button}
        </a>
      </div>
    </section>
  );
}

/** Altbilgi. Logoya art arda 3 kez dokunmak gizli yönetim girişini açar. */
export function Footer({ onSecret }: { onSecret: () => void }) {
  const t = CONTENT.footer;
  const year = new Date().getFullYear();
  const taps = useRef<number[]>([]);

  const tap = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((x) => now - x < 900), now];
    if (taps.current.length >= 3) {
      taps.current = [];
      onSecret();
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img
          src="/assets/sezer-unlu-logo-white.png"
          alt="Sezer Ünlü Medya"
          className="footer__logo"
          width={1000}
          height={294}
          loading="lazy"
          onClick={tap}
          draggable={false}
        />
        <p className="footer__slogan">{t.slogan}</p>
        <a href={CONTACT.phoneHref} className="footer__phone tabular">
          <PhoneIcon size={18} /> {CONTACT.phoneDisplay}
        </a>
        <div className="footer__links">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={15} /> WhatsApp {CONTACT.whatsappDisplay}
          </a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={15} /> {CONTACT.instagramHandle}
          </a>
        </div>
        <p className="footer__address">{CONTACT.addressFull}</p>
        <p className="footer__copy">
          © {year} {CONTACT.brand} · {t.copyright}
        </p>
      </div>
    </footer>
  );
}
