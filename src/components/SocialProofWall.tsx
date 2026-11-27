import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import {
  WALL_ROW_1,
  WALL_ROW_2,
  WALL_ROW_3,
  COUPLE_AVATARS,
} from '../data/studioData';
import SafeImage from './SafeImage';

export default function SocialProofWall() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [yearsCount, setYearsCount] = useState(0);
  const [couplesCount, setCouplesCount] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setYearsCount(14);
      setCouplesCount(90000);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    if (yearsCount === 14 && couplesCount === 90000) return;

    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setYearsCount(Math.round(eased * 14));
      setCouplesCount(Math.round(eased * 90000));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated, yearsCount, couplesCount]);

  const formattedCouples = couplesCount.toLocaleString('tr-TR');

  return (
    <section
      id="hakkimizda"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--bg-dark)] text-[#F7F4EE] py-24 md:py-32 photo-wall-group"
    >
      {/* Background: Tilted (-10deg) 3-Row Infinite Marquee Photo Wall */}
      <div
        className="absolute -inset-y-24 -left-12 -right-24 z-0 flex flex-col justify-center gap-4 select-none"
        style={{ transform: 'rotate(-10deg)' }}
        aria-hidden="true"
      >
        {/* Row 1 -> Left */}
        <div className="flex w-max gap-4 marquee-track animate-marquee-left-slow">
          {[...WALL_ROW_1, ...WALL_ROW_1].map((img, i) => (
            <div
              key={`r1-${i}`}
              className="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-300 shadow-xl shrink-0 border border-white/10"
            >
              <SafeImage src={img} alt="Çekim karesi" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Row 2 -> Right */}
        <div className="flex w-max gap-4 marquee-track animate-marquee-right-slow">
          {[...WALL_ROW_2, ...WALL_ROW_2].map((img, i) => (
            <div
              key={`r2-${i}`}
              className="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden opacity-65 hover:opacity-100 hover:scale-105 transition-all duration-300 shadow-xl shrink-0 border border-white/10"
            >
              <SafeImage src={img} alt="Çekim karesi" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Row 3 -> Left (slower) */}
        <div className="flex w-max gap-4 marquee-track animate-marquee-left-slower">
          {[...WALL_ROW_3, ...WALL_ROW_3].map((img, i) => (
            <div
              key={`r3-${i}`}
              className="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-300 shadow-xl shrink-0 border border-white/10"
            >
              <SafeImage src={img} alt="Çekim karesi" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Left-to-Right Deep Emerald Gradient Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, #0F241E 28%, rgba(15, 36, 30, 0.86) 55%, rgba(15, 36, 30, 0.30) 100%)',
        }}
      />

      {/* Left Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          {/* 5 Stars + Google Reviews */}
          <div className="flex items-center gap-2.5 text-sm mb-6">
            <div className="flex items-center gap-0.5 text-[#E8A587]" aria-label="5 üzerinden 4,9 yıldız">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#E8A587] text-[#E8A587]" />
              ))}
            </div>
            <span className="font-bold text-white tabular-nums">4,9</span>
            <span className="text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="text-white/80 tabular-nums">3.128 Google yorumu</span>
          </div>

          {/* 6 Overlapping Circular Avatars + Label */}
          <div className="flex flex-wrap items-center gap-4 mb-7">
            <div className="flex -space-x-3">
              {COUPLE_AVATARS.map((avatar, idx) => (
                <div
                  key={idx}
                  className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#0F241E] ring-1 ring-white/25 bg-[#18352D]"
                >
                  <SafeImage
                    src={avatar}
                    alt={`Çift ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8A587]">
              YÜZLERCE ÇİFTİN VE INFLUENCER&apos;IN TERCİHİ
            </p>
          </div>

          {/* Powerful 2-Line Display Headline */}
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.06] tracking-tight mb-10 text-balance">
            Türkiye&apos;nin En Çok Tercih Edilen
            <br />
            <span className="italic font-normal text-[#E8A587]">Düğün Fotoğrafçısı</span>
          </h2>

          {/* 3-Column Count-Up KPI Strip */}
          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-6 border-t border-white/15">
            <div>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight tabular-nums">
                {yearsCount} yıl
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-snug">
                düğün fotoğrafı tecrübesi
              </p>
            </div>

            <div>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight tabular-nums">
                {formattedCouples}+
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-snug">
                çiftin düğün hikâyesi
              </p>
            </div>

            <div>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Yüzlerce
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-snug">
                influencer çekimi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
