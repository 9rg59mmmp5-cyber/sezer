import {
  Calendar,
  Phone,
  Instagram,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Clock,
  Mail,
} from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../config/contact';
import { STUDIO_BRAND } from '../data/studioData';

export type LegalDocType = 'kvkk' | 'on-bilgilendirme' | 'mesafeli-satis' | 'iptal-iade';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenCallback: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

const EXPLORE_LINKS = [
  { label: 'Plato', href: '#plato' },
  { label: 'Sahneler', href: '#galeri' },
  { label: 'Paketler', href: '#paketler' },
  { label: 'Saç & Makyaj', href: '#sac-makyaj' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Sık Sorular', href: '#sss' },
];

export default function Footer({
  onOpenBooking,
  onOpenCallback,
  onOpenLegal,
}: FooterProps) {
  return (
    <footer className="pb-20 lg:pb-0">
      {/* Closing Deep Emerald CTA Banner */}
      <div className="bg-[var(--bg-dark)] text-[#F7F4EE] py-20 md:py-24 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[var(--accent)]/15 blur-3xl"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8A587] mb-4">
            SEZON DOLUYOR
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium text-white leading-[1.06] mb-5 text-balance">
            Güzel ışık{' '}
            <span className="italic font-normal text-[#E8A587]">beklemez.</span>
          </h2>
          <p className="text-white/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-9">
            Hayalinizdeki tarih ve altın saat dilimi dolmadan yerinizi ayırtın. Web&apos;e özel %10
            Premium indirimi sizi bekliyor.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm sm:text-base transition-all cta-glow cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Randevu al</span>
            </button>

            <button
              type="button"
              onClick={onOpenCallback}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/18 text-white border border-white/20 font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#E8A587]" />
              <span>Sizi arayalım</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column Structured Footer */}
      <div className="bg-[#0B1B16] text-[#F7F4EE]/85 border-t border-white/10 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
            {/* Column 1: Brand + Social */}
            <div>
              <a href="#hero" aria-label="Sezer Ünlü Medya" className="inline-block mb-5">
                <img
                  src={CONTACT_INFO.logoWhite}
                  alt="Sezer Ünlü Medya"
                  className="h-11 w-auto object-contain"
                />
              </a>
              <p className="text-sm text-white/65 leading-relaxed mb-6">
                {STUDIO_BRAND.tagline}. 8.000 m² çekim alanı ve 40+ özel sahneyle en özel gününüzü
                sanata dönüştürüyoruz.
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-[var(--accent)] text-white text-xs font-semibold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-[#169B48] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Column 2: Keşfet */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587] mb-5">
                Keşfet
              </h3>
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: İletişim */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587] mb-5">
                İletişim
              </h3>
              <ul className="space-y-3.5 text-sm">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[#E8A587] transition-colors font-medium tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_BRAND.email}`}
                    className="inline-flex items-center gap-2.5 text-white/75 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>{STUDIO_BRAND.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-white/75 hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#E8A587] shrink-0" />
                    <span>{CONTACT_INFO.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Adres, Çalışma Saatleri & Sözleşmeler */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A587] mb-5">
                Adres &amp; Saatler
              </h3>
              <div className="space-y-3 text-sm text-white/70 mb-5">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#E8A587] shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.addressFull}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#E8A587] shrink-0" />
                  <span>{STUDIO_BRAND.hours}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-3 border-t border-white/10 text-xs text-white/60">
                <button
                  type="button"
                  onClick={() => onOpenLegal('kvkk')}
                  className="hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  KVKK
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('on-bilgilendirme')}
                  className="hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  Ön Bilgilendirme
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('mesafeli-satis')}
                  className="hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  Mesafeli Satış
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('iptal-iade')}
                  className="hover:text-white underline underline-offset-2 cursor-pointer"
                >
                  İptal / İade
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Secure Payment Line */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>&copy; {new Date().getFullYear()} {STUDIO_BRAND.fullName}. Tüm hakları saklıdır.</p>
            <div className="flex items-center gap-3 text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#E8A587]" />
                <span>256-bit SSL Güvenli Ödeme</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Visa</span>
              <span aria-hidden="true">·</span>
              <span>Mastercard</span>
              <span aria-hidden="true">·</span>
              <span>Havale / EFT</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
