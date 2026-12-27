# Chrome Web Store Listing — Dart - Command Palette

> Last Updated: 2026-12-27

## Store Listing

**Extension Name** [REQUIRED]
Dart - Command Palette

**Short Description** [REQUIRED]
Keyboard-first Chrome command palette to fuzzy-search, switch, pin, mute, close, and sleep tabs — zero analytics, 100% local.

**Detailed Description** [REQUIRED]
Your browser tabs, one keystroke away. Dart is a keyboard-first Chrome command palette. Zero analytics, 100% local.

Press a shortcut on any page, type a few letters, and jump straight to the tab you need — without touching the mouse.

KEY FEATURES
• Cross-window fuzzy search — Jump to any tab by title or domain across every open Chrome window. Type a URL (like github.com or localhost:3000) to open it directly, or press Enter to search.
• Pinned Tabs Dock — Pinned tabs stay in a dedicated floating dock below the palette instead of cluttering your search results. Press Tab and move across with arrow keys.
• Complementary Shortcuts (Ctrl+K / Cmd+K) — Fills the gaps Chrome leaves unbound. Never overrides native Ctrl/Cmd 1–8 tab switching; switch, sleep, pin, mute, duplicate, copy URL, or close any tab from one menu.
• Safe native tab sleeping — Puts idle tabs to sleep using Chrome's built-in tab discarding to free memory while keeping active, pinned, and audio tabs untouched.
• Everywhere in Chrome — Opens cleanly over any webpage without changing its layout, matches your system Light/Dark theme, and switches to a matching toolbar view on restricted chrome:// pages.

SHORTCUTS
• Open Dart: Ctrl+Shift+K (Windows/Linux) or Cmd+Shift+K (macOS) — or click the toolbar icon.
• Filter & switch: Type to filter, then press Enter.
• Focus Pinned Tabs Dock: Tab, then ← / →
• More actions: Ctrl+K / Cmd+K
• Quick tab actions: Alt+S (sleep), Alt+P (pin), Alt+M (mute), Alt+C (copy URL), Alt+Shift+D (duplicate), Alt+W (close)
• Customize shortcut: chrome://extensions/shortcuts

HONEST PERMISSIONS, ZERO TELEMETRY
Dart collects zero data. No tracking scripts, no analytics, no accounts, and zero network requests. Open tab titles and URLs are read strictly in local browser memory while the palette is open and discarded immediately when you close it.

WHY THESE PERMISSIONS?
• Tabs — Needed to list open tab titles, URLs, and favicons and run the actions you trigger (switch, pin, mute, duplicate, close, sleep).
• Active tab — Temporary access only when you press the shortcut or click the icon, avoiding broad host permissions.
• Scripting — Injects the isolated Shadow DOM overlay on demand, keeping page memory and startup cost at zero.

SUPPORT
Found a bug or have an idea?
• GitHub: https://github.com/juansemprun/dart-command-palette/issues
• Email: juansemprun.dev@gmail.com

WHAT'S NEW IN v1.2.1
• Fixed Light Mode styling in the Shadow DOM overlay and synced color-scheme with the OS theme.
• Added arrow glyph to the Pinned Tabs Dock Tab hint keycap.
• Refreshed store screenshots and promo graphics to showcase the Pinned Tabs Dock and updated Dart Glass UI.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Provides a keyboard-driven command palette to search, switch, organize, and sleep open browser tabs.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/01-hero-fuzzy-search.png` |
| Screenshot 2 [RECOMMENDED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/02-pinned-tabs-dock.png` |
| Screenshot 3 [RECOMMENDED] | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/03-action-panel.png` |
| Screenshot 4 | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/04-sleep-tabs.png` |
| Screenshot 5 | 1280×800 PNG | ✅ Ready | `store-assets/screenshots/05-themes-everywhere.png` |
| Small Promo Tile [RECOMMENDED] | 440×280 PNG | ✅ Ready | `store-assets/promo/small-promo-440x280.png` |
| Marquee Promo Tile | 1400×560 PNG | ✅ Ready | `store-assets/promo/marquee-promo-1400x560.png` |

### Screenshot Notes
1. **01-hero-fuzzy-search.png** — Hero dark glass overlay over a realistic webpage with fuzzy search match highlighting, `Active` / `Pinned` / `Sleeping` pills, floating Pinned Tabs Dock, and `Cmd+Shift+K` badge.
2. **02-pinned-tabs-dock.png** — Floating Pinned Tabs Dock focused via `Tab` with the highlighted arrow-glyph hint, selected icon ring, and native `Ctrl+2` shortcut tooltip.
3. **03-action-panel.png** — Complementary Shortcuts Action Panel (`Ctrl+K` / `Cmd+K`) showing Switch, Sleep, Pin, Mute, Duplicate (`Alt+Shift+D`), Copy URL (`Alt+C`), and Close.
4. **04-sleep-tabs.png** — Safe native tab sleeping workflow (`Alt+S` and "Put 3 idle tabs to sleep" toast) showing Playing and Sleeping badges while protecting active, pinned, and audio tabs.
5. **05-themes-everywhere.png** — Side-by-side Dark Mode (In-Page Overlay) & Light Mode (Toolbar View on `chrome://`) comparison with floating Pinned Tabs Docks.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `tabs` | permissions | Required to read open tab titles, URLs, and favicons across Chrome windows so users can fuzzy-search and switch tabs, and to execute user-triggered tab actions (switch, pin/unpin, mute/unmute, close, and discard/sleep inactive tabs). |
| `activeTab` | permissions | Grants temporary, user-initiated access to the currently active tab only when the user invokes the extension via the keyboard shortcut or toolbar icon, enabling the command palette overlay to open on that page without broad host permissions. |
| `scripting` | permissions | Required to inject the command palette overlay UI on demand into the active tab when triggered by the user, avoiding always-on content scripts across all websites. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

*(Codebase verified: zero `fetch()`, zero `XMLHttpRequest`, zero `chrome.storage`, zero analytics or telemetry. Tab metadata is read solely in local memory while the palette is open.)*

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
https://juansemprun.github.io/dart-command-palette/privacy.html

## Distribution

**Visibility**: Public (Deferred Publishing — publish manually after review approval)
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
Juan Semprun

**Contact Email** [REQUIRED]
juansemprun.dev@gmail.com

**Support URL / Email** [RECOMMENDED]
https://github.com/juansemprun/dart-command-palette/issues

**Homepage URL** [RECOMMENDED]
https://juansemprun.github.io/dart-command-palette/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.2.1 | 2026-12-27 | Fixed Light Mode styling in the Shadow DOM overlay and synced `color-scheme`; added arrow glyph to the Pinned Tabs Dock `Tab` hint keycap; refreshed all 5 screenshots, both promo tiles, and store copy to match the new UI and website wording. | Draft |
| 1.2.0 | 2026-12-25 | Added `Alt+C` (copy URL) and `Alt+Shift+D` (duplicate tab) shortcuts across the main list and Pinned Tabs Dock; guarded existing `Alt` shortcuts against `Shift` collisions and key-repeat duplicates. | Superseded by 1.2.1 |
| 1.1.0 | 2026-12-23 | Added floating pinned tabs dock (up to 8 pinned tabs) with keyboard navigation, crisp motion, native shortcut hints, and updated fallback window height (`556px`). | Superseded by 1.2.0 |
| 1.0.0 | 2026-12-22 | Initial Chrome Web Store release ("Dart - Command Palette") with Hummingbird icon, fuzzy tab search, Action Panel, native tab sleep, quick URL/search navigation, and auto Dark/Light themes. | Released |

## Review Notes

### Known Issues / Limitations
- On Chrome-restricted URLs (`chrome://`, `chrome-extension://`, New Tab, Chrome Web Store), Chrome prevents script injection; Dart gracefully falls back to the extension popup (or a centered popup window on older Chrome versions) with identical functionality.
- Sleeping tabs uses Chrome's native `chrome.tabs.discard` and intentionally skips active, pinned, audible, and already-discarded tabs during bulk sleep.

### Rejection History
*(None yet)*
