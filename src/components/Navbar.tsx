import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Calendar, Instagram } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../config/contact';

interface NavbarProps {
  onOpenCallback: () => void;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { name: 'Plato', href: '#plato' },
  { name: 'Sahneler', href: '#galeri' },
  { name: 'Paketler', href: '#paketler' },
  { name: 'Sık Sorular', href: '#sss' },
  { name: 'İletişim', href: '#iletisim' },
];

export default function Navbar({ onOpenCallback, onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-[#F7F4EE]/95 backdrop-blur-md border-[var(--border-subtle)] shadow-[0_2px_16px_rgba(15,36,30,0.05)]'
          : 'bg-[#F7F4EE]/90 backdrop-blur-md border-[var(--border-subtle)]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Official Sezer Ünlü Medya Logo */}
        <a
          href="#hero"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded"
          aria-label="Sezer Ünlü Medya Ana Sayfa"
        >
          <img
            src={CONTACT_INFO.logoDark}
            alt="Sezer Ünlü Medya"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Ana gezinme">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[var(--text-primary)]/80 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: Clean Action Group */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenCallback}
            className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Sizi arayalım
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--accent)] text-[#F7F4EE] text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Randevu al</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-3.5 py-2 rounded-lg bg-[var(--bg-dark)] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            Randevu al
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Menüyü aç"
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-white text-[var(--text-primary)] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#0F241E]/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-[var(--bg-canvas)] shadow-2xl border-l border-[var(--border-subtle)] flex flex-col">
            <div className="px-6 py-5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <img
                src={CONTACT_INFO.logoDark}
                alt="Sezer Ünlü Medya"
                className="h-8 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü kapat"
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] border-b border-[var(--border-subtle)]/70 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="p-6 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--accent)] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Randevu al</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCallback();
                  }}
                  className="py-3 px-3 rounded-xl bg-white border border-[var(--border-subtle)] text-[var(--text-primary)] font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" />
                  <span>Sizi arayalım</span>
                </button>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-xl bg-white border border-[var(--border-subtle)] text-[var(--text-primary)] font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#169B48]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full py-2.5 text-[var(--text-secondary)] hover:text-[var(--accent)] text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Instagram className="w-4 h-4" />
                <span>{CONTACT_INFO.instagramHandle}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
