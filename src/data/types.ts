export type PhotoCategory = 'plato' | 'dis' | 'portre';

export interface Photo {
  slug: string;
  cat: PhotoCategory;
  alt: string;
  w: number;
  h: number;
  widths: number[];
  color: string;
}
