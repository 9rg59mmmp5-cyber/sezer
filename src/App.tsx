import { useState, useEffect, useRef } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import PlateauHighlights from './components/PlateauHighlights';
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
  CallbackModal,
  BookingModal,
  LegalModal,
  ContactDwellModal,
} from './components/Modals';
import type { StudioPackage } from './data/studioData';

const CONTACT_DWELL_SESSION_KEY = 'sezer_unlu_contact_dwell_seen';

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [contactDwellOpen, setContactDwellOpen] = useState(false);
  const [dwellReady, setDwellReady] = useState(false);
  const [bookingPkgId, setBookingPkgId] = useState<StudioPackage['id']>('premium');
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const dwellShownRef = useRef(false);

  // Open "Bize Ulaşın" Dwell Modal naturally after spending 20 seconds browsing (once per session)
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
    }, 20000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!dwellReady || dwellShownRef.current) return;
    if (callbackOpen || bookingOpen || legalDoc !== null) return;

    dwellShownRef.current = true;
    setContactDwellOpen(true);
    try {
      window.sessionStorage.setItem(CONTACT_DWELL_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
  }, [dwellReady, callbackOpen, bookingOpen, legalDoc]);

  const openBookingWithPackage = (pkgId: StudioPackage['id'] = 'premium') => {
    setCallbackOpen(false);
    setContactDwellOpen(false);
    setBookingPkgId(pkgId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white">
      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
        onOpenPremiumBooking={() => openBookingWithPackage('premium')}
      />

      <Navbar
        onOpenCallback={() => {
          setContactDwellOpen(false);
          setCallbackOpen(true);
        }}
        onOpenBooking={() => openBookingWithPackage('premium')}
      />

      <main>
        <HeroSlider onOpenBooking={() => openBookingWithPackage('premium')} />
        <PlateauHighlights onOpenBooking={() => openBookingWithPackage('premium')} />
        <SceneGallery />
        <PackagesSection onSelectPackage={(pkgId) => openBookingWithPackage(pkgId)} />
        <ShootingDayFlow />
        <HairMakeupShowcase onOpenBooking={() => openBookingWithPackage('premium')} />
        <LocationSection />
        <BookingSteps onOpenBooking={() => openBookingWithPackage('premium')} />
        <FaqSection />
      </main>

      <Footer
        onOpenBooking={() => openBookingWithPackage('premium')}
        onOpenCallback={() => {
          setContactDwellOpen(false);
          setCallbackOpen(true);
        }}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <FloatingControls
        onOpenBooking={() => openBookingWithPackage('premium')}
        onOpenContactDwell={() => setContactDwellOpen(true)}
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
