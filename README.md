<p align="center">
  <img src="AppLogo.png" alt="RustyLink Logo" width="110" />
</p>

<h1 align="center">RustyLink</h1>

<p align="center">
  Fast, private, self-hosted remote access from <strong>Android</strong> to <strong>Arch Linux (Hyprland)</strong> and <strong>Windows 10/11</strong>.<br/>
  No cloud server. No account. No subscription.
</p>

---

## Features

- **Remote Desktop** — Real-time hardware-accelerated H.264 screen sharing with native aspect ratio, fullscreen landscape mode, and laptop-style trackpad gestures (1-finger move/tap = left click, 2-finger tap = right click, 2-finger scroll).
- **Direct Remote Control** — Volume, brightness, Lock, Sleep, Reboot, and Shutdown without opening remote desktop.
- **Terminal & Shell** — Run commands or open an interactive terminal session directly from your phone.
- **File Sharing** — Browse, download, upload, and delete files between your phone and PC.
- **Camera & Microphone** — Stream your PC's camera and microphone independently with visible privacy indicators.
- **System Monitoring** — Live CPU, RAM, temperature, disk, network throughput, battery, and uptime.
- **Auto OS Detection** — One single Android APK automatically detects whether it is connected to **Arch Linux** or **Windows**.
- **Automatic Transport Priority** — `USB (adb reverse)` → `Local Wi-Fi / Hotspot` → `Tailscale` (mTLS 1.3 + Ed25519 certificate pinning on every transport).

---

## Downloads

Download the latest binaries from **[GitHub Releases](https://github.com/pr7tik/RustyLink/releases/latest)**:

| Platform | File |
| --- | --- |
| **Arch Linux / CachyOS (Hyprland)** | `rustylink-linux-x86_64.tar.gz` + `install.sh` |
| **Windows 10 / 11** | `RustyLink-windows-x64.exe` |
| **Android** | `RustyLink-android.apk` |

---

## Installation

### 1. Arch Linux / CachyOS (Hyprland — CLI only)

No Rust or compiling required. Run:

```bash
curl -fsSL https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh | bash
```

What the installer does:
- Downloads `rustylink-linux-x86_64.tar.gz` and verifies `SHA256SUMS.txt`.
- Installs `rustylink-agent` and `rustylinkctl` to `~/.local/bin/`.
- Installs and starts the `systemd --user` service (`rustylink-agent.service`).
- Installs the desktop notification icon.
- Prints a one-line `pacman` command if any runtime dependency is missing, and a `ufw` hint if your firewall is active.

**If `ufw` firewall is enabled** (needed for direct Wi-Fi / phone hotspot):
```bash
sudo ufw allow 53317/udp comment "RustyLink"
```

**Pair your phone:**
```bash
rustylinkctl pair
```

**Common CLI commands:**
```bash
rustylinkctl status            # Agent status & active connections
rustylinkctl usb               # Manually apply adb reverse USB tunnel
rustylinkctl devices           # List paired phones
rustylinkctl revoke <id>       # Revoke a paired phone
rustylink-uninstall            # Uninstall (add --purge to remove config & pairings)
```

---

### 2. Windows 10 / 11 (Desktop GUI App)

1. Download `RustyLink-windows-x64.exe` from [Releases](https://github.com/pr7tik/RustyLink/releases/latest).
2. Run the app (allows UDP port `53317` through Windows Firewall if prompted).
3. Click **Pair Phone** inside the app and scan the QR code with RustyLink on Android.

---

### 3. Android

1. Download `RustyLink-android.apk` from [Releases](https://github.com/pr7tik/RustyLink/releases/latest).
2. Install the APK on your phone.
3. Tap **Scan QR** (or **Manual JSON**) to pair with your Arch Linux or Windows PC.

> Works over **USB cable** (with USB debugging ON — `rustylink-agent` automatically maintains `adb reverse`), **same Wi-Fi / phone hotspot** (even with mobile data OFF), or **Tailscale** from anywhere.

---

## Security

- Mutual TLS 1.3 (`Ed25519`) with SHA-256 fingerprint pinning.
- Single-use, expiring QR pairing tokens.
- Per-device capability enforcement and instant revocation.
- Rejects non-private / non-Tailscale source IPs.
- Visible host notifications whenever Remote Desktop, Camera, or Microphone is active.

---

## License

MIT
