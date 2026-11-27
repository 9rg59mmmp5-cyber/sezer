import { SHOOTING_DAY_STEPS } from '../data/studioData';

export default function ShootingDayFlow() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
            ÇEKİM GÜNÜ AKIŞI
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight text-balance">
            Çekim günü{' '}
            <span className="italic text-[var(--accent)] font-normal">nasıl geçer?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOOTING_DAY_STEPS.map((step) => (
            <div
              key={step.number}
              className="group bg-white rounded-3xl p-7 border border-[var(--border-subtle)] hover:border-[var(--accent)]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="h-[2px] w-10 bg-[var(--accent)]/40 group-hover:w-16 group-hover:bg-[var(--accent)] transition-all duration-300 mb-6" />
                <span className="block font-editorial text-6xl leading-none font-normal text-[var(--border-subtle)] group-hover:text-[var(--accent)]/35 transition-colors tabular-nums mb-5">
                  {step.number}
                </span>
                <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[var(--text-primary)] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
