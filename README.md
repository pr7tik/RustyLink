<p align="center">
  <img src="AppLogo.png" alt="RustyLink Logo" width="110" />
</p>

<h1 align="center">RustyLink</h1>

<p align="center">
  Fast, private, self-hosted remote access from <strong>Android</strong> to <strong>Arch Linux (Hyprland)</strong>, <strong>Windows 10/11</strong>, and <strong>another Android phone</strong>.<br/>
  No cloud server. No account. No subscription(Yet).
</p>

---

## Features

- **Remote Desktop** — Real-time hardware-accelerated H.264 screen sharing with native aspect ratio, auto-fullscreen landscape rotation, laptop-style trackpad gestures (1-finger move/tap = left click, 2-finger tap = right click, 2-finger scroll), live typing, and hold-to-repeat Backspace.
- **Android → Android Control** — One APK works as both **Controller** and **Host** over Wi-Fi or Tailscale with **Direct Touch** mode, double-tap to wake, and optional **Ultra-Dim Brightness** (default Off, in the 3-dot streaming menu).
- **Direct Remote Control** — Volume, brightness, Lock, Sleep, Reboot, and Shutdown without opening remote desktop.
- **Terminal & Shell** — Run commands or open an interactive terminal session directly from your phone.
- **File Sharing** — Browse, upload, download, download entire folders, rename, move, and delete files between your phone and PC.
- **Camera & Microphone** — Stream your PC's camera and microphone simultaneously and independently with visible privacy indicators.
- **System Monitoring & Temp Alerts** — Live CPU, RAM, temperature, disk, network throughput, battery indicator, and uptime — plus background **PC Temperature Alerts** (default **On** at **60°C**, configurable in Settings).
- **Embedded Phone Mirroring (Linux GUI)** — Mirror your Android screen directly inside `rustylink-gui` via embedded `scrcpy-server`.
- **Auto OS Detection** — Automatically detects whether you're connected to **Arch Linux**, **Windows**, or **Android**.
- **Seamless Connectivity** — Automatically picks the fastest path between **USB**, **Wi-Fi / Hotspot**, and **Tailscale** — works locally, offline, or anywhere in the world.
- **Persistent QR Pairing** — Pair via live camera scan, **Upload QR from Gallery**, or **Manual JSON** (QR/JSON stays valid until you generate a new one).

---

## Downloads

Download the latest version from **[GitHub Releases](https://github.com/pr7tik/RustyLink/releases/latest)**:

| Platform | File |
| --- | --- |
| **Arch Linux / CachyOS (Hyprland)** | `rustylink-linux-x86_64.tar.gz` + `install.sh` |
| **Windows 10 / 11** | `RustyLink-windows-x64.exe` |
| **Android (Controller & Host)** | `RustyLink-android.apk` |

---

## Installation

### 1. Arch Linux / CachyOS (Hyprland — GUI + Service + CLI)

No Rust or compiling required. Run:

```bash
curl -fsSL https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh | bash
```

This installs:
- `rustylink-agent.service` — lightweight always-running background service (`systemd --user`)
- `rustylink-gui` — native desktop GUI app (with feature activation checklist & embedded phone mirroring)
- `rustylinkctl` — terminal CLI sharing the same background service

**If `ufw` firewall is enabled** (needed for direct Wi-Fi / phone hotspot):
```bash
sudo ufw allow 53317/udp comment "RustyLink"
```

**Pair your phone:**
```bash
rustylinkctl pair
```
*(Or open `rustylink-gui` and click Pair Phone.)*

**(Optional) Common CLI commands:**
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
2. Run the app (allow UDP port `53317` through Windows Firewall if prompted).
3. Click **Pair Phone** inside the app and scan the QR code with RustyLink on Android.

---

### 3. Android (Controller & Host Mode)

1. Download `RustyLink-android.apk` from [Releases](https://github.com/pr7tik/RustyLink/releases/latest).
2. Install the APK on your phone.
3. Tap **Pair PC** → **Scan QR**, **Upload QR from Gallery**, or **Manual JSON** to pair with your Arch Linux PC, Windows PC, or another Android phone.

> Works over **USB cable** (with USB debugging ON — `rustylink-agent` automatically maintains `adb reverse`), **same Wi-Fi / phone hotspot** (even with mobile data OFF), or **Tailscale** from anywhere.

#### Optional: Control Another Android Phone (Host Mode)

On the phone you want to control, tap the **Cast icon** (top-right on Home) → **Start Host** + **Start Screen Sharing**.

**Manual setup without a PC / ADB:**
1. **Allow Restricted Settings** *(fixes the grayed-out Accessibility toggle)*:
   - Open **Settings → Apps → RustyLink** (or tap **App Info** inside *Phone Host Mode*)
   - Tap **⋮** (top-right) → **Allow restricted settings** → confirm PIN/fingerprint
2. **Enable Touch Control (Accessibility):**
   - **Settings → Accessibility → RustyLink** → toggle **ON**
3. **Modify System Settings** *(only needed for Ultra-Dim Brightness)*:
   - **Settings → Apps → Special app access → Modify system settings → RustyLink** → **Allow**
4. **Battery / Background Activity:**
   - **Settings → Apps → RustyLink → Battery** → **Unrestricted** / **Allow background activity**
5. **Notifications:**
   - Allow notifications for active session indicators and PC temperature alerts.

**Or via one-time ADB** *(helper script: `packaging/android-host-prep.sh`)*:
```bash
# 1. Remove Android 13-15 "Restricted setting" lock for sideloaded APKs
adb shell appops set com.rustylink.app ACCESS_RESTRICTED_SETTINGS allow

# 2. Allow MediaProjection screen capture without blocks
adb shell appops set com.rustylink.app PROJECT_MEDIA allow

# 3. Allow Ultra-Dim Brightness toggle from controller's 3-dot menu
adb shell appops set com.rustylink.app WRITE_SETTINGS allow

# 4. Prevent Doze from killing background connection / temp alerts
adb shell dumpsys deviceidle whitelist +com.rustylink.app

# 5. Append RustyLinkInputService safely (preserves existing accessibility services!)
CURRENT="$(adb shell settings get secure enabled_accessibility_services | tr -d '\r')"
SVC="com.rustylink.app/.service.RustyLinkInputService"
if [ -z "$CURRENT" ] || [ "$CURRENT" = "null" ]; then
  adb shell settings put secure enabled_accessibility_services "$SVC"
elif ! echo ":$CURRENT:" | grep -q ":$SVC:"; then
  adb shell settings put secure enabled_accessibility_services "$CURRENT:$SVC"
fi
adb shell settings put secure accessibility_enabled 1
```

*(Both the manual steps and copyable ADB commands are also built right into **Phone Host Mode → Setup Guide** inside the app.)*

---

### 4. Remote Access from Anywhere (Tailscale)

Want to access your PC or host phone when you're away from home (on mobile data or another Wi-Fi network)? Use the free official **Tailscale** app — no port forwarding or cloud server needed.

1. **Install Tailscale** on both devices:
   - **Arch Linux:** `sudo pacman -S tailscale && sudo systemctl enable --now tailscaled && sudo tailscale up`
   - **Windows:** Download from [tailscale.com/download](https://tailscale.com/download) and sign in.
   - **Android:** Install **Tailscale** from the Play Store and sign in.
2. Sign in with the **same account** on both devices and turn Tailscale **ON**.
3. Pair once while Tailscale is running so RustyLink saves the Tailscale IP (`100.x.x.x`).
4. Done — whenever USB or local Wi-Fi isn't available, RustyLink automatically connects through Tailscale from anywhere.
