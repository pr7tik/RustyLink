import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import type { PageRoute } from '../hooks/useRoute';

interface PageShellProps {
  title: string;
  subtitle?: string;
  meta?: string;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PageShell({ title, subtitle, meta, onNavigate, children }: PageShellProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="min-h-[calc(100vh-14rem)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-12">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-10 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--rl-muted)] transition-colors hover:text-[var(--rl-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </button>

        <header className="border-b border-[var(--rl-hairline-strong)] pb-8">
          <h1 className="text-[2.25rem] leading-[1.08] font-medium tracking-[-0.035em] text-[var(--rl-text)] sm:text-[3rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--rl-muted)] sm:text-lg">
              {subtitle}
            </p>
          )}
          {meta && (
            <p className="mt-4 font-mono text-xs text-[var(--rl-muted)]">{meta}</p>
          )}
        </header>

        <div className="mt-12 space-y-12">{children}</div>
      </div>
    </motion.section>
  );
}
