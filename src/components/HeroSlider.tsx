import { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Compass,
  Instagram,
} from 'lucide-react';
import { HERO_SLIDES, STUDIO_BRAND } from '../data/studioData';
import { CONTACT_INFO } from '../config/contact';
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

    const timer = window.setInterval(nextSlide, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="hero" className="pt-6 pb-20 md:pt-8 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Viewfinder Framed Rounded-3xl 6-Photo Slider */}
        <div
          className="relative w-full h-[56vh] min-h-[380px] max-h-[640px] rounded-3xl overflow-hidden bg-[var(--bg-dark)] shadow-[0_24px_60px_-20px_rgba(15,36,30,0.28)] group"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F241E]/55 via-transparent to-[#0F241E]/20" />
              </div>
            );
          })}

          {/* 4 Camera Viewfinder Corner Brackets (⌜ ⌝ ⌞ ⌟) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-5 sm:top-7 sm:left-7 w-7 h-7 sm:w-9 sm:h-9 border-t-[1.5px] border-l-[1.5px] border-white/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-5 sm:top-7 sm:right-7 w-7 h-7 sm:w-9 sm:h-9 border-t-[1.5px] border-r-[1.5px] border-white/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-5 sm:bottom-7 sm:left-7 w-7 h-7 sm:w-9 sm:h-9 border-b-[1.5px] border-l-[1.5px] border-white/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-7 h-7 sm:w-9 sm:h-9 border-b-[1.5px] border-r-[1.5px] border-white/85 z-20"
          />

          {/* Subtle Scene Caption Bottom-Left */}
          <div className="absolute bottom-9 left-9 sm:bottom-11 sm:left-12 z-20 hidden sm:block">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/80 font-medium">
              Sahne 0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </p>
            <p className="font-editorial text-xl md:text-2xl text-white font-medium tracking-wide drop-shadow">
              {currentSlide.sceneName}
            </p>
          </div>

          {/* Left / Right Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Önceki fotoğraf"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/25 hover:bg-black/50 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Sonraki fotoğraf"
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/25 hover:bg-black/50 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Horizontal Line Indicators */}
          <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${slide.sceneName} sahnesine git`}
                aria-current={idx === activeIndex}
                className="py-2 cursor-pointer group/dot"
              >
                <span
                  className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-white'
                      : 'w-5 bg-white/45 group-hover/dot:bg-white/75'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Hero Copy Block Below Slider */}
        <div className="max-w-4xl mx-auto text-center pt-12 md:pt-16">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-4">
            {STUDIO_BRAND.tagline}
          </p>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium text-[var(--text-primary)] leading-[1.06] tracking-tight text-balance mb-6">
            En özel gününüz,{' '}
            <span className="italic text-[var(--accent)] font-normal">zamansız bir hikâyeye</span>{' '}
            dönüşsün.
          </h1>

          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-9">
            Açık hava mimari avlular, dört mevsim doğal ışık alan kapalı botanik salonlar ve
            profesyonel sinematik çekim ekibi tek bir platoda.
          </p>

          {/* Two Primary Actions + Quick Instagram Link */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-6">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm sm:text-base transition-all duration-200 cta-glow cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Randevu al</span>
            </button>

            <a
              href="#galeri"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span>Platoyu gez</span>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-[#F7F4EE] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#E8A587] shrink-0" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* Quiet Trust Line (Unboxed Typography) */}
          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 mb-12">
            <span>Ad soyad ve telefon yeterli</span>
            <span aria-hidden="true" className="text-[var(--accent)]">
              ·
            </span>
            <span>Kapora ile kesinleşir</span>
            <span aria-hidden="true" className="text-[var(--accent)]">
              ·
            </span>
            <span>Ücretsiz tarih değişikliği</span>
          </p>

          {/* 3-Column Large Metric Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-7 bg-[var(--bg-surface)]/55 rounded-2xl">
            <div className="py-4 sm:py-0 px-6">
              <p className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tabular-nums">
                8.000 <span className="text-2xl italic font-normal text-[var(--accent)]">m²</span>
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5">
                Açık ve kapalı çekim alanı
              </p>
            </div>
            <div className="py-4 sm:py-0 px-6">
              <p className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tabular-nums">
                40<span className="italic font-normal text-[var(--accent)]">+</span>
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5">
                Özel mimari &amp; doğa sahnesi
              </p>
            </div>
            <div className="py-4 sm:py-0 px-6">
              <p className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-primary)]">
                1 <span className="italic font-normal text-[var(--accent)]">günde</span>
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5">
                Tüm konseptler tek lokasyonda
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
