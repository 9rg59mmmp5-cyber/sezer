import { Fragment } from 'react';

/** Panelde *yıldız* arasına yazılan kısımları altın italik vurguya çevirir. */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') && p.endsWith('*') ? <em key={i}>{p.slice(1, -1)}</em> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

export const plain = (text: string) => text.replace(/\*/g, '');
