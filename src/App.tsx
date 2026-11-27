import { useState, useEffect, useRef } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import PlateauHighlights from './components/PlateauHighlights';
import SocialProofWall from './components/SocialProofWall';
import SceneGallery from './components/SceneGallery';
import PackagesSection from './components/PackagesSection';
import ShootingDayFlow from './components/ShootingDayFlow';
import HairMakeupShowcase from './components/HairMakeupShowcase';
import LocationSection from './components/LocationSection';
import BookingSteps from './components/BookingSteps';
import FaqSection from './components/FaqSection';
import Footer, { type LegalDocType } from './components/Footer';
import FloatingControls from './components/FloatingControls';
import {
  WelcomeModal,
  CallbackModal,
  BookingModal,
  LegalModal,
  ContactDwellModal,
} from './components/Modals';
import type { StudioPackage } from './data/studioData';

const WELCOME_SESSION_KEY = 'sezer_unlu_welcome_seen';
const CONTACT_DWELL_SESSION_KEY = 'sezer_unlu_contact_dwell_seen';

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [contactDwellOpen, setContactDwellOpen] = useState(false);
  const [dwellReady, setDwellReady] = useState(false);
  const [bookingPkgId, setBookingPkgId] = useState<StudioPackage['id']>('premium');
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const dwellShownRef = useRef(false);

  // Show Welcome Campaign Popup after 2.5 seconds (once per session)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(WELCOME_SESSION_KEY)) return;
    } catch {
      // Ignore storage access errors
    }

    const timer = window.setTimeout(() => {
      setWelcomeOpen(true);
      try {
        window.sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
      } catch {
        // Ignore storage access errors
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, []);

  // Arm "Bize Ulaşın" Dwell Modal after spending 22 seconds on the site (once per session)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CONTACT_DWELL_SESSION_KEY)) {
        dwellShownRef.current = true;
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    const timer = window.setTimeout(() => {
      setDwellReady(true);
    }, 22000);

    return () => window.clearTimeout(timer);
  }, []);

  // Open "Bize Ulaşın" modal only when dwell timer elapsed AND no other modal is currently open
  useEffect(() => {
    if (!dwellReady || dwellShownRef.current) return;
    if (welcomeOpen || callbackOpen || bookingOpen || legalDoc !== null) return;

    dwellShownRef.current = true;
    setContactDwellOpen(true);
    try {
      window.sessionStorage.setItem(CONTACT_DWELL_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
  }, [dwellReady, welcomeOpen, callbackOpen, bookingOpen, legalDoc]);

  const openBookingWithPackage = (pkgId: StudioPackage['id'] = 'premium') => {
    setWelcomeOpen(false);
    setCallbackOpen(false);
    setContactDwellOpen(false);
    setBookingPkgId(pkgId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white">
      {/* Bölüm 1: Üst Duyuru Bandı */}
      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
        onOpenPremiumBooking={() => openBookingWithPackage('premium')}
      />

      {/* Bölüm 2: Sabit Cam Efektli Üst Menü */}
      <Navbar
        onOpenCallback={() => {
          setContactDwellOpen(false);
          setCallbackOpen(true);
        }}
        onOpenBooking={() => openBookingWithPackage('premium')}
      />

      <main>
        {/* Bölüm 3: Vizör Çerçeveli Hero Slider & Özet Metrikler */}
        <HeroSlider onOpenBooking={() => openBookingWithPackage('premium')} />

        {/* Bölüm 4: Tanıtım & Çekim Avantajları */}
        <PlateauHighlights onOpenBooking={() => openBookingWithPackage('premium')} />

        {/* Bölüm 5: Hareketli Eğik Fotoğraf Duvarlı Sosyal Kanıt Bandı */}
        <SocialProofWall />

        {/* Bölüm 6: Sahnelerden Kareler (Filtrelenebilir Galeri + Lightbox) */}
        <SceneGallery />

        {/* Çekim Paketleri Vitrini */}
        <PackagesSection onSelectPackage={(pkgId) => openBookingWithPackage(pkgId)} />

        {/* Bölüm 7: 4 Adımlı Çekim Günü Akışı */}
        <ShootingDayFlow />

        {/* Bölüm 8: Ek Hizmet Vitrini (Saç & Makyaj Platoda) */}
        <HairMakeupShowcase onOpenBooking={() => openBookingWithPackage('premium')} />

        {/* Bölüm 9: Ulaşım ve Tek Dokunuşla Navigasyon */}
        <LocationSection />

        {/* Bölüm 10: 4 Adımlı Randevu Süreci */}
        <BookingSteps onOpenBooking={() => openBookingWithPackage('premium')} />

        {/* Bölüm 11: Sık Sorulan Sorular Akordeon */}
        <FaqSection />
      </main>

      {/* Bölüm 12: Kapanış CTA Bandı & Çok Sütunlu Footer */}
      <Footer
        onOpenBooking={() => openBookingWithPackage('premium')}
        onOpenCallback={() => {
          setContactDwellOpen(false);
          setCallbackOpen(true);
        }}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      {/* Sabit Sağ Kenar Dock, Mobil Alt Bar & Çerez Bandı */}
      <FloatingControls
        onOpenBooking={() => openBookingWithPackage('premium')}
        onOpenCallback={() => {
          setContactDwellOpen(false);
          setCallbackOpen(true);
        }}
      />

      {/* Modallar */}
      <WelcomeModal
        open={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        onSelectPremium={() => openBookingWithPackage('premium')}
      />

      <CallbackModal
        open={callbackOpen}
        onClose={() => setCallbackOpen(false)}
        onOpenKvkk={() => setLegalDoc('kvkk')}
      />

      <BookingModal
        open={bookingOpen}
        initialPackageId={bookingPkgId}
        onClose={() => setBookingOpen(false)}
      />

      <ContactDwellModal
        open={contactDwellOpen}
        onClose={() => setContactDwellOpen(false)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
