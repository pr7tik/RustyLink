import { PageShell } from '../components/PageShell';
import { LAST_UPDATED, OWNER_NAME, SUPPORT_EMAIL } from '../data/site';
import type { PageRoute } from '../hooks/useRoute';

interface PrivacyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <PageShell
      title="Privacy Policy"
      subtitle="How RustyLink handles your devices, network traffic, and this website."
      meta={`Last updated: ${LAST_UPDATED}`}
      onNavigate={onNavigate}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">1. Overview</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          RustyLink is developed and maintained by {OWNER_NAME}. RustyLink is built as a direct,
          peer-to-peer remote access tool with no central RustyLink cloud server, no user accounts,
          and no built-in analytics or advertising SDKs.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">2. Local-only application data</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          Pairing certificates, device identifiers, fingerprints, and preferences are generated and
          stored strictly on your own devices. All remote desktop streams, terminal sessions, file
          transfers, camera video, and microphone audio travel directly between your paired devices
          over encrypted mutual TLS 1.3 and are never sent to {OWNER_NAME}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">3. Device permissions</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          RustyLink requests permissions only to provide features you explicitly use, such as
          camera access for QR pairing and optional live streaming, microphone access for audio
          streaming, screen capture for remote desktop, and storage access for file transfers. Host
          notifications remain visible whenever desktop, camera, or microphone streaming is active.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">4. This website</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          This website does not use advertising cookies or third-party tracking scripts. Your browser
          stores your chosen theme preference (Dark or Light) locally in{' '}
          <code className="font-mono text-xs text-[var(--rl-text)]">localStorage</code>. To display
          up-to-date release metadata, the site may request public release information from GitHub&apos;s
          API (<code className="font-mono text-xs text-[var(--rl-text)]">api.github.com</code>),
          and font files may be loaded from Google Fonts. Those services operate under their own
          privacy policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">5. Third-party networks</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          If you choose to connect devices over Tailscale or download binaries from GitHub
          Releases, your use of those services is governed by their respective privacy policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">6. Changes to this policy</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          This Privacy Policy may be updated from time to time. Changes will be posted on this page
          with an updated date above.
        </p>
      </section>

      <section className="surface-card space-y-2 rounded-2xl p-6">
        <h2 className="text-lg font-medium text-[var(--rl-text)]">Contact</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)]">
          For privacy questions or concerns, email{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-medium text-[var(--rl-text)] underline decoration-[var(--rl-hairline-strong)] underline-offset-4 transition-colors hover:decoration-[var(--rl-accent)]"
          >
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </section>
    </PageShell>
  );
}
