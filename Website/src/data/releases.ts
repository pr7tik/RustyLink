export const REPO_URL = 'https://github.com/pr7tik/RustyLink';
export const RELEASES_PAGE_URL = `${REPO_URL}/releases/latest`;
export const RELEASE_API_URL = 'https://api.github.com/repos/pr7tik/RustyLink/releases/latest';
export const RELEASE_BASE_URL = `${REPO_URL}/releases/latest/download`;

export const LINUX_INSTALL_CMD = `bash -c 'sudo pacman -S --needed tailscale && sudo systemctl enable --now tailscaled && curl -fsSL https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh | bash && (command -v ufw >/dev/null && sudo ufw allow 53317/udp comment "RustyLink" || true) && systemctl --user enable --now rustylink-agent.service && sudo tailscale up && "$HOME/.local/bin/rustylinkctl" pair'`;

export const DOWNLOAD_URLS = {
  installScript: `${RELEASE_BASE_URL}/install.sh`,
  linuxArchive: `${RELEASE_BASE_URL}/rustylink-linux-x86_64.tar.gz`,
  uninstallScript: `${RELEASE_BASE_URL}/uninstall.sh`,
  windowsExe: `${RELEASE_BASE_URL}/RustyLink-windows-x64.exe`,
  androidApk: `${RELEASE_BASE_URL}/RustyLink-android.apk`,
  checksums: `${RELEASE_BASE_URL}/SHA256SUMS.txt`,
} as const;

export interface ReleaseAssetInfo {
  name: string;
  sizeBytes: number;
  downloadUrl: string;
}

export interface ReleaseInfo {
  tag: string;
  publishedAt: string | null;
  htmlUrl: string;
  isLive: boolean;
  assets: Record<string, ReleaseAssetInfo>;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  tag: 'v0.2.0',
  publishedAt: null,
  htmlUrl: RELEASES_PAGE_URL,
  isLive: false,
  assets: {
    'rustylink-linux-x86_64.tar.gz': {
      name: 'rustylink-linux-x86_64.tar.gz',
      sizeBytes: 3_895_808,
      downloadUrl: DOWNLOAD_URLS.linuxArchive,
    },
    'RustyLink-windows-x64.exe': {
      name: 'RustyLink-windows-x64.exe',
      sizeBytes: 11_144_192,
      downloadUrl: DOWNLOAD_URLS.windowsExe,
    },
    'RustyLink-android.apk': {
      name: 'RustyLink-android.apk',
      sizeBytes: 24_154_991,
      downloadUrl: DOWNLOAD_URLS.androidApk,
    },
    'install.sh': {
      name: 'install.sh',
      sizeBytes: 5_567,
      downloadUrl: DOWNLOAD_URLS.installScript,
    },
    'uninstall.sh': {
      name: 'uninstall.sh',
      sizeBytes: 1_091,
      downloadUrl: DOWNLOAD_URLS.uninstallScript,
    },
    'SHA256SUMS.txt': {
      name: 'SHA256SUMS.txt',
      sizeBytes: 432,
      downloadUrl: DOWNLOAD_URLS.checksums,
    },
  },
};

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
