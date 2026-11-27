import { useState } from 'react';
import { CONTACT, whatsappUrl } from '../data/site';
import { useEscape, useScrolled, useScrollLock } from '../hooks';
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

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
  useEscape(open, () => setOpen(false));

  const solid = scrolled || open;

  return (
    <header className={`header ${solid ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__logo" aria-label="Sezer Ünlü Medya — ana sayfa">
          <img
            src={solid ? '/assets/sezer-unlu-logo-dark.png' : '/assets/sezer-unlu-logo-white.png'}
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
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm">
            <WhatsAppIcon size={16} />
            <span>Bilgi Al</span>
          </a>
          <button
            type="button"
            className="header__burger"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__contact">
          <a href={CONTACT.phoneHref} className="btn btn--dark btn--block" tabIndex={open ? 0 : -1}>
            <PhoneIcon size={18} /> {CONTACT.phoneDisplay}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp btn--block"
            tabIndex={open ? 0 : -1}
          >
            <WhatsAppIcon size={18} /> WhatsApp’tan yaz
          </a>
        </div>
      </div>
    </header>
  );
}
