export interface Photo {
  slug: string;
  /** Arama motorları ve ekran okuyucular için açıklama — sitede görünmez */
  alt: string;
  w: number;
  h: number;
  widths: number[];
  color: string;
  /** Dosya uzantısı (varsayılan webp) */
  ext?: 'webp' | 'jpg';
}
