import { Check, Calendar, Sparkles } from 'lucide-react';
import { STUDIO_PACKAGES, type StudioPackage } from '../data/studioData';

interface PackagesSectionProps {
  onSelectPackage: (pkgId: StudioPackage['id']) => void;
}

export default function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="paketler"
      className="py-20 md:py-28 bg-[var(--bg-surface)]/70 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
            ÇEKİM PAKETLERİ
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight text-balance mb-4">
            İhtiyacınıza uygun{' '}
            <span className="italic text-[var(--accent)] font-normal">şeffaf paketler</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base leading-relaxed">
            Sürpriz ek ücretler yok. Web sitesinden alınan Premium Paket randevularında{' '}
            <strong className="text-[var(--text-primary)] font-semibold">%10 indirim</strong> anında
            uygulanır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {STUDIO_PACKAGES.map((pkg) => {
            const isHighlighted = Boolean(pkg.highlighted);
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 ${
                  isHighlighted
                    ? 'bg-[var(--bg-dark)] text-[#F7F4EE] shadow-[0_24px_60px_-20px_rgba(15,36,30,0.45)] ring-1 ring-[var(--accent)]/60'
                    : 'bg-white text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                        isHighlighted ? 'text-[#E8A587]' : 'text-[var(--accent)]'
                      }`}
                    >
                      {pkg.duration}
                    </span>
                    {pkg.discountLabel && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8A587]">
                        <Sparkles className="w-3.5 h-3.5" />
                        {pkg.discountLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-3xl font-medium leading-tight mb-1.5">
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm mb-6 ${
                      isHighlighted ? 'text-white/70' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  {/* Pricing */}
                  <div
                    className={`pb-6 mb-6 border-b ${
                      isHighlighted ? 'border-white/15' : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {pkg.discountedPrice ? (
                      <div className="flex items-baseline gap-3">
                        <span className="font-editorial text-4xl sm:text-5xl font-semibold text-white tabular-nums">
                          {pkg.discountedPrice.toLocaleString('tr-TR')} ₺
                        </span>
                        <span className="text-base line-through text-white/45 tabular-nums">
                          {pkg.originalPrice.toLocaleString('tr-TR')} ₺
                        </span>
                      </div>
                    ) : (
                      <span className="font-editorial text-4xl sm:text-5xl font-semibold tabular-nums">
                        {pkg.originalPrice.toLocaleString('tr-TR')} ₺
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3.5 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isHighlighted ? 'text-[#E8A587]' : 'text-[var(--accent)]'
                          }`}
                        />
                        <span className={isHighlighted ? 'text-white/85' : 'text-[var(--text-secondary)]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                    isHighlighted
                      ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white cta-glow'
                      : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-dark)] text-[var(--text-primary)] hover:text-[#F7F4EE]'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>
                    {isHighlighted ? 'Premium paketle randevu al' : 'Bu paketle randevu al'}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
