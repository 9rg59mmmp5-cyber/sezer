import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Expand, Instagram, ArrowUpRight } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_SCENES,
  type SceneCategory,
} from '../data/studioData';
import { CONTACT_INFO } from '../config/contact';
import SafeImage from './SafeImage';

export default function SceneGallery() {
  const [selectedCategory, setSelectedCategory] = useState<SceneCategory>('Tümü');
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredScenes =
    selectedCategory === 'Tümü'
      ? GALLERY_SCENES
      : GALLERY_SCENES.filter((scene) => scene.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredScenes.length) % filteredScenes.length;
    });
  }, [filteredScenes.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredScenes.length;
    });
  }, [filteredScenes.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeScene = lightboxIndex !== null ? filteredScenes[lightboxIndex] : null;

  return (
    <section id="galeri" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
              SAHNELERDEN KARELER
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-[1.1] text-balance mb-4">
              Her köşede{' '}
              <span className="italic text-[var(--accent)] font-medium">farklı bir atmosfer</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base leading-relaxed">
              Açık hava mimarisinden dört mevsim ışık alan cam seraya, göl iskelesinden akşam mum
              ışığı galerisine kadar tüm sahnelerimizi inceleyin.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Sahne kategorileri"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    setHoveredId(null);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--bg-dark)] text-[#F7F4EE] shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[#E7E0D3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fluid Focus-Lift Editorial Gallery Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          onMouseLeave={() => setHoveredId(null)}
        >
          {filteredScenes.map((scene, idx) => {
            const isHovered = hoveredId === scene.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => openLightbox(idx)}
                onMouseEnter={() => setHoveredId(scene.id)}
                onFocus={() => setHoveredId(scene.id)}
                onBlur={() => setHoveredId(null)}
                className={`photo-card-fluid group relative w-full rounded-2xl overflow-hidden bg-[var(--bg-surface)] border text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                  isHovered
                    ? 'z-20 scale-[1.035] -translate-y-1.5 border-[var(--accent)]/60 shadow-[0_28px_60px_-16px_rgba(15,36,30,0.34)]'
                    : isDimmed
                      ? 'z-0 scale-[0.985] opacity-75 border-[var(--border-subtle)]'
                      : 'z-10 scale-100 opacity-100 border-[var(--border-subtle)] shadow-[0_8px_24px_-16px_rgba(15,36,30,0.14)]'
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <SafeImage
                    src={scene.image}
                    alt={scene.title}
                    className={`photo-img-fluid w-full h-full object-cover ${
                      isHovered ? 'scale-[1.06]' : 'scale-100'
                    }`}
                  />
                </div>

                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#0F241E]/80 via-[#0F241E]/10 to-transparent transition-opacity duration-300 ${
                    isHovered ? 'opacity-95' : 'opacity-75'
                  }`}
                />

                <span
                  className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all duration-300 ${
                    isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <Expand className="w-4 h-4" />
                </span>

                <div
                  className={`absolute bottom-5 left-5 right-5 transition-transform duration-300 ${
                    isHovered ? 'translate-y-0' : 'translate-y-0.5'
                  }`}
                >
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#E8A587] font-semibold mb-1">
                    {scene.category}
                  </span>
                  <span className="block font-editorial text-xl sm:text-2xl font-medium text-white leading-tight">
                    {scene.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Official Sezer Ünlü Medya Instagram Access Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-dark)] p-2.5 flex items-center justify-center shrink-0 ring-2 ring-[var(--accent)]/40">
              <img
                src={CONTACT_INFO.logoWhite}
                alt="Sezer Ünlü Medya Resmi Logo"
                className="w-full h-auto object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                RESMİ INSTAGRAM HESABIMIZ
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Güncel düğün hikâyeleri için{' '}
                <span className="italic font-medium text-[var(--accent)]">
                  {CONTACT_INFO.instagramHandle}
                </span>
              </h3>
            </div>
          </div>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-[#F7F4EE] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-[#E8A587]" />
            <span>Instagram&apos;da İncele</span>
            <ArrowUpRight className="w-4 h-4 text-[#E8A587]" />
          </a>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeScene && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0F241E]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeScene.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Görseli kapat"
            className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Önceki sahne"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Sonraki sahne"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[76vh] rounded-2xl overflow-hidden bg-black/30 border border-white/10 flex items-center justify-center">
              <SafeImage
                src={activeScene.image}
                alt={activeScene.title}
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-5 w-full flex items-center justify-between text-white px-1">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8A587]">
                  {activeScene.category}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  {activeScene.title}
                </h3>
              </div>
              <span className="text-sm text-white/70 tabular-nums">
                {lightboxIndex + 1} / {filteredScenes.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
