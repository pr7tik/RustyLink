import { ArrowDownToLine, Monitor, Smartphone, Terminal } from 'lucide-react';
import {
  DOWNLOAD_URLS,
  LINUX_INSTALL_CMD,
  RELEASES_PAGE_URL,
  type ReleaseInfo,
} from '../data/releases';
import { CopyButton } from './CopyButton';
import { Reveal } from './Reveal';

interface DownloadsProps {
  release: ReleaseInfo;
}

export function Downloads({ release }: DownloadsProps) {
  return (
    <section
      id="downloads"
      className="scroll-mt-20 border-t border-[var(--rl-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[2.25rem] font-bold tracking-[-0.03em] text-[var(--rl-text)] sm:text-[2.75rem]">
            Downloads
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Arch Linux */}
          <Reveal delay={0} className="flex">
            <article className="surface-card-hover flex w-full flex-col justify-between rounded-3xl p-8">
              <div>
                <Terminal className="h-12 w-12 text-[var(--rl-text)]" strokeWidth={1.6} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[var(--rl-text)]">
                  Arch Linux
                </h3>
                <p className="mt-2 text-base text-[var(--rl-muted)]">Hyprland · CLI agent</p>
              </div>

              <div className="mt-8">
                <CopyButton
                  text={LINUX_INSTALL_CMD}
                  label="Copy install command"
                  copiedLabel="Copied"
                  iconClassName="h-5 w-5"
                  className="h-12 w-full justify-center rounded-xl text-base font-semibold"
                />
              </div>
            </article>
          </Reveal>

          {/* Windows */}
          <Reveal delay={0.05} className="flex">
            <article className="surface-card-hover flex w-full flex-col justify-between rounded-3xl p-8">
              <div>
                <Monitor className="h-12 w-12 text-[var(--rl-text)]" strokeWidth={1.6} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[var(--rl-text)]">
                  Windows 10 / 11
                </h3>
                <p className="mt-2 text-base text-[var(--rl-muted)]">Desktop GUI</p>
              </div>

              <div className="mt-8">
                <a
                  href={
                    release.assets['RustyLink-windows-x64.exe']?.downloadUrl ??
                    DOWNLOAD_URLS.windowsExe
                  }
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--rl-accent)] text-base font-semibold text-white transition-colors hover:bg-[var(--rl-accent-hover)]"
                >
                  <ArrowDownToLine className="h-5 w-5" />
                  <span>Download .exe</span>
                </a>
              </div>
            </article>
          </Reveal>

          {/* Android */}
          <Reveal delay={0.1} className="flex">
            <article className="surface-card-hover flex w-full flex-col justify-between rounded-3xl p-8">
              <div>
                <Smartphone className="h-12 w-12 text-[var(--rl-text)]" strokeWidth={1.6} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[var(--rl-text)]">
                  Android
                </h3>
                <p className="mt-2 text-base text-[var(--rl-muted)]">Arch &amp; Windows APK</p>
              </div>

              <div className="mt-8">
                <a
                  href={
                    release.assets['RustyLink-android.apk']?.downloadUrl ??
                    DOWNLOAD_URLS.androidApk
                  }
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[var(--rl-hairline-strong)] bg-[var(--rl-surface-elevated)] text-base font-semibold text-[var(--rl-text)] transition-colors hover:border-[var(--rl-accent-border)]"
                >
                  <ArrowDownToLine className="h-5 w-5" />
                  <span>Download .apk</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-7 text-base font-medium text-[var(--rl-muted)]">
          <a
            href={release.htmlUrl || RELEASES_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--rl-text)]"
          >
            All releases →
          </a>
        </div>
      </div>
    </section>
  );
}
