import { useEffect, useRef, useState } from 'react';

/** Açık modal sayısına göre sayfa kaydırmasını kilitler (iç içe modallarda güvenli). */
let lockCount = 0;
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lockCount += 1;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.classList.add('no-scroll');
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : '';
    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        document.documentElement.classList.remove('no-scroll');
        document.body.style.paddingRight = '';
      }
    };
  }, [active]);
}

export function useEscape(active: boolean, onEscape: () => void) {
  const ref = useRef(onEscape);
  ref.current = onEscape;
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && ref.current();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [active]);
}

export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, [threshold]);
  return scrolled;
}

/** Görünüme giren öğelere 'is-visible' sınıfı ekler (yumuşak giriş animasyonu). */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
}
