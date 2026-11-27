import { useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import type { Photo } from '../data/types';
import type { Content } from '../data/site';
import { useEscape, useScrollLock } from '../hooks';
import { blobToBase64, processImage, type ProcessedPhoto } from './imageProcessing';
import './admin.css';

/* ------------------------------------------------------------------ */
/*  API                                                                 */
/* ------------------------------------------------------------------ */
const PW_KEY = 'sum_admin_pw';

async function api<T = Record<string, unknown>>(password: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch('/api/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({ ok: false, error: `Sunucu hatası (${res.status})` }));
  if (!res.ok || !json.ok) throw new Error(json.error || `Hata (${res.status})`);
  return json as T;
}

/* ------------------------------------------------------------------ */
/*  Etiketler                                                           */
/* ------------------------------------------------------------------ */
const SECTION_LABELS: Record<string, string> = {
  contact: 'İletişim bilgileri',
  hero: 'Giriş (kapak) bölümü',
  portfolio: 'Portfolyo bölümü',
  band: 'Fotoğraflı ara bant',
  services: 'Hizmetler',
  process: 'Süreç',
  contactSection: 'İletişim & Ulaşım bölümü',
  faq: 'Sık sorulan sorular',
  instagram: 'Instagram bandı',
  footer: 'Altbilgi',
  seo: 'SEO (Google ayarları)',
};

const FIELD_LABELS: Record<string, string> = {
  phone: 'Aranacak telefon',
  whatsapp: 'WhatsApp numarası',
  whatsappMessage: 'Hazır WhatsApp mesajı',
  instagram: 'Instagram kullanıcı adı',
  email: 'E-posta (isteğe bağlı)',
  addressLine1: 'Adres satırı 1',
  addressLine2: 'Adres satırı 2',
  city: 'İlçe / İl',
  mapLat: 'Harita enlemi (ör. 41.2508)',
  mapLng: 'Harita boylamı (ör. 32.6917)',
  eyebrow: 'Üstteki küçük yazı',
  slogan: 'Slogan',
  title: 'Başlık',
  text: 'Metin',
  buttonPrimary: 'Birinci düğme',
  buttonWhatsapp: 'WhatsApp düğmesi',
  desktopPhoto: 'Bilgisayar kapak fotoğrafı (yatay önerilir)',
  mobilePhoto: 'Telefon kapak fotoğrafı (dikey önerilir)',
  script: 'El yazısı satır',
  button: 'Düğme yazısı',
  photo: 'Fotoğraf',
  items: 'Öğeler',
  directionsTitle: 'Adres başlığı',
  formTitle: 'Form başlığı',
  formText: 'Form açıklaması',
  q: 'Soru',
  a: 'Cevap',
  copyright: 'Telif yazısı',
  description: 'Google açıklaması (150–160 karakter ideal)',
  keywords: 'Anahtar kelimeler (virgülle)',
  googleVerification: 'Google Search Console doğrulama kodu',
};
const LONG_FIELDS = new Set(['text', 'a', 'description', 'whatsappMessage', 'keywords']);
const isPhotoField = (k: string) => k === 'photo' || k.endsWith('Photo');

/* ------------------------------------------------------------------ */
/*  Yardımcılar                                                         */
/* ------------------------------------------------------------------ */
type Json = string | Json[] | { [k: string]: Json };
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
const blank = (x: Json): Json => (typeof x === 'string' ? '' : Array.isArray(x) ? [] : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, blank(v)])));

function setIn(obj: Json, path: (string | number)[], value: Json): Json {
  if (!path.length) return value;
  const [k, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = [...obj];
    copy[k as number] = setIn(copy[k as number], rest, value);
    return copy;
  }
  const o = obj as Record<string, Json>;
  return { ...o, [k]: setIn(o[k as string], rest, value) };
}

function thumbFor(p: Photo, previews: Record<string, string>) {
  return previews[p.slug] ?? `/photos/${p.slug}-${p.widths[0]}.${p.ext ?? 'webp'}`;
}

/* ------------------------------------------------------------------ */
/*  Giriş                                                               */
/* ------------------------------------------------------------------ */
function Login({ onDone, onClose }: { onDone: (pw: string) => void; onClose: () => void }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      await api(pw, { action: 'login' });
      try {
        sessionStorage.setItem(PW_KEY, pw);
      } catch {
        /* yoksay */
      }
      onDone(pw);
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Giriş başarısız.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="adm-login" onClick={onClose}>
      <form className="adm-login__card" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <img src="/assets/sezer-unlu-logo-dark.png" alt="Sezer Ünlü Medya" />
        <h2>Yönetim girişi</h2>
        <input type="password" autoFocus autoComplete="current-password" placeholder="Şifre" value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p className="adm-err">{err}</p>}
        <button className="adm-btn adm-btn--primary" disabled={busy || !pw}>
          {busy ? 'Kontrol ediliyor…' : 'Giriş yap'}
        </button>
        <button type="button" className="adm-link" onClick={onClose}>
          Vazgeç
        </button>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Yazı düzenleyici (content.json'dan otomatik oluşur)                 */
/* ------------------------------------------------------------------ */
function PhotoPicker({ value, photos, previews, onChange }: { value: string; photos: Photo[]; previews: Record<string, string>; onChange: (v: string) => void }) {
  const current = photos.find((p) => p.slug === value);
  return (
    <div className="adm-picker">
      {current ? <img src={thumbFor(current, previews)} alt="" /> : <span className="adm-picker__empty">Seçilmedi</span>}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {!current && <option value={value}>— seçin —</option>}
        {photos.map((p, i) => (
          <option key={p.slug} value={p.slug}>
            {i + 1}. fotoğraf
          </option>
        ))}
      </select>
    </div>
  );
}

function Field({
  k,
  value,
  path,
  onChange,
  photos,
  previews,
}: {
  k: string;
  value: Json;
  path: (string | number)[];
  onChange: (path: (string | number)[], v: Json) => void;
  photos: Photo[];
  previews: Record<string, string>;
}) {
  const label = FIELD_LABELS[k] ?? k;

  if (typeof value === 'string') {
    if (isPhotoField(k)) {
      return (
        <label className="adm-field">
          <span>{label}</span>
          <PhotoPicker value={value} photos={photos} previews={previews} onChange={(v) => onChange(path, v)} />
        </label>
      );
    }
    const long = LONG_FIELDS.has(k) || value.length > 70;
    return (
      <label className="adm-field">
        <span>{label}</span>
        {long ? (
          <textarea rows={Math.min(6, Math.max(2, Math.ceil(value.length / 70)))} value={value} onChange={(e) => onChange(path, e.target.value)} />
        ) : (
          <input value={value} onChange={(e) => onChange(path, e.target.value)} />
        )}
      </label>
    );
  }

  if (Array.isArray(value)) {
    const template = value[0];
    return (
      <div className="adm-list">
        {value.map((item, i) => (
          <div className="adm-list__item" key={i}>
            <div className="adm-list__head">
              <strong>{i + 1}.</strong>
              <span>
                <button type="button" disabled={i === 0} onClick={() => onChange(path, swap(value, i, i - 1))} aria-label="Yukarı">
                  ↑
                </button>
                <button type="button" disabled={i === value.length - 1} onClick={() => onChange(path, swap(value, i, i + 1))} aria-label="Aşağı">
                  ↓
                </button>
                <button type="button" disabled={value.length <= 1} onClick={() => onChange(path, value.filter((_, j) => j !== i))} className="adm-danger">
                  Sil
                </button>
              </span>
            </div>
            {typeof item === 'object' && !Array.isArray(item) ? (
              Object.entries(item).map(([ck, cv]) => (
                <Field key={ck} k={ck} value={cv} path={[...path, i, ck]} onChange={onChange} photos={photos} previews={previews} />
              ))
            ) : (
              <Field k={k} value={item} path={[...path, i]} onChange={onChange} photos={photos} previews={previews} />
            )}
          </div>
        ))}
        {template !== undefined && value.length < 30 && (
          <button type="button" className="adm-btn" onClick={() => onChange(path, [...value, blank(template)])}>
            + Yeni ekle
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {Object.entries(value).map(([ck, cv]) => (
        <Field key={ck} k={ck} value={cv} path={[...path, ck]} onChange={onChange} photos={photos} previews={previews} />
      ))}
    </>
  );
}

function swap<T>(arr: T[], a: number, b: number) {
  const c = [...arr];
  [c[a], c[b]] = [c[b], c[a]];
  return c;
}

/* ------------------------------------------------------------------ */
/*  Fotoğraflar sekmesi                                                 */
/* ------------------------------------------------------------------ */
function PhotosTab({
  photos,
  setPhotos,
  content,
  setContent,
  pending,
  setPending,
  previews,
}: {
  photos: Photo[];
  setPhotos: (p: Photo[]) => void;
  content: Content;
  setContent: (c: Content) => void;
  pending: Record<string, ProcessedPhoto>;
  setPending: (fn: (p: Record<string, ProcessedPhoto>) => Record<string, ProcessedPhoto>) => void;
  previews: Record<string, string>;
}) {
  const [jobs, setJobs] = useState<{ name: string; msg: string; error?: boolean }[]>([]);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const photosRef = useRef(photos);
  photosRef.current = photos;

  const addFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name));
    for (const file of list) {
      setJobs((j) => [...j, { name: file.name, msg: 'Sırada…' }]);
    }
    for (const file of list) {
      const update = (msg: string, error = false) => setJobs((j) => j.map((x) => (x.name === file.name ? { ...x, msg, error } : x)));
      try {
        const p = await processImage(file, (m) => update(m));
        setPending((prev) => ({ ...prev, [p.slug]: p }));
        const entry: Photo = { slug: p.slug, alt: '', w: p.w, h: p.h, widths: p.widths, color: p.color, ext: p.ext };
        photosRef.current = [entry, ...photosRef.current];
        setPhotos(photosRef.current);
        update(`Hazır · ${p.widths.length} boyut · ${(p.variants.reduce((s, v) => s + v.blob.size, 0) / 1e6).toFixed(1)} MB`);
      } catch (e) {
        update(e instanceof Error ? e.message : 'İşlenemedi', true);
      }
    }
    window.setTimeout(() => setJobs((j) => j.filter((x) => x.error)), 4000);
  };

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= photos.length) return;
    setPhotos(swap(photos, i, j));
  };
  const toTop = (i: number) => setPhotos([photos[i], ...photos.filter((_, k) => k !== i)]);
  const remove = (i: number) => {
    const p = photos[i];
    if (photos.length <= 1) return;
    if (!window.confirm('Bu fotoğraf siteden kaldırılsın mı? (Kaydet’e basana kadar geri alınabilir.)')) return;
    setPhotos(photos.filter((_, k) => k !== i));
    if (pending[p.slug]) setPending((prev) => Object.fromEntries(Object.entries(prev).filter(([s]) => s !== p.slug)));
  };
  const setAlt = (i: number, alt: string) => setPhotos(photos.map((p, k) => (k === i ? { ...p, alt } : p)));
  const setCover = (slug: string, which: 'desktopPhoto' | 'mobilePhoto') => setContent({ ...content, hero: { ...content.hero, [which]: slug } });

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div
        className={`adm-drop ${drag ? 'is-drag' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        onClick={() => input.current?.click()}
        role="button"
        tabIndex={0}
      >
        <strong>+ Fotoğraf ekle</strong>
        <span>Dokunun veya sürükleyip bırakın · Orijinal kalitede seçin, site için en iyi boyutlar otomatik hazırlanır</span>
        <input
          ref={input}
          type="file"
          accept="image/*,.heic,.heif"
          multiple
          hidden
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {jobs.length > 0 && (
        <ul className="adm-jobs">
          {jobs.map((j) => (
            <li key={j.name} className={j.error ? 'is-error' : ''}>
              <span>{j.name}</span>
              <em>{j.msg}</em>
            </li>
          ))}
        </ul>
      )}

      <p className="adm-hint">
        Sıralama sitedeki sırayla aynıdır. Yeni fotoğraflar en başa eklenir. Değişiklikler <strong>Kaydet</strong>’e basıp onaylayana kadar yayına girmez.
      </p>

      <div className="adm-grid">
        {photos.map((p, i) => {
          const isNew = Boolean(pending[p.slug]);
          const desk = content.hero.desktopPhoto === p.slug;
          const mob = content.hero.mobilePhoto === p.slug;
          return (
            <div className="adm-card" key={p.slug}>
              <div className="adm-card__img" style={{ background: p.color }}>
                <img src={thumbFor(p, previews)} alt="" loading="lazy" />
                <span className="adm-card__n">{i + 1}</span>
                <span className="adm-card__badges">
                  {isNew && <b className="b-new">Yeni</b>}
                  {desk && <b>Kapak · PC</b>}
                  {mob && <b>Kapak · Mobil</b>}
                </span>
              </div>
              <div className="adm-card__tools">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Öne al">
                  ←
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === photos.length - 1} aria-label="Geri al">
                  →
                </button>
                <button type="button" onClick={() => toTop(i)} disabled={i === 0}>
                  Başa
                </button>
                <button type="button" className="adm-danger" onClick={() => remove(i)}>
                  Sil
                </button>
              </div>
              <div className="adm-card__tools">
                <button type="button" className={desk ? 'is-on' : ''} onClick={() => setCover(p.slug, 'desktopPhoto')}>
                  PC kapağı
                </button>
                <button type="button" className={mob ? 'is-on' : ''} onClick={() => setCover(p.slug, 'mobilePhoto')}>
                  Mobil kapak
                </button>
              </div>
              <input
                className="adm-card__alt"
                placeholder="Google açıklaması (isteğe bağlı, sitede görünmez)"
                value={p.alt}
                onChange={(e) => setAlt(i, e.target.value)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Ana panel                                                           */
/* ------------------------------------------------------------------ */
type Tab = 'photos' | 'texts';

export default function Admin({ onClose }: { onClose: () => void }) {
  const [password, setPassword] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(PW_KEY);
    } catch {
      return null;
    }
  });
  const [base, setBase] = useState<{ photos: Photo[]; content: Content } | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [content, setContent] = useState<Content | null>(null);
  const [pending, setPending] = useState<Record<string, ProcessedPhoto>>({});
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [tab, setTab] = useState<Tab>('photos');
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState('');

  useScrollLock(true);

  const load = async (pw: string) => {
    setError('');
    try {
      const s = await api<{ photos: Photo[]; content: Content }>(pw, { action: 'state' });
      setBase({ photos: s.photos, content: s.content });
      setPhotos(s.photos);
      setContent(s.content);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Yüklenemedi';
      if (/Şifre/.test(msg)) {
        try {
          sessionStorage.removeItem(PW_KEY);
        } catch {
          /* yoksay */
        }
        setPassword(null);
      }
      setError(msg);
    }
  };

  useEffect(() => {
    if (password) load(password);
  }, [password]);

  // Yeni yüklenenlerin önizlemeleri (henüz yayında değiller)
  useEffect(() => {
    setPreviews((prev) => ({ ...prev, ...Object.fromEntries(Object.values(pending).map((p) => [p.slug, p.preview])) }));
  }, [pending]);

  const summary = useMemo(() => {
    if (!base || !content) return { count: 0, lines: [] as string[] };
    const oldSlugs = new Set(base.photos.map((p) => p.slug));
    const newSlugs = new Set(photos.map((p) => p.slug));
    const added = photos.filter((p) => !oldSlugs.has(p.slug)).length;
    const removed = base.photos.filter((p) => !newSlugs.has(p.slug)).length;
    const kept = photos.filter((p) => oldSlugs.has(p.slug));
    const orderChanged = kept.map((p) => p.slug).join() !== base.photos.filter((p) => newSlugs.has(p.slug)).map((p) => p.slug).join();
    const altChanged = kept.some((p) => base.photos.find((b) => b.slug === p.slug)?.alt !== p.alt);
    const textChanged = JSON.stringify(content) !== JSON.stringify(base.content);
    const lines: string[] = [];
    if (added) lines.push(`${added} yeni fotoğraf eklenecek`);
    if (removed) lines.push(`${removed} fotoğraf kaldırılacak`);
    if (orderChanged) lines.push('Fotoğraf sırası değişti');
    if (altChanged) lines.push('Fotoğraf açıklamaları değişti');
    if (textChanged) lines.push('Site yazıları / ayarlar değişti');
    return { count: lines.length, lines };
  }, [base, photos, content]);

  const requestClose = () => {
    if (summary.count && !window.confirm('Kaydedilmemiş değişiklikler var. Yine de çıkılsın mı?')) return;
    onClose();
  };
  useEscape(!confirm && !saving, requestClose);

  const save = async () => {
    if (!password || !content) return;
    setConfirm(false);
    setError('');
    try {
      const toUpload = photos.filter((p) => pending[p.slug]).flatMap((p) => pending[p.slug].variants.map((v) => ({ p, v })));
      const files: { path: string; sha: string }[] = [];
      for (let i = 0; i < toUpload.length; i++) {
        const { p, v } = toUpload[i];
        setSaving(`Fotoğraflar yükleniyor… ${i + 1} / ${toUpload.length}`);
        const data = await blobToBase64(v.blob);
        const r = await api<{ sha: string }>(password, { action: 'blob', data });
        files.push({ path: `public/photos/${p.slug}-${v.width}.${p.ext ?? 'webp'}`, sha: r.sha });
      }
      setSaving('Kaydediliyor…');
      await api(password, { action: 'commit', photos, content, files });
      setPending({});
      setBase({ photos: clone(photos), content: clone(content) });
      setSaved('Kaydedildi! Site 1–2 dakika içinde güncellenecek.');
      window.setTimeout(() => setSaved(''), 7000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Kaydedilemedi.');
    } finally {
      setSaving(null);
    }
  };

  if (!password) return <Login onDone={setPassword} onClose={onClose} />;

  return (
    <div className="adm" role="dialog" aria-modal="true" aria-label="Yönetim paneli">
      <header className="adm-top">
        <div className="adm-top__title">
          <strong>Yönetim Paneli</strong>
          <span>Sezer Ünlü Medya</span>
        </div>
        <nav className="adm-tabs">
          <button className={tab === 'photos' ? 'is-on' : ''} onClick={() => setTab('photos')}>
            Fotoğraflar <small>{photos.length}</small>
          </button>
          <button className={tab === 'texts' ? 'is-on' : ''} onClick={() => setTab('texts')}>
            Yazılar & Ayarlar
          </button>
        </nav>
        <div className="adm-top__actions">
          <button className="adm-btn adm-btn--primary" disabled={!summary.count || Boolean(saving)} onClick={() => setConfirm(true)}>
            Kaydet{summary.count ? ` (${summary.count})` : ''}
          </button>
          <button className="adm-btn" onClick={requestClose} aria-label="Paneli kapat">
            Kapat
          </button>
        </div>
      </header>

      <main className="adm-body">
        {error && <p className="adm-err adm-banner">{error}</p>}
        {saved && <p className="adm-ok adm-banner">{saved}</p>}
        {!content ? (
          !error && <p className="adm-hint">Yükleniyor…</p>
        ) : tab === 'photos' ? (
          <PhotosTab
            photos={photos}
            setPhotos={setPhotos}
            content={content}
            setContent={setContent}
            pending={pending}
            setPending={setPending}
            previews={previews}
          />
        ) : (
          <div className="adm-texts">
            <p className="adm-hint">
              İpucu: Başlıklarda <code>*yıldız*</code> arasına yazılan kısım sitede altın renkli italik görünür. Değişiklikler onaylayıp kaydedene kadar yayına girmez.
            </p>
            {Object.entries(content).map(([section, value]) => (
              <details className="adm-section" key={section} open={section === 'contact'}>
                <summary>{SECTION_LABELS[section] ?? section}</summary>
                <div className="adm-section__body">
                  <Field
                    k={section}
                    value={value as Json}
                    path={[section]}
                    photos={photos}
                    previews={previews}
                    onChange={(path, v) => setContent((c) => setIn(c as unknown as Json, path, v) as unknown as Content)}
                  />
                  {section === 'contact' && (
                    <p className="adm-hint">
                      Konumu tam işaretlemek için: Google Haritalar’da ofisin üzerine basılı tutun → çıkan sayıları (ör. 41.25, 32.69) enlem ve boylam
                      kutularına yazın.
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        )}
      </main>

      {confirm && (
        <div className="adm-modal" onClick={() => setConfirm(false)}>
          <div className="adm-modal__card" onClick={(e) => e.stopPropagation()}>
            <h3>Değişiklikleri onaylıyor musunuz?</h3>
            <ul>
              {summary.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="adm-hint">Onayladığınızda değişiklikler kaydedilir ve site 1–2 dakika içinde güncellenir.</p>
            <div className="adm-modal__actions">
              <button className="adm-btn" onClick={() => setConfirm(false)}>
                Vazgeç
              </button>
              <button className="adm-btn adm-btn--primary" onClick={save}>
                Onayla ve kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {saving && (
        <div className="adm-modal">
          <div className="adm-modal__card adm-modal__card--busy">
            <span className="adm-spin" />
            <p>{saving}</p>
            <small>Lütfen bu ekranı kapatmayın.</small>
          </div>
        </div>
      )}
    </div>
  );
}
