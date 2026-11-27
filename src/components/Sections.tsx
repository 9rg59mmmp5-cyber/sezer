import { useState } from 'react';
import { CONTACT, FAQ, SERVICES, STEPS, photoBySlug, whatsappUrl } from '../data/site';
import Img from './Img';
import { ArrowRight, ChevronDown, InstagramIcon, WhatsAppIcon } from './Icons';

export function Services() {
  return (
    <section id="hizmetler" className="section section--tint">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Hizmetler</p>
          <h2 className="section-title">
            Size özel, <em>sade ve zamansız</em> çekimler
          </h2>
        </div>
        <div className="services">
          {SERVICES.map((s, i) => (
            <article className="service reveal" key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="service__media">
                <Img photo={photoBySlug(s.photo)} sizes="(min-width: 900px) 33vw, 100vw" />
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
  const p = photoBySlug('jeep-gun-batimi');
  return (
    <section className="band" aria-label="Öne çıkan kare">
      <Img photo={p} sizes="100vw" className="band__img" />
      <div className="band__shade" />
      <div className="container band__content reveal">
        <p className="band__quote">“Bir fotoğraf, o günün sesini, ışığını ve heyecanını yeniden hatırlatır.”</p>
        <a href="#iletisim" className="btn btn--light btn--lg">
          Tarihinizi ayırtın <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="surec" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Süreç</p>
          <h2 className="section-title">
            Dört adımda <em>sorunsuz</em> bir çekim
          </h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className="step reveal" key={s.n} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="step__n">{s.n}</span>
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
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sss" className="section section--tint">
      <div className="container container--narrow">
        <div className="section-head reveal">
          <p className="eyebrow">Sık sorulanlar</p>
          <h2 className="section-title">Merak edilenler</h2>
        </div>
        <div className="faq">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={f.q}>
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

export function InstagramBand() {
  const thumbs = ['gelin-tac-sutun', 'sapkali-kucak', 'vitray-kutuphane', 'eldiven-detay', 'melek-cesme', 'ayna-yansima'];
  return (
    <section className="insta" aria-label="Instagram">
      <a className="insta__grid" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
        {thumbs.map((s) => (
          <Img key={s} photo={photoBySlug(s)} sizes="(min-width: 900px) 17vw, 33vw" />
        ))}
      </a>
      <div className="insta__cta">
        <InstagramIcon size={26} />
        <p>
          Yeni çekimler, kamera arkası ve hikâyeler için
          <br />
          <strong>{CONTACT.instagramHandle}</strong>
        </p>
        <a className="btn btn--dark" href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram’da takip edin
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img src="/assets/sezer-unlu-logo-gold.png" alt="Sezer Ünlü Medya" className="footer__logo" width={1000} height={294} loading="lazy" />
        <div className="footer__links">
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={14} /> WhatsApp
          </a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={14} /> {CONTACT.instagramHandle}
          </a>
        </div>
        <p className="footer__copy">
          © {year} {CONTACT.brand} · {CONTACT.city} · Tüm fotoğrafların hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
