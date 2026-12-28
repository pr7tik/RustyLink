import { PageShell } from '../components/PageShell';
import { COPYRIGHT_YEAR, OWNER_NAME, SUPPORT_EMAIL } from '../data/site';
import type { PageRoute } from '../hooks/useRoute';

interface LicensesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const RUST_DEPS = [
  { name: 'tokio / tokio-util / tokio-rustls', license: 'MIT', role: 'Async runtime & TLS streams' },
  { name: 'quinn', license: 'MIT / Apache-2.0', role: 'QUIC transport protocol' },
  { name: 'rustls / rcgen / sha2 / subtle', license: 'Apache-2.0 / ISC / MIT', role: 'mTLS 1.3, Ed25519 certs & hashing' },
  { name: 'serde / serde_json / toml / postcard', license: 'MIT / Apache-2.0', role: 'Serialization & config parsing' },
  { name: 'clap', license: 'MIT / Apache-2.0', role: 'CLI argument parsing' },
  { name: 'gstreamer / gstreamer-app', license: 'MIT / Apache-2.0', role: 'Media encoding & streaming bindings' },
  { name: 'wayland-client / wayland-protocols-*', license: 'MIT', role: 'Wayland / Hyprland integration' },
  { name: 'portable-pty', license: 'MIT', role: 'Cross-platform interactive PTY sessions' },
  { name: 'yamux', license: 'MIT / Apache-2.0', role: 'Stream multiplexing' },
  { name: 'qrcode / base64 / hex / uuid', license: 'MIT / Apache-2.0', role: 'QR pairing & identifiers' },
  { name: 'anyhow / thiserror / tracing', license: 'MIT / Apache-2.0', role: 'Error handling & structured logging' },
  { name: 'jni', license: 'MIT / Apache-2.0', role: 'Android JNI bindings' },
] as const;

const WEB_DEPS = [
  { name: 'React & React DOM', license: 'MIT', role: 'UI library' },
  { name: 'Framer Motion', license: 'MIT', role: 'Animations & transitions' },
  { name: 'Lucide React', license: 'ISC', role: 'Icons' },
  { name: 'Tailwind CSS', license: 'MIT', role: 'Utility-first styling' },
  { name: 'Vite & TypeScript', license: 'MIT / Apache-2.0', role: 'Build tooling & typing' },
  { name: 'Inter & JetBrains Mono', license: 'SIL OFL 1.1', role: 'Typography' },
] as const;

export function LicensesPage({ onNavigate }: LicensesPageProps) {
  return (
    <PageShell
      title="Licenses & Copyright"
      subtitle="Third-party dependency acknowledgements, copyright ownership, and trademark notices."
      onNavigate={onNavigate}
    >
      {/* Copyright & Trademark */}
      <section className="space-y-4">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Copyright &amp; Trademark
        </h2>
        <div className="surface-card space-y-4 rounded-2xl p-6 text-sm leading-relaxed text-[var(--rl-muted)] sm:text-[15px]">
          <p>
            <strong className="font-medium text-[var(--rl-text)]">
              &copy; {COPYRIGHT_YEAR} {OWNER_NAME}.
            </strong>{' '}
            The RustyLink name, logo mark, and website design are maintained by {OWNER_NAME}.
          </p>
          <p>
            All third-party product names, logos, and trademarks mentioned on this website —
            including <span className="text-[var(--rl-text)]">Rust</span>,{' '}
            <span className="text-[var(--rl-text)]">Arch Linux</span>,{' '}
            <span className="text-[var(--rl-text)]">Hyprland</span>,{' '}
            <span className="text-[var(--rl-text)]">Windows</span>,{' '}
            <span className="text-[var(--rl-text)]">Android</span>,{' '}
            <span className="text-[var(--rl-text)]">Tailscale</span>, and{' '}
            <span className="text-[var(--rl-text)]">GitHub</span> — are the property of their
            respective owners and are used solely for identification and compatibility purposes.
            RustyLink is an independent project and is not affiliated with or endorsed by those
            organizations.
          </p>
        </div>
      </section>

      {/* Rust Dependencies */}
      <section className="space-y-4">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Third-Party Dependencies (Core &amp; Host Agents)
        </h2>
        <p className="text-sm text-[var(--rl-muted)]">
          RustyLink gratefully builds on the following open-source libraries. Each package remains
          subject to its respective license terms.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--rl-hairline)] text-xs font-medium text-[var(--rl-muted)] uppercase">
                <th className="px-6 py-4">Package</th>
                <th className="px-6 py-4">License</th>
                <th className="px-6 py-4">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rl-hairline)]">
              {RUST_DEPS.map((dep) => (
                <tr key={dep.name}>
                  <td className="px-6 py-3.5 font-mono text-[12.5px] text-[var(--rl-text)]">
                    {dep.name}
                  </td>
                  <td className="px-6 py-3.5 text-[var(--rl-muted)]">{dep.license}</td>
                  <td className="px-6 py-3.5 text-[var(--rl-muted)]">{dep.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Website Dependencies */}
      <section className="space-y-4">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Third-Party Dependencies (Website)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--rl-hairline)] text-xs font-medium text-[var(--rl-muted)] uppercase">
                <th className="px-6 py-4">Package</th>
                <th className="px-6 py-4">License</th>
                <th className="px-6 py-4">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rl-hairline)]">
              {WEB_DEPS.map((dep) => (
                <tr key={dep.name}>
                  <td className="px-6 py-3.5 font-medium text-[var(--rl-text)]">{dep.name}</td>
                  <td className="px-6 py-3.5 text-[var(--rl-muted)]">{dep.license}</td>
                  <td className="px-6 py-3.5 text-[var(--rl-muted)]">{dep.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="surface-card rounded-2xl p-6 text-sm leading-relaxed text-[var(--rl-muted)]">
        If you notice an attribution error or trademark concern, please email{' '}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[var(--rl-text)] underline decoration-[var(--rl-hairline-strong)] underline-offset-4 transition-colors hover:decoration-[var(--rl-accent)]"
        >
          {SUPPORT_EMAIL}
        </a>{' '}
        and it will be promptly reviewed and updated.
      </section>
    </PageShell>
  );
}
