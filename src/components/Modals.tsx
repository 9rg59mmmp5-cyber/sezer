import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  Phone,
  CheckCircle2,
  Calendar,
  Clock,
  Sun,
  Check,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Instagram,
  MapPin,
  Navigation,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import {
  STUDIO_BRAND,
  STUDIO_PACKAGES,
  type StudioPackage,
} from '../data/studioData';
import {
  CONTACT_INFO,
  getWhatsAppUrl,
  getGoogleMapsUrl,
  getAppleMapsUrl,
} from '../config/contact';
import type { LegalDocType } from './Footer';

function formatTurkishPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '';
  let d = digits;
  if (!d.startsWith('0') && d.startsWith('5')) {
    d = `0${d}`.slice(0, 11);
  }
  const p1 = d.slice(0, 4);
  const p2 = d.slice(4, 7);
  const p3 = d.slice(7, 9);
  const p4 = d.slice(9, 11);
  return [p1, p2, p3, p4].filter(Boolean).join(' ');
}

function getEstimatedGoldenHour(dateStr: string): string {
  if (!dateStr) return '17:45 – 19:00';
  const month = new Date(dateStr).getMonth() + 1;
  if (month >= 5 && month <= 8) return '18:30 – 19:50';
  if (month === 4 || month === 9) return '17:45 – 19:00';
  if (month === 3 || month === 10) return '17:00 – 18:10';
  return '16:15 – 17:20';
}

/* ============================================================================
   1. Karşılama Kampanya Popup'ı (Double Inner Border + Intersecting ×)
   ============================================================================ */
interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPremium: () => void;
}

export function WelcomeModal({ open, onClose, onSelectPremium }: WelcomeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F241E]/65 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Premium paket kampanyası"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[500px] bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Outer Double Frame */}
        <div className="relative rounded-[20px] border border-[var(--accent)]/40 p-[4px]">
          {/* Circular × button intersecting top-right frame */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Kampanya penceresini kapat"
            className="absolute -top-3.5 -right-3.5 z-10 w-9 h-9 rounded-full bg-white border border-[var(--accent)]/60 text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Inner Double Frame */}
          <div className="rounded-[16px] border border-[var(--accent)]/25 px-6 sm:px-10 py-10 sm:py-12 text-center">
            <span
              className="inline-block text-[var(--accent)] text-xl leading-none mb-3"
              aria-hidden="true"
            >
              ✦
            </span>

            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--text-secondary)] mb-3">
              {STUDIO_BRAND.fullName}
            </p>

            <h2 className="font-editorial text-3xl sm:text-[42px] font-medium text-[var(--text-primary)] leading-[1.1] mb-5">
              Premium pakete özel{' '}
              <span className="italic text-[var(--accent)] font-normal">%10 indirim</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed mb-2.5">
              Web sitemizden alacağınız randevularda Premium paketimizde (Full Çekim Paketi) %10
              indirim fırsatını kaçırmayın.
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]/85 leading-relaxed mb-8">
              İndirim yalnızca Premium pakette geçerlidir; diğer paketlerde uygulanmaz.
            </p>

            <div className="flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={onSelectPremium}
                className="px-8 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm sm:text-[15px] transition-all duration-200 cta-glow cursor-pointer whitespace-nowrap"
              >
                Premium paketle randevu al
              </button>

              <button
                type="button"
                onClick={onClose}
                className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. "Sizi Arayalım" Geri Arama Modalı
   ============================================================================ */
interface CallbackModalProps {
  open: boolean;
  onClose: () => void;
  onOpenKvkk: () => void;
}

export function CallbackModal({ open, onClose, onOpenKvkk }: CallbackModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası girin.');
      return;
    }
    if (!kvkkAccepted) {
      setErrorMsg('Devam etmek için KVKK aydınlatma onayını işaretleyin.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F241E]/65 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sizi arayalım"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[440px] bg-white rounded-3xl p-7 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Pencereyi kapat"
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              SİZİ ARAYALIM
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--text-primary)] leading-[1.12] mb-3">
              Numaranızı bırakın,{' '}
              <span className="italic text-[var(--accent)] font-normal">biz arayalım</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              Çekim, paket ve tarih için aklınızdaki her şeyi telefonda birlikte netleştirelim.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="cb-name"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Adınız{' '}
                  <span className="font-normal text-[var(--text-secondary)]">(isteğe bağlı)</span>
                </label>
                <input
                  id="cb-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--text-primary)] text-sm placeholder:text-[var(--text-secondary)]/55 focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="cb-phone"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Cep telefonu
                </label>
                <input
                  id="cb-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(formatTurkishPhone(e.target.value))}
                  placeholder="05xx xxx xx xx"
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--text-primary)] text-sm tabular-nums placeholder:text-[var(--text-secondary)]/55 focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                />
              </div>

              <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={kvkkAccepted}
                  onChange={(e) => setKvkkAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[var(--border-subtle)] accent-[var(--accent)] cursor-pointer"
                />
                <span className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Randevu bilgisi için aranmayı kabul ediyorum (
                  <button
                    type="button"
                    onClick={onOpenKvkk}
                    className="text-[var(--accent)] font-semibold underline underline-offset-2 hover:text-[var(--accent-hover)] cursor-pointer"
                  >
                    KVKK
                  </button>
                  ).
                </span>
              </label>

              {errorMsg && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl terracotta-sheen text-white font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-all cta-glow cursor-pointer mt-2"
              >
                <Phone className="w-4 h-4" />
                <span>Beni arayın</span>
              </button>
            </form>

            <div className="text-center mt-5">
              <a
                href={getWhatsAppUrl('Merhaba Sezer Ünlü Medya, telefonla görüşmek ve bilgi almak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
              >
                ya da WhatsApp&apos;tan yazın
              </a>
            </div>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-[#169B48]/12 text-[#169B48] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              TALEP ALINDI
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--text-primary)] mb-3">
              Numaranız <span className="italic text-[var(--accent)]">alındı</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-7">
              {name ? `Teşekkürler ${name}. ` : 'Teşekkür ederiz. '}
              Ekibimiz çalışma saatleri içinde <strong className="text-[var(--text-primary)] tabular-nums">{phone}</strong> numarasından en kısa sürede sizi arayacaktır.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={getWhatsAppUrl(
                  `Merhaba Sezer Ünlü Medya, geri arama talebi bıraktım.${name ? ` Adım: ${name}.` : ''} Numaram: ${phone}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1fbd5b] text-black font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hemen WhatsApp&apos;tan devam et</span>
              </a>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 px-4 rounded-xl bg-[var(--bg-surface)] hover:bg-[#E6DFD3] text-[var(--text-primary)] font-semibold text-sm cursor-pointer transition-colors"
              >
                Sayfaya dön
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   3. 3 Adımlı Etkileşimli Randevu Modalı (Tarih/Altın Saat -> Paket -> Onay)
   ============================================================================ */
interface BookingModalProps {
  open: boolean;
  initialPackageId?: StudioPackage['id'];
  onClose: () => void;
}

const TIME_SLOTS = [
  { id: '09:30', label: '09:30', desc: 'Yumuşak sabah ışığı' },
  { id: '13:00', label: '13:00', desc: 'Kapalı salon + gölge avlu' },
  { id: '16:30', label: '16:30', desc: 'Altın saat & gün batımı' },
];

export function BookingModal({
  open,
  initialPackageId = 'premium',
  onClose,
}: BookingModalProps) {
  const tomorrow = new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [date, setDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState('16:30');
  const [selectedPkgId, setSelectedPkgId] = useState<StudioPackage['id']>(initialPackageId);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (open) {
      setSelectedPkgId(initialPackageId);
      setStep(1);
      setConfirmed(false);
      setErrorMsg('');
    }
  }, [open, initialPackageId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedPkg =
    STUDIO_PACKAGES.find((p) => p.id === selectedPkgId) || STUDIO_PACKAGES[1];
  const goldenHour = getEstimatedGoldenHour(date);
  const finalPrice = selectedPkg.discountedPrice ?? selectedPkg.originalPrice;

  const formattedDate = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Lütfen ad soyad bilginizi girin.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Lütfen geçerli bir telefon numarası girin.');
      return;
    }
    setErrorMsg('');
    setConfirmed(true);
  };

  const whatsappConfirmHref = getWhatsAppUrl(
    [
      'Merhaba Sezer Ünlü Medya, web sitesi üzerinden ön randevu oluşturdum:',
      `Ad Soyad: ${fullName}`,
      `Telefon: ${phone}`,
      `Tarih & Saat: ${formattedDate} · ${timeSlot}`,
      `Paket: ${selectedPkg.name} (${finalPrice.toLocaleString('tr-TR')} ₺${
        selectedPkg.discountedPrice ? ' - %10 Web İndirimli' : ''
      })`,
      notes.trim() ? `Not: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F241E]/65 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Randevu oluştur"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[580px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Randevu penceresini kapat"
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmed ? (
          <>
            {/* Header + Step Indicator */}
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
              RANDEVU SİHİRBAZI · ADIM {step} / 3
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--text-primary)] leading-tight mb-5">
              {step === 1 && (
                <>
                  Tarih ve <span className="italic text-[var(--accent)]">saatinizi</span> seçin
                </>
              )}
              {step === 2 && (
                <>
                  Çekim <span className="italic text-[var(--accent)]">paketinizi</span> belirleyin
                </>
              )}
              {step === 3 && (
                <>
                  İletişim <span className="italic text-[var(--accent)]">onayı</span>
                </>
              )}
            </h2>

            {/* Step Progress Bars */}
            <div className="grid grid-cols-3 gap-2 mb-7">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-colors ${
                    s <= step ? 'bg-[var(--accent)]' : 'bg-[var(--border-subtle)]'
                  }`}
                />
              ))}
            </div>

            {/* STEP 1: Date + Time + Golden Hour */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="bk-date"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-2"
                  >
                    Çekim Tarihi
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[var(--accent)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="bk-date"
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                    />
                  </div>
                </div>

                {/* Estimated Golden Hour Info */}
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[var(--accent)] shrink-0">
                      <Sun className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        Seçilen Gün İçin Tahmini Altın Saat
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {formattedDate || 'Seçtiğiniz tarih'} · En sıcak gün batımı ışığı
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm text-[var(--accent)] tabular-nums whitespace-nowrap">
                    {goldenHour}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)] mb-2.5">
                    Çekim Saati Dilimi
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setTimeSlot(slot.id)}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)]/8 ring-1 ring-[var(--accent)]'
                              : 'border-[var(--border-subtle)] hover:border-[var(--accent)]/50 bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)] tabular-nums mb-0.5">
                            <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                            <span>{slot.label}</span>
                          </div>
                          <p className="text-[11px] text-[var(--text-secondary)]">{slot.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-all cta-glow cursor-pointer"
                  >
                    <span>Paket seçimine geç</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Package Selection with Auto %10 Web Discount */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-3">
                  {STUDIO_PACKAGES.map((pkg) => {
                    const active = selectedPkgId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--bg-canvas)] ring-1 ring-[var(--accent)]'
                            : 'border-[var(--border-subtle)] hover:border-[var(--accent)]/50 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
                                {pkg.name}
                              </span>
                              {pkg.discountLabel && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent)]">
                                  <Sparkles className="w-3 h-3" />
                                  {pkg.discountLabel}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                              {pkg.duration} · {pkg.subtitle}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            {pkg.discountedPrice ? (
                              <>
                                <span className="block text-xs line-through text-[var(--text-secondary)]/70 tabular-nums">
                                  {pkg.originalPrice.toLocaleString('tr-TR')} ₺
                                </span>
                                <span className="block text-lg font-bold text-[var(--accent)] tabular-nums">
                                  {pkg.discountedPrice.toLocaleString('tr-TR')} ₺
                                </span>
                              </>
                            ) : (
                              <span className="block text-lg font-bold text-[var(--text-primary)] tabular-nums">
                                {pkg.originalPrice.toLocaleString('tr-TR')} ₺
                              </span>
                            )}
                          </div>
                        </div>

                        {active && (
                          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {pkg.features.slice(0, 4).map((f) => (
                              <span
                                key={f}
                                className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5"
                              >
                                <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-all cta-glow cursor-pointer"
                  >
                    <span>İletişim bilgilerine geç</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Name + Phone Confirmation */}
            {step === 3 && (
              <form onSubmit={handleConfirm} className="space-y-4">
                {/* Summary Bar */}
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-bold text-[var(--text-primary)] text-sm">
                      {selectedPkg.name}
                    </p>
                    <p className="text-[var(--text-secondary)] mt-0.5">
                      {formattedDate} · Saat {timeSlot} (Altın saat: {goldenHour})
                    </p>
                  </div>
                  <div className="text-right">
                    {selectedPkg.discountedPrice && (
                      <span className="block text-[11px] line-through text-[var(--text-secondary)] tabular-nums">
                        {selectedPkg.originalPrice.toLocaleString('tr-TR')} ₺
                      </span>
                    )}
                    <span className="text-base font-bold text-[var(--accent)] tabular-nums">
                      {finalPrice.toLocaleString('tr-TR')} ₺
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="bk-name"
                      className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      Adınız Soyadınız
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Örn: Zeynep & Emre"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-phone"
                      className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      Cep Telefonunuz
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatTurkishPhone(e.target.value))}
                      placeholder="05xx xxx xx xx"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] tabular-nums focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bk-notes"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    Eklemek istediğiniz not{' '}
                    <span className="font-normal text-[var(--text-secondary)]">(isteğe bağlı)</span>
                  </label>
                  <input
                    id="bk-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Saç & makyaj talebi veya özel konsept notu..."
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-all cta-glow cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Ön randevuyu onayla</span>
                  </button>
                </div>
              </form>
            )}
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#169B48]/12 text-[#169B48] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
              ÖN RANDEVU OLUŞTURULDU
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--text-primary)] mb-3">
              Sizi bekliyoruz, <span className="italic text-[var(--accent)]">{fullName}</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed mb-6">
              <strong>{formattedDate}</strong> · Saat <strong>{timeSlot}</strong> için{' '}
              <strong>{selectedPkg.name}</strong> ({finalPrice.toLocaleString('tr-TR')} ₺) ön
              talebiniz alındı. Kapora onayı ve kesinleştirme için dilerseniz tek tıkla WhatsApp&apos;tan
              iletebilirsiniz.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappConfirmHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1fbd5b] text-black font-bold text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ile Onayı Gönder</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] hover:bg-[#E6DFD3] text-[var(--text-primary)] font-semibold text-sm cursor-pointer transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   4. Bilgilendirme / Sözleşme Modalı (KVKK, Ön Bilgilendirme, vb.)
   ============================================================================ */
interface LegalModalProps {
  doc: LegalDocType | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<LegalDocType, { title: string; body: string[] }> = {
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    body: [
      `${STUDIO_BRAND.fullName} olarak kişisel verilerinizin güvenliğine önem veriyoruz. Randevu ve geri arama formlarında paylaştığınız ad soyad ve telefon numarası bilgileri yalnızca çekim planlaması, fiyat bilgilendirmesi ve müşteri iletişimi amacıyla işlenmektedir.`,
      `Verileriniz üçüncü taraflarla ticari amaçla paylaşılmaz. 6698 sayılı KVKK kapsamındaki tüm talepleriniz için ${CONTACT_INFO.phoneDisplay} numaralı hattımızdan veya ${STUDIO_BRAND.email} adresinden bize ulaşabilirsiniz.`,
    ],
  },
  'on-bilgilendirme': {
    title: 'Ön Bilgilendirme Formu',
    body: [
      `Hizmet Sağlayıcı: ${STUDIO_BRAND.fullName} — Adres: ${CONTACT_INFO.addressFull} — Telefon: ${CONTACT_INFO.phoneDisplay}.`,
      'Web sitesi üzerinden oluşturulan ön randevular, seçilen paket ve tarih bilgisi doğrultusunda kapora ödemesinin tamamlanması ile kesinleşir. Premium pakette belirtilen %10 indirim yalnızca web randevuları için geçerlidir.',
    ],
  },
  'mesafeli-satis': {
    title: 'Mesafeli Hizmet Sözleşmesi',
    body: [
      'İşbu sözleşme, çiftlerin çekim platosu ve fotoğraf/video prodüksiyon hizmetlerinden yararlanma şartlarını, çekim süresini, albüm ve dijital teslim kapsamını düzenler.',
      'Randevu kesinleştirme sonrası paket fiyatı sabitlenir; belirtilen tarih ve saat aralığında plato sahneleri ve çekim ekibi alıcı adına tahsis edilir.',
    ],
  },
  'iptal-iade': {
    title: 'İptal, İade ve Tarih Değişikliği Politikası',
    body: [
      'Çekim tarihinizden en geç 5 gün önce bildirim yapmanız hâlinde müsaitlik durumuna göre ücretsiz tarih değişikliği hakkınız bulunmaktadır.',
      'Olumsuz hava koşullarında çekim kapalı botanik ve klasik salonlarda kesintisiz sürdürülebilir ya da ücretsiz olarak uygun bir tarihe ertelenebilir.',
    ],
  },
};

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;
  const content = LEGAL_CONTENT[doc];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F241E]/65 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-7 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
          YASAL BİLGİLENDİRME
        </p>
        <h3 className="font-editorial text-3xl font-medium text-[var(--text-primary)] mb-4">
          {content.title}
        </h3>
        <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
          {content.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-white text-sm font-semibold cursor-pointer transition-colors"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   5. Sitede Vakit Geçirince Açılan "Bize Ulaşın" Modalı
      (WhatsApp Mesaj, Instagram DM ve Adres + Harita Ulaşım Kartı)
   ============================================================================ */
interface ContactDwellModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactDwellModal({ open, onClose }: ContactDwellModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F241E]/65 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Bize ulaşın"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[490px] bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[var(--border-subtle)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Bize ulaşın ekranını kapat"
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand & Editorial Heading */}
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
            BİZE ULAŞIN · {STUDIO_BRAND.fullName.toUpperCase()}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--text-primary)] leading-[1.1] mb-2.5">
            Aklınızda bir soru mu var?{' '}
            <span className="italic text-[var(--accent)] font-normal">Hemen ulaşın.</span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Çekim tarihleri, fiyatlar veya stüdyo ziyareti için size en kolay kanaldan hemen yazabilirsiniz.
          </p>
        </div>

        {/* Direct Messaging Channels: WhatsApp + Instagram DM */}
        <div className="space-y-3 mb-5">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#25D366] hover:bg-[#1fbd5b] text-black transition-all shadow-sm"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-black/12 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-black" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-bold leading-tight">
                  WhatsApp&apos;tan Direkt Mesaj At
                </span>
                <span className="block text-xs text-black/75 mt-0.5 tabular-nums">
                  {CONTACT_INFO.phoneDisplay} · Hazır mesajla açılır
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={CONTACT_INFO.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 text-white transition-all shadow-sm"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-bold leading-tight">
                  Instagram DM Gönder
                </span>
                <span className="block text-xs text-white/85 mt-0.5">
                  {CONTACT_INFO.instagramHandle} · Doğrudan sohbet başlat
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Address & Quick Map Navigation Card */}
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 mb-5">
          <div className="flex items-start gap-3 mb-3.5">
            <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
            <div>
              <p className="text-xs font-bold text-[var(--text-primary)] mb-0.5">
                Stüdyo Adresimiz · {STUDIO_BRAND.city}
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {CONTACT_INFO.addressFull}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <a
              href={getGoogleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-white hover:border-[var(--accent)] border border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <span>Google Maps</span>
            </a>

            <a
              href={getAppleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-white hover:border-[var(--accent)] border border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <span>iOS Harita</span>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[var(--bg-dark)] hover:bg-[var(--bg-dark-elevated)] text-[11px] font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8A587] shrink-0" />
              <span>Hemen Ara</span>
            </a>
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
          >
            Şimdi değil, incelemeye devam et
          </button>
        </div>
      </div>
    </div>
  );
}
