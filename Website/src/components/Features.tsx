import {
  Camera,
  FolderSync,
  MonitorPlay,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react';
import { Reveal } from './Reveal';

const FEATURES = [
  {
    title: 'Remote Desktop',
    line: 'Live screen control with touch & trackpad gestures.',
    icon: MonitorPlay,
    wide: true,
  },
  {
    title: 'Direct Controls',
    line: 'Volume, brightness, lock, sleep, shutdown.',
    icon: SlidersHorizontal,
    wide: false,
  },
  {
    title: 'Terminal',
    line: 'Commands and interactive PTY sessions.',
    icon: Terminal,
    wide: false,
  },
  {
    title: 'Files',
    line: 'Browse, upload, and download directly.',
    icon: FolderSync,
    wide: false,
  },
  {
    title: 'Camera & Mic',
    line: 'Live streams with host privacy alerts.',
    icon: Camera,
    wide: false,
  },
] as const;

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-[var(--rl-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[2.25rem] font-bold tracking-[-0.03em] text-[var(--rl-text)] sm:text-[2.75rem]">
            Features
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal
                key={feature.title}
                delay={index * 0.04}
                className={`flex ${feature.wide ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <article className="surface-card-hover flex w-full flex-col justify-between rounded-3xl p-8">
                  <div>
                    <Icon className="h-11 w-11 text-[var(--rl-accent)]" strokeWidth={1.6} />
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[var(--rl-text)]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[var(--rl-muted)]">
                      {feature.line}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
