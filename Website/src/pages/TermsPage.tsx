import { PageShell } from '../components/PageShell';
import { JURISDICTION, LAST_UPDATED, OWNER_NAME, SUPPORT_EMAIL } from '../data/site';
import type { PageRoute } from '../hooks/useRoute';

interface TermsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <PageShell
      title="Terms of Service"
      subtitle="Simple terms governing the use of RustyLink software and this website."
      meta={`Last updated: ${LAST_UPDATED}`}
      onNavigate={onNavigate}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">1. Acceptance of terms</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          By downloading, installing, or using RustyLink or this website, you agree to these Terms
          of Service. If you do not agree, do not use the software or website.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">2. Authorized use only</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          You may only use RustyLink to access, monitor, or control devices that you own or have
          explicit permission to manage. You are solely responsible for securing your paired
          devices, physical access, Tailscale account, and local network, and for revoking any
          device that is lost or no longer trusted.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">3. Prohibited conduct</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          You agree not to use RustyLink for unauthorized access, surveillance without consent,
          distribution of malware, or any activity that violates applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">4. Disclaimer of warranties</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          RustyLink is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
          warranty of any kind, express or implied, including but not limited to merchantability,
          fitness for a particular purpose, or uninterrupted availability.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">5. Limitation of liability</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          To the maximum extent permitted by law, {OWNER_NAME} shall not be liable for any direct,
          indirect, incidental, special, or consequential damages arising from your use of or
          inability to use RustyLink, including data loss, downtime, or unauthorized access caused
          by compromised credentials or devices.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-medium text-[var(--rl-text)]">6. Governing law</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          These terms are governed by and construed in accordance with the laws of {JURISDICTION}.
        </p>
      </section>

      <section className="surface-card space-y-2 rounded-2xl p-6">
        <h2 className="text-lg font-medium text-[var(--rl-text)]">Questions</h2>
        <p className="text-sm leading-relaxed text-[var(--rl-muted)]">
          If you have any questions regarding these terms, contact{' '}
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
