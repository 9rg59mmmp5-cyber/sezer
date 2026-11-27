import { useEffect, useState } from 'react';
import { CONTACT, CONTENT, whatsappUrl } from '../data/site';
import { useEscape, useScrolled, useScrollLock } from '../hooks';
import { CloseIcon, InstagramIcon, MenuIcon, NavIcon, PhoneIcon, WhatsAppIcon } from './Icons';

const LINKS = [
  { href: '#portfolyo', label: 'Portfolyo' },
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#surec', label: 'Süreç' },
  { href: '#sss', label: 'Sorular' },
  { href: '#iletisim', label: 'İletişim & Ulaşım' },
];

export default function Header() {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);
  useScrollLock(open);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);
  useEscape(open, () => setOpen(false));

  const solid = scrolled || open;
  const tab = open ? 0 : -1;

  return (
    <>
      <header className={`header ${solid ? 'header--solid' : ''} ${open ? 'header--menu' : ''}`}>
        <div className="container header__inner">
          <a href="#top" className="header__logo" aria-label="Sezer Ünlü Medya — ana sayfa" onClick={() => setOpen(false)}>
            <img
              src={solid && !open ? '/assets/sezer-unlu-logo-dark.png' : '/assets/sezer-unlu-logo-white.png'}
              alt="Sezer Ünlü Medya"
              width={1000}
              height={294}
            />
          </a>

          <nav className="header__nav" aria-label="Ana menü">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a href={CONTACT.phoneHref} className="btn btn--ghost btn--sm header__phone">
              <PhoneIcon size={16} />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm header__wa">
              <WhatsAppIcon size={17} />
              <span>Bilgi Al</span>
            </a>
            <a href={CONTACT.phoneHref} className="header__icon" aria-label={`Ara: ${CONTACT.phoneDisplay}`}>
              <PhoneIcon size={21} />
            </a>
            <button
              type="button"
              className="header__burger"
              aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon size={26} /> : <MenuIcon size={26} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav>
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              tabIndex={tab}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <p className="mobile-menu__slogan">{CONTENT.footer.slogan}</p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block btn--lg" tabIndex={tab}>
            <WhatsAppIcon size={20} /> WhatsApp’tan yazın
          </a>
          <div className="mobile-menu__row">
            <a href={CONTACT.phoneHref} tabIndex={tab}>
              <PhoneIcon size={19} /> Ara
            </a>
            <a href="#yol-tarifi" tabIndex={tab} onClick={() => setOpen(false)}>
              <NavIcon size={19} /> Konum
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" tabIndex={tab}>
              <InstagramIcon size={19} /> Instagram
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
