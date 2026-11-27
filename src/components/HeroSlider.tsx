import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MessageCircle, Instagram } from 'lucide-react';
import { HERO_SLIDES, STUDIO_BRAND } from '../data/studioData';
import { CONTACT_INFO, getWhatsAppUrl } from '../config/contact';
import SafeImage from './SafeImage';

interface HeroSliderProps {
  onOpenBooking: () => void;
}

export default function HeroSlider({ onOpenBooking }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(nextSlide, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="hero" className="pt-8 pb-20 md:pt-10 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Framed 6-Photo Editorial Slider */}
        <div
          className="relative w-full h-[54vh] min-h-[360px] max-h-[600px] rounded-2xl overflow-hidden bg-[var(--bg-dark)] shadow-[0_20px_50px_-24px_rgba(15,36,30,0.28)] group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Plato sahne galerisi"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.sceneName}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F241E]/50 via-transparent to-transparent" />
              </div>
            );
          })}

          {/* Minimal Corner Viewfinder Marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-5 w-6 h-6 border-t border-l border-white/75 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-5 w-6 h-6 border-t border-r border-white/75 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-5 w-6 h-6 border-b border-l border-white/75 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 w-6 h-6 border-b border-r border-white/75 z-20"
          />

          {/* Scene Title Bottom-Left */}
          <div className="absolute bottom-8 left-9 z-20 hidden sm:block">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </p>
            <p className="font-editorial text-xl md:text-2xl text-white font-semibold">
              {currentSlide.sceneName}
            </p>
          </div>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Önceki fotoğraf"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/50 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-opacity opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Sonraki fotoğraf"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/50 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-opacity opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Line Indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${slide.sceneName} sahnesine git`}
                aria-current={idx === activeIndex}
                className="py-2 cursor-pointer"
              >
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-8 bg-white' : 'w-4 bg-white/45 hover:bg-white/75'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Clean Corporate Hero Content Below Slider */}
        <div className="max-w-3xl mx-auto text-center pt-12 md:pt-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
            {STUDIO_BRAND.tagline}
          </p>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[58px] font-semibold text-[var(--text-primary)] leading-[1.12] text-balance mb-5">
            En özel gününüz,{' '}
            <span className="italic text-[var(--accent)] font-medium">zamansız bir hikâyeye</span>{' '}
            dönüşsün.
          </h1>

          <p className="text-[var(--text-secondary)] text-base sm:text-[17px] max-w-xl mx-auto leading-relaxed mb-8">
            Açık hava mimari avlular, dört mevsim ışık alan kapalı salonlar ve deneyimli çekim
            ekibimizle tüm düğün çekimleriniz tek platoda.
          </p>

          {/* 2 Primary Actions + Subtle Instagram Link */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm sm:text-[15px] transition-colors cta-glow cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Randevu al</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#169B48] shrink-0" />
              <span>WhatsApp&apos;tan bilgi al</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)] mb-12">
            <span>Ad soyad ve telefon yeterli</span>
            <span aria-hidden="true">·</span>
            <span>Ücretsiz tarih değişikliği</span>
            <span aria-hidden="true">·</span>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* Clean 3-Column Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-6">
            <div className="py-3 sm:py-0 px-4">
              <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tabular-nums">
                8.000 <span className="text-xl italic font-medium text-[var(--accent)]">m²</span>
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">Açık &amp; kapalı çekim alanı</p>
            </div>
            <div className="py-3 sm:py-0 px-4">
              <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tabular-nums">
                40<span className="italic font-medium text-[var(--accent)]">+</span>
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">Özel mimari &amp; doğa sahnesi</p>
            </div>
            <div className="py-3 sm:py-0 px-4">
              <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                1 <span className="italic font-medium text-[var(--accent)]">günde</span>
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">Tüm çekimler tek lokasyonda</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
