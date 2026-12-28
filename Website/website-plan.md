# RustyLink Website — Design & Phased Implementation Plan

> **To start building in a new chat:**  
> `Read Website/website-plan.md and start Phase 1.`

---

## 1. Objective & Brand Identity

Build a **premium, clean, minimal, ultra-fast** official landing & download website for **RustyLink** (`https://github.com/pr7tik/RustyLink`) — remote access from **Android** to **Arch Linux (Hyprland)** and **Windows 10/11**, **built in Rust** with zero cloud and zero bloat.

### Visual Direction (Matches the App 1:1)
- **Aesthetic:** Minimalist precision engineering (think Linear / Raycast / Apple hardware pages — generous whitespace, sharp hierarchy, subtle motion, zero clutter or cheesy neon).
- **Theme:** Pure-black AMOLED **Dark mode** (default) with a smooth animated **Light mode** toggle matching the Android & Windows apps:
  - **Dark:** Background `#000000`, Surface `#0C0C0F`, Hairline `#1E1E24`, Text `#F5F5F7`, Muted `#9A9AA0`, Accent `#D62828` (crimson red), Live status `#2DD4BF` (teal).
  - **Light:** Background `#F4F4F6`, Surface `#FFFFFF`, Hairline `#DFDFE6`, Text `#111114`, Muted `#5E5E6B`, Accent `#C81E2B`, Live status `#0D9488`.
- **Logo:** Reuse `../AppLogo.png` (white monitor + red chain link).
- **Typography:** Clean geometric sans (`Inter` or `Geist`) + crisp monospace (`JetBrains Mono`) for CLI commands and stats.

---

## 2. Recommended Tech Stack

- **Framework:** **Astro** (or **Next.js / Vite + React**) — static-first, near-zero JS, instant loads, easy deploy on **GitHub Pages**, **Vercel**, or **Cloudflare Pages**.
  - *Recommended:* **Vite + React + Tailwind CSS + Framer Motion** (or Astro + Tailwind) for crisp micro-interactions, smooth Dark/Light animated transitions, and minimal bundle size.
- **Icons:** `lucide-react` (clean thin stroke icons matching the Android app).
- **Hosting:** Free static hosting (GitHub Pages / Vercel / Cloudflare Pages).
- **Dynamic Downloads:** Optionally fetch the latest release tag & asset sizes live from `https://api.github.com/repos/pr7tik/RustyLink/releases/latest` (with hardcoded fallback links to `https://github.com/pr7tik/RustyLink/releases/latest/download/...`).

---

## 3. Site Structure (Single-Page Landing + Clean Docs/Install Anchor)

1. **Top Navigation Bar** *(minimal, sticky frosted glass)*
   - Left: RustyLink logo + wordmark
   - Center: `Features` · `Downloads` · `Install` · `Security`
   - Right: Animated Dark/Light toggle · `GitHub` icon button

2. **Hero Section** *(above the fold, zero clutter)*
   - Small pill badge: `v0.2.0 • Built in Rust`
   - Headline: **Control your PC. Anywhere. Zero bloat.**
   - Subheadline: *Ultra-lightweight remote desktop, terminal, files, camera, and mic from Android to Arch Linux (Hyprland) & Windows.*
   - Two buttons: **Download Latest** (primary crimson) · **Arch 1-Line Install** (copy button / secondary outline)
   - Minimal visual centerpiece: sleek layered device mockup / animated status card showing `Arch Linux` / `Windows` auto-detection + `Connected via USB / Wi-Fi / Tailscale` + real stats (`3.8 MB Linux agent`, `~10 MB Windows GUI`, `mTLS 1.3`).

3. **Why Rust (Proof Strip — Minimal 3-Column Metrics)**
   - **3.8 MB** — Arch Linux agent tarball
   - **Zero Cloud** — Direct peer-to-peer connection
   - **mTLS 1.3** — Ed25519 certificate pinning

4. **Features Grid (Clean Bento Layout — 6 Cards)**
   - **Remote Desktop** — Hardware H.264, fullscreen landscape, native aspect ratio, laptop trackpad gestures.
   - **Direct Controls** — Volume, brightness, Lock, Sleep, Reboot, Shutdown without opening desktop.
   - **Shell & Terminal** — Direct command execution and interactive PTY sessions.
   - **File Sharing** — Browse, upload, download, and delete files (built-in transfers GUI on Windows).
   - **Camera & Mic** — Independent live streaming with visible host privacy indicators.
   - **Auto OS Detection** — One Android app automatically detects **Arch Linux** vs **Windows**.

5. **Seamless Connectivity (3 Clean Pills / Diagram)**
   - Minimal horizontal flow showing automatic failover:
     - **USB** (plug in, zero latency) → **Wi-Fi / Hotspot** (works offline, no mobile data) → **Tailscale** (remote access from anywhere).

6. **Downloads Section (3 Minimal Cards — Live GitHub Release Links)**
   - **Arch Linux / CachyOS (Hyprland)** — CLI only, copyable 1-line command:
     ```bash
     curl -fsSL https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh | bash
     ```
     + link to `rustylink-linux-x86_64.tar.gz`
   - **Windows 10 / 11** — Desktop GUI app (`RustyLink-windows-x64.exe`)
   - **Android** — Shared APK (`RustyLink-android.apk`)
   - Subtle footnote link to `SHA256SUMS.txt` and GitHub Releases page.

7. **Setup Walkthrough (Tabbed: Arch Linux · Windows · Android · Tailscale)**
   - Clean animated tab switcher matching the app's bouncy indicator.
   - Copy-to-clipboard button on every command block (`rustylinkctl pair`, `ufw` rule, `tailscale`).

8. **Security Section (Minimal, Reassuring)**
   - 4 crisp single-line bullets with subtle icons:
     - Mutual TLS 1.3 (`Ed25519`) & SHA-256 fingerprint pinning
     - Single-use expiring QR pairing tokens
     - Per-device capabilities & instant revocation
     - Visible host indicators for desktop, camera, and mic

9. **Footer** *(ultra-minimal)*
   - RustyLink logo + `Built in Rust`
   - Links: `GitHub` · `Releases` · `MIT License`

---

## 4. Phased Implementation Plan

### Phase 1 — Scaffold & Design System
- Initialize project inside `Website/` (Vite + React + TypeScript + Tailwind CSS + `lucide-react` + `framer-motion`).
- Copy `../AppLogo.png` into `Website/public/logo.png` and configure favicon + OpenGraph meta tags.
- Set up CSS variables / Tailwind tokens for pure-black **Dark** & clean **Light** modes with smooth 400ms color transitions.
- Add `Inter` + `JetBrains Mono` fonts.
- **Verify:** `npm run dev` renders blank themed shell with working animated Dark/Light toggle.

### Phase 2 — Navigation, Hero & Metrics Strip
- Build sticky frosted navbar (`Features`, `Downloads`, `Install`, `Security`, Theme toggle, GitHub link).
- Build Hero section with badge, headline, CTAs, and minimal interactive/animated device connection preview card.
- Build the 3-column Rust metrics strip (`3.8 MB`, `Zero Cloud`, `mTLS 1.3`).
- **Verify:** Crisp visual hierarchy and responsive layout on desktop (`1440px`), laptop (`1280px`), and mobile (`390px`).

### Phase 3 — Features Bento, Connectivity & Security Sections
- Build 6-card Bento grid with subtle hover border highlight (hairline → crimson tint).
- Build clean 3-stage Connectivity section (`USB` → `Wi-Fi / Hotspot` → `Tailscale`).
- Build compact Security section.
- Add tasteful scroll-reveal animations (`framer-motion`, subtle fade + 12px slide, respecting `prefers-reduced-motion`).
- **Verify:** Smooth 60fps scrolling, zero layout shift, crisp contrast in both Dark and Light modes.

### Phase 4 — Downloads, Tabbed Install Guide & Live Release Info
- Build Downloads section pointing to `https://github.com/pr7tik/RustyLink/releases/latest/download/...` with live GitHub API fetch (version badge + file sizes) and graceful static fallback.
- Build animated 4-tab Setup Walkthrough (`Arch Linux`, `Windows`, `Android`, `Tailscale`) with one-click copy buttons + `"Copied"` feedback.
- Build minimal Footer.
- **Verify:** Every download URL matches the actual GitHub Release filenames (`rustylink-linux-x86_64.tar.gz`, `install.sh`, `uninstall.sh`, `RustyLink-windows-x64.exe`, `RustyLink-android.apk`, `SHA256SUMS.txt`).

### Phase 5 — Polish, Performance & Deployment
- SEO metadata (title, description, `og:image`, favicon).
- Keyboard accessibility & contrast audit for both themes.
- Production build (`npm run build`) and verify bundle size & zero console errors.
- Deploy to **Vercel / Cloudflare Pages / GitHub Pages** and link the URL in the GitHub repo **Website** field.

---

## 5. Exact Release Links (Pre-Verified)

- Repo: `https://github.com/pr7tik/RustyLink`
- Releases: `https://github.com/pr7tik/RustyLink/releases/latest`
- Linux Installer: `https://github.com/pr7tik/RustyLink/releases/latest/download/install.sh`
- Linux Archive: `https://github.com/pr7tik/RustyLink/releases/latest/download/rustylink-linux-x86_64.tar.gz`
- Linux Uninstaller: `https://github.com/pr7tik/RustyLink/releases/latest/download/uninstall.sh`
- Windows App: `https://github.com/pr7tik/RustyLink/releases/latest/download/RustyLink-windows-x64.exe`
- Android APK: `https://github.com/pr7tik/RustyLink/releases/latest/download/RustyLink-android.apk`
- Checksums: `https://github.com/pr7tik/RustyLink/releases/latest/download/SHA256SUMS.txt`
