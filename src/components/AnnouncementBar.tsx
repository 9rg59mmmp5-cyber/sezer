import { X, ArrowRight } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studioData';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
  onOpenPremiumBooking: () => void;
}

export default function AnnouncementBar({
  visible,
  onDismiss,
  onOpenPremiumBooking,
}: AnnouncementBarProps) {
  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[var(--bg-dark)] text-[#F7F4EE] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] pr-10">
        <span className="font-semibold text-white">{STUDIO_BRAND.campaignText}</span>
        <span className="text-white/40 hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="text-white/75 hidden sm:inline">{STUDIO_BRAND.campaignSubtext}</span>
        <span className="text-white/40" aria-hidden="true">
          ·
        </span>
        <button
          type="button"
          onClick={onOpenPremiumBooking}
          className="inline-flex items-center gap-1 font-semibold text-[#E8A587] hover:text-white underline underline-offset-4 decoration-[#C26D4A] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Randevu al</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Duyuru bandını kapat"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/60 hover:text-white transition-colors cursor-pointer rounded-md"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
