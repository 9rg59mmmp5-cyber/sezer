import { useState, useEffect } from 'react';
import { Calendar, Phone, MessageCircle, ArrowUp, Cookie } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../config/contact';

interface FloatingControlsProps {
  onOpenBooking: () => void;
  onOpenCallback: () => void;
}

const COOKIE_STORAGE_KEY = 'sezer_unlu_cookie_choice';

export default function FloatingControls({
  onOpenBooking,
  onOpenCallback,
}: FloatingControlsProps) {
  const [cookieChoice, setCookieChoice] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(COOKIE_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCookieDecision = (value: 'accepted' | 'rejected') => {
    setCookieChoice(value);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, value);
    } catch {
      // Ignore storage restrictions
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Right-Center Floating White Vertical Capsule Dock */}
      <aside
        aria-label="Hızlı ulaşım araçları"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1 p-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_14px_38px_-12px_rgba(15,36,30,0.25)]"
      >
        {/* Randevu */}
        <button
          type="button"
          onClick={onOpenBooking}
          aria-label="Randevu al"
          className="group relative w-11 h-11 rounded-xl text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <Calendar className="w-[18px] h-[18px]" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-lg bg-[var(--bg-dark)] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            Randevu al
          </span>
        </button>

        {/* Telefon / Sizi arayalım */}
        <button
          type="button"
          onClick={onOpenCallback}
          aria-label="Sizi arayalım"
          className="group relative w-11 h-11 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-surface)] flex items-center justify-center transition-colors cursor-pointer"
        >
          <Phone className="w-[18px] h-[18px]" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-lg bg-[var(--bg-dark)] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            Sizi arayalım · {CONTACT_INFO.phoneDisplay}
          </span>
        </button>

        {/* WhatsApp */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile soru sor"
          className="group relative w-11 h-11 rounded-xl text-[#169B48] hover:bg-[#169B48] hover:text-white flex items-center justify-center transition-colors"
        >
          <MessageCircle className="w-[18px] h-[18px]" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-lg bg-[var(--bg-dark)] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            WhatsApp&apos;tan sor
          </span>
        </a>

        {/* Divider + Yukarı Çık */}
        <div className="w-6 h-px bg-[var(--border-subtle)] my-0.5" />
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yukarı çık"
          className={`group relative w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
            showScrollTop
              ? 'text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
              : 'text-[var(--text-secondary)]/45 hover:text-[var(--text-primary)]'
          }`}
        >
          <ArrowUp className="w-[18px] h-[18px]" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-lg bg-[var(--bg-dark)] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg">
            Yukarı çık
          </span>
        </button>
      </aside>

      {/* Mobile Slim Bottom Fixed Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,36,30,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <button
            type="button"
            onClick={onOpenBooking}
            className="py-2.5 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Randevu al</span>
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#169B48] shrink-0" />
            <span>Soru sor</span>
          </a>
        </div>
      </div>

      {/* Single-Line Clean Cookie Consent Banner */}
      {!cookieChoice && (
        <div
          role="region"
          aria-label="Çerez tercihi"
          className="fixed bottom-16 lg:bottom-4 left-4 right-4 lg:left-6 lg:right-24 z-30 max-w-3xl mx-auto"
        >
          <div className="bg-[var(--bg-dark)] text-[#F7F4EE] border border-white/15 rounded-2xl px-4 sm:px-5 py-3 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-white/80 leading-snug">
              <Cookie className="w-4 h-4 text-[#E8A587] shrink-0" />
              <span>
                Deneyiminizi iyileştirmek için zorunlu ve analitik çerezler kullanıyoruz.
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={() => handleCookieDecision('rejected')}
                className="px-3.5 py-1.5 rounded-lg border border-white/20 text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Reddet
              </button>
              <button
                type="button"
                onClick={() => handleCookieDecision('accepted')}
                className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Kabul et
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
