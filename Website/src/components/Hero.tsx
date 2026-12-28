import { motion } from 'framer-motion';
import { ArrowDownToLine, Check, Copy } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LINUX_INSTALL_CMD } from '../data/releases';

const SLOW_EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(LINUX_INSTALL_CMD);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }, []);

  return (
    <section id="top" className="relative flex min-h-[calc(100vh-10.75rem)] items-center">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 py-16 sm:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10 lg:px-12 lg:py-20">
        {/* Left editorial column */}
        <div>
          <h1 className="text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[1.02] font-medium tracking-[-0.04em] text-[var(--rl-text)]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.36, ease: SLOW_EASE }}
              className="block"
            >
              Lightweight control
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.5, ease: SLOW_EASE }}
              className="block text-[var(--rl-accent)]"
            >
              built with Rust
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.68, ease: SLOW_EASE }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[var(--rl-muted)] sm:text-lg"
          >
            Remote access for Arch Linux &amp; Windows from Android
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.84, ease: SLOW_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#downloads"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--rl-accent)] px-6 text-base font-semibold text-white shadow-lg shadow-red-950/25 transition-colors hover:bg-[var(--rl-accent-hover)]"
            >
              <ArrowDownToLine className="h-5 w-5" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--rl-hairline-strong)] bg-[var(--rl-surface)] px-5 text-base font-semibold text-[var(--rl-text)] backdrop-blur-md transition-colors hover:border-[var(--rl-accent-border)] hover:bg-[var(--rl-surface-elevated)]"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5 text-[var(--rl-live)]" />
                  <span className="text-[var(--rl-live)]">Copied</span>
                </>
              ) : (
                <>
                  <span className="font-mono text-sm text-[var(--rl-muted)]">$</span>
                  <span>Arch Install</span>
                  <Copy className="h-5 w-5 text-[var(--rl-muted)]" />
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right: Clean translucent cut-glass split logo */}
        <div className="flex items-center justify-start lg:justify-end">
          <div className="relative flex aspect-[1821/1375] w-[260px] items-center justify-center sm:w-[350px] lg:w-[440px]">
            <div
              aria-hidden="true"
              className="logo-glow-enter pointer-events-none absolute inset-4 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(248, 58, 46, 0.36) 0%, transparent 70%)',
              }}
            />

            {/* Monitor glass layer */}
            <div className="logo-monitor-enter absolute inset-0">
              <img
                src="./logo-monitor-light.png"
                alt="RustyLink Logo"
                decoding="sync"
                className="logo-glass-monitor h-full w-full object-contain dark:hidden"
              />
              <img
                src="./logo-monitor-dark.png"
                alt="RustyLink Logo"
                decoding="sync"
                className="logo-glass-monitor hidden h-full w-full object-contain dark:block"
              />
              <div
                aria-hidden="true"
                className="logo-glass-glint"
                style={{
                  maskImage: 'url(./logo-monitor-dark.png)',
                  WebkitMaskImage: 'url(./logo-monitor-dark.png)',
                }}
              />
            </div>

            {/* Red chain-link glass layer */}
            <div className="logo-link-enter pointer-events-none absolute inset-0">
              <img
                src="./logo-link.png"
                alt=""
                aria-hidden="true"
                decoding="sync"
                className="logo-glass-link h-full w-full object-contain"
              />
              <div
                aria-hidden="true"
                className="logo-glass-glint logo-glass-glint-link"
                style={{
                  maskImage: 'url(./logo-link.png)',
                  WebkitMaskImage: 'url(./logo-link.png)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
