<div align="center">

<img src="store-assets/dart-icon.svg" alt="Dart - Command Palette" width="96" height="96" />

# Dart - Command Palette

**Your browser tabs, one keystroke away.**<br />
Keyboard-first Chrome command palette. Zero analytics, 100% local.

<p>
  <a href="https://chromewebstore.google.com/detail/dart-command-palette/mpibmmkcpchmcilddoafibmnfeojmcbg">
    <img src="https://img.shields.io/badge/Chrome%20Web%20Store-Add%20to%20Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Add to Chrome" />
  </a>
  <a href="https://github.com/juansemprun/dart-command-palette/releases/latest">
    <img src="https://img.shields.io/github/v/release/juansemprun/dart-command-palette?style=for-the-badge&color=ff6b6b&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/Manifest-V3-10b981?style=for-the-badge" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-6366f1?style=for-the-badge" alt="Zero Dependencies" />
</p>

<p>
  <a href="#installation">Install</a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#keyboard-shortcuts">Shortcuts</a> ·
  <a href="#privacy--permissions">Privacy</a> ·
  <a href="#architecture--design-system">Architecture</a>
</p>

<br />

<img src="store-assets/screenshots/01-hero-fuzzy-search.png" alt="Dart - Command Palette fuzzy search overlay" width="100%" />

</div>

---

## Features

- **Cross-Window Fuzzy Search** — Jump to any tab by title or domain across every open Chrome window, with real-time scoring and match highlighting.
- **Pinned Tabs Dock** — Pinned tabs stay in a dedicated floating dock below the palette instead of cluttering your search results. Press `Tab` and move across with arrow keys, with native `Ctrl/Cmd+1–8` shortcut hints.
- **Complementary Shortcuts (`Ctrl+K` / `Cmd+K`)** — Fills the gaps Chrome leaves unbound without overriding native `Ctrl/Cmd+1–8`. Switch, sleep, pin, mute, duplicate, copy URL, or close any tab from one keyboard-driven Action Panel.
- **Safe Native Tab Sleeping** — Puts idle tabs to sleep using Chrome's built-in `chrome.tabs.discard` to free memory. Bulk sleep keeps your active, pinned, and audio tabs untouched.
- **Quick URL & Search Navigation** — Type any domain or local address (`github.com`, `localhost:3000`, `https://...`) to open it directly (`Enter` for new tab, `Shift+Enter` for current tab), or press `Enter` on any query to search Google.
- **Everywhere in Chrome** — Opens cleanly right over any webpage without changing its layout (`z-index: 2147483647` Shadow DOM overlay) and switches to a matching toolbar view on restricted `chrome://` pages.
- **Auto Dark & Light Glass** — Follows your system `prefers-color-scheme` and respects `prefers-reduced-motion` and `prefers-reduced-transparency`.
- **Zero Build Step & Zero Background Overhead** — Pure Vanilla ES2022+ JS + CSS with on-demand script injection. Nothing runs on your tabs until you press the shortcut.

---

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="store-assets/screenshots/02-pinned-tabs-dock.png" alt="Pinned Tabs Dock" width="100%" />
      <br />
      <sub><strong>Pinned Tabs Dock</strong> — Keep pinned tabs out of search clutter; press <code>Tab</code> then <code>←</code> / <code>→</code></sub>
    </td>
    <td align="center" width="50%">
      <img src="store-assets/screenshots/03-action-panel.png" alt="Complementary Shortcuts Action Panel" width="100%" />
      <br />
      <sub><strong>Complementary Shortcuts</strong> — Run any tab action via <code>Ctrl+K</code> / <code>Cmd+K</code> (including <code>Alt+C</code> &amp; <code>Alt+Shift+D</code>)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="store-assets/screenshots/04-sleep-tabs.png" alt="Safe Native Tab Sleeping" width="100%" />
      <br />
      <sub><strong>Safe Native Tab Sleeping</strong> — Free memory while keeping active, pinned, and audio tabs untouched</sub>
    </td>
    <td align="center" width="50%">
      <img src="store-assets/screenshots/05-themes-everywhere.png" alt="Auto Dark and Light Themes" width="100%" />
      <br />
      <sub><strong>Everywhere in Chrome</strong> — Auto Dark &amp; Light overlay plus matching toolbar view on <code>chrome://</code> pages</sub>
    </td>
  </tr>
</table>

---

## Installation

### Chrome Web Store (Recommended)

Install directly from the official listing:

👉 **[Install Dart - Command Palette on Chrome Web Store](https://chromewebstore.google.com/detail/dart-command-palette/mpibmmkcpchmcilddoafibmnfeojmcbg)**

### From GitHub Releases

1. Download the latest `dart-command-palette-v*.zip` from **[Releases](https://github.com/juansemprun/dart-command-palette/releases/latest)** and extract it.
2. Open `chrome://extensions` in Chrome and enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the extracted folder.

### From Source (Zero Build Step)

```bash
git clone https://github.com/juansemprun/dart-command-palette.git
```

1. Open `chrome://extensions` in Chrome and enable **Developer mode**.
2. Click **Load unpacked** and select the cloned `dart-command-palette` folder.
3. Press `Ctrl+Shift+K` (Windows/Linux) or `Cmd+Shift+K` (macOS) — or click the toolbar icon — on any page.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+Shift+K` / `Cmd+Shift+K` | Toggle Dart *(customizable at `chrome://extensions/shortcuts`)* |
| `↑` / `↓` or `Ctrl+P` / `Ctrl+N` | Navigate results |
| `Tab` then `←` / `→` | Focus and navigate the Pinned Tabs Dock |
| `Enter` | Switch to tab / Run command / Open URL or search |
| `Shift+Enter` | Open typed URL in current tab |
| `Ctrl+K` / `Cmd+K` | Open / close Contextual Action Panel |
| `Alt+S` (`⌥+S`) | Put highlighted tab to sleep |
| `Alt+W` (`⌥+W`) | Close highlighted tab |
| `Alt+P` (`⌥+P`) | Pin / Unpin highlighted tab |
| `Alt+M` (`⌥+M`) | Mute / Unmute highlighted tab |
| `Alt+C` (`⌥+C`) | Copy highlighted tab URL |
| `Alt+Shift+D` (`⌥+⇧+D`) | Duplicate highlighted tab |
| `Esc` | Close Action Panel, exit dock focus, or close palette |

---

## Privacy & Permissions

**Honest permissions, zero telemetry.** There are no tracking scripts, no analytics, no accounts, and zero network requests (`fetch()` / `XMLHttpRequest` / `chrome.storage`). Open tab titles and URLs are read strictly in local browser memory while the palette is open and discarded immediately when you close it.

| Permission | Why it is needed |
| :--- | :--- |
| `tabs` | List open tabs across Chrome windows and execute user-triggered actions (switch, pin, mute, close, sleep). |
| `activeTab` | Temporary access to the current tab only when you trigger Dart, avoiding broad `<all_urls>` host permissions. |
| `scripting` | Inject the Shadow DOM overlay on demand when invoked, avoiding always-on `content_scripts`. |

Read the full **[Privacy Policy](https://juansemprun.github.io/dart-command-palette/privacy.html)**.

---

## Architecture & Design System

Dart is built with **Manifest V3** and plain ES2022+ JavaScript + CSS (zero bundlers, zero runtime dependencies):

```text
dart-command-palette/
├── manifest.json                 # Manifest V3 config, minimal permissions & shortcut binding
├── background/
│   └── service-worker.js         # On-demand injection, restricted-page fallback & tab APIs
├── content/
│   └── overlay.js                # Isolated Shadow DOM overlay host (z-index: 2147483647)
├── shared/
│   ├── palette-core.js           # Single shared CommandPaletteUI core (overlay + popup parity)
│   └── palette.css               # Dart Glass design tokens, Dark/Light themes & motion
├── popup/
│   ├── popup.html                # Fallback UI shell for restricted Chrome pages
│   └── popup.js                  # Popup bootstrapper
├── icons/                        # 16px, 48px, 128px PNG icons
├── scripts/
│   └── package-extension.sh      # Pre-flight validator & runtime-only ZIP packager
├── DESIGN.md                     # Dart Glass design system specification
└── docs/
    ├── architecture.md           # Visual architecture guide (with animated SVGs)
    ├── decisions.md              # Indexed architectural decisions log (DEC-001+)
    ├── design-system.html        # Living design system showcase
    └── index.html                # Interactive step-by-step architecture playground
```

- **[Visual Architecture Guide](docs/architecture.md)** — Animated SVG diagrams covering on-demand injection, Shadow DOM CSS isolation, and the shared UI message loop.
- **[Dart Glass Design System](DESIGN.md)** — Full visual specification, tokens, and motion guidelines (plus interactive [Design System Showcase](docs/design-system.html)).
- **[Architectural Decisions Log](docs/decisions.md)** — Indexed decision history (`DEC-001`–`DEC-010`).

---

## Packaging & Releases

To validate the extension manifest/assets and build a clean runtime-only ZIP locally:

```bash
./scripts/package-extension.sh
# -> dist/dart-command-palette-v<version>.zip
```

Pushing a version tag matching `manifest.json` (e.g. `git tag -a v1.2.0 -m "Release v1.2.0" && git push origin v1.2.0`) automatically runs the GitHub Actions release workflow, validates the build, and publishes a GitHub Release with the packaged `.zip` and `SHA256SUMS.txt`.
