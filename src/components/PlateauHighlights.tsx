import { Sun, Umbrella, CarFront, ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';

interface PlateauHighlightsProps {
  onOpenBooking: () => void;
}

const ADVANTAGES = [
  {
    icon: Sun,
    title: 'Işığa göre planlanan çekim akışı',
    description:
      'Günün her saatinde güneşin açısına en uygun sahneden başlar, altın saatte dış mekân zirvesiyle günü tamamlarız.',
  },
  {
    icon: Umbrella,
    title: 'Yağışta kapalı salon veya ücretsiz erteleme',
    description:
      'Hava durumu sürprizlerine karşı yüksek tavanlı cam sera ve klasik salonlarımız hazır; isterseniz tarihinizi ücretsiz değiştirirsiniz.',
  },
  {
    icon: CarFront,
    title: 'Özel giyinme odası ve geniş otopark',
    description:
      'Kişisel klimalı hazırlık süitleri, misafir dinlenme alanı ve platomuzun hemen girişinde ücretsiz otopark konforu.',
  },
];

export default function PlateauHighlights({ onOpenBooking }: PlateauHighlightsProps) {
  return (
    <section id="plato" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Two Staggered Vertical Editorial Photo Cards */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
              <div className="col-span-7 pt-0 sm:pt-4">
                <div className="photo-card-fluid group relative z-10 hover:z-30 aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_50px_-20px_rgba(15,36,30,0.22)] hover:shadow-[0_32px_64px_-18px_rgba(15,36,30,0.36)] hover:scale-[1.035] hover:-translate-y-1.5 border border-[var(--border-subtle)] hover:border-[var(--accent)]/60">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85"
                    alt="Doğal ışık alan kapalı botanik çekim salonu"
                    className="photo-img-fluid w-full h-full object-cover group-hover:scale-[1.06]"
                  />
                </div>
              </div>
              <div className="col-span-5 pt-12 sm:pt-20">
                <div className="photo-card-fluid group relative z-10 hover:z-30 aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_50px_-20px_rgba(15,36,30,0.26)] hover:shadow-[0_32px_64px_-18px_rgba(15,36,30,0.38)] hover:scale-[1.04] hover:-translate-y-1.5 border border-[var(--border-subtle)] hover:border-[var(--accent)]/60">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85"
                    alt="Açık hava taş avlu düğün çekimi"
                    className="photo-img-fluid w-full h-full object-cover group-hover:scale-[1.06]"
                  />
                </div>
                <p className="mt-4 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Tüm sahneler yürüme mesafesinde; şehir içinde trafikte zaman kaybetmeden günün tadını çıkarın.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & 3 Advantages */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5">
              PLATO DENEYİMİ
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight text-balance mb-5">
              Çekim alanı hazır,{' '}
              <span className="italic text-[var(--accent)] font-normal">ışık planlı.</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-9">
              Sezer Ünlü Medya platosunda her köşe fotoğrafçılarımız tarafından ışık yönüne göre
              tasarlandı. Kalabalık kamusal alanlarda sıra beklemeden, tamamen size ayrılmış sakin
              bir atmosferde çekim yaparsınız.
            </p>

            <div className="space-y-6 mb-10">
              {ADVANTAGES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent)] shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-[#F7F4EE] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Çekim gününüzü planlayın</span>
              <ArrowRight className="w-4 h-4 text-[#E8A587]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
