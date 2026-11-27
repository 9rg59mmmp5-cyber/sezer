import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';
import { getWhatsAppUrl } from '../config/contact';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="sss" className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
              SIK SORULANLAR
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight text-balance">
              Aklınızdaki{' '}
              <span className="italic text-[var(--accent)] font-normal">tüm sorular</span>
            </h2>
          </div>

          <a
            href={getWhatsAppUrl('Merhaba Sezer Ünlü Medya, çekim süreci hakkında bir sorum var.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp&apos;tan hızlı soru sor</span>
          </a>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-white rotate-180'
                        : 'bg-white text-[var(--text-secondary)]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed pr-10">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            Başka bir sorunuz mu var?{' '}
            <a
              href={getWhatsAppUrl('Merhaba Sezer Ünlü Medya, detaylı bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              WhatsApp hattımızdan hemen yazın
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
