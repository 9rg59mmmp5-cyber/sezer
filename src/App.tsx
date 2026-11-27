import { lazy, Suspense, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import { ContactPrompt, QuickBar, useDwellPrompt } from './components/Engage';
import { Faq, FeatureBand, Footer, InstagramBand, Process, Services } from './components/Sections';
import { CONTACT, whatsappUrl } from './data/site';
import { PhoneIcon, WhatsAppIcon } from './components/Icons';
import { useReveal } from './hooks';

// Yönetim paneli yalnızca açıldığında indirilir (ziyaretçiler için ek yük yok)
const Admin = lazy(() => import('./admin/Admin'));

function ContactStrip() {
  return (
    <div className="strip">
      <div className="container strip__inner">
        <p>
          <strong>Tarihiniz müsait mi?</strong> Tek mesajla öğrenin.
        </p>
        <div className="strip__actions">
          <a href={CONTACT.phoneHref} className="btn btn--ghost-dark btn--sm">
            <PhoneIcon size={16} /> {CONTACT.phoneDisplay}
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--sm">
            <WhatsAppIcon size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const prompt = useDwellPrompt();
  const [admin, setAdmin] = useState(false);
  useReveal();

  // Yedek giriş yolu: adres sonuna #yonetim yazmak
  useEffect(() => {
    const h = () => location.hash === '#yonetim' && setAdmin(true);
    h();
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);

  return (
    <>
      <a href="#portfolyo" className="skip-link">
        İçeriğe geç
      </a>
      <Header />
      <main>
        <Hero />
        <ContactStrip />
        <Portfolio />
        <FeatureBand />
        <Services />
        <Process />
        <Contact />
        <Faq />
        <InstagramBand />
      </main>
      <Footer onSecret={() => setAdmin(true)} />
      <QuickBar onOpenPrompt={() => prompt.setOpen(true)} />
      <ContactPrompt open={prompt.open && !admin} onClose={() => prompt.setOpen(false)} />
      {admin && (
        <Suspense fallback={null}>
          <Admin
            onClose={() => {
              setAdmin(false);
              if (location.hash === '#yonetim') history.replaceState(null, '', location.pathname);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
