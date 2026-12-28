import { CopyButton } from '../components/CopyButton';
import { PageShell } from '../components/PageShell';
import { LINUX_INSTALL_CMD } from '../data/releases';
import type { PageRoute } from '../hooks/useRoute';

interface DocsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const DOC_SECTIONS = [
  { id: 'platforms', label: 'Supported Platforms' },
  { id: 'installation', label: 'Installation' },
  { id: 'usage', label: 'Usage' },
  { id: 'troubleshooting', label: 'Troubleshooting' },
  { id: 'faq', label: 'FAQs' },
] as const;

const CLI_COMMANDS = `rustylinkctl status            # Agent status & active connections
rustylinkctl pair              # Generate a single-use QR pairing code
rustylinkctl usb               # Manually apply adb reverse USB tunnel
rustylinkctl devices           # List paired Android devices
rustylinkctl revoke <id>       # Revoke access for a paired device
rustylink-uninstall            # Uninstall (add --purge to delete config & pairings)`;

const FAQS = [
  {
    q: 'Does RustyLink use a cloud server or require an account?',
    a: 'No. Connections run directly peer-to-peer between your Android device and your PC over USB, local Wi-Fi/hotspot, or your own Tailscale tailnet. There is no RustyLink cloud server, login, or subscription.',
  },
  {
    q: 'Can I use it with mobile data turned off?',
    a: 'Yes. Over USB (with USB debugging enabled) or when your phone and PC share a Wi-Fi network or phone hotspot, RustyLink works completely offline.',
  },
  {
    q: 'How is the connection secured?',
    a: 'Every transport uses mutual TLS 1.3 with Ed25519 keys and SHA-256 fingerprint pinning. Pairing tokens are single-use and expire automatically, and you can revoke any device instantly.',
  },
  {
    q: 'Do I need separate Android apps for Linux and Windows?',
    a: 'No. One single RustyLink APK connects to both Arch Linux (Hyprland) and Windows 10/11 hosts and detects the operating system automatically.',
  },
  {
    q: 'How do I remove RustyLink from Arch Linux?',
    a: 'Run rustylink-uninstall to remove the binaries and service. Add --purge if you also want to delete saved configuration and paired device certificates.',
  },
] as const;

export function DocsPage({ onNavigate }: DocsPageProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageShell
      title="Documentation"
      subtitle="Installation, usage, troubleshooting, supported platforms, and frequently asked questions."
      onNavigate={onNavigate}
    >
      {/* Quick jump navigation */}
      <nav aria-label="Documentation sections" className="flex flex-wrap gap-2">
        {DOC_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            className="cursor-pointer rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)] px-4 py-2 text-sm font-medium text-[var(--rl-muted)] transition-colors hover:border-[var(--rl-accent-border)] hover:text-[var(--rl-text)]"
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Supported Platforms */}
      <section id="platforms" className="scroll-mt-28 space-y-5">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Supported Platforms
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-lg font-medium text-[var(--rl-text)]">Arch Linux / CachyOS</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Hyprland on Wayland (x86_64). Runs as a lightweight{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">systemd --user</code>{' '}
              agent managed with{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">rustylinkctl</code>.
            </p>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-lg font-medium text-[var(--rl-text)]">Windows 10 / 11</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              64-bit standalone desktop GUI executable with built-in QR pairing, file transfers
              view, and paired device management.
            </p>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-lg font-medium text-[var(--rl-text)]">Android</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Single shared APK that connects to both Arch Linux and Windows hosts with automatic
              OS detection.
            </p>
          </div>
        </div>
      </section>

      {/* Installation */}
      <section id="installation" className="scroll-mt-28 space-y-6">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Installation
        </h2>

        <div className="surface-card space-y-4 rounded-2xl p-6">
          <h3 className="text-lg font-medium text-[var(--rl-text)]">Arch Linux (One-line setup)</h3>
          <p className="text-sm leading-relaxed text-[var(--rl-muted)]">
            Installs Tailscale, downloads and verifies the RustyLink release archive, opens UDP
            port <code className="font-mono text-xs text-[var(--rl-text)]">53317</code> if{' '}
            <code className="font-mono text-xs text-[var(--rl-text)]">ufw</code> is available,
            starts the agent service, and launches QR pairing:
          </p>
          <div className="code-surface flex items-center gap-4 rounded-xl p-4">
            <pre className="code-scroll min-w-0 flex-1 overflow-x-auto pb-1 font-mono text-[12.5px] leading-7 text-[var(--rl-text)]">
              <code>{LINUX_INSTALL_CMD}</code>
            </pre>
            <CopyButton text={LINUX_INSTALL_CMD} label="Copy" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-lg font-medium text-[var(--rl-text)]">Windows 10 / 11</h3>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              <li>1. Download and run <code className="font-mono text-xs text-[var(--rl-text)]">RustyLink-windows-x64.exe</code>.</li>
              <li>2. Allow UDP port <code className="font-mono text-xs text-[var(--rl-text)]">53317</code> in Windows Firewall when prompted.</li>
              <li>3. Click <strong className="font-medium text-[var(--rl-text)]">Pair Phone</strong> and scan the QR code.</li>
            </ol>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-lg font-medium text-[var(--rl-text)]">Android</h3>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              <li>1. Download and install <code className="font-mono text-xs text-[var(--rl-text)]">RustyLink-android.apk</code>.</li>
              <li>2. Tap <strong className="font-medium text-[var(--rl-text)]">Scan QR</strong> (or <strong className="font-medium text-[var(--rl-text)]">Manual JSON</strong>) to pair.</li>
              <li>3. Choose a link or let RustyLink pick automatically.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section id="usage" className="scroll-mt-28 space-y-6">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">Usage</h2>

        <div className="surface-card space-y-4 rounded-2xl p-6">
          <h3 className="text-lg font-medium text-[var(--rl-text)]">Connection priority</h3>
          <p className="text-sm leading-relaxed text-[var(--rl-muted)]">
            RustyLink automatically selects the fastest verified transport available:
          </p>
          <ol className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
            <li className="rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-code-bg)] p-4">
              <p className="font-mono text-xs text-[var(--rl-accent)]">01 · Fastest</p>
              <p className="mt-1 font-medium text-[var(--rl-text)]">USB (adb reverse)</p>
              <p className="mt-1 text-xs text-[var(--rl-muted)]">Lowest latency, works offline.</p>
            </li>
            <li className="rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-code-bg)] p-4">
              <p className="font-mono text-xs text-[var(--rl-accent)]">02 · Local</p>
              <p className="mt-1 font-medium text-[var(--rl-text)]">Wi-Fi / Hotspot</p>
              <p className="mt-1 text-xs text-[var(--rl-muted)]">Direct LAN over UDP 53317.</p>
            </li>
            <li className="rounded-xl border border-[var(--rl-hairline)] bg-[var(--rl-code-bg)] p-4">
              <p className="font-mono text-xs text-[var(--rl-accent)]">03 · Remote</p>
              <p className="mt-1 font-medium text-[var(--rl-text)]">Tailscale</p>
              <p className="mt-1 text-xs text-[var(--rl-muted)]">Works anywhere on your tailnet.</p>
            </li>
          </ol>
        </div>

        <div className="surface-card space-y-4 rounded-2xl p-6">
          <h3 className="text-lg font-medium text-[var(--rl-text)]">Remote desktop gestures</h3>
          <ul className="space-y-2 text-sm text-[var(--rl-muted)]">
            <li><span className="font-medium text-[var(--rl-text)]">1-finger move / tap:</span> Move cursor and left click.</li>
            <li><span className="font-medium text-[var(--rl-text)]">2-finger tap:</span> Right click.</li>
            <li><span className="font-medium text-[var(--rl-text)]">2-finger drag:</span> Scroll up, down, left, or right.</li>
          </ul>
        </div>

        <div className="surface-card space-y-4 rounded-2xl p-6">
          <h3 className="text-lg font-medium text-[var(--rl-text)]">Linux CLI reference</h3>
          <div className="code-surface flex items-start gap-4 rounded-xl p-4">
            <pre className="code-scroll min-w-0 flex-1 overflow-x-auto pb-1 font-mono text-[12.5px] leading-7 text-[var(--rl-text)]">
              <code>{CLI_COMMANDS}</code>
            </pre>
            <CopyButton text={CLI_COMMANDS} label="Copy" />
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section id="troubleshooting" className="scroll-mt-28 space-y-5">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">
          Troubleshooting
        </h2>
        <div className="divide-y divide-[var(--rl-hairline)] overflow-hidden rounded-2xl border border-[var(--rl-hairline)] bg-[var(--rl-surface)]">
          <div className="p-6">
            <h3 className="text-base font-medium text-[var(--rl-text)]">
              Phone cannot connect over Wi-Fi or Hotspot
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Confirm UDP port <code className="font-mono text-xs text-[var(--rl-text)]">53317</code>{' '}
              is allowed through your firewall. On Arch with{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">ufw</code>, run{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">
                sudo ufw allow 53317/udp comment &quot;RustyLink&quot;
              </code>
              . On Windows, allow RustyLink in Windows Defender Firewall for private networks.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-base font-medium text-[var(--rl-text)]">
              USB mode is not detected
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Enable <strong className="font-medium text-[var(--rl-text)]">USB debugging</strong>{' '}
              in Android Developer Options, accept the RSA prompt on your phone, and verify your PC
              sees it with <code className="font-mono text-xs text-[var(--rl-text)]">adb devices</code>.
              On Arch Linux, run{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">rustylinkctl usb</code> to
              re-apply the reverse tunnel manually.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-base font-medium text-[var(--rl-text)]">
              Tailscale remote access fails
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Ensure both your PC and Android phone are signed into the same Tailscale tailnet and
              that <code className="font-mono text-xs text-[var(--rl-text)]">tailscaled</code> is
              running. Non-private and non-Tailscale source IPs are rejected by design.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-base font-medium text-[var(--rl-text)]">
              Agent service is not running on Arch Linux
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">
              Check status with{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">rustylinkctl status</code>{' '}
              or inspect logs via{' '}
              <code className="font-mono text-xs text-[var(--rl-text)]">
                journalctl --user -u rustylink-agent.service -n 50
              </code>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="scroll-mt-28 space-y-5">
        <h2 className="text-2xl font-medium tracking-tight text-[var(--rl-text)]">FAQs</h2>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="surface-card rounded-2xl p-6">
              <h3 className="text-base font-medium text-[var(--rl-text)]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--rl-muted)]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
