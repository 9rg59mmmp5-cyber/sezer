import { useEffect, useRef, useState } from 'react';
import { CONTACT, MAPS, photoBySlug, whatsappUrl } from '../data/site';
import { useEscape, useScrollLock } from '../hooks';
import { ContactActions } from './Contact';
import Img from './Img';
import { ChatIcon, CloseIcon, NavIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

const SEEN_KEY = 'sum_contact_prompt_seen';
/** Sayfada aktif olarak geçirilen süre (ms) — sekme arka plandayken sayılmaz */
const DWELL_MS = 25_000;

/**
 * Ziyaretçi bir süre siteyi gezdikten sonra iletişim/ulaşım ekranını bir kez gösterir.
 * Lightbox açıkken veya ziyaretçi zaten iletişim bölümündeyken araya girmez.
 */
export function useDwellPrompt() {
  const [open, setOpen] = useState(false);
  const shown = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) shown.current = true;
    } catch {
      /* gizli sekme vb. */
    }
    if (shown.current) return;

    let active = 0;
    let scrolled = false;
    const onScroll = () => {
      if (window.scrollY > 300) scrolled = true;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      active += 1000;
      if (active < DWELL_MS || !scrolled || shown.current) return;
      if (document.querySelector('.lightbox')) return; // fotoğraf inceleniyorsa bölme
      const contact = document.getElementById('iletisim');
      if (contact) {
        const r = contact.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return; // zaten iletişimde
      }
      shown.current = true;
      setOpen(true);
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* yoksay */
      }
      window.clearInterval(tick);
    }, 1000);

    return () => {
      window.clearInterval(tick);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return { open, setOpen };
}

export function ContactPrompt({ open, onClose }: { open: boolean; onClose: () => void }) {
  useScrollLock(open);
  useEscape(open, onClose);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;
  const p = photoBySlug('gelin-sutun-buket');

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="prompt-title" onClick={onClose}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <div className="modal__media">
          <Img photo={p} sizes="(min-width: 760px) 300px, 100vw" />
        </div>
        <div className="modal__body">
          <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Kapat">
            <CloseIcon size={22} />
          </button>
          <p className="eyebrow">Beğendiniz mi?</p>
          <h2 id="prompt-title" className="modal__title">
            Sizin hikâyenizi de <em>birlikte çekelim</em>
          </h2>
          <p className="modal__text">Tarih ve fiyat bilgisi için tek dokunuşla ulaşın.</p>

          <ContactActions compact />

          <p className="modal__address">
            <PinIcon size={16} /> {CONTACT.addressFull}
          </p>

          <button type="button" className="modal__continue" onClick={onClose}>
            Siteyi gezmeye devam et →
          </button>
        </div>
      </div>
    </div>
  );
}

/** Mobilde ekranın altında sabit duran hızlı iletişim çubuğu + masaüstünde yüzen iletişim düğmesi */
export function QuickBar({ onOpenPrompt }: { onOpenPrompt: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      <nav className={`quickbar ${visible ? 'is-visible' : ''}`} aria-label="Hızlı iletişim">
        <a href={CONTACT.phoneHref}>
          <PhoneIcon size={20} />
          <span>Ara</span>
        </a>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="quickbar__wa">
          <WhatsAppIcon size={20} />
          <span>WhatsApp</span>
        </a>
        <a href={MAPS.google} target="_blank" rel="noopener noreferrer">
          <NavIcon size={20} />
          <span>Yol tarifi</span>
        </a>
      </nav>

      <button
        type="button"
        className={`fab ${visible ? 'is-visible' : ''}`}
        onClick={onOpenPrompt}
        aria-label="İletişim ve ulaşım seçeneklerini aç"
      >
        <ChatIcon size={22} />
        <span>Bize ulaşın</span>
      </button>
    </>
  );
}
