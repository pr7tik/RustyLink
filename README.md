<p align="center">
  <img src="AppLogo.png" alt="RustyLink Logo" width="110" />
</p>

<h1 align="center">RustyLink</h1>

<p align="center">
  Fast, private, self-hosted remote access from <strong>Android</strong> to <strong>Arch Linux (Hyprland)</strong>, <strong>Windows 10/11</strong>, and <strong>Android</strong>.<br/>
  No cloud server. No account. No subscription(Yet).
</p>

<p align="center">
  <a href="https://rustylink.pages.dev"><strong>Website (rustylink.pages.dev)</strong></a> ·
  <a href="https://github.com/pr7tik/RustyLink/releases/latest"><strong>Latest Releases</strong></a>
</p>

---

## Features

| Feature | Description |
| --- | --- |
| **Remote Desktop** | Hardware-accelerated H.264 streaming, native aspect ratio, auto-fullscreen landscape, trackpad gestures, live typing & hold-to-repeat Backspace |
| **Android → Android** | Single APK acts as **Controller** or **Host** with Direct Touch mode, double-tap wake, and optional Ultra-Dim Brightness |
| **Direct Control** | Volume, brightness, Lock, Sleep, Reboot, and Shutdown without opening remote desktop |
| **Terminal & Shell** | Run shell commands or open an interactive terminal directly from your phone |
| **File Sharing** | Browse, upload, download, download entire folders, rename, move, and delete files |
| **Camera & Mic** | Independent simultaneous streaming with visible privacy indicators |
| **Monitoring & Alerts** | Live CPU, RAM, temperature, disk, network, battery, uptime + background **PC Temperature Alerts** (default **On**, **60°C**) |
| **Connectivity** | Auto-selects **USB**, **Wi-Fi / Hotspot**, or **Tailscale** with auto OS detection (**Arch Linux**, **Windows**, **Android**) |
| **Persistent Pairing** | Live camera QR scan, **Upload QR from Gallery**, or **Manual JSON** — stays valid until you generate a new one |
| **Phone Mirroring** | Embedded `scrcpy-server` mirroring inside `rustylink-gui` on Arch Linux |

---

## Downloads

Get the latest binaries from **[rustylink.pages.dev](https://rustylink.pages.dev)** or **[GitHub Releases](https://github.com/pr7tik/RustyLink/releases/latest)**:

| Platform | File |
| --- | --- |
| **Arch Linux / CachyOS (Hyprland)** | `rustylink-linux-x86_64.tar.gz` + `install.sh` |
| **Windows 10 / 11** | `RustyLink-windows-x64.exe` |
| **Android (Controller & Host)** | `RustyLink-android.apk` |

---

## Installation

### Arch Linux / CachyOS (Hyprland)

```bash
curl -fsSL https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh | bash
```

Installs **`rustylink-agent.service`** (background daemon), **`rustylink-gui`** (desktop app), and **`rustylinkctl`** (CLI).

If `ufw` firewall is enabled (for direct Wi-Fi / hotspot):

```bash
sudo ufw allow 53317/udp comment "RustyLink"
```

Pair your phone with **`rustylinkctl pair`** (or inside `rustylink-gui`).

<details>
<summary><strong>Common CLI commands</strong></summary>

```bash
rustylinkctl status            # Agent status & active connections
rustylinkctl usb               # Manually apply adb reverse USB tunnel
rustylinkctl devices           # List paired phones
rustylinkctl revoke <id>       # Revoke a paired phone
rustylink-uninstall            # Uninstall (add --purge to remove config & pairings)
```

</details>

---

### Windows 10 / 11

1. Download and run `RustyLink-windows-x64.exe` from **[Releases](https://github.com/pr7tik/RustyLink/releases/latest)**.
2. Allow UDP port `53317` through Windows Firewall if prompted.
3. Click **Pair Phone** inside the app and scan the QR code from Android.

---

### Android (Controller & Host)

1. Download and install `RustyLink-android.apk` from **[Releases](https://github.com/pr7tik/RustyLink/releases/latest)**.
2. Tap **Pair PC** → **Scan QR**, **Upload QR from Gallery**, or **Manual JSON**.

> Works over **USB cable** (USB debugging ON), **local Wi-Fi / hotspot** (even with mobile data OFF), or **Tailscale** from anywhere.

#### Control Another Android Phone (Host Mode)

On the phone you want to control, tap the **Cast icon** (top-right on Home) → **Start Host** + **Start Screen Sharing**.

| Step | Setting (No PC / ADB required) |
| --- | --- |
| **1. Restricted Settings** | **App Info** → **⋮** (top-right) → **Allow restricted settings** |
| **2. Touch Control** | **Settings → Accessibility → RustyLink** → **ON** |
| **3. Ultra-Dim Brightness** *(optional)* | **Special app access → Modify system settings → RustyLink** → **Allow** |
| **4. Background Activity** | **App Info → Battery** → **Unrestricted** |
| **5. Notifications** | Allow notifications for active session & temp alerts |

<details>
<summary><strong>Optional one-time ADB setup commands</strong></summary>

Or run `./packaging/android-host-prep.sh` directly.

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

</details>

---

### Remote Access Anywhere (Tailscale)

No port forwarding or cloud server needed:

1. Install **Tailscale** on your devices ([Linux](https://tailscale.com/download/linux) · [Windows](https://tailscale.com/download) · [Android](https://play.google.com/store/apps/details?id=com.tailscale.ipn)).
2. Sign in with the **same account** and turn Tailscale **ON**.
3. Pair once while Tailscale is active so the `100.x.x.x` IP is saved — RustyLink will automatically fall back to Tailscale whenever USB or local Wi-Fi isn't available.

---

<p align="center">
  <a href="https://rustylink.pages.dev">rustylink.pages.dev</a>
</p>
