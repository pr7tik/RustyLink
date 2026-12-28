import { useCallback, useEffect, useState } from 'react';

export type PageRoute = 'home' | 'docs' | 'privacy' | 'terms' | 'licenses' | 'contact';

const PAGE_ROUTES: Record<string, PageRoute> = {
  '#/docs': 'docs',
  '#/privacy': 'privacy',
  '#/terms': 'terms',
  '#/licenses': 'licenses',
  '#/contact': 'contact',
};

function parseRoute(hash: string): PageRoute {
  const clean = hash.split('?')[0].replace(/\/+$/, '');
  return PAGE_ROUTES[clean] ?? 'home';
}

export function routeHref(route: PageRoute): string {
  return route === 'home' ? '#top' : `#/${route}`;
}

export function useRoute() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window === 'undefined' ? 'home' : parseRoute(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRoute(window.location.hash);
      setRoute(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((target: PageRoute, sectionId?: string) => {
    if (target === 'home') {
      if (sectionId) {
        const current = parseRoute(window.location.hash);
        if (current !== 'home') {
          window.location.hash = `#${sectionId}`;
          setRoute('home');
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        setRoute('home');
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }
      return;
    }

    const nextHash = routeHref(target);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(target);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return { route, navigate };
}
