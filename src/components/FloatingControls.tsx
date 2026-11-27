import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl } from '../config/contact';

interface FloatingControlsProps {
  onOpenBooking: () => void;
  onOpenContactDwell: () => void;
}

export default function FloatingControls({
  onOpenBooking,
  onOpenContactDwell,
}: FloatingControlsProps) {
  return (
    <>
      {/* Desktop Clean Minimal Bottom-Right Quick Contact Controls */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenContactDwell}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] text-xs font-semibold shadow-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span>Bize Ulaşın</span>
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp üzerinden yazın"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1fbd5b] text-black text-xs font-bold shadow-lg transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Clean Slim Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-4 py-2.5 shadow-[0_-6px_20px_rgba(15,36,30,0.06)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <button
            type="button"
            onClick={onOpenBooking}
            className="py-2.5 px-4 rounded-xl bg-[var(--bg-dark)] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Randevu al</span>
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-xl bg-[#25D366] text-black text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
