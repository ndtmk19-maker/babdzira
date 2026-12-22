import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DoorIntro } from './components/DoorIntro';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { Navbar } from './components/Navbar';
import { QRCodeModal } from './components/QRCodeModal';
import { SignaturesShowcase } from './components/SignaturesShowcase';
import { StorySection } from './components/StorySection';
import { VisitSection } from './components/VisitSection';
import { COPY } from './data/i18n';
import { Locale, MenuItem } from './data/menuData';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js GLTF viewer (pattern learned from REA analysis of Kemen-Coffee)
const ModelViewerModal = lazy(() => import('./components/ModelViewerModal'));

function readInitialRoute(): 'home' | 'menu' {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.toLowerCase();
  const p = window.location.pathname.toLowerCase();
  if (h.startsWith('#/menu') || h === '#menu' || p.endsWith('/menu')) return 'menu';
  return 'home';
}

function readInitialDoorState(route: 'home' | 'menu'): boolean {
  if (typeof window === 'undefined') return false;
  // Direct QR table scans to /menu skip the door immediately
  if (route === 'menu') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem('bd_door_seen') !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('bd_locale');
      if (saved === 'fr' || saved === 'ar' || saved === 'en') return saved;
    } catch {
      /* ignore */
    }
    return 'fr';
  });
  const [route, setRoute] = useState<'home' | 'menu'>(() => readInitialRoute());
  const [showDoor, setShowDoor] = useState<boolean>(() => readInitialDoorState(readInitialRoute()));
  const [active3dItem, setActive3dItem] = useState<MenuItem | null>(null);
  const [showQR, setShowQR] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync HTML lang & RTL direction whenever locale changes
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = COPY[locale].dir;
    try {
      localStorage.setItem('bd_locale', locale);
    } catch {
      /* ignore */
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [locale]);

  // Listen to browser hash navigation (supports direct #/menu links & back button)
  useEffect(() => {
    const onHash = () => {
      const next = readInitialRoute();
      setRoute(next);
      if (next === 'menu') {
        setShowDoor(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while overlays are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (showDoor || active3dItem || showQR) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [showDoor, active3dItem, showQR]);

  const navigate = (target: 'home' | 'menu', hash?: string) => {
    if (target === 'menu') {
      setRoute('menu');
      setShowDoor(false);
      window.location.hash = '#/menu';
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const wasMenu = route === 'menu';
    setRoute('home');
    if (hash) {
      window.location.hash = hash;
    } else {
      window.history.replaceState(null, '', window.location.pathname);
    }

    const scrollToTarget = () => {
      if (!hash) {
        if (lenisRef.current) lenisRef.current.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(hash);
      if (el) {
        if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: -64 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasMenu) {
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToTarget();
      }, 80);
    } else {
      scrollToTarget();
    }
  };

  const handleReplayDoor = () => {
    try {
      sessionStorage.removeItem('bd_door_seen');
    } catch {
      /* ignore */
    }
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowDoor(true);
  };

  return (
    <div className="min-h-screen bg-[#061A29] text-[#F4EBDA]">
      {/* Signature Opening Experience: The Door of Algiers */}
      {showDoor && <DoorIntro locale={locale} onComplete={() => setShowDoor(false)} />}

      {/* Persistent Refined Header */}
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        route={route}
        onNavigate={navigate}
        onOpenQR={() => setShowQR(true)}
      />

      {/* Route Views */}
      {route === 'menu' ? (
        <MenuPage
          locale={locale}
          onBackHome={() => navigate('home')}
          onInspect3d={(item) => setActive3dItem(item)}
          onOpenQR={() => setShowQR(true)}
        />
      ) : (
        <main>
          <HeroSection
            locale={locale}
            ready={!showDoor}
            onExploreMenu={() => navigate('menu')}
            onVisit={() => navigate('home', '#visit')}
          />
          <StorySection locale={locale} />
          <SignaturesShowcase
            locale={locale}
            onInspect3d={(item) => setActive3dItem(item)}
            onOpenMenu={() => navigate('menu')}
          />
          <ExperienceSection locale={locale} />
          <GallerySection locale={locale} />
          <VisitSection locale={locale} />
        </main>
      )}

      {/* Persistent Branded Footer */}
      <Footer
        locale={locale}
        onNavigate={navigate}
        onReplayDoor={handleReplayDoor}
        onOpenQR={() => setShowQR(true)}
      />

      {/* Lazy-Loaded Real 3D Dessert Viewer (Three.js + GLTFLoader) */}
      {active3dItem && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04121D]/90 backdrop-blur-md">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#C9A84C]/30 border-t-[#E5C878]" />
            </div>
          }
        >
          <ModelViewerModal
            item={active3dItem}
            locale={locale}
            onClose={() => setActive3dItem(null)}
          />
        </Suspense>
      )}

      {/* Scannable Table QR Code Modal */}
      {showQR && <QRCodeModal locale={locale} onClose={() => setShowQR(false)} />}
    </div>
  );
}

export default App;
