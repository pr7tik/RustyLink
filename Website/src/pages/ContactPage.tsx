import { Github, Mail } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { PageShell } from '../components/PageShell';
import { REPO_URL } from '../data/releases';
import { OWNER_NAME, SUPPORT_EMAIL } from '../data/site';
import type { PageRoute } from '../hooks/useRoute';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <PageShell
      title="Contact & Support"
      subtitle="Questions, bug reports, security concerns, or feedback for RustyLink."
      onNavigate={onNavigate}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="surface-card flex flex-col justify-between rounded-3xl p-8">
          <div>
            <Mail className="h-9 w-9 text-[var(--rl-accent)]" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-medium tracking-tight text-[var(--rl-text)]">
              Email Support
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Direct contact with {OWNER_NAME} for support, privacy requests, or licensing
              questions.
            </p>
            <p className="mt-5 font-mono text-sm text-[var(--rl-text)]">{SUPPORT_EMAIL}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--rl-accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--rl-accent-hover)]"
            >
              Send email
            </a>
            <CopyButton
              text={SUPPORT_EMAIL}
              label="Copy email"
              copiedLabel="Copied"
              className="h-11 rounded-xl px-4 text-sm"
            />
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between rounded-3xl p-8">
          <div>
            <Github className="h-9 w-9 text-[var(--rl-text)]" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-medium tracking-tight text-[var(--rl-text)]">
              GitHub Issues
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Report reproducible bugs, share feature suggestions, or check existing troubleshooting
              threads on the repository.
            </p>
          </div>

          <div className="mt-8">
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--rl-hairline-strong)] bg-[var(--rl-surface-elevated)] px-5 text-sm font-semibold text-[var(--rl-text)] transition-colors hover:border-[var(--rl-accent-border)]"
            >
              Open GitHub Issues →
            </a>
          </div>
        </div>
      </div>

      <section className="surface-card space-y-3 rounded-2xl p-6">
        <h2 className="text-lg font-medium text-[var(--rl-text)]">
          Helpful details to include in a bug report
        </h2>
        <ul className="space-y-1.5 text-sm text-[var(--rl-muted)]">
          <li>• Host OS and version (Arch Linux / Hyprland or Windows 10/11) and Android version</li>
          <li>• Transport being used (USB, Wi-Fi / Hotspot, or Tailscale)</li>
          <li>• Steps to reproduce and any relevant error output from{' '}
            <code className="font-mono text-xs text-[var(--rl-text)]">rustylinkctl status</code>
          </li>
        </ul>
      </section>
    </PageShell>
  );
}
