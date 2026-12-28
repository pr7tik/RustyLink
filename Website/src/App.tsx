import { AnimatePresence, MotionConfig } from 'framer-motion';
import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Downloads } from './components/Downloads';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstallGuide } from './components/InstallGuide';
import { Navbar } from './components/Navbar';
import { useLatestRelease } from './hooks/useLatestRelease';
import { useRoute } from './hooks/useRoute';
import { useTheme } from './hooks/useTheme';
import { ContactPage } from './pages/ContactPage';
import { DocsPage } from './pages/DocsPage';
import { LicensesPage } from './pages/LicensesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

type ViewTransitionDoc = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const release = useLatestRelease();
  const { route, navigate } = useRoute();
  const [replayKey, setReplayKey] = useState(0);
  const wasHiddenRef = useRef(false);

  // Always start at the top when refreshing on the home page
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const isSubpage = window.location.hash.startsWith('#/');
    if (!isSubpage) {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  // Replay entrance & split-logo animations when switching back to the tab or restoring page
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        wasHiddenRef.current = true;
      } else if (wasHiddenRef.current) {
        wasHiddenRef.current = false;
        setReplayKey((k) => k + 1);
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setReplayKey((k) => k + 1);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  const handleToggleTheme = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const doc = document as ViewTransitionDoc;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!doc.startViewTransition || prefersReducedMotion) {
        toggleTheme();
        return;
      }

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          toggleTheme();
        });
      });

      void transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 900,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      });
    },
    [toggleTheme],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="outer-frame px-2.5 py-4 text-[var(--rl-text)] sm:px-5 sm:py-7 lg:px-[34px] lg:py-[46px]">
        {/* Outer fluted-glass gradient frame background */}
        <div aria-hidden="true" className="outer-frame-bg" />

        {/* Main website floating inside the rounded framed canvas */}
        <div
          key={replayKey}
          className="site-shell relative z-10 mx-auto min-h-[calc(100vh-2rem)] w-full max-w-[1520px] rounded-[24px] sm:min-h-[calc(100vh-3.5rem)] sm:rounded-[32px] lg:min-h-[calc(100vh-92px)]"
        >
          {/* Atmospheric layers clipped neatly to the inner rounded canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <div className="page-backdrop" />
            <div className="page-grid" />
            <div className="page-beam" />
            <div className="page-grain" />
          </div>

          {/* Progressive top-to-bottom blur veil that vanishes smoothly as the card settles */}
          <div aria-hidden="true" className="site-shell-blur-veil" />

          <div className="relative z-10">
            <Navbar
              theme={theme}
              route={route}
              onNavigate={navigate}
              onToggleTheme={handleToggleTheme}
            />

            <main>
              <AnimatePresence mode="wait" initial={false}>
                {route === 'home' && (
                  <div key="home">
                    <Hero />
                    <Features />
                    <Downloads release={release} />
                    <InstallGuide />
                  </div>
                )}
                {route === 'docs' && <DocsPage key="docs" onNavigate={navigate} />}
                {route === 'privacy' && <PrivacyPage key="privacy" onNavigate={navigate} />}
                {route === 'terms' && <TermsPage key="terms" onNavigate={navigate} />}
                {route === 'licenses' && <LicensesPage key="licenses" onNavigate={navigate} />}
                {route === 'contact' && <ContactPage key="contact" onNavigate={navigate} />}
              </AnimatePresence>
            </main>

            <Footer onNavigate={navigate} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
