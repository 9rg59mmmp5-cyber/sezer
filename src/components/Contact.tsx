import { useState, type FormEvent } from 'react';
import { CONTACT, CONTENT, MAPS, NAV_APPS, nativeNavUrl, whatsappUrl } from '../data/site';
import { CheckIcon, CopyIcon, InstagramIcon, NavIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';
import Rich from './Rich';

const TYPES = ['Düğün', 'Nişan / Söz', 'Plato çekimi', 'Dış çekim', 'Diğer'];

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '').slice(0, 10);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return parts.length ? `0${parts.join(' ')}` : '';
}

/** Modal içinde kullanılan kısa iletişim düğmeleri */
export function ContactActions({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  return (
    <div className={`actions ${compact ? 'actions--compact' : ''}`}>
      <a className="action action--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={22} />
        <span>
          <strong>WhatsApp</strong>
          <small className="tabular">{CONTACT.whatsappDisplay}</small>
        </span>
      </a>
      <a className="action action--phone" href={CONTACT.phoneHref}>
        <PhoneIcon size={22} />
        <span>
          <strong>Hemen arayın</strong>
          <small className="tabular">{CONTACT.phoneDisplay}</small>
        </span>
      </a>
      <a className="action action--insta" href={CONTACT.instagramDmUrl} target="_blank" rel="noopener noreferrer">
        <InstagramIcon size={22} />
        <span>
          <strong>Instagram</strong>
          <small>{CONTACT.instagramHandle}</small>
        </span>
      </a>
      <a className="action action--map" href="#yol-tarifi" onClick={onNavigate}>
        <NavIcon size={22} />
        <span>
          <strong>Konum</strong>
          <small>Yol tarifi</small>
        </span>
      </a>
    </div>
  );
}

function InquiryForm() {
  const t = CONTENT.contactSection;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState(TYPES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toISOString().slice(0, 10);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError('Lütfen adınızı yazın.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Lütfen geçerli bir telefon numarası yazın.');
    setError('');
    const tarih = date
      ? new Date(date + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Henüz belli değil';
    const msg = [
      'Merhaba Sezer Ünlü Medya, web sitenizden yazıyorum.',
      '',
      `• Ad soyad: ${name.trim()}`,
      `• Telefon: ${phone}`,
      `• Çekim türü: ${type}`,
      `• Tarih: ${tarih}`,
      ...(note.trim() ? [`• Not: ${note.trim()}`] : []),
      '',
      'Müsaitlik ve fiyat bilgisi alabilir miyim?',
    ].join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener');
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3 className="form__title">{t.formTitle}</h3>
      <p className="form__hint">{t.formText}</p>
      <div className="form__grid">
        <label>
          <span>Ad soyad</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Adınız" required />
        </label>
        <label>
          <span>Telefon</span>
          <input
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            inputMode="tel"
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            required
          />
        </label>
        <label>
          <span>Çekim türü</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Tarih (biliyorsanız)</span>
          <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="form__full">
          <span>Notunuz (isteğe bağlı)</span>
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Mekân, saat, istekleriniz…" />
        </label>
      </div>
      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn--whatsapp btn--lg btn--block">
        <WhatsAppIcon size={18} /> WhatsApp ile gönder
      </button>
      <p className="form__privacy">Bilgileriniz sitede saklanmaz; yalnızca WhatsApp mesajınıza eklenir.</p>
    </form>
  );
}

function CopyAddress() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.addressFull);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = CONTACT.addressFull;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" className="crow__btn" onClick={copy} aria-live="polite">
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      {copied ? 'Kopyalandı' : 'Kopyala'}
    </button>
  );
}

export default function Contact() {
  const t = CONTENT.contactSection;
  return (
    <section id="iletisim" className="section contact">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            <Rich text={t.title} />
          </h2>
          <p className="section-lead">{t.text}</p>
        </div>

        <div className="contact__grid" id="yol-tarifi">
          <div className="ccard reveal">
            <div className="crow">
              <span className="crow__icon">
                <PhoneIcon size={20} />
              </span>
              <span className="crow__body">
                <small>Telefon</small>
                <a href={CONTACT.phoneHref} className="crow__value tabular">
                  {CONTACT.phoneDisplay}
                </a>
              </span>
              <a href={CONTACT.phoneHref} className="crow__btn crow__btn--dark">
                Ara
              </a>
            </div>
            <div className="crow">
              <span className="crow__icon crow__icon--wa">
                <WhatsAppIcon size={20} />
              </span>
              <span className="crow__body">
                <small>WhatsApp</small>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="crow__value tabular">
                  {CONTACT.whatsappDisplay}
                </a>
              </span>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="crow__btn crow__btn--wa">
                Mesaj
              </a>
            </div>
            <div className="crow">
              <span className="crow__icon">
                <InstagramIcon size={20} />
              </span>
              <span className="crow__body">
                <small>Instagram</small>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="crow__value">
                  {CONTACT.instagramHandle}
                </a>
              </span>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="crow__btn">
                Takip et
              </a>
            </div>
            <div className="crow crow--address">
              <span className="crow__icon">
                <PinIcon size={20} />
              </span>
              <span className="crow__body">
                <small>{t.directionsTitle}</small>
                <address className="crow__value crow__value--sm">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </span>
              <CopyAddress />
            </div>

            <div className="routes">
              <p className="routes__label">Yol tarifi al</p>
              <div className="routes__list">
                {NAV_APPS.map((a) => (
                  <a key={a.id} href={a.href} target="_blank" rel="noopener noreferrer" className={`route route--${a.id}`}>
                    {a.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="map reveal">
            <iframe title="Sezer Ünlü Medya konumu" src={MAPS.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1} />
            {/* Haritanın tamamı tıklanabilir: cihazdaki navigasyon uygulamasında açılır */}
            <a
              className="map__link"
              href={MAPS.google}
              onClick={(e) => {
                e.preventDefault();
                window.open(nativeNavUrl(), '_blank', 'noopener');
              }}
              aria-label="Sezer Ünlü Medya konumunu navigasyon uygulamasında aç"
            >
              <span className="map__pin">
                <PinIcon size={18} />
                <span>
                  <strong>Sezer Ünlü Medya</strong>
                  <small>Navigasyonda açmak için dokunun</small>
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="contact__form reveal">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
