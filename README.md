<p align="center">
  <img src="AppLogo.png" alt="RustyLink Logo" width="110" />
</p>

<h1 align="center">RustyLink</h1>

<p align="center">
  Fast, private, self-hosted remote access from <strong>Android</strong> to <strong>Arch Linux (Hyprland)</strong> and <strong>Windows 10/11</strong>.<br/>
  No cloud server. No account. No subscription(Yet).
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
- **Seamless Connectivity** — Automatically picks the fastest path between **USB**, **Wi-Fi / Hotspot**, and **Tailscale** — works locally, offline, or anywhere in the world.
---

## Downloads

Download the latest version from **[GitHub Releases](https://github.com/pr7tik/RustyLink/releases/latest)**:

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

**If `ufw` firewall is enabled** (needed for direct Wi-Fi / phone hotspot):
```bash
sudo ufw allow 53317/udp comment "RustyLink"
```

**Pair your phone:**
```bash
rustylinkctl pair
```

**(Optional)Common CLI commands:**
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

### 4. Remote Access from Anywhere (Tailscale)

Want to access your PC when you're away from home (on mobile data or another Wi-Fi network)? Use the free official **Tailscale** app — no port forwarding or cloud server needed.

1. **Install Tailscale** on your PC and Android phone:
   - **Arch Linux:** `sudo pacman -S tailscale && sudo systemctl enable --now tailscaled && sudo tailscale up`
   - **Windows:** Download from [tailscale.com/download](https://tailscale.com/download) and sign in.
   - **Android:** Install **Tailscale** from the Play Store and sign in.
2. Sign in with the **same account** on both devices and turn Tailscale **ON**.
3. Pair your phone once while Tailscale is running (`rustylinkctl pair` on Linux or **Pair Phone** on Windows) so your phone saves your PC's Tailscale IP (`100.x.x.x`).
4. Done — whenever USB or local Wi-Fi isn't available, RustyLink automatically connects through Tailscale from anywhere.
