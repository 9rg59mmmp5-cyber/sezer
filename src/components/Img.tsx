import { useState, type CSSProperties } from 'react';
import type { Photo } from '../data/types';

export const srcFor = (p: Photo, w: number) => `/photos/${p.slug}-${w}.webp`;
export const srcSetFor = (p: Photo) => p.widths.map((w) => `${srcFor(p, w)} ${w}w`).join(', ');
export const largest = (p: Photo) => srcFor(p, p.widths[p.widths.length - 1]);

interface ImgProps {
  photo: Photo;
  sizes: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}

/** Duyarlı (srcset) görsel: ekran genişliğine göre doğru çözünürlüğü yükler, yüklenene kadar baskın renk gösterir. */
export default function Img({ photo, sizes, className = '', eager, style }: ImgProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={srcFor(photo, photo.widths[Math.min(1, photo.widths.length - 1)])}
      srcSet={srcSetFor(photo)}
      sizes={sizes}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      onLoad={() => setLoaded(true)}
      ref={(el) => {
        if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true);
      }}
      className={`img ${loaded ? 'is-loaded' : ''} ${className}`}
      style={{ backgroundColor: photo.color, ...style }}
      draggable={false}
    />
  );
}
