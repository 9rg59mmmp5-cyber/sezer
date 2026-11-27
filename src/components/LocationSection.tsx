import {
  MapPin,
  Navigation,
  Compass,
  Clock,
  Phone,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import {
  CONTACT_INFO,
  getGoogleMapsEmbedUrl,
  getGoogleMapsUrl,
  getAppleMapsUrl,
  getYandexMapsUrl,
  getWhatsAppUrl,
} from '../config/contact';
import { STUDIO_BRAND } from '../data/studioData';

export default function LocationSection() {
  return (
    <section id="iletisim" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Eyebrow, Heading, Soft Sand "Gelmeden önce" Box & Direct Contact */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
              ULAŞIM
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight mb-5 text-balance">
              Platoya{' '}
              <span className="italic text-[var(--accent)] font-normal">nasıl gelirsiniz?</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-8">
              Stüdyomuz ve karşılama noktamız{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                Safranbolu / Karabük
              </strong>{' '}
              merkezinde, Adnan Menderes Bulvarı üzerindedir. Aşağıdaki düğmelerle telefonunuzun
              navigasyon uygulamasında yol tarifini tek dokunuşla başlatabilirsiniz.
            </p>

            {/* Soft Sand Rounded Info Box: Gelmeden önce */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]/80 p-6 mb-8">
              <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3.5">
                Gelmeden önce
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--accent)] font-bold leading-6" aria-hidden="true">
                    •
                  </span>
                  <span>Çekim saatinize trafik ve hazırlık için ek süre ekleyin.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--accent)] font-bold leading-6" aria-hidden="true">
                    •
                  </span>
                  <span>
                    Şehir dışından geliyorsanız dinlenebilmek için bir gün önce gelmenizi öneririz.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--accent)] font-bold leading-6" aria-hidden="true">
                    •
                  </span>
                  <span>Misafirleriniz için bekleme alanı ve otopark mevcuttur.</span>
                </li>
              </ul>
            </div>

            {/* Direct Phone, WhatsApp & Instagram Quick Access */}
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--text-secondary)]">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{STUDIO_BRAND.hours}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#116B34] hover:text-white font-semibold text-xs transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Direkt Bilgi Al</span>
                </a>

                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-[#F7F4EE] font-semibold text-xs transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#E8A587]" />
                  <span>{CONTACT_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Crisp White Map Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[var(--border-subtle)] shadow-[0_24px_60px_-24px_rgba(15,36,30,0.16)] overflow-hidden">
              {/* Embedded Google Maps Iframe */}
              <div className="w-full h-72 sm:h-80 bg-[var(--bg-surface)]">
                <iframe
                  title="Sezer Ünlü Medya Safranbolu Konumu"
                  src={getGoogleMapsEmbedUrl()}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Pin + Address + 3 Equal-Width Navigation Buttons */}
              <div className="p-6 sm:p-7">
                <div className="flex items-start gap-3 mb-6">
                  <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] text-base">
                      Sezer Ünlü Medya · Safranbolu
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                      {CONTACT_INFO.addressFull}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={getGoogleMapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-all text-center"
                  >
                    <Navigation className="w-4 h-4 text-[var(--accent)]" />
                    <span className="text-xs font-semibold whitespace-nowrap">Google Haritalar</span>
                  </a>

                  <a
                    href={getYandexMapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-all text-center"
                  >
                    <Clock className="w-4 h-4 text-[var(--accent)]" />
                    <span className="text-xs font-semibold whitespace-nowrap">Yandex</span>
                  </a>

                  <a
                    href={getAppleMapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-all text-center"
                  >
                    <Compass className="w-4 h-4 text-[var(--accent)]" />
                    <span className="text-xs font-semibold whitespace-nowrap">Apple Harita</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
