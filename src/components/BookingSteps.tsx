import { Calendar, MessageCircle } from 'lucide-react';
import { BOOKING_PROCESS_STEPS } from '../data/studioData';
import { getWhatsAppUrl } from '../config/contact';

interface BookingStepsProps {
  onOpenBooking: () => void;
}

export default function BookingSteps({ onOpenBooking }: BookingStepsProps) {
  return (
    <section className="py-20 md:py-28 bg-[var(--bg-surface)]/70 border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
            RANDEVU SÜRECİ
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight text-balance mb-4">
            Tarihinizi{' '}
            <span className="italic text-[var(--accent)] font-normal">ayırtın</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base leading-relaxed">
            Dört sade adımda çekim gününüzü ve altın saat diliminizi adınıza kesinleştirin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {BOOKING_PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-7 border border-[var(--border-subtle)] flex flex-col"
            >
              <span className="font-editorial text-4xl italic text-[var(--accent)] mb-4 tabular-nums">
                {step.number}
              </span>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm sm:text-base transition-all duration-200 cta-glow cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" />
            <span>Randevu al</span>
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#169B48]" />
            <span>WhatsApp&apos;tan sorun</span>
          </a>
        </div>
      </div>
    </section>
  );
}
