import { RELEASES_PAGE_URL, REPO_URL } from '../data/releases';
import { COPYRIGHT_YEAR, OWNER_NAME } from '../data/site';
import { routeHref, type PageRoute } from '../hooks/useRoute';
import { Reveal } from './Reveal';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const INTERNAL_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'docs', label: 'Docs' },
  { route: 'privacy', label: 'Privacy' },
  { route: 'terms', label: 'Terms' },
  { route: 'licenses', label: 'Licenses' },
  { route: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[var(--rl-hairline)] py-12">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 lg:flex-row lg:items-center sm:px-10 lg:px-12">
        <div className="flex items-center gap-3.5">
          <img
            src="./logo-light.png"
            alt="RustyLink"
            className="h-10 w-10 object-contain dark:hidden"
          />
          <img
            src="./logo.png"
            alt="RustyLink"
            className="hidden h-10 w-10 object-contain dark:block"
          />
          <div>
            <span className="block text-lg leading-tight font-bold tracking-tight text-[var(--rl-text)]">
              RustyLink
            </span>
            <span className="block text-xs text-[var(--rl-muted)]">
              &copy; {COPYRIGHT_YEAR} {OWNER_NAME}
            </span>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 text-base font-medium text-[var(--rl-muted)]"
        >
          {INTERNAL_LINKS.map((item) => (
            <a
              key={item.route}
              href={routeHref(item.route)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              className="transition-colors hover:text-[var(--rl-text)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--rl-text)]"
          >
            GitHub
          </a>
          <a
            href={RELEASES_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--rl-text)]"
          >
            Releases
          </a>
        </nav>
      </Reveal>
    </footer>
  );
}
