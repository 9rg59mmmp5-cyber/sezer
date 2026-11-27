import { useState, type FormEvent } from 'react';
import { CONTACT, MAPS, whatsappUrl } from '../data/site';
import { InstagramIcon, NavIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

const TYPES = ['Düğün', 'Nişan / Söz', 'Plato çekimi', 'Dış çekim', 'Diğer'];

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '').slice(0, 10);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return parts.length ? `0${parts.join(' ')}` : '';
}

export function ContactActions({ compact = false }: { compact?: boolean }) {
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
      <a className="action action--map" href={MAPS.google} target="_blank" rel="noopener noreferrer">
        <NavIcon size={22} />
        <span>
          <strong>Yol tarifi alın</strong>
          <small>Google Haritalar</small>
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

export default function Contact() {
  return (
    <section id="iletisim" className="section contact">
      <div className="container">
        <div className="section-head section-head--light reveal">
          <p className="eyebrow eyebrow--gold">İletişim &amp; Ulaşım</p>
          <h2 className="section-title">
            Tarihinizi konuşalım, <em>gerisini bize bırakın</em>
          </h2>
          <p className="section-lead">
            Müsaitlik ve fiyat bilgisi için bize dilediğiniz kanaldan ulaşın; size en kısa sürede dönüş yapalım.
          </p>
        </div>

        <a href={CONTACT.phoneHref} className="contact__phone reveal">
          <PhoneIcon size={28} />
          <span className="tabular">{CONTACT.phoneDisplay}</span>
        </a>

        <ContactActions />

        <div className="contact__grid">
          <div className="contact__map reveal">
            <iframe
              title="Sezer Ünlü Medya konumu"
              src={MAPS.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__address">
              <PinIcon size={20} />
              <address>
                <strong>Ofisimiz</strong>
                {CONTACT.addressLines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </div>
            <div className="contact__routes">
              <a href={MAPS.google} target="_blank" rel="noopener noreferrer">
                Google Haritalar
              </a>
              <a href={MAPS.apple} target="_blank" rel="noopener noreferrer">
                Apple Haritalar
              </a>
              <a href={MAPS.yandex} target="_blank" rel="noopener noreferrer">
                Yandex
              </a>
            </div>
          </div>
          <div className="reveal">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
