import { useState, type FormEvent } from 'react';
import { CONTACT, MAPS, NAV_APPS, whatsappUrl } from '../data/site';
import { ArrowRight, CheckIcon, CopyIcon, InstagramIcon, NavIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

const TYPES = ['Düğün', 'Nişan / Söz', 'Plato çekimi', 'Dış çekim', 'Diğer'];

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '').slice(0, 10);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return parts.length ? `0${parts.join(' ')}` : '';
}

export function ContactActions({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  return (
    <div className={`actions ${compact ? 'actions--compact' : ''}`}>
      <a className="action action--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={22} />
        <span>
          <strong>WhatsApp’tan yazın</strong>
          <small>En hızlı dönüş</small>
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
          <strong>Instagram DM</strong>
          <small>{CONTACT.instagramHandle}</small>
        </span>
      </a>
      <a className="action action--map" href="#yol-tarifi" onClick={onNavigate}>
        <NavIcon size={22} />
        <span>
          <strong>Yol tarifi alın</strong>
          <small>Adım adım tarif</small>
        </span>
      </a>
    </div>
  );
}

function InquiryForm() {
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
    const tarih = date ? new Date(date + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Henüz belli değil';
    const msg = [
      'Merhaba Sezer Ünlü Medya, web sitenizden yazıyorum.',
      '',
      `• Ad soyad: ${name.trim()}`,
      `• Telefon: ${phone}`,
      `• Çekim türü: ${type}`,
      `• Tarih: ${tarih}`,
      note.trim() ? `• Not: ${note.trim()}` : '',
      '',
      'Müsaitlik ve fiyat bilgisi alabilir miyim?',
    ]
      .filter((l, i, a) => l !== '' || a[i - 1] !== '')
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener');
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3 className="form__title">Hızlı bilgi formu</h3>
      <p className="form__hint">Formu doldurun, mesajınız hazır şekilde WhatsApp’ta açılsın.</p>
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
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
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
      const t = document.createElement('textarea');
      t.value = CONTACT.addressFull;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      {copied ? 'Adres kopyalandı' : 'Adresi kopyala'}
    </button>
  );
}

function Directions() {
  return (
    <div id="yol-tarifi" className="directions reveal">
      <div className="directions__info">
        <h3 className="directions__title">Bize nasıl gelirsiniz?</h3>

        <div className="directions__address">
          <PinIcon size={22} />
          <address>
            {CONTACT.addressLines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
        </div>
        <CopyAddress />

        <ol className="directions__steps">
          <li>
            <strong>Uygulamanızı seçin.</strong> Aşağıdaki düğmelerden telefonunuzda kullandığınız haritaya dokunun.
          </li>
          <li>
            <strong>Hedef otomatik gelir.</strong> Uygulama açıldığında ofis adresimiz hedef olarak girilmiş olur.
          </li>
          <li>
            <strong>“Başlat” / “Yola çık” düğmesine dokunun.</strong> Sesli navigasyon sizi kapıya kadar getirir.
          </li>
          <li>
            <strong>Ana İş Merkezi’ne gelince</strong> 1. kata çıkın; 31 numaralı ofis bizim. Bulamazsanız{' '}
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>’ü arayın.
          </li>
        </ol>

        <div className="nav-apps">
          {NAV_APPS.map((a) => (
            <a key={a.id} className={`nav-app nav-app--${a.id}`} href={a.href} target="_blank" rel="noopener noreferrer">
              <NavIcon size={20} />
              <span>
                <strong>{a.name}</strong>
                <small>{a.hint}</small>
              </span>
              <ArrowRight size={18} className="nav-app__arrow" />
            </a>
          ))}
        </div>
      </div>

      <div className="directions__map">
        <iframe title="Sezer Ünlü Medya konumu" src={MAPS.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="iletisim" className="section contact">
      <div className="container">
        <div className="section-head section-head--light reveal">
          <p className="eyebrow eyebrow--gold">İletişim &amp; Ulaşım</p>
          <h2 className="section-title">
            Sizin hikâyenizi <em>birlikte yazalım</em>
          </h2>
          <p className="section-lead">Müsaitlik ve fiyat bilgisi için dilediğiniz kanaldan ulaşın; size en kısa sürede dönüş yapalım.</p>
        </div>

        <a href={CONTACT.phoneHref} className="contact__phone reveal">
          <PhoneIcon size={28} />
          <span className="tabular">{CONTACT.phoneDisplay}</span>
        </a>

        <ContactActions />

        <Directions />

        <div className="contact__form reveal">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
