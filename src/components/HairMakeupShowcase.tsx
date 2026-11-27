import { useState } from 'react';
import { Sparkles, Calendar, Check, ChevronDown, ChevronUp } from 'lucide-react';
import SafeImage from './SafeImage';

interface HairMakeupShowcaseProps {
  onOpenBooking: () => void;
}

const BEAUTY_DETAILS = [
  'Yüksek çözünürlüklü 4K kamera ve doğal gün ışığına uyumlu HD porselen makyaj',
  'Gelinlik yakası, duvak ve yüz formunuza özel kalıcı saç tasarımı',
  'Çekim boyunca tazeleme desteği ve klimalı özel gelin hazırlık süiti',
  'Güneş, rüzgâr ve uzun dış çekim saatlerine dayanıklı sabitlenen görünüm',
];

export default function HairMakeupShowcase({ onOpenBooking }: HairMakeupShowcaseProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="sac-makyaj" className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Editorial Portrait */}
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[520px] overflow-hidden group">
            <SafeImage
              src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1000&q=85"
              alt="Platoda profesyonel gelin saç ve makyaj hazırlığı"
              className="photo-img-fluid w-full h-full object-cover group-hover:scale-[1.05]"
            />
          </div>

          {/* Right: Copy & Actions */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3.5 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EK HİZMET</span>
            </p>

            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] tracking-tight mb-5 text-balance">
              Saç ve makyaj{' '}
              <span className="italic text-[var(--accent)] font-normal">platoda</span>
            </h2>

            <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-7">
              Kuaförden çekim alanına giderken trafikte yorulmayın. Kamera ışığını tanıyan
              uzman makyaj sanatçılarımız, gelinliğinize ve yüz hatlarınıza en uygun saç ve
              makyajı doğrudan platomuzdaki özel hazırlık süitinde tamamlar.
            </p>

            {showDetails && (
              <div className="mb-7 p-5 rounded-2xl bg-white border border-[var(--border-subtle)] space-y-2.5">
                {BEAUTY_DETAILS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#FAF8F4] text-[var(--text-primary)] border border-[var(--border-subtle)] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showDetails ? 'Detayları gizle' : 'Detayları gör'}</span>
                {showDetails ? (
                  <ChevronUp className="w-4 h-4 text-[var(--accent)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--accent)]" />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-all duration-200 cta-glow cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Randevu al</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
