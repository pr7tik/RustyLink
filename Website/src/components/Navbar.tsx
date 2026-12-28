import { AnimatePresence, motion } from 'framer-motion';
import { Github, Moon, Sun } from 'lucide-react';
import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { REPO_URL } from '../data/releases';
import type { PageRoute } from '../hooks/useRoute';
import type { Theme } from '../hooks/useTheme';

const NAV_LINKS = [
  { id: 'features', href: '#features', label: 'Features', kind: 'section' },
  { id: 'downloads', href: '#downloads', label: 'Downloads', kind: 'section' },
  { id: 'install', href: '#install', label: 'Install', kind: 'section' },
  { id: 'docs', href: '#/docs', label: 'Docs', kind: 'page' },
] as const;

type NavId = (typeof NAV_LINKS)[number]['id'];

const LEADING_SPRING = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.7 };
const TRAILING_SPRING = { type: 'spring' as const, stiffness: 210, damping: 26, mass: 1.05 };

interface NavbarProps {
  theme: Theme;
  route: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function Navbar({ theme, route, onNavigate, onToggleTheme }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [activeNav, setActiveNav] = useState<NavId | null>(route === 'docs' ? 'docs' : null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lineBounds, setLineBounds] = useState({ left: 0, right: 0, ready: false });

  const lastYRef = useRef(0);
  const tickingRef = useRef(false);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<NavId, HTMLAnchorElement | null>>({
    features: null,
    downloads: null,
    install: null,
    docs: null,
  });
  const activeRef = useRef<NavId | null>(route === 'docs' ? 'docs' : null);

  const setActiveWithDirection = useCallback((next: NavId | null) => {
    if (next === activeRef.current) return;
    if (next && activeRef.current) {
      const prevIdx = NAV_LINKS.findIndex((l) => l.id === activeRef.current);
      const nextIdx = NAV_LINKS.findIndex((l) => l.id === next);
      setDirection(nextIdx > prevIdx ? 1 : -1);
    }
    activeRef.current = next;
    setActiveNav(next);
  }, []);

  const updateLineBounds = useCallback((id: NavId | null) => {
    const navEl = navRef.current;
    if (!id || !navEl) {
      setLineBounds((prev) => ({ ...prev, ready: false }));
      return;
    }
    const linkEl = linkRefs.current[id];
    if (!linkEl) return;

    setLineBounds({
      left: linkEl.offsetLeft,
      right: Math.max(0, navEl.clientWidth - (linkEl.offsetLeft + linkEl.offsetWidth)),
      ready: true,
    });
  }, []);

  useEffect(() => {
    if (route === 'docs') {
      setHidden(false);
      setActiveWithDirection('docs');
    } else if (route !== 'home') {
      setHidden(false);
      setActiveWithDirection(null);
    } else {
      setActiveWithDirection(null);
    }
  }, [route, setActiveWithDirection]);

  useEffect(() => {
    updateLineBounds(activeNav);
    const navEl = navRef.current;
    if (!navEl) return;

    const onResize = () => updateLineBounds(activeRef.current);
    const ro = new ResizeObserver(onResize);
    ro.observe(navEl);
    window.addEventListener('resize', onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [activeNav, updateLineBounds]);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const detectActiveSection = () => {
      if (route !== 'home') return;
      const threshold = window.innerHeight * 0.38;
      let next: NavId | null = null;

      for (const link of NAV_LINKS) {
        if (link.kind !== 'section') continue;
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          next = link.id;
        }
      }

      setActiveWithDirection(next);
    };

    detectActiveSection();

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastYRef.current;

        if (currentY <= 48) {
          setHidden(false);
        } else if (delta > 6) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }

        detectActiveSection();

        lastYRef.current = currentY;
        tickingRef.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route, setActiveWithDirection]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: hidden ? '-120%' : '0%', opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setHidden(false)}
      className="nav-glass sticky top-0 z-50 w-full rounded-t-[24px] sm:rounded-t-[32px]"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-3 text-[var(--rl-text)]"
        >
          <img
            src="./logo-light.png"
            alt="RustyLink"
            className="h-[40px] w-auto object-contain dark:hidden"
          />
          <img
            src="./logo.png"
            alt="RustyLink"
            className="hidden h-[40px] w-auto object-contain dark:block"
          />
          <span className="translate-y-[1px] text-[38px] leading-none font-medium tracking-[-0.04em]">
            RustyLink
          </span>
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav
            ref={navRef}
            aria-label="Primary"
            className="relative hidden items-center gap-7 sm:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = activeNav === link.id;
              return (
                <a
                  key={link.href}
                  ref={(el) => {
                    linkRefs.current[link.id] = el;
                  }}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.kind === 'page') {
                      onNavigate('docs');
                    } else {
                      onNavigate('home', link.id);
                    }
                  }}
                  className={`py-1.5 text-[17.5px] font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[var(--rl-text)]'
                      : 'text-[var(--rl-muted)] hover:text-[var(--rl-text)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Smooth fluid orange underline following active section / Docs */}
            <AnimatePresence>
              {lineBounds.ready && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleX: 0.4 }}
                  animate={{
                    opacity: 1,
                    scaleX: 1,
                    left: lineBounds.left,
                    right: lineBounds.right,
                  }}
                  exit={{ opacity: 0, scaleX: 0.4 }}
                  transition={{
                    opacity: { duration: 0.2 },
                    scaleX: { duration: 0.25 },
                    left: direction === -1 ? LEADING_SPRING : TRAILING_SPRING,
                    right: direction === 1 ? LEADING_SPRING : TRAILING_SPRING,
                  }}
                  className="pointer-events-none absolute -bottom-0.5 h-[2.5px] rounded-full bg-[var(--rl-accent)]"
                />
              )}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)] text-[var(--rl-muted)] transition-colors hover:border-[var(--rl-hairline-strong)] hover:text-[var(--rl-text)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -45, opacity: 0, scale: 0.75 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    <Sun className="h-[18px] w-[18px]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 45, opacity: 0, scale: 0.75 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    <Moon className="h-[18px] w-[18px]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)] text-[var(--rl-muted)] transition-colors hover:border-[var(--rl-hairline-strong)] hover:text-[var(--rl-text)]"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
