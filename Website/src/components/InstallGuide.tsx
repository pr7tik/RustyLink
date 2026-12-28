import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LINUX_INSTALL_CMD } from '../data/releases';
import { CopyButton } from './CopyButton';
import { Reveal } from './Reveal';

type TabId = 'arch' | 'windows' | 'android';

const TABS: {
  id: TabId;
  label: string;
  commands?: string;
  steps?: string[];
}[] = [
  {
    id: 'arch',
    label: 'Arch Linux',
    commands: LINUX_INSTALL_CMD,
  },
  {
    id: 'windows',
    label: 'Windows',
    steps: [
      'Run RustyLink-windows-x64.exe.',
      'Allow UDP port 53317 in Windows Firewall if prompted.',
      'Click Pair Phone and scan the QR code.',
    ],
  },
  {
    id: 'android',
    label: 'Android',
    steps: [
      'Install RustyLink-android.apk.',
      'Tap Scan QR and pair with your PC.',
      'Connect via USB, Wi-Fi / Hotspot, or Tailscale.',
    ],
  },
];

const LEADING_SPRING = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.7 };
const TRAILING_SPRING = { type: 'spring' as const, stiffness: 210, damping: 26, mass: 1.05 };

export function InstallGuide() {
  const [activeTab, setActiveTab] = useState<TabId>('arch');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [bounds, setBounds] = useState({ left: 0, right: 0, ready: false });
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    arch: null,
    windows: null,
    android: null,
  });

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const handleSelectTab = (nextId: TabId) => {
    if (nextId === activeTab) return;
    const prevIdx = TABS.findIndex((t) => t.id === activeTab);
    const nextIdx = TABS.findIndex((t) => t.id === nextId);
    setDirection(nextIdx > prevIdx ? 1 : -1);
    setActiveTab(nextId);
  };

  const updateBounds = useCallback(() => {
    const activeBtn = buttonRefs.current[activeTab];
    const listEl = tabListRef.current;
    if (!activeBtn || !listEl) return;

    const listWidth = listEl.clientWidth;
    setBounds({
      left: activeBtn.offsetLeft,
      right: Math.max(0, listWidth - (activeBtn.offsetLeft + activeBtn.offsetWidth)),
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    updateBounds();
    const listEl = tabListRef.current;
    if (!listEl) return;

    const ro = new ResizeObserver(() => updateBounds());
    ro.observe(listEl);
    window.addEventListener('resize', updateBounds);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, [updateBounds]);

  return (
    <section
      id="install"
      className="scroll-mt-20 border-t border-[var(--rl-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="text-[2.25rem] font-bold tracking-[-0.03em] text-[var(--rl-text)] sm:text-[2.75rem]">
            Install
          </h2>

          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Platform install guide"
            className="relative inline-flex rounded-2xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)] p-1.5"
          >
            {/* Fluid stretching pill indicator */}
            {bounds.ready && (
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ left: bounds.left, right: bounds.right }}
                transition={{
                  left: direction === -1 ? LEADING_SPRING : TRAILING_SPRING,
                  right: direction === 1 ? LEADING_SPRING : TRAILING_SPRING,
                }}
                className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-xl border border-[var(--rl-hairline-strong)] bg-[var(--rl-surface-elevated)] shadow-sm"
              />
            )}

            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    buttonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`relative z-10 cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[var(--rl-text)]'
                      : 'text-[var(--rl-muted)] hover:text-[var(--rl-text)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="surface-card mt-8 rounded-3xl p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {current.steps && (
                <ol className="space-y-2.5 text-[14px] text-[var(--rl-text)] sm:text-[15px]">
                  {current.steps.map((step, i) => (
                    <li key={step} className="flex items-baseline gap-4">
                      <span className="font-mono text-sm font-semibold text-[var(--rl-accent)]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {current.commands && (
                <div className="code-surface flex items-center gap-4 rounded-2xl p-4 sm:p-5">
                  <pre className="code-scroll min-w-0 flex-1 overflow-x-auto pb-1 font-mono text-[12.5px] leading-7 text-[var(--rl-text)] sm:text-[13px]">
                    <code>{current.commands}</code>
                  </pre>
                  <CopyButton text={current.commands} label="Copy" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
