'use strict';

(function attachCommandPaletteCore(globalScope) {
  if (globalScope.CommandPaletteUI) return;

  const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  const MOD_KEY = IS_MAC ? '⌘' : 'Ctrl';
  const ALT_KEY = IS_MAC ? '⌥' : 'Alt';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICON_PATHS = {
    search: 'M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z',
    close: 'M18 6L6 18M6 6l12 12',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10m0-20c-2.5 2.7-4 6.2-4 10s1.5 7.3 4 10M2.5 12h19',
    moon: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
    pin: 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4H7v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1v3.76z',
    mute: 'M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6',
    volume: 'M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14',
    plus: 'M12 5v14M5 12h14',
    copy: 'M9 9h10v10H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    reload: 'M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5',
    duplicate: 'M8 8h12v12H8zM4 16V4h12',
    incognito: 'M3 11h18M5 11l2-6h10l2 6M8.5 16.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm7 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    arrowRight: 'M5 12h14M13 5l7 7-7 7',
    arrowLeft: 'M19 12H5M11 19l-7-7 7-7',
    arrowDown: 'M12 5v14M5 12l7 7 7-7',
    trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
    sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z',
    sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
    check: 'M20 6L9 17l-5-5',
    sun: 'M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    split: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm7 0v16',
    unsplit: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 8h6',
    chevronRight: 'M9 6l6 6-6 6',
    chevronLeft: 'M15 6l-6 6 6 6',
    layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
    closeRight: 'M4 6h12M4 12h12M4 18h12M20 5v14M16 9l3 3-3 3',
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5v5l3 2',
    download: 'M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
    bookmark: 'M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4V4z',
    flag: 'M5 21V4m0 0h11l-2 4 2 4H5',
    puzzle: 'M14 4a2 2 0 1 0-4 0v2H6a2 2 0 0 0-2 2v3h2a2 2 0 1 1 0 4H4v3a2 2 0 0 0 2 2h3v-2a2 2 0 1 1 4 0v2h3a2 2 0 0 0 2-2v-3h-2a2 2 0 1 1 0-4h2V8a2 2 0 0 0-2-2h-4V4z'
  };

  function createIcon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', ICON_PATHS[name] || ICON_PATHS.globe);
    svg.appendChild(path);
    return svg;
  }

  function createKbd(key) {
    const kbd = document.createElement('kbd');
    kbd.className = 'cp-kbd';
    kbd.textContent = key;
    return kbd;
  }

  function createKbdGroup(keys) {
    const group = document.createElement('span');
    group.className = 'cp-kbd-group';
    for (const key of keys) {
      group.appendChild(createKbd(key));
    }
    return group;
  }

  function createPill(label, variant = 'active') {
    const pill = document.createElement('span');
    pill.className = `cp-pill cp-pill-${variant}`;
    pill.textContent = label;
    return pill;
  }

  function createQuickButton({ icon, title = '', danger = false, onClick = null }) {
    const btn = document.createElement('button');
    btn.className = danger ? 'cp-quick-btn cp-quick-danger' : 'cp-quick-btn';
    btn.type = 'button';
    if (title) {
      btn.title = title;
      btn.setAttribute('aria-label', title);
    }
    btn.appendChild(createIcon(icon));
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  function createChip({ label, icon = null, active = false, onClick = null }) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = active ? 'cp-chip cp-chip-active' : 'cp-chip';
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (icon) chip.appendChild(createIcon(icon));
    const text = document.createElement('span');
    text.textContent = label;
    chip.appendChild(text);
    if (onClick) chip.addEventListener('click', onClick);
    return chip;
  }

  function createButton({ label, icon = null, variant = 'secondary', size = 'md', disabled = false, onClick = null }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    const classes = ['cp-btn'];
    if (variant !== 'secondary') classes.push(`cp-btn-${variant}`);
    if (size === 'sm') classes.push('cp-btn-sm');
    btn.className = classes.join(' ');
    btn.disabled = Boolean(disabled);
    if (icon) btn.appendChild(createIcon(icon));
    if (label) {
      const span = document.createElement('span');
      span.textContent = label;
      btn.appendChild(span);
    }
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  function createToggle({ checked = false, label = 'Toggle setting', disabled = false, onChange = null }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cp-toggle';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-checked', checked ? 'true' : 'false');
    btn.setAttribute('aria-label', label);
    btn.disabled = Boolean(disabled);
    const thumb = document.createElement('span');
    thumb.className = 'cp-toggle-thumb';
    btn.appendChild(thumb);
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const next = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', next ? 'true' : 'false');
      onChange?.(next);
    });
    return btn;
  }

  function createSelect({ options = [], value = '', label = 'Select option', disabled = false, onChange = null }) {
    const select = document.createElement('select');
    select.className = 'cp-select';
    select.setAttribute('aria-label', label);
    select.disabled = Boolean(disabled);
    for (const opt of options) {
      const optionEl = document.createElement('option');
      optionEl.value = typeof opt === 'string' ? opt : opt.value;
      optionEl.textContent = typeof opt === 'string' ? opt : opt.label;
      if (optionEl.value === value) optionEl.selected = true;
      select.appendChild(optionEl);
    }
    if (onChange) {
      select.addEventListener('change', () => onChange(select.value));
    }
    return select;
  }

  function createBackButton({ title = 'Back', onClick = null }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cp-back-btn';
    btn.title = title;
    btn.setAttribute('aria-label', title);
    btn.appendChild(createIcon('arrowLeft'));
    if (onClick) btn.addEventListener('click', onClick);
    return btn;
  }

  function formatDomain(url) {
    if (!url) return '';
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'chrome:' || parsed.protocol === 'chrome-extension:') {
        return `${parsed.protocol}//${parsed.hostname}${parsed.pathname === '/' ? '' : parsed.pathname}`;
      }
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  function looksLikeUrl(input) {
    const trimmed = input.trim();
    if (!trimmed || /\s/.test(trimmed)) return false;
    if (/^(https?:\/\/|chrome:\/\/|file:\/\/)/i.test(trimmed)) return true;
    if (/^localhost(:\d+)?(\/.*)?$/i.test(trimmed)) return true;
    if (/^\d{1,3}(\.\d{1,3}){3}(:\d+)?(\/.*)?$/.test(trimmed)) return true;
    return /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+([:/?#].*)?$/.test(trimmed);
  }

  function fuzzyScore(text, query) {
    if (!query) return { score: 1, indices: [] };
    const lowerText = (text || '').toLowerCase();
    const lowerQuery = query.toLowerCase();

    // Direct substring match gets highest priority
    const directIdx = lowerText.indexOf(lowerQuery);
    if (directIdx !== -1) {
      const indices = [];
      for (let i = 0; i < lowerQuery.length; i += 1) {
        indices.push(directIdx + i);
      }
      let bonus = 120;
      if (directIdx === 0) bonus += 60;
      else if (/[\s\-_./]/.test(lowerText[directIdx - 1])) bonus += 35;
      return { score: bonus - directIdx * 0.5, indices };
    }

    // Subsequence fuzzy match
    let qi = 0;
    let score = 0;
    let consecutive = 0;
    const indices = [];

    for (let ti = 0; ti < lowerText.length && qi < lowerQuery.length; ti += 1) {
      if (lowerText[ti] === lowerQuery[qi]) {
        indices.push(ti);
        consecutive += 1;
        score += 10 + consecutive * 6;
        if (ti === 0 || /[\s\-_./]/.test(lowerText[ti - 1])) {
          score += 14;
        }
        qi += 1;
      } else {
        consecutive = 0;
      }
    }

    if (qi < lowerQuery.length) return null;
    return { score: Math.max(1, score - lowerText.length * 0.1), indices };
  }

  function renderHighlightedText(container, text, indices) {
    container.textContent = '';
    if (!indices || indices.length === 0) {
      container.textContent = text;
      return;
    }

    const indexSet = new Set(indices);
    let buffer = '';
    let inMatch = false;

    const flush = () => {
      if (!buffer) return;
      if (inMatch) {
        const mark = document.createElement('mark');
        mark.className = 'cp-match';
        mark.textContent = buffer;
        container.appendChild(mark);
      } else {
        container.appendChild(document.createTextNode(buffer));
      }
      buffer = '';
    };

    for (let i = 0; i < text.length; i += 1) {
      const isMatch = indexSet.has(i);
      if (isMatch !== inMatch) {
        flush();
        inMatch = isMatch;
      }
      buffer += text[i];
    }
    flush();
  }

  function normalizeUrlForDedup(rawUrl) {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        const path = parsed.pathname.replace(/\/+$/, '') || '/';
        return `${parsed.origin}${path}${parsed.search}`;
      }
      return trimmed.replace(/\/+$/, '');
    } catch {
      return trimmed;
    }
  }

  function extractWebDomain(rawUrl) {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return null;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }
      return parsed.hostname.replace(/^www\./i, '').toLowerCase();
    } catch {
      return null;
    }
  }

  function countSleepableTabs(tabs) {
    return tabs.filter((t) => !t.active && !t.pinned && !t.discarded && !t.audible).length;
  }

  function countDuplicateTabs(tabs) {
    const groups = new Map();
    for (const tab of tabs) {
      const key = normalizeUrlForDedup(tab.url);
      if (!key) continue;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(tab);
    }
    let count = 0;
    for (const group of groups.values()) {
      if (group.length < 2) continue;
      const ranked = [...group].sort((a, b) => {
        if (Boolean(a.active) !== Boolean(b.active)) return a.active ? -1 : 1;
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        if (Boolean(a.currentWindow) !== Boolean(b.currentWindow)) return a.currentWindow ? -1 : 1;
        return (a.index ?? 0) - (b.index ?? 0);
      });
      for (let i = 1; i < ranked.length; i += 1) {
        if (!ranked[i].pinned && !ranked[i].active) count += 1;
      }
    }
    return count;
  }

  function countSameDomainTabs(tabs) {
    const activeTab = tabs.find((t) => t.active);
    const domain = extractWebDomain(activeTab?.url);
    if (!domain) return { domain: null, count: 0 };
    const count = tabs.filter((t) => !t.active && !t.pinned && extractWebDomain(t.url) === domain).length;
    return { domain, count };
  }

  function countTabsToRight(tabs) {
    const activeTab = tabs.find((t) => t.active);
    if (!activeTab) return 0;
    return tabs.filter((t) => t.currentWindow && (t.index ?? 0) > (activeTab.index ?? 0) && !t.pinned && !t.active).length;
  }

  function countAudibleUnmutedTabs(tabs) {
    return tabs.filter((t) => t.audible && !t.muted).length;
  }

  const COMMAND_SECTIONS = ['Tab Hygiene', 'Split View', 'Tab Actions', 'Chrome Pages'];

  const BUILTIN_COMMANDS = [
    // Tab Hygiene
    {
      id: 'cmd-sleep-others',
      section: 'Tab Hygiene',
      title: 'Sleep All Other Tabs',
      subtitle: 'Discard inactive, unpinned tabs to free memory',
      getSubtitle: (ui) => {
        const n = countSleepableTabs(ui.tabs);
        return n > 0
          ? `Sleep ${n} inactive ${n === 1 ? 'tab' : 'tabs'} · keeps active, pinned & audio`
          : 'No eligible inactive tabs to sleep';
      },
      keywords: 'sleep discard suspend memory freeze inactive tabs hygiene',
      icon: 'moon',
      action: 'SLEEP_OTHER_TABS'
    },
    {
      id: 'cmd-close-duplicates',
      section: 'Tab Hygiene',
      title: 'Close Duplicate Tabs',
      subtitle: 'Close duplicate URLs · keeps active & pinned',
      getSubtitle: (ui) => {
        const n = countDuplicateTabs(ui.tabs);
        return n > 0
          ? `Close ${n} duplicate ${n === 1 ? 'tab' : 'tabs'} · keeps active & pinned`
          : 'No duplicate tabs found';
      },
      keywords: 'close duplicate dedupe cleanup remove repeated tabs hygiene',
      icon: 'layers',
      action: 'CLOSE_DUPLICATE_TABS'
    },
    {
      id: 'cmd-close-same-domain',
      section: 'Tab Hygiene',
      title: 'Close Tabs from Same Domain',
      subtitle: 'Close other tabs sharing the active site · keeps pinned',
      getSubtitle: (ui) => {
        const { domain, count } = countSameDomainTabs(ui.tabs);
        if (!domain) return 'Active tab has no web domain';
        return count > 0
          ? `Close ${count} ${domain} ${count === 1 ? 'tab' : 'tabs'} · keeps active & pinned`
          : `No other ${domain} tabs to close`;
      },
      keywords: 'close same domain site host cleanup remove tabs hygiene',
      icon: 'globe',
      action: 'CLOSE_SAME_DOMAIN_TABS'
    },
    {
      id: 'cmd-close-right',
      section: 'Tab Hygiene',
      title: 'Close Tabs to the Right',
      subtitle: 'Close unpinned tabs to the right in this window',
      getSubtitle: (ui) => {
        const n = countTabsToRight(ui.tabs);
        return n > 0
          ? `Close ${n} ${n === 1 ? 'tab' : 'tabs'} to the right · keeps pinned`
          : 'No unpinned tabs to the right';
      },
      keywords: 'close right cleanup remove tabs window hygiene',
      icon: 'closeRight',
      action: 'CLOSE_TABS_TO_RIGHT'
    },
    {
      id: 'cmd-mute-all-audible',
      section: 'Tab Hygiene',
      title: 'Mute All Audible Tabs',
      subtitle: 'Silence every tab currently playing audio',
      getSubtitle: (ui) => {
        const n = countAudibleUnmutedTabs(ui.tabs);
        return n > 0
          ? `Mute ${n} audible ${n === 1 ? 'tab' : 'tabs'}`
          : 'No tabs currently playing audio';
      },
      keywords: 'mute silence all audio sound playing tabs hygiene',
      icon: 'mute',
      action: 'MUTE_ALL_AUDIBLE'
    },

    // Split View (shown only when browser supports native Split View API)
    {
      id: 'cmd-split-with',
      section: 'Split View',
      title: 'Split Current Tab with…',
      subtitle: 'Pick another tab to place side by side',
      keywords: 'split view side by side pair tile dual pane tab',
      icon: 'split',
      action: 'OPEN_SPLIT_PICKER',
      isVisible: (ui) => Boolean(ui.capabilities?.splitView)
    },
    {
      id: 'cmd-new-tab-split',
      section: 'Split View',
      title: 'New Tab in Split View',
      subtitle: 'Open a new tab paired side by side with the current tab',
      keywords: 'new split view side by side open tab',
      icon: 'plus',
      action: 'NEW_TAB_SPLIT',
      isVisible: (ui) => Boolean(ui.capabilities?.splitView)
    },
    {
      id: 'cmd-unsplit-current',
      section: 'Split View',
      title: 'Unsplit Current Tab',
      subtitle: 'Exit side-by-side Split View for the active tab',
      keywords: 'unsplit exit close separate split view tab',
      icon: 'unsplit',
      action: 'UNSPLIT_TAB',
      isVisible: (ui) => {
        if (!ui.capabilities?.splitView) return false;
        const active = ui.tabs.find((t) => t.active);
        return Boolean(active && typeof active.splitViewId === 'number' && active.splitViewId !== -1);
      }
    },

    // Tab Actions
    {
      id: 'cmd-new-tab',
      section: 'Tab Actions',
      title: 'New Tab',
      subtitle: 'Open a blank tab in this window',
      keywords: 'new open create blank tab',
      icon: 'plus',
      action: 'NEW_TAB'
    },
    {
      id: 'cmd-close-current',
      section: 'Tab Actions',
      title: 'Close Current Tab',
      subtitle: 'Close the active tab',
      keywords: 'close remove exit tab',
      icon: 'close',
      action: 'CLOSE_TAB'
    },
    {
      id: 'cmd-duplicate-current',
      section: 'Tab Actions',
      title: 'Duplicate Current Tab',
      subtitle: 'Open a copy of the active tab',
      keywords: 'duplicate clone copy tab',
      icon: 'duplicate',
      action: 'DUPLICATE_TAB'
    },
    {
      id: 'cmd-reload-current',
      section: 'Tab Actions',
      title: 'Reload Current Tab',
      subtitle: 'Refresh the active page',
      keywords: 'reload refresh page tab',
      icon: 'reload',
      action: 'RELOAD_TAB'
    },
    {
      id: 'cmd-pin-current',
      section: 'Tab Actions',
      title: 'Pin / Unpin Current Tab',
      subtitle: 'Toggle pin state on the active tab',
      keywords: 'pin unpin stick tab',
      icon: 'pin',
      action: 'TOGGLE_PIN'
    },
    {
      id: 'cmd-mute-current',
      section: 'Tab Actions',
      title: 'Mute / Unmute Current Tab',
      subtitle: 'Toggle audio on the active tab',
      keywords: 'mute unmute audio sound silence tab',
      icon: 'mute',
      action: 'TOGGLE_MUTE'
    },
    {
      id: 'cmd-copy-url',
      section: 'Tab Actions',
      title: 'Copy Current URL',
      subtitle: 'Copy the active tab URL to clipboard',
      keywords: 'copy url link clipboard address',
      icon: 'copy',
      action: 'COPY_CURRENT_URL'
    },
    {
      id: 'cmd-new-incognito',
      section: 'Tab Actions',
      title: 'New Incognito Window',
      subtitle: 'Open a private browsing window',
      keywords: 'incognito private window new',
      icon: 'incognito',
      action: 'NEW_INCOGNITO'
    },

    // Chrome Pages
    {
      id: 'cmd-chrome-settings',
      section: 'Chrome Pages',
      title: 'Chrome Settings',
      subtitle: 'chrome://settings',
      keywords: 'chrome settings preferences options config',
      icon: 'sliders',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://settings'
    },
    {
      id: 'cmd-chrome-extensions',
      section: 'Chrome Pages',
      title: 'Extensions',
      subtitle: 'chrome://extensions',
      keywords: 'chrome extensions addons plugins manage',
      icon: 'puzzle',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://extensions'
    },
    {
      id: 'cmd-chrome-history',
      section: 'Chrome Pages',
      title: 'History',
      subtitle: 'chrome://history',
      keywords: 'chrome history recent pages',
      icon: 'clock',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://history'
    },
    {
      id: 'cmd-chrome-downloads',
      section: 'Chrome Pages',
      title: 'Downloads',
      subtitle: 'chrome://downloads',
      keywords: 'chrome downloads files',
      icon: 'download',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://downloads'
    },
    {
      id: 'cmd-chrome-bookmarks',
      section: 'Chrome Pages',
      title: 'Bookmarks',
      subtitle: 'chrome://bookmarks',
      keywords: 'chrome bookmarks favorites manager',
      icon: 'bookmark',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://bookmarks'
    },
    {
      id: 'cmd-chrome-flags',
      section: 'Chrome Pages',
      title: 'Chrome Flags',
      subtitle: 'chrome://flags',
      keywords: 'chrome flags experiments labs',
      icon: 'flag',
      action: 'OPEN_CHROME_PAGE',
      url: 'chrome://flags'
    }
  ];

  const MAX_DOCK_TABS = 8;

  class CommandPaletteUI {
    constructor({ container, onClose, mode = 'overlay', transport = null }) {
      this.container = container;
      this.onClose = onClose;
      this.mode = mode;
      this.transport = transport || ((msg) => chrome.runtime.sendMessage(msg));

      this.tabs = [];
      this.capabilities = { splitView: false };
      this.commandMode = false;
      this.subview = null;
      this._subviewReturnCommandMode = false;
      this.dockTabs = [];
      this.dockPage = 0;
      this.dockFocused = false;
      this.dockSelectedIndex = 0;
      this._dockHotTimer = null;
      this._dockCooldownTimer = null;
      this._dockPageAnim = null;
      this.activeTabId = null;
      this.query = '';
      this.items = [];
      this.selectedIndex = 0;
      this.quickActionIndex = -1;

      this.actionPanelOpen = false;
      this.panelActions = [];
      this.panelSelectedIndex = 0;

      this.toastTimer = null;
      this.dom = {};

      this._buildDom();
      this._bindEvents();
    }

    _buildDom() {
      const win = document.createElement('div');
      win.className = 'cp-window';
      win.setAttribute('role', 'dialog');
      win.setAttribute('aria-modal', 'true');
      win.setAttribute('aria-label', 'Command Palette');

      // Header
      const header = document.createElement('div');
      header.className = 'cp-header';

      const backBtn = createBackButton({
        title: 'Back (Esc)',
        onClick: () => {
          this._exitSubview();
          this.focusInput();
        }
      });
      backBtn.classList.add('cp-hidden');

      const searchIcon = document.createElement('span');
      searchIcon.className = 'cp-search-icon';
      searchIcon.appendChild(createIcon('search'));

      const modeChip = document.createElement('button');
      modeChip.type = 'button';
      modeChip.className = 'cp-mode-chip cp-hidden';
      modeChip.title = 'Exit Commands mode (Esc or Backspace)';
      modeChip.setAttribute('aria-label', 'Exit Commands mode');
      const modeGlyph = document.createElement('span');
      modeGlyph.className = 'cp-mode-chip-glyph';
      modeGlyph.textContent = '>';
      const modeText = document.createElement('span');
      modeText.textContent = 'Commands';
      modeChip.append(modeGlyph, modeText);
      modeChip.addEventListener('click', (e) => {
        e.stopPropagation();
        this._exitCommandMode();
        this.focusInput();
      });

      const input = document.createElement('input');
      input.className = 'cp-input';
      input.type = 'text';
      input.placeholder = 'Search tabs, URLs, or type > for commands...';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.setAttribute('aria-label', 'Search tabs, commands, or URL');

      const clearBtn = document.createElement('button');
      clearBtn.className = 'cp-clear-btn';
      clearBtn.type = 'button';
      clearBtn.title = 'Clear search';
      clearBtn.appendChild(createIcon('close'));

      header.append(backBtn, searchIcon, modeChip, input, clearBtn);

      // Results list
      const list = document.createElement('div');
      list.className = 'cp-list';
      list.setAttribute('role', 'listbox');

      // Action Panel (Cmd/Ctrl+K)
      const actionPanel = document.createElement('div');
      actionPanel.className = 'cp-action-panel';
      actionPanel.setAttribute('role', 'menu');

      // Footer
      const footer = document.createElement('div');
      footer.className = 'cp-footer';

      const footerLeft = document.createElement('div');
      footerLeft.className = 'cp-footer-left';

      const brandDot = document.createElement('span');
      brandDot.className = 'cp-brand-dot';

      const statusSlot = document.createElement('span');
      statusSlot.className = 'cp-status-text';

      footerLeft.append(brandDot, statusSlot);

      const footerRight = document.createElement('div');
      footerRight.className = 'cp-footer-right';

      const primaryBtn = document.createElement('button');
      primaryBtn.className = 'cp-footer-action';
      primaryBtn.type = 'button';

      const primaryLabel = document.createElement('span');
      primaryLabel.textContent = 'Switch to Tab';
      primaryBtn.append(primaryLabel, createKbdGroup(['↵']));

      const divider = document.createElement('span');
      divider.className = 'cp-footer-divider';

      const actionsBtn = document.createElement('button');
      actionsBtn.className = 'cp-footer-action';
      actionsBtn.type = 'button';

      const actionsLabel = document.createElement('span');
      actionsLabel.textContent = 'Actions';
      actionsBtn.append(actionsLabel, createKbdGroup([MOD_KEY, 'K']));

      footerRight.append(primaryBtn, divider, actionsBtn);
      footer.append(footerLeft, footerRight);

      win.append(header, list, actionPanel, footer);

      // Floating macOS/iPadOS-style Pinned Tab Dock
      const dock = document.createElement('div');
      dock.className = 'cp-dock';
      dock.setAttribute('role', 'toolbar');
      dock.setAttribute('aria-label', 'Pinned tabs dock');

      const stage = document.createElement('div');
      stage.className = 'cp-stage';
      stage.append(win, dock);

      this.container.appendChild(stage);

      this.dom = {
        stage,
        win,
        dock,
        backBtn,
        searchIcon,
        modeChip,
        input,
        clearBtn,
        list,
        actionPanel,
        footerLeft,
        brandDot,
        statusSlot,
        primaryBtn,
        primaryLabel,
        actionsBtn
      };
    }

    _bindEvents() {
      const { stage, win, input, clearBtn, primaryBtn, actionsBtn } = this.dom;

      input.addEventListener('input', () => {
        if (!this.subview && !this.commandMode && input.value.startsWith('>')) {
          this.commandMode = true;
          const stripped = input.value.slice(1).replace(/^ /, '');
          input.value = stripped;
        }
        this.query = input.value;
        this._syncHeaderState();
        this.closeActionPanel();
        this._setQuickActionFocus(-1);
        this._setDockFocus(false);
        this.selectedIndex = 0;
        this._computeItems();
        this._renderList();
        this._updateFooter();
        this._updateDockDimState();
      });

      clearBtn.addEventListener('click', () => {
        this.query = '';
        input.value = '';
        this._syncHeaderState();
        this.closeActionPanel();
        this._setQuickActionFocus(-1);
        this._setDockFocus(false);
        this.selectedIndex = 0;
        this._computeItems();
        this._renderList();
        this._updateFooter();
        this._updateDockDimState();
        input.focus();
      });

      primaryBtn.addEventListener('click', () => {
        this._runPrimaryAction();
      });

      actionsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleActionPanel();
        input.focus();
      });

      win.addEventListener('click', (e) => {
        if (this.actionPanelOpen && !this.dom.actionPanel.contains(e.target) && !actionsBtn.contains(e.target)) {
          this.closeActionPanel();
        }
      });

      this._onKeyDown = (e) => this._handleKeyDown(e);
      stage.addEventListener('keydown', this._onKeyDown, true);

      // Dock tooltip warmth: animate first hover, swap subsequent sibling tooltips instantly
      const { dock } = this.dom;
      dock.addEventListener('pointerenter', () => {
        if (this._dockCooldownTimer) {
          clearTimeout(this._dockCooldownTimer);
          this._dockCooldownTimer = null;
        }
      });
      dock.addEventListener('pointerleave', () => {
        if (this._dockHotTimer) {
          clearTimeout(this._dockHotTimer);
          this._dockHotTimer = null;
        }
        this._dockCooldownTimer = setTimeout(() => {
          dock.classList.remove('cp-dock-hot');
          this._dockCooldownTimer = null;
        }, 180);
      });
    }

    _syncHeaderState() {
      const { backBtn, searchIcon, modeChip, input, clearBtn } = this.dom;
      if (!input) return;

      const inSplitPicker = this.subview === 'split-picker';
      backBtn?.classList.toggle('cp-hidden', !inSplitPicker);
      searchIcon?.classList.toggle('cp-hidden', inSplitPicker);
      modeChip?.classList.toggle('cp-hidden', inSplitPicker || !this.commandMode);
      clearBtn?.classList.toggle('cp-visible', this.query.length > 0);

      if (inSplitPicker) {
        input.placeholder = 'Pick a tab to split with...';
      } else if (this.commandMode) {
        input.placeholder = 'Filter commands...';
      } else {
        input.placeholder = 'Search tabs, URLs, or type > for commands...';
      }
    }

    _enterSplitPicker() {
      this._subviewReturnCommandMode = this.commandMode;
      this.subview = 'split-picker';
      this.query = '';
      this.dom.input.value = '';
      this.selectedIndex = 0;
      this.closeActionPanel();
      this._setQuickActionFocus(-1);
      this._setDockFocus(false);
      this._syncHeaderState();
      this._computeItems();
      this._renderList();
      this._updateFooter();
      this._updateDockDimState();
      this.focusInput();
    }

    _exitSubview() {
      if (!this.subview) return;
      this.subview = null;
      this.commandMode = Boolean(this._subviewReturnCommandMode);
      this._subviewReturnCommandMode = false;
      this.query = '';
      this.dom.input.value = '';
      this.selectedIndex = 0;
      this.closeActionPanel();
      this._setQuickActionFocus(-1);
      this._setDockFocus(false);
      this._syncHeaderState();
      this._computeItems();
      this._renderList();
      this._updateFooter();
      this._updateDockDimState();
    }

    _exitCommandMode() {
      if (!this.commandMode) return;
      this.commandMode = false;
      this.query = '';
      this.dom.input.value = '';
      this.selectedIndex = 0;
      this.closeActionPanel();
      this._setQuickActionFocus(-1);
      this._setDockFocus(false);
      this._syncHeaderState();
      this._computeItems();
      this._renderList();
      this._updateFooter();
      this._updateDockDimState();
    }

    async open(initialTabs = null) {
      this.query = '';
      this.commandMode = false;
      this.subview = null;
      this._subviewReturnCommandMode = false;
      this.dom.input.value = '';
      this._syncHeaderState();
      this._resetDockHotState();
      this.selectedIndex = 0;
      this.quickActionIndex = -1;
      this.dockPage = 0;
      this._setDockFocus(false);
      this.closeActionPanel();
      this._updateDockDimState();
      if (initialTabs?.ok) {
        this._applyTabsResponse(initialTabs, true);
      } else {
        await this.refreshTabs(true);
      }
      this.focusInput();
    }

    focusInput() {
      if (this.dom?.input) {
        this.dom.input.focus();
      }
    }

    _applyTabsResponse(res, focusActivePinnedPage = false) {
      this.tabs = res.tabs || [];
      this.activeTabId = res.activeTabId ?? null;
      this.capabilities = {
        splitView: Boolean(res.capabilities?.splitView)
      };
      if (focusActivePinnedPage) {
        const pinned = this._computeDockTabs();
        const activePinnedIdx = pinned.findIndex((t) => t.active);
        this.dockPage = activePinnedIdx >= 0 ? Math.floor(activePinnedIdx / MAX_DOCK_TABS) : 0;
      }
      this._computeItems();
      if (this.selectedIndex >= this.items.length) {
        this.selectedIndex = Math.max(0, this.items.length - 1);
      }
      this._renderList();
      this._renderDock();
      this._updateFooter();
    }

    async refreshTabs(focusActivePinnedPage = false) {
      try {
        const res = await this.transport({ type: 'GET_TABS' });
        if (res?.ok) {
          this._applyTabsResponse(res, focusActivePinnedPage);
          return;
        }
      } catch (err) {
        this.showToast(err?.message || 'Could not load tabs', true);
      }

      this._computeItems();
      if (this.selectedIndex >= this.items.length) {
        this.selectedIndex = Math.max(0, this.items.length - 1);
      }
      this._renderList();
      this._renderDock();
      this._updateFooter();
    }

    _resetDockHotState() {
      if (this._dockHotTimer) {
        clearTimeout(this._dockHotTimer);
        this._dockHotTimer = null;
      }
      if (this._dockCooldownTimer) {
        clearTimeout(this._dockCooldownTimer);
        this._dockCooldownTimer = null;
      }
      this.dom?.dock?.classList.remove('cp-dock-hot');
    }

    _updateDockDimState() {
      if (!this.dom?.dock) return;
      const shouldDim = (this.query.trim().length > 0 || this.commandMode || this.subview !== null) && !this.dockFocused;
      this.dom.dock.classList.toggle('cp-dock-dimmed', shouldDim);
    }

    _getDockPageCount() {
      return Math.max(1, Math.ceil(this.dockTabs.length / MAX_DOCK_TABS));
    }

    _getDockPageStart(page = this.dockPage) {
      const maxStart = Math.max(0, this.dockTabs.length - MAX_DOCK_TABS);
      return Math.min(Math.max(0, page) * MAX_DOCK_TABS, maxStart);
    }

    _getVisibleDockTabs() {
      const start = this._getDockPageStart();
      return this.dockTabs.slice(start, start + MAX_DOCK_TABS);
    }

    _animateDockTrack(track, direction) {
      if (!track || !direction || typeof track.animate !== 'function') return;
      if (this._dockPageAnim) {
        this._dockPageAnim.cancel();
        this._dockPageAnim = null;
      }
      const reduced = typeof window !== 'undefined'
        && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const anim = reduced
        ? track.animate(
          [{ opacity: 0.45 }, { opacity: 1 }],
          { duration: 110, easing: 'ease-out' }
        )
        : track.animate(
          [
            { opacity: 0, filter: 'blur(2px)', transform: `translateX(${direction * 8}px) scale(0.985)` },
            { opacity: 1, filter: 'blur(0px)', transform: 'translateX(0) scale(1)' }
          ],
          { duration: 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
        );
      this._dockPageAnim = anim;
      const clear = () => {
        if (this._dockPageAnim === anim) this._dockPageAnim = null;
      };
      anim.addEventListener('finish', clear);
      anim.addEventListener('cancel', clear);
    }

    _setDockPage(nextPage, direction = 0) {
      const pageCount = this._getDockPageCount();
      if (pageCount <= 1) return;
      const prevPage = this.dockPage;
      const dir = direction || (nextPage > prevPage ? 1 : -1);
      this.dockPage = ((nextPage % pageCount) + pageCount) % pageCount;
      const start = this._getDockPageStart();
      const end = Math.min(this.dockTabs.length, start + MAX_DOCK_TABS);
      if (this.dockFocused && (this.dockSelectedIndex < start || this.dockSelectedIndex >= end)) {
        this.dockSelectedIndex = start;
      }
      this._renderDock(dir);
    }

    _setDockFocus(focused, nextIndex = null) {
      if (focused && this.dockTabs.length === 0) {
        focused = false;
      }
      this.dockFocused = Boolean(focused);
      if (this.dockFocused) {
        this._setQuickActionFocus(-1);
        const count = this.dockTabs.length;
        if (nextIndex != null) {
          this.dockSelectedIndex = ((nextIndex % count) + count) % count;
        }
        let start = this._getDockPageStart();
        let end = Math.min(count, start + MAX_DOCK_TABS);
        if (nextIndex == null && (this.dockSelectedIndex < start || this.dockSelectedIndex >= end)) {
          this.dockSelectedIndex = start;
        } else if (this.dockSelectedIndex < start || this.dockSelectedIndex >= end) {
          const pageCount = this._getDockPageCount();
          this.dockPage = Math.min(pageCount - 1, Math.floor(this.dockSelectedIndex / MAX_DOCK_TABS));
          start = this._getDockPageStart();
          end = Math.min(count, start + MAX_DOCK_TABS);
          if (this.dockSelectedIndex < start || this.dockSelectedIndex >= end) {
            this.dockPage = Math.max(0, this.dockPage - 1);
          }
          this._renderDock(0);
        }
      }
      if (this.dom?.stage) {
        this.dom.stage.classList.toggle('cp-dock-focused', this.dockFocused);
      }
      this._renderDockSelection();
      this._updateDockDimState();
      this._updateFooter();
    }

    _renderDockSelection() {
      if (!this.dom?.dock) return;
      const items = this.dom.dock.querySelectorAll('.cp-dock-item');
      items.forEach((el) => {
        const isSelected = this.dockFocused && Number(el.dataset.dockIndex) === this.dockSelectedIndex;
        el.classList.toggle('cp-dock-selected', isSelected);
        el.setAttribute('aria-current', isSelected ? 'true' : 'false');
      });
      const hintBtn = this.dom.dock.querySelector('.cp-dock-tab-hint');
      if (hintBtn) {
        hintBtn.setAttribute('aria-pressed', this.dockFocused ? 'true' : 'false');
      }
    }

    _computeDockTabs() {
      return this.tabs
        .filter((t) => t.pinned)
        .sort((a, b) => {
          if (a.currentWindow !== b.currentWindow) return a.currentWindow ? -1 : 1;
          return (a.index ?? 0) - (b.index ?? 0);
        });
    }

    _createDockItem(tab, dockIndex, slotIndex) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cp-dock-item';
      btn.dataset.dockIndex = String(dockIndex);
      btn.dataset.tabId = String(tab.id);

      const slotNumber = slotIndex + 1;
      const actionHint = `${tab.title} (${ALT_KEY}+${slotNumber} · Right-click to unpin)`;
      btn.setAttribute('aria-label', actionHint);

      if (tab.active) btn.classList.add('cp-dock-active');
      if (tab.discarded) btn.classList.add('cp-dock-sleeping');
      if (tab.audible && !tab.muted) btn.classList.add('cp-dock-audible');
      if (this.dockFocused && dockIndex === this.dockSelectedIndex) {
        btn.classList.add('cp-dock-selected');
        btn.setAttribute('aria-current', 'true');
      }

      // Floating tooltip above icon (shows direct Alt/Option+1..8 shortcut for the visible dock page)
      const tooltip = document.createElement('span');
      tooltip.className = 'cp-dock-tooltip';
      tooltip.setAttribute('aria-hidden', 'true');

      const tooltipTitle = document.createElement('span');
      tooltipTitle.className = 'cp-dock-tooltip-title';
      tooltipTitle.textContent = tab.title;

      tooltip.append(tooltipTitle, createKbdGroup([ALT_KEY, String(slotNumber)]));

      // Glass icon tile
      const tile = document.createElement('span');
      tile.className = 'cp-dock-tile';

      if (tab.favIconUrl && !tab.favIconUrl.startsWith('chrome://')) {
        const img = document.createElement('img');
        img.src = tab.favIconUrl;
        img.alt = '';
        img.addEventListener('error', () => {
          img.remove();
          tile.prepend(createIcon('globe'));
        });
        tile.appendChild(img);
      } else {
        tile.appendChild(createIcon('globe'));
      }

      // Status dot underneath (active / audible)
      const dot = document.createElement('span');
      dot.className = 'cp-dock-dot';
      dot.setAttribute('aria-hidden', 'true');

      btn.append(tooltip, tile, dot);

      btn.addEventListener('pointerenter', () => {
        const dock = this.dom?.dock;
        if (dock && !dock.classList.contains('cp-dock-hot')) {
          if (this._dockHotTimer) clearTimeout(this._dockHotTimer);
          this._dockHotTimer = setTimeout(() => {
            dock.classList.add('cp-dock-hot');
            this._dockHotTimer = null;
          }, 120);
        }
        if (this.dockFocused && !this.actionPanelOpen) {
          this._setDockFocus(true, dockIndex);
        }
      });

      // Left click switches tab; Shift+Click unpins
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.shiftKey) {
          this._executeTabAction('TOGGLE_PIN', tab);
          return;
        }
        this._executeTabAction('SWITCH_TAB', tab);
      });

      // Prevent middle-click autoscroll
      btn.addEventListener('mousedown', (e) => {
        if (e.button === 1) e.preventDefault();
      });

      // Middle click closes tab
      btn.addEventListener('auxclick', (e) => {
        if (e.button === 1) {
          e.preventDefault();
          e.stopPropagation();
          this._executeTabAction('CLOSE_TAB', tab);
        }
      });

      // Right click unpins tab from the Dock
      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this._executeTabAction('TOGGLE_PIN', tab);
      });

      return btn;
    }

    _renderDock(pageDirection = 0) {
      const { dock } = this.dom;
      if (!dock) return;

      const pinned = this._computeDockTabs();
      this.dockTabs = pinned;

      if (pinned.length === 0) {
        dock.textContent = '';
        dock.classList.remove('cp-dock-paginated');
        dock.classList.add('cp-dock-empty-state');
        if (this.dockFocused) {
          this.dockFocused = false;
          this.dom.stage?.classList.remove('cp-dock-focused');
        }
        const hint = document.createElement('span');
        hint.className = 'cp-dock-empty-hint';
        const before = document.createElement('span');
        before.textContent = 'Pin a tab with';
        const after = document.createElement('span');
        after.textContent = 'to dock it';
        hint.append(createIcon('pin'), before, createKbdGroup([ALT_KEY, 'P']), after);
        dock.appendChild(hint);
        this._updateDockDimState();
        return;
      }

      dock.classList.remove('cp-dock-empty-state');
      const pageCount = this._getDockPageCount();
      dock.classList.toggle('cp-dock-paginated', pageCount > 1);
      if (this.dockPage >= pageCount) {
        this.dockPage = Math.max(0, pageCount - 1);
      }
      if (this.dockSelectedIndex >= pinned.length) {
        this.dockSelectedIndex = Math.max(0, pinned.length - 1);
      }

      const start = this._getDockPageStart();
      const visibleTabs = pinned.slice(start, start + MAX_DOCK_TABS);

      // In-place track swap during pagination keeps pager & pill buttons mounted (no hover/active flicker)
      if (pageDirection !== 0 && pageCount > 1) {
        const existingTrack = dock.querySelector('.cp-dock-track');
        const existingCount = dock.querySelector('.cp-dock-page-count');
        if (existingTrack && existingCount) {
          existingTrack.textContent = '';
          visibleTabs.forEach((tab, slotIdx) => {
            existingTrack.appendChild(this._createDockItem(tab, start + slotIdx, slotIdx));
          });
          existingCount.textContent = `${this.dockPage + 1}/${pageCount}`;
          this._animateDockTrack(existingTrack, pageDirection);
          this._renderDockSelection();
          this._updateDockDimState();
          return;
        }
      }

      dock.textContent = '';

      const fragment = document.createDocumentFragment();

      const pinnedLabel = document.createElement('span');
      pinnedLabel.className = 'cp-dock-label';
      pinnedLabel.textContent = 'Pinned';
      fragment.appendChild(pinnedLabel);

      const track = document.createElement('div');
      track.className = 'cp-dock-track';
      visibleTabs.forEach((tab, slotIdx) => {
        track.appendChild(this._createDockItem(tab, start + slotIdx, slotIdx));
      });
      fragment.appendChild(track);

      if (pageCount > 1) {
        const pager = document.createElement('div');
        pager.className = 'cp-dock-pager';
        pager.setAttribute('aria-label', 'Pinned tabs pages');

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'cp-dock-page-btn';
        prevBtn.title = 'Previous pinned tabs page';
        prevBtn.setAttribute('aria-label', 'Previous pinned tabs page');
        prevBtn.appendChild(createIcon('chevronLeft'));
        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._setDockPage(this.dockPage - 1, -1);
          this.focusInput();
        });

        const countEl = document.createElement('span');
        countEl.className = 'cp-dock-page-count';
        countEl.textContent = `${this.dockPage + 1}/${pageCount}`;

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'cp-dock-page-btn';
        nextBtn.title = 'Next pinned tabs page';
        nextBtn.setAttribute('aria-label', 'Next pinned tabs page');
        nextBtn.appendChild(createIcon('chevronRight'));
        nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._setDockPage(this.dockPage + 1, 1);
          this.focusInput();
        });

        pager.append(prevBtn, countEl, nextBtn);
        fragment.appendChild(pager);
      }

      const dockDivider = document.createElement('span');
      dockDivider.className = 'cp-dock-divider';
      dockDivider.setAttribute('aria-hidden', 'true');
      fragment.appendChild(dockDivider);

      const tabHintBtn = document.createElement('button');
      tabHintBtn.type = 'button';
      tabHintBtn.className = 'cp-dock-tab-hint';
      tabHintBtn.title = `Press ${ALT_KEY}+↓ to focus pinned tabs (${ALT_KEY}+↑ or ↑ to return)`;
      tabHintBtn.setAttribute('aria-label', 'Toggle keyboard focus on pinned tabs dock');
      tabHintBtn.setAttribute('aria-pressed', this.dockFocused ? 'true' : 'false');
      const hintKey = document.createElement('span');
      hintKey.className = 'cp-dock-hint-key';
      hintKey.textContent = ALT_KEY;
      tabHintBtn.append(hintKey, createIcon('arrowDown'));
      tabHintBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this._setDockFocus(!this.dockFocused, this._getDockPageStart());
        this.focusInput();
      });
      fragment.appendChild(tabHintBtn);

      dock.appendChild(fragment);
      if (pageDirection !== 0) {
        this._animateDockTrack(track, pageDirection);
      }
      this._renderDockSelection();
      this._updateDockDimState();
    }

    _getVisibleCommands() {
      return BUILTIN_COMMANDS.filter((cmd) => (cmd.isVisible ? cmd.isVisible(this) : true));
    }

    _resolveCommandSubtitle(cmd) {
      return cmd.getSubtitle ? cmd.getSubtitle(this) : cmd.subtitle;
    }

    _computeItems() {
      const q = this.query.trim();
      const results = [];

      // Split Picker sub-view: pick an eligible tab to pair with the active tab
      if (this.subview === 'split-picker') {
        const activeTab = this.tabs.find((t) => t.active);
        const targetPinned = Boolean(activeTab?.pinned);
        const eligible = [];
        for (const tab of this.tabs) {
          if (tab.active) continue;
          if (Boolean(tab.pinned) !== targetPinned) continue;
          const domain = formatDomain(tab.url);
          if (!q) {
            eligible.push({
              kind: 'tab',
              id: `tab-${tab.id}`,
              tab,
              domain,
              score: tab.currentWindow ? 500 : 100,
              titleIndices: [],
              subtitleIndices: []
            });
          } else {
            const titleMatch = fuzzyScore(tab.title, q);
            const domainMatch = fuzzyScore(domain, q);
            const urlMatch = fuzzyScore(tab.url, q);
            const best = Math.max(
              titleMatch ? titleMatch.score * 1.25 : 0,
              domainMatch ? domainMatch.score * 1.1 : 0,
              urlMatch ? urlMatch.score * 0.8 : 0
            );
            if (best > 0) {
              eligible.push({
                kind: 'tab',
                id: `tab-${tab.id}`,
                tab,
                domain,
                score: best + (tab.currentWindow ? 12 : 0),
                titleIndices: titleMatch ? titleMatch.indices : [],
                subtitleIndices: domainMatch ? domainMatch.indices : []
              });
            }
          }
        }
        if (q) eligible.sort((a, b) => b.score - a.score);
        for (const item of eligible) {
          results.push({ ...item, section: 'Pick a Tab to Split With' });
        }
        this.items = results;
        return;
      }

      // Command Mode (>): show only visible commands grouped by section
      if (this.commandMode) {
        const visibleCommands = this._getVisibleCommands();
        if (!q) {
          for (const section of COMMAND_SECTIONS) {
            for (const cmd of visibleCommands) {
              if (cmd.section !== section) continue;
              results.push({
                kind: 'command',
                id: cmd.id,
                command: cmd,
                subtitle: this._resolveCommandSubtitle(cmd),
                score: 1,
                titleIndices: [],
                section
              });
            }
          }
        } else {
          const scoredCommands = [];
          for (const cmd of visibleCommands) {
            const titleMatch = fuzzyScore(cmd.title, q);
            const kwMatch = fuzzyScore(cmd.keywords, q);
            const secMatch = fuzzyScore(cmd.section || '', q);
            const best = Math.max(
              titleMatch ? titleMatch.score * 1.25 : 0,
              kwMatch ? kwMatch.score * 0.9 : 0,
              secMatch ? secMatch.score * 0.7 : 0
            );
            if (best > 0) {
              scoredCommands.push({
                kind: 'command',
                id: cmd.id,
                command: cmd,
                subtitle: this._resolveCommandSubtitle(cmd),
                score: best,
                titleIndices: titleMatch ? titleMatch.indices : [],
                section: 'Commands'
              });
            }
          }
          scoredCommands.sort((a, b) => b.score - a.score);
          results.push(...scoredCommands);
        }
        this.items = results;
        return;
      }

      // Normal Mode
      // 1. Open Tabs (exclude pinned tabs when query is empty — they live in the Dock)
      const scoredTabs = [];
      for (const tab of this.tabs) {
        const domain = formatDomain(tab.url);
        if (!q) {
          if (tab.pinned) continue;
          scoredTabs.push({
            kind: 'tab',
            id: `tab-${tab.id}`,
            tab,
            domain,
            score: tab.active ? 1000 : tab.currentWindow ? 500 : 100,
            titleIndices: [],
            subtitleIndices: []
          });
        } else {
          const titleMatch = fuzzyScore(tab.title, q);
          const domainMatch = fuzzyScore(domain, q);
          const urlMatch = fuzzyScore(tab.url, q);
          const best = Math.max(
            titleMatch ? titleMatch.score * 1.25 : 0,
            domainMatch ? domainMatch.score * 1.1 : 0,
            urlMatch ? urlMatch.score * 0.8 : 0
          );
          if (best > 0) {
            scoredTabs.push({
              kind: 'tab',
              id: `tab-${tab.id}`,
              tab,
              domain,
              score: best + (tab.currentWindow ? 12 : 0) + (tab.active ? 5 : 0),
              titleIndices: titleMatch ? titleMatch.indices : [],
              subtitleIndices: domainMatch ? domainMatch.indices : []
            });
          }
        }
      }

      if (q) {
        scoredTabs.sort((a, b) => b.score - a.score);
      }

      // 2. Built-in Commands (shown only when actively searching in normal mode)
      const scoredCommands = [];
      if (q) {
        for (const cmd of this._getVisibleCommands()) {
          const titleMatch = fuzzyScore(cmd.title, q);
          const kwMatch = fuzzyScore(cmd.keywords, q);
          const best = Math.max(
            titleMatch ? titleMatch.score * 1.2 : 0,
            kwMatch ? kwMatch.score * 0.85 : 0
          );
          if (best > 0) {
            scoredCommands.push({
              kind: 'command',
              id: cmd.id,
              command: cmd,
              subtitle: this._resolveCommandSubtitle(cmd),
              score: best,
              titleIndices: titleMatch ? titleMatch.indices : []
            });
          }
        }
        scoredCommands.sort((a, b) => b.score - a.score);
      }

      // 3. Quick Navigate (when typing)
      const navItems = [];
      if (q) {
        if (looksLikeUrl(q)) {
          const displayUrl = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(q) ? q : `https://${q}`;
          navItems.push({
            kind: 'navigate',
            id: 'nav-open-url',
            title: `Open ${displayUrl}`,
            subtitle: 'New tab (Shift+Enter for current tab)',
            url: displayUrl,
            icon: 'globe',
            action: 'OPEN_URL'
          });
        }
        navItems.push({
          kind: 'navigate',
          id: 'nav-search-web',
          title: `Search Google for "${q}"`,
          subtitle: 'Open search results in a new tab',
          query: q,
          icon: 'search',
          action: 'SEARCH_WEB'
        });
      }

      // Prioritize direct URL navigation if user explicitly typed a URL and no strong tab match
      const urlAtTop = q && looksLikeUrl(q) && scoredTabs.length === 0;

      if (urlAtTop) {
        for (const item of navItems) {
          results.push({ ...item, section: 'Quick Navigate' });
        }
      }

      for (const item of scoredTabs) {
        results.push({ ...item, section: `Open Tabs (${scoredTabs.length})` });
      }

      for (const item of scoredCommands) {
        results.push({ ...item, section: 'Commands' });
      }

      if (!urlAtTop) {
        for (const item of navItems) {
          results.push({ ...item, section: 'Quick Navigate' });
        }
      }

      this.items = results;
    }

    _renderList() {
      const { list } = this.dom;
      list.textContent = '';
      this.quickActionIndex = -1;

      if (this.items.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'cp-empty';
        const title = document.createElement('div');
        title.className = 'cp-empty-title';
        const hint = document.createElement('div');
        hint.className = 'cp-empty-hint';
        if (this.subview === 'split-picker') {
          title.textContent = 'No eligible tabs to split with';
          hint.textContent = 'Tabs must have the same pinned state as the active tab. Press Esc to go back.';
        } else if (this.commandMode) {
          title.textContent = 'No matching commands';
          hint.textContent = 'Try another keyword or press Backspace / Esc to search tabs.';
        } else {
          title.textContent = 'No matching tabs or commands';
          hint.textContent = 'Type > for commands, a domain to open it, or press Enter to search.';
        }
        empty.append(title, hint);
        list.appendChild(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      let lastSection = null;

      this.items.forEach((item, index) => {
        if (item.section !== lastSection) {
          lastSection = item.section;
          const label = document.createElement('div');
          label.className = 'cp-section-label';
          label.textContent = item.section;
          fragment.appendChild(label);
        }

        const row = this._createRowElement(item, index);
        fragment.appendChild(row);
      });

      list.appendChild(fragment);
      this._scrollSelectedIntoView();
    }

    _createRowElement(item, index) {
      const row = document.createElement('div');
      row.className = 'cp-item';
      row.dataset.index = String(index);
      row.setAttribute('role', 'option');
      if (index === this.selectedIndex) {
        row.classList.add('cp-selected');
        row.setAttribute('aria-selected', 'true');
      }

      // Icon
      const iconWrap = document.createElement('div');
      iconWrap.className = 'cp-item-icon';

      if (item.kind === 'tab') {
        if (item.tab.discarded) {
          row.classList.add('cp-sleeping');
        }
        if (item.tab.favIconUrl && !item.tab.favIconUrl.startsWith('chrome://')) {
          const img = document.createElement('img');
          img.src = item.tab.favIconUrl;
          img.alt = '';
          img.addEventListener('error', () => {
            iconWrap.textContent = '';
            iconWrap.appendChild(createIcon('globe'));
          });
          iconWrap.appendChild(img);
        } else {
          iconWrap.appendChild(createIcon('globe'));
        }
      } else if (item.kind === 'command') {
        iconWrap.classList.add('cp-icon-command');
        iconWrap.appendChild(createIcon(item.command.icon));
      } else {
        iconWrap.classList.add('cp-icon-nav');
        iconWrap.appendChild(createIcon(item.icon));
      }

      // Title + Subtitle
      const main = document.createElement('div');
      main.className = 'cp-item-main';

      const titleEl = document.createElement('span');
      titleEl.className = 'cp-item-title';

      const subtitleEl = document.createElement('span');
      subtitleEl.className = 'cp-item-subtitle';

      if (item.kind === 'tab') {
        renderHighlightedText(titleEl, item.tab.title, item.titleIndices);
        renderHighlightedText(subtitleEl, item.domain, item.subtitleIndices);
      } else if (item.kind === 'command') {
        renderHighlightedText(titleEl, item.command.title, item.titleIndices);
        subtitleEl.textContent = item.subtitle ?? item.command.subtitle;
      } else {
        titleEl.textContent = item.title;
        subtitleEl.textContent = item.subtitle;
      }

      main.append(titleEl, subtitleEl);

      // Meta (pills + hover quick actions)
      const meta = document.createElement('div');
      meta.className = 'cp-item-meta';

      if (item.kind === 'tab') {
        const { tab } = item;
        if (tab.active) {
          meta.appendChild(createPill('Active', 'active'));
        }
        if (typeof tab.splitViewId === 'number' && tab.splitViewId !== -1) {
          meta.appendChild(createPill('Split', 'audio'));
        }
        if (tab.discarded) {
          meta.appendChild(createPill('Sleeping', 'sleep'));
        }
        if (tab.pinned) {
          meta.appendChild(createPill('Pinned', 'pin'));
        }
        if (tab.muted) {
          meta.appendChild(createPill('Muted', 'muted'));
        } else if (tab.audible) {
          meta.appendChild(createPill('Playing', 'audio'));
        }

        // Subtle hover & Tab-focusable quick buttons
        const quick = document.createElement('div');
        quick.className = 'cp-quick-actions';

        if (!tab.active && !tab.discarded) {
          const sleepBtn = createQuickButton({
            icon: 'moon',
            title: `Put tab to sleep (${ALT_KEY}+S)`,
            onClick: (e) => {
              e.stopPropagation();
              this._executeTabAction('SLEEP_TAB', tab);
            }
          });
          sleepBtn.dataset.quickLabel = 'Sleep Tab';
          quick.appendChild(sleepBtn);
        }

        const pinBtn = createQuickButton({
          icon: 'pin',
          title: `${tab.pinned ? 'Unpin' : 'Pin'} tab (${ALT_KEY}+P)`,
          onClick: (e) => {
            e.stopPropagation();
            this._executeTabAction('TOGGLE_PIN', tab);
          }
        });
        pinBtn.dataset.quickLabel = tab.pinned ? 'Unpin Tab' : 'Pin Tab';
        quick.appendChild(pinBtn);

        const closeBtn = createQuickButton({
          icon: 'close',
          title: `Close tab (${ALT_KEY}+W)`,
          danger: true,
          onClick: (e) => {
            e.stopPropagation();
            this._executeTabAction('CLOSE_TAB', tab, row);
          }
        });
        closeBtn.dataset.quickLabel = 'Close Tab';
        quick.appendChild(closeBtn);

        meta.appendChild(quick);
      }

      row.append(iconWrap, main, meta);

      row.addEventListener('mouseenter', () => {
        if (this.actionPanelOpen) return;
        if (this.dockFocused) this._setDockFocus(false);
        this._setSelectedIndex(index, false);
      });

      row.addEventListener('click', () => {
        if (this.dockFocused) this._setDockFocus(false);
        this._setQuickActionFocus(-1);
        this._setSelectedIndex(index, false);
        this._runPrimaryAction();
      });

      return row;
    }

    _setSelectedIndex(nextIndex, shouldScroll = true) {
      if (this.items.length === 0) return;
      const clamped = (nextIndex + this.items.length) % this.items.length;
      if (clamped === this.selectedIndex) return;

      this._setQuickActionFocus(-1);

      const prevRow = this.dom.list.querySelector(`.cp-item[data-index="${this.selectedIndex}"]`);
      if (prevRow) {
        prevRow.classList.remove('cp-selected');
        prevRow.removeAttribute('aria-selected');
      }

      this.selectedIndex = clamped;

      const nextRow = this.dom.list.querySelector(`.cp-item[data-index="${this.selectedIndex}"]`);
      if (nextRow) {
        nextRow.classList.add('cp-selected');
        nextRow.setAttribute('aria-selected', 'true');
        if (shouldScroll) {
          nextRow.scrollIntoView({ block: 'nearest' });
        }
      }

      this._updateFooter();
    }

    _scrollSelectedIntoView() {
      const selectedRow = this.dom.list.querySelector(`.cp-item[data-index="${this.selectedIndex}"]`);
      if (selectedRow) {
        selectedRow.scrollIntoView({ block: 'nearest' });
      }
    }

    _getSelectedRowQuickButtons() {
      if (this.dockFocused || this.items.length === 0) return [];
      const row = this.dom.list.querySelector(`.cp-item[data-index="${this.selectedIndex}"]`);
      return row ? Array.from(row.querySelectorAll('.cp-quick-btn')) : [];
    }

    _getFocusedQuickButton() {
      if (this.quickActionIndex < 0) return null;
      const buttons = this._getSelectedRowQuickButtons();
      return buttons[this.quickActionIndex] || null;
    }

    _setQuickActionFocus(nextIndex) {
      const prevFocused = this.dom.list?.querySelectorAll('.cp-quick-btn.cp-quick-focused');
      prevFocused?.forEach((btn) => {
        btn.classList.remove('cp-quick-focused');
        btn.removeAttribute('aria-current');
      });

      const buttons = this._getSelectedRowQuickButtons();
      if (nextIndex < 0 || nextIndex >= buttons.length) {
        this.quickActionIndex = -1;
      } else {
        this.quickActionIndex = nextIndex;
        const target = buttons[nextIndex];
        target.classList.add('cp-quick-focused');
        target.setAttribute('aria-current', 'true');
      }

      this._updateFooter();
    }

    _getSelectedItem() {
      if (this.dockFocused) {
        const dockTab = this.dockTabs[this.dockSelectedIndex];
        if (dockTab) {
          return {
            kind: 'tab',
            id: `tab-${dockTab.id}`,
            tab: dockTab,
            domain: formatDomain(dockTab.url)
          };
        }
      }
      return this.items[this.selectedIndex] || null;
    }

    _updateFooter() {
      const item = this._getSelectedItem();
      const focusedQuick = this._getFocusedQuickButton();
      const { primaryLabel, statusSlot, actionsBtn } = this.dom;

      if (focusedQuick?.dataset.quickLabel) {
        primaryLabel.textContent = focusedQuick.dataset.quickLabel;
      } else if (!item) {
        primaryLabel.textContent = 'Run';
      } else if (this.subview === 'split-picker' && item.kind === 'tab') {
        primaryLabel.textContent = 'Split with Tab';
      } else if (item.kind === 'tab') {
        primaryLabel.textContent = item.tab.active ? 'Stay on Tab' : 'Switch to Tab';
      } else if (item.kind === 'command') {
        primaryLabel.textContent = 'Run Command';
      } else if (item.action === 'OPEN_URL') {
        primaryLabel.textContent = 'Open URL';
      } else {
        primaryLabel.textContent = 'Search Google';
      }

      actionsBtn.classList.toggle('cp-active', this.actionPanelOpen);

      if (!this.toastTimer) {
        const sleepingCount = this.tabs.filter((t) => t.discarded).length;
        statusSlot.textContent = sleepingCount > 0
          ? `${this.tabs.length} tabs · ${sleepingCount} sleeping`
          : `${this.tabs.length} open ${this.tabs.length === 1 ? 'tab' : 'tabs'}`;
      }
    }

    showToast(message, isError = false) {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
        this.toastTimer = null;
      }

      const { footerLeft, brandDot, statusSlot } = this.dom;
      const existingToast = footerLeft.querySelector('.cp-toast');
      if (existingToast) existingToast.remove();

      brandDot.style.display = 'none';
      statusSlot.style.display = 'none';

      const toast = document.createElement('span');
      toast.className = isError ? 'cp-toast cp-toast-error' : 'cp-toast';
      toast.textContent = message;
      footerLeft.appendChild(toast);

      this.toastTimer = setTimeout(() => {
        toast.remove();
        brandDot.style.display = '';
        statusSlot.style.display = '';
        this.toastTimer = null;
        this._updateFooter();
      }, 2200);
    }

    _getActionsForSelectedItem() {
      const item = this._getSelectedItem();
      if (!item) return [];

      if (item.kind === 'tab') {
        const { tab } = item;
        const activeTab = this.tabs.find((t) => t.active);
        const canSplit = Boolean(
          this.capabilities?.splitView
          && !tab.active
          && activeTab
          && Boolean(tab.pinned) === Boolean(activeTab.pinned)
        );
        const isInSplit = Boolean(
          this.capabilities?.splitView
          && typeof tab.splitViewId === 'number'
          && tab.splitViewId !== -1
        );

        const actions = [
          {
            id: 'switch',
            label: 'Switch to Tab',
            icon: 'arrowRight',
            shortcut: ['↵'],
            run: () => this._executeTabAction('SWITCH_TAB', tab)
          }
        ];

        if (canSplit) {
          actions.push({
            id: 'split',
            label: 'Split with Current Tab',
            icon: 'split',
            ...(isInSplit ? {} : { shortcut: [ALT_KEY, '⇧', 'S'] }),
            run: () => this._sendAction({ action: 'SPLIT_TABS', tabId: tab.id })
          });
        }

        if (isInSplit) {
          actions.push({
            id: 'unsplit',
            label: 'Unsplit Tab',
            icon: 'unsplit',
            shortcut: [ALT_KEY, '⇧', 'S'],
            run: () => this._sendAction({ action: 'UNSPLIT_TAB', tabId: tab.id })
          });
        }

        actions.push(
          {
            id: 'sleep',
            label: tab.discarded ? 'Already Sleeping' : 'Put Tab to Sleep',
            icon: 'moon',
            shortcut: [ALT_KEY, 'S'],
            disabled: tab.active || tab.discarded,
            run: () => this._executeTabAction('SLEEP_TAB', tab)
          },
          {
            id: 'pin',
            label: tab.pinned ? 'Unpin Tab' : 'Pin Tab',
            icon: 'pin',
            shortcut: [ALT_KEY, 'P'],
            run: () => this._executeTabAction('TOGGLE_PIN', tab)
          },
          {
            id: 'mute',
            label: tab.muted ? 'Unmute Tab' : 'Mute Tab',
            icon: tab.muted ? 'volume' : 'mute',
            shortcut: [ALT_KEY, 'M'],
            run: () => this._executeTabAction('TOGGLE_MUTE', tab)
          },
          {
            id: 'duplicate',
            label: 'Duplicate Tab',
            icon: 'duplicate',
            shortcut: [ALT_KEY, '⇧', 'D'],
            run: () => this._executeTabAction('DUPLICATE_TAB', tab)
          },
          {
            id: 'copy-url',
            label: 'Copy Tab URL',
            icon: 'copy',
            shortcut: [ALT_KEY, 'C'],
            run: () => this._copyUrl(tab.url)
          },
          {
            id: 'close',
            label: 'Close Tab',
            icon: 'trash',
            shortcut: [ALT_KEY, 'W'],
            danger: true,
            run: () => this._executeTabAction('CLOSE_TAB', tab)
          }
        );

        return actions;
      }

      if (item.kind === 'command') {
        return [
          {
            id: 'run-cmd',
            label: `Run "${item.command.title}"`,
            icon: item.command.icon,
            shortcut: ['↵'],
            run: () => this._runCommand(item.command)
          }
        ];
      }

      if (item.kind === 'navigate' && item.action === 'OPEN_URL') {
        return [
          {
            id: 'open-new',
            label: 'Open in New Tab',
            icon: 'plus',
            shortcut: ['↵'],
            run: () => this._sendAction({ action: 'OPEN_URL', url: item.url, currentTab: false })
          },
          {
            id: 'open-current',
            label: 'Open in Current Tab',
            icon: 'arrowRight',
            shortcut: ['⇧', '↵'],
            run: () => this._sendAction({ action: 'OPEN_URL', url: item.url, currentTab: true })
          }
        ];
      }

      return [
        {
          id: 'search-google',
          label: 'Search Google in New Tab',
          icon: 'search',
          shortcut: ['↵'],
          run: () => this._sendAction({ action: 'SEARCH_WEB', query: item.query })
        }
      ];
    }

    toggleActionPanel() {
      if (this.actionPanelOpen) {
        this.closeActionPanel();
      } else {
        this.openActionPanel();
      }
    }

    openActionPanel() {
      const actions = this._getActionsForSelectedItem();
      if (actions.length === 0) return;

      this._setQuickActionFocus(-1);
      this.panelActions = actions;
      this.panelSelectedIndex = actions.findIndex((a) => !a.disabled);
      if (this.panelSelectedIndex === -1) this.panelSelectedIndex = 0;
      this.actionPanelOpen = true;

      this._renderActionPanel();
      this.dom.actionPanel.classList.add('cp-panel-open');
      this._updateFooter();
    }

    closeActionPanel() {
      if (!this.actionPanelOpen) return;
      this.actionPanelOpen = false;
      this.dom.actionPanel.classList.remove('cp-panel-open');
      this._updateFooter();
    }

    _renderActionPanel() {
      const { actionPanel } = this.dom;
      actionPanel.textContent = '';

      const item = this._getSelectedItem();
      const header = document.createElement('div');
      header.className = 'cp-action-panel-header';
      header.textContent = item?.kind === 'tab' ? item.tab.title : (item?.command?.title || item?.title || 'Actions');
      actionPanel.appendChild(header);

      this.panelActions.forEach((act, idx) => {
        const row = document.createElement('div');
        row.className = 'cp-action-row';
        row.setAttribute('role', 'menuitem');
        if (idx === this.panelSelectedIndex) row.classList.add('cp-action-selected');
        if (act.danger) row.classList.add('cp-action-danger');
        if (act.disabled) row.classList.add('cp-action-disabled');

        const left = document.createElement('span');
        left.className = 'cp-action-row-left';
        left.appendChild(createIcon(act.icon));
        const label = document.createElement('span');
        label.textContent = act.label;
        left.appendChild(label);

        row.appendChild(left);

        if (act.shortcut) {
          row.appendChild(createKbdGroup(act.shortcut));
        }

        row.addEventListener('mouseenter', () => {
          if (act.disabled) return;
          this.panelSelectedIndex = idx;
          this._renderActionPanelSelection();
        });

        row.addEventListener('click', (e) => {
          e.stopPropagation();
          if (act.disabled) return;
          this.closeActionPanel();
          act.run();
        });

        actionPanel.appendChild(row);
      });
    }

    _renderActionPanelSelection() {
      const rows = this.dom.actionPanel.querySelectorAll('.cp-action-row');
      rows.forEach((row, idx) => {
        row.classList.toggle('cp-action-selected', idx === this.panelSelectedIndex);
      });
    }

    _moveActionPanelSelection(delta) {
      const count = this.panelActions.length;
      if (count === 0) return;
      let next = this.panelSelectedIndex;
      for (let i = 0; i < count; i += 1) {
        next = (next + delta + count) % count;
        if (!this.panelActions[next].disabled) {
          this.panelSelectedIndex = next;
          this._renderActionPanelSelection();
          return;
        }
      }
    }

    async _copyUrl(url) {
      if (!url) {
        this.showToast('No URL to copy', true);
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        this.showToast('URL copied to clipboard');
      } catch {
        this.showToast('Could not access clipboard', true);
      }
    }

    async _sendAction(payload) {
      try {
        const res = await this.transport({
          type: 'EXECUTE_ACTION',
          ...payload
        });
        if (!res?.ok) {
          this.showToast(res?.error || 'Action failed', true);
          return res;
        }
        if (res.closePalette) {
          this.onClose?.();
          return res;
        }
        if (res.toast) {
          this.showToast(res.toast);
        }
        await this.refreshTabs();
        return res;
      } catch (err) {
        this.showToast(err?.message || 'Action failed', true);
        return { ok: false };
      }
    }

    async _executeTabAction(action, tab, rowEl = null) {
      if (!tab) return;
      if (action === 'SWITCH_TAB' && tab.active) {
        this.onClose?.();
        return;
      }
      if (action === 'CLOSE_TAB' && rowEl) {
        rowEl.classList.add('cp-removing');
        await new Promise((r) => setTimeout(r, 110));
      }
      await this._sendAction({ action, tabId: tab.id });
    }

    async _runCommand(command) {
      if (command.action === 'OPEN_SPLIT_PICKER') {
        this._enterSplitPicker();
        return;
      }
      if (command.action === 'OPEN_CHROME_PAGE') {
        await this._sendAction({ action: 'OPEN_CHROME_PAGE', url: command.url });
        return;
      }
      if (command.action === 'COPY_CURRENT_URL') {
        const activeTab = this.tabs.find((t) => t.active);
        await this._copyUrl(activeTab?.url);
        return;
      }
      await this._sendAction({ action: command.action });
    }

    async _runPrimaryAction(shiftKey = false) {
      const focusedQuick = this._getFocusedQuickButton();
      if (focusedQuick) {
        this._setQuickActionFocus(-1);
        focusedQuick.click();
        return;
      }

      const item = this._getSelectedItem();
      if (!item) return;

      if (this.subview === 'split-picker' && item.kind === 'tab') {
        await this._sendAction({ action: 'SPLIT_TABS', tabId: item.tab.id });
        return;
      }

      if (item.kind === 'tab') {
        await this._executeTabAction('SWITCH_TAB', item.tab);
      } else if (item.kind === 'command') {
        await this._runCommand(item.command);
      } else if (item.kind === 'navigate') {
        if (item.action === 'OPEN_URL') {
          await this._sendAction({ action: 'OPEN_URL', url: item.url, currentTab: shiftKey });
        } else {
          await this._sendAction({ action: 'SEARCH_WEB', query: item.query });
        }
      }
    }

    _handleKeyDown(e) {
      // Prevent page shortcuts from hijacking keys while typing in palette
      e.stopPropagation();

      const key = e.key;
      const lower = key.toLowerCase();
      const mod = IS_MAC ? e.metaKey : e.ctrlKey;

      // Cmd/Ctrl + K toggles Action Panel
      if (mod && !e.shiftKey && !e.altKey && lower === 'k') {
        e.preventDefault();
        if (e.repeat) return;
        this.toggleActionPanel();
        return;
      }

      // Escape: close Action Panel → exit subview → exit command mode → close palette
      if (key === 'Escape') {
        e.preventDefault();
        if (this.actionPanelOpen) {
          this.closeActionPanel();
          this.dom.input.focus();
        } else if (this.subview) {
          this._exitSubview();
          this.dom.input.focus();
        } else if (this.commandMode) {
          this._exitCommandMode();
          this.dom.input.focus();
        } else {
          this.onClose?.();
        }
        return;
      }

      // Backspace on empty input exits subview or command mode
      if (
        key === 'Backspace'
        && !this.actionPanelOpen
        && this.dom.input.value === ''
        && this.dom.input.selectionStart === 0
        && this.dom.input.selectionEnd === 0
        && (this.subview || this.commandMode)
      ) {
        e.preventDefault();
        if (this.subview) {
          this._exitSubview();
        } else {
          this._exitCommandMode();
        }
        this.dom.input.focus();
        return;
      }

      // Navigation & shortcuts when Action Panel is open
      if (this.actionPanelOpen) {
        if (key === 'ArrowDown' || (e.ctrlKey && lower === 'n')) {
          e.preventDefault();
          this._moveActionPanelSelection(1);
          return;
        }
        if (key === 'ArrowUp' || (e.ctrlKey && lower === 'p')) {
          e.preventDefault();
          this._moveActionPanelSelection(-1);
          return;
        }
        if (key === 'Enter') {
          e.preventDefault();
          const item = this._getSelectedItem();
          if (e.shiftKey && item?.kind === 'navigate' && item.action === 'OPEN_URL') {
            const openCurrent = this.panelActions.find((a) => a.id === 'open-current');
            if (openCurrent && !openCurrent.disabled) {
              this.closeActionPanel();
              openCurrent.run();
            }
            return;
          }
          const act = this.panelActions[this.panelSelectedIndex];
          if (act && !act.disabled) {
            this.closeActionPanel();
            act.run();
          }
          return;
        }
        this._handleTabShortcut(e, mod);
        return;
      }

      // Alt+1..8 switches directly to the corresponding pinned tab on the visible dock page
      if (e.altKey && !mod && !e.shiftKey && /^Digit[1-8]$/.test(e.code)) {
        e.preventDefault();
        if (e.repeat) return;
        const slotIdx = Number(e.code.slice(5)) - 1;
        const targetTab = this._getVisibleDockTabs()[slotIdx];
        if (targetTab) {
          this.closeActionPanel();
          this._executeTabAction('SWITCH_TAB', targetTab);
        }
        return;
      }

      // Alt+ArrowDown focuses the Pinned Dock; Alt+ArrowUp returns to the main list
      if (e.altKey && !mod && !e.shiftKey) {
        if (key === 'ArrowDown') {
          e.preventDefault();
          if (e.repeat) return;
          if (!this.dockFocused && this.dockTabs.length > 0) {
            this._setQuickActionFocus(-1);
            this._setDockFocus(true, this._getDockPageStart());
            this.focusInput();
          }
          return;
        }
        if (key === 'ArrowUp') {
          e.preventDefault();
          if (e.repeat) return;
          if (this.dockFocused) {
            this._setDockFocus(false);
            this.focusInput();
          }
          return;
        }
      }

      // Tab / Shift+Tab cycle inline quick actions on the selected row (disabled in Pinned Dock)
      if (key === 'Tab' && !mod && !e.altKey) {
        e.preventDefault();
        if (e.repeat || this.dockFocused) return;
        const buttons = this._getSelectedRowQuickButtons();
        if (buttons.length === 0) return;

        let next = -1;
        if (!e.shiftKey) {
          if (this.quickActionIndex === -1) next = 0;
          else if (this.quickActionIndex < buttons.length - 1) next = this.quickActionIndex + 1;
          else next = -1;
        } else {
          if (this.quickActionIndex === -1) next = buttons.length - 1;
          else if (this.quickActionIndex > 0) next = this.quickActionIndex - 1;
          else next = -1;
        }
        this._setQuickActionFocus(next);
        this.focusInput();
        return;
      }

      // Navigation while focused in the Pinned Dock
      if (this.dockFocused) {
        if (key === 'ArrowRight') {
          e.preventDefault();
          this._setDockFocus(true, this.dockSelectedIndex + 1);
          return;
        }
        if (key === 'ArrowLeft') {
          e.preventDefault();
          this._setDockFocus(true, this.dockSelectedIndex - 1);
          return;
        }
        if (key === 'ArrowUp') {
          e.preventDefault();
          this._setDockFocus(false);
          return;
        }
        if (key === 'ArrowDown') {
          e.preventDefault();
          return;
        }
        if (key === 'Enter') {
          e.preventDefault();
          this._runPrimaryAction(e.shiftKey);
          return;
        }
      }

      // List navigation
      if (key === 'ArrowDown' || (e.ctrlKey && !e.metaKey && lower === 'n')) {
        e.preventDefault();
        if (this.dockFocused) this._setDockFocus(false);
        this._setSelectedIndex(this.selectedIndex + 1, true);
        return;
      }

      if (key === 'ArrowUp' || (e.ctrlKey && !e.metaKey && lower === 'p')) {
        e.preventDefault();
        this._setSelectedIndex(this.selectedIndex - 1, true);
        return;
      }

      if (key === 'Enter') {
        e.preventDefault();
        this._runPrimaryAction(e.shiftKey);
        return;
      }

      // Complementary Tab Shortcuts (Alt+W, Alt+S, Alt+P, Alt+M, Alt+C, Alt+Shift+D, Alt+Shift+S)
      this._handleTabShortcut(e, mod);
    }

    _handleTabShortcut(e, mod) {
      if (!e.altKey || mod) return false;
      const item = this._getSelectedItem();
      if (item?.kind !== 'tab') return false;

      const code = e.code;
      if (!e.shiftKey) {
        if (code === 'KeyW') {
          e.preventDefault();
          this.closeActionPanel();
          const row = this.dockFocused
            ? null
            : this.dom.list.querySelector(`.cp-item[data-index="${this.selectedIndex}"]`);
          this._executeTabAction('CLOSE_TAB', item.tab, row);
          return true;
        }
        if (code === 'KeyS') {
          e.preventDefault();
          if (this.actionPanelOpen && (item.tab.active || item.tab.discarded)) {
            return true;
          }
          this.closeActionPanel();
          this._executeTabAction('SLEEP_TAB', item.tab);
          return true;
        }
        if (code === 'KeyP') {
          e.preventDefault();
          if (e.repeat) return true;
          this.closeActionPanel();
          this._executeTabAction('TOGGLE_PIN', item.tab);
          return true;
        }
        if (code === 'KeyM') {
          e.preventDefault();
          if (e.repeat) return true;
          this.closeActionPanel();
          this._executeTabAction('TOGGLE_MUTE', item.tab);
          return true;
        }
        if (code === 'KeyC') {
          e.preventDefault();
          if (e.repeat) return true;
          this.closeActionPanel();
          this._copyUrl(item.tab.url);
          return true;
        }
      } else if (code === 'KeyD') {
        e.preventDefault();
        if (e.repeat) return true;
        this.closeActionPanel();
        this._executeTabAction('DUPLICATE_TAB', item.tab);
        return true;
      } else if (code === 'KeyS') {
        if (!this.capabilities?.splitView) return false;
        e.preventDefault();
        if (e.repeat) return true;
        this.closeActionPanel();
        const isInSplit = typeof item.tab.splitViewId === 'number' && item.tab.splitViewId !== -1;
        this._sendAction({ action: isInSplit ? 'UNSPLIT_TAB' : 'SPLIT_TABS', tabId: item.tab.id });
        return true;
      }

      return false;
    }
  }

  function createMockTransport(initialTabs = []) {
    let nextId = 100;
    let nextSplitId = 1;
    let tabs = initialTabs.map((t) => ({ splitViewId: -1, ...t }));

    return async function mockTransport(msg) {
      if (msg.type === 'GET_TABS') {
        const active = tabs.find((t) => t.active);
        return {
          ok: true,
          tabs: tabs.map((t) => ({ ...t })),
          activeTabId: active ? active.id : null,
          capabilities: { splitView: true }
        };
      }

      if (msg.type !== 'EXECUTE_ACTION') {
        return { ok: false, error: 'Unsupported mock message' };
      }

      const activeTab = tabs.find((t) => t.active) || tabs[0];
      const target = msg.tabId ? tabs.find((t) => t.id === msg.tabId) : activeTab;

      switch (msg.action) {
        case 'SWITCH_TAB': {
          if (!target) return { ok: false, error: 'Tab not found' };
          tabs.forEach((t) => { t.active = t.id === target.id; });
          target.discarded = false;
          target.visitCount = (target.visitCount || 0) + 1;
          target.lastAccessed = Date.now();
          return { ok: true, toast: `Switched to "${target.title}"` };
        }
        case 'CLOSE_TAB': {
          if (!target) return { ok: false, error: 'Tab not found' };
          tabs = tabs.filter((t) => t.id !== target.id);
          if (target.active && tabs.length > 0) tabs[0].active = true;
          return { ok: true, toast: 'Tab closed' };
        }
        case 'SLEEP_TAB': {
          if (!target || target.active) return { ok: false, error: 'Cannot sleep the active tab' };
          target.discarded = true;
          return { ok: true, toast: 'Tab put to sleep' };
        }
        case 'SLEEP_OTHER_TABS': {
          let count = 0;
          tabs.forEach((t) => {
            if (!t.active && !t.pinned && !t.audible && !t.discarded) {
              t.discarded = true;
              count += 1;
            }
          });
          return { ok: true, toast: count > 0 ? `Put ${count} ${count === 1 ? 'tab' : 'tabs'} to sleep` : 'No eligible tabs to sleep' };
        }
        case 'TOGGLE_PIN': {
          if (!target) return { ok: false, error: 'Tab not found' };
          target.pinned = !target.pinned;
          return { ok: true, toast: target.pinned ? 'Tab pinned' : 'Tab unpinned' };
        }
        case 'TOGGLE_MUTE': {
          if (!target) return { ok: false, error: 'Tab not found' };
          target.muted = !target.muted;
          return { ok: true, toast: target.muted ? 'Tab muted' : 'Tab unmuted' };
        }
        case 'DUPLICATE_TAB': {
          if (!target) return { ok: false, error: 'Tab not found' };
          const copy = { ...target, id: ++nextId, active: false, pinned: false, discarded: false };
          tabs.push(copy);
          return { ok: true, toast: 'Tab duplicated' };
        }
        case 'RELOAD_TAB':
          return { ok: true, toast: 'Tab reloaded' };
        case 'NEW_TAB': {
          tabs.push({
            id: ++nextId,
            title: 'New Tab',
            url: 'chrome://newtab',
            active: false,
            pinned: false,
            audible: false,
            muted: false,
            discarded: false,
            currentWindow: true
          });
          return { ok: true, toast: 'Opened new tab' };
        }
        case 'OPEN_URL':
          return { ok: true, toast: `Opened ${msg.url}` };
        case 'SEARCH_WEB':
          return { ok: true, toast: `Searching Google for "${msg.query}"` };
        case 'NEW_INCOGNITO':
          return { ok: true, toast: 'Opened Incognito window' };
        case 'SPLIT_TABS': {
          if (!activeTab || !target || activeTab.id === target.id) {
            return { ok: false, error: 'Select another tab to split with' };
          }
          if (Boolean(activeTab.pinned) !== Boolean(target.pinned)) {
            return { ok: false, error: 'Cannot split a pinned tab with an unpinned tab' };
          }
          const splitId = nextSplitId++;
          activeTab.splitViewId = splitId;
          target.splitViewId = splitId;
          return { ok: true, toast: `Split with "${target.title}"` };
        }
        case 'NEW_TAB_SPLIT': {
          if (!activeTab) return { ok: false, error: 'No active tab to split' };
          const splitId = nextSplitId++;
          activeTab.splitViewId = splitId;
          tabs.push({
            id: ++nextId,
            index: tabs.length,
            title: 'New Tab',
            url: 'chrome://newtab',
            active: false,
            pinned: Boolean(activeTab.pinned),
            audible: false,
            muted: false,
            discarded: false,
            splitViewId: splitId,
            currentWindow: true
          });
          return { ok: true, toast: 'Opened new tab in Split View' };
        }
        case 'UNSPLIT_TAB': {
          if (!target) return { ok: false, error: 'No tab selected' };
          const oldSplitId = target.splitViewId;
          tabs.forEach((t) => {
            if (oldSplitId != null && oldSplitId !== -1 && t.splitViewId === oldSplitId) {
              t.splitViewId = -1;
            }
          });
          target.splitViewId = -1;
          return { ok: true, toast: 'Split View closed' };
        }
        case 'CLOSE_DUPLICATE_TABS': {
          const groups = new Map();
          for (const t of tabs) {
            const key = normalizeUrlForDedup(t.url);
            if (!key) continue;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(t);
          }
          const removeIds = new Set();
          for (const group of groups.values()) {
            if (group.length < 2) continue;
            const ranked = [...group].sort((a, b) => {
              if (Boolean(a.active) !== Boolean(b.active)) return a.active ? -1 : 1;
              if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
              if (Boolean(a.currentWindow) !== Boolean(b.currentWindow)) return a.currentWindow ? -1 : 1;
              return (a.index ?? 0) - (b.index ?? 0);
            });
            for (let i = 1; i < ranked.length; i += 1) {
              if (!ranked[i].pinned && !ranked[i].active) removeIds.add(ranked[i].id);
            }
          }
          if (removeIds.size === 0) return { ok: true, toast: 'No duplicate tabs to close' };
          tabs = tabs.filter((t) => !removeIds.has(t.id));
          const count = removeIds.size;
          return { ok: true, toast: `Closed ${count} duplicate ${count === 1 ? 'tab' : 'tabs'}` };
        }
        case 'CLOSE_SAME_DOMAIN_TABS': {
          const domain = extractWebDomain(activeTab?.url);
          if (!domain) return { ok: false, error: 'Active tab has no web domain' };
          const removeIds = new Set(
            tabs.filter((t) => !t.active && !t.pinned && extractWebDomain(t.url) === domain).map((t) => t.id)
          );
          if (removeIds.size === 0) return { ok: true, toast: `No other ${domain} tabs to close` };
          tabs = tabs.filter((t) => !removeIds.has(t.id));
          const count = removeIds.size;
          return { ok: true, toast: `Closed ${count} ${domain} ${count === 1 ? 'tab' : 'tabs'}` };
        }
        case 'CLOSE_TABS_TO_RIGHT': {
          if (!activeTab) return { ok: false, error: 'No active tab' };
          const removeIds = new Set(
            tabs
              .filter((t) => t.currentWindow && (t.index ?? 0) > (activeTab.index ?? 0) && !t.pinned && !t.active)
              .map((t) => t.id)
          );
          if (removeIds.size === 0) return { ok: true, toast: 'No unpinned tabs to the right' };
          tabs = tabs.filter((t) => !removeIds.has(t.id));
          const count = removeIds.size;
          return { ok: true, toast: `Closed ${count} ${count === 1 ? 'tab' : 'tabs'} to the right` };
        }
        case 'MUTE_ALL_AUDIBLE': {
          let count = 0;
          tabs.forEach((t) => {
            if (t.audible && !t.muted) {
              t.muted = true;
              count += 1;
            }
          });
          return {
            ok: true,
            toast: count > 0
              ? `Muted ${count} audible ${count === 1 ? 'tab' : 'tabs'}`
              : 'No audible tabs to mute'
          };
        }
        case 'OPEN_CHROME_PAGE':
          return { ok: true, toast: `Opened ${msg.url}` };
        default:
          return { ok: false, error: 'Unknown action' };
      }
    };
  }

  CommandPaletteUI.primitives = {
    ICON_PATHS,
    MOD_KEY,
    ALT_KEY,
    createIcon,
    createKbd,
    createKbdGroup,
    createPill,
    createQuickButton,
    createChip,
    createButton,
    createToggle,
    createSelect,
    createBackButton,
    renderHighlightedText
  };
  CommandPaletteUI.createMockTransport = createMockTransport;

  globalScope.CommandPaletteUI = CommandPaletteUI;
})(globalThis);
