import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  Calendar,
  Aperture,
  Instagram,
} from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../config/contact';
import { STUDIO_BRAND } from '../data/studioData';

interface NavbarProps {
  onOpenCallback: () => void;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { name: 'Plato', href: '#plato' },
  { name: 'Paketler', href: '#paketler' },
  { name: 'Saç & Makyaj', href: '#sac-makyaj' },
  { name: 'Hakkımızda', href: '#hakkimizda' },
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
          ? 'bg-[#F7F4EE]/92 backdrop-blur-md border-[var(--border-subtle)] shadow-[0_4px_24px_rgba(15,36,30,0.06)]'
          : 'bg-[#F7F4EE]/82 backdrop-blur-md border-[var(--border-subtle)]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
        {/* Left: Minimal Aperture Icon + Dual-Style Brand Mark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-md"
          aria-label="Sezer Ünlü Medya Ana Sayfa"
        >
          <span className="w-9 h-9 rounded-xl bg-[var(--bg-dark)] text-[#F7F4EE] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <Aperture className="w-5 h-5 text-[#E8A587]" />
          </span>
          <span className="font-editorial text-[22px] sm:text-2xl leading-none tracking-tight text-[var(--text-primary)] whitespace-nowrap">
            <span className="font-semibold tracking-[0.04em]">{STUDIO_BRAND.nameFirst}</span>{' '}
            <span className="italic font-medium text-[var(--accent)]">{STUDIO_BRAND.nameSecond}</span>
          </span>
        </a>

        {/* Center: 6 Smooth Scroll Links */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Ana gezinme">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[14px] font-medium text-[var(--text-primary)]/85 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[var(--accent)] hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: 3 Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCallback}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-white/85 hover:bg-white hover:border-[var(--accent)]/50 text-[var(--text-primary)] text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span>Sizi arayalım</span>
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-white/85 hover:bg-white hover:border-[#25D366]/60 text-[var(--text-primary)] text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#169B48] shrink-0" />
            <span>Soru sor</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[13px] font-semibold transition-all duration-200 cta-glow cursor-pointer whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Randevu al</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenBooking}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Randevu al</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Menüyü aç"
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="absolute inset-0 bg-[#0F241E]/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-[86%] max-w-sm bg-[var(--bg-canvas)] shadow-2xl border-l border-[var(--border-subtle)] flex flex-col">
            <div className="px-6 py-5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <span className="font-editorial text-xl text-[var(--text-primary)]">
                <span className="font-semibold">{STUDIO_BRAND.nameFirst}</span>{' '}
                <span className="italic text-[var(--accent)]">{STUDIO_BRAND.nameSecond}</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü kapat"
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 cursor-pointer"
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
                  className="py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent)] border-b border-[var(--border-subtle)]/70 transition-colors"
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
                className="w-full py-3.5 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm flex items-center justify-center gap-2 cta-glow cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Randevu al (%10 Premium İndirimi)</span>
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
                  <span>Soru sor</span>
                </a>
              </div>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] text-xs font-medium flex items-center justify-center gap-2"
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
