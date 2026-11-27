import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import { ContactPrompt, QuickBar, useDwellPrompt } from './components/Engage';
import { Faq, FeatureBand, Footer, InstagramBand, Process, Services } from './components/Sections';
import { CONTACT, whatsappUrl } from './data/site';
import { PhoneIcon, WhatsAppIcon } from './components/Icons';
import { useReveal } from './hooks';

function ContactStrip() {
  return (
    <div className="strip">
      <div className="container strip__inner">
        <p>
          <strong>Tarihiniz müsait mi?</strong> Hemen öğrenin.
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
  useReveal();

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
      <Footer />
      <QuickBar onOpenPrompt={() => prompt.setOpen(true)} />
      <ContactPrompt open={prompt.open} onClose={() => prompt.setOpen(false)} />
    </>
  );
}
