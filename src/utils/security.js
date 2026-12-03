/**
 * Security & Anti-Inspection Shield for Deva TV
 *
 * - Blocks mouse right-click context menu across the page and media player
 * - Blocks DevTools, View Source, Save, Print & Inspect shortcuts
 * - Disables unauthorized text selection, copying, cutting, and media dragging
 * - Decodes salted XOR-encrypted HLS stream token in memory only
 * - Runs production-only timing-based DevTools guard that pauses playback & locks view when DevTools opens
 */

const _k = [68, 101, 118, 97, 84, 86, 64, 75, 97, 110, 121, 97, 107, 117, 109, 97, 114, 105, 35, 50, 48, 50, 54];
let _securityLocked = false;

export const isSecurityLocked = () => _securityLocked;

const isEditableTarget = (target) => {
  if (!target || !target.tagName) return false;
  const tag = target.tagName.toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
};

// Encodes plain stream URL into salted XOR hex token
export const encodeStreamUrl = (plainUrl) => {
  if (!plainUrl) return '';
  try {
    let out = '';
    for (let i = 0; i < plainUrl.length; i += 1) {
      const byte = plainUrl.charCodeAt(i);
      const keyByte = _k[i % _k.length];
      out += (byte ^ keyByte ^ ((i * 7) & 0xff)).toString(16).padStart(2, '0');
    }
    return out;
  } catch {
    return '';
  }
};

// Decodes salted XOR hex token in memory without storing plain-text stream URLs
export const getSecureStreamUrl = (token) => {
  if (!token || _securityLocked) return '';
  try {
    if (token.startsWith('http://') || token.startsWith('https://')) {
      return token;
    }
    if (/^[0-9a-fA-F]+$/.test(token) && token.length % 2 === 0) {
      let out = '';
      for (let i = 0; i < token.length; i += 2) {
        const idx = i / 2;
        const byte = parseInt(token.slice(i, i + 2), 16);
        const keyByte = _k[idx % _k.length];
        out += String.fromCharCode(byte ^ keyByte ^ ((idx * 7) & 0xff));
      }
      return out;
    }
    return '';
  } catch {
    return '';
  }
};

const emitLockState = (locked) => {
  if (_securityLocked === locked) return;
  _securityLocked = locked;
  window.dispatchEvent(new CustomEvent('devatv:security-lock', { detail: { locked } }));
};

export const initSecurityShield = () => {
  if (typeof window === 'undefined') return;

  const blockEvent = (e) => {
    e.preventDefault();
    e.stopPropagation();
    return false;
  };

  // 1. Block right-click context menu globally
  const blockContextMenu = (e) => blockEvent(e);

  // 2. Block Inspect, DevTools, Source, Save, Print & Copy shortcuts
  const blockRestrictedShortcuts = (e) => {
    const isMac = typeof navigator !== 'undefined' && /MAC/i.test(navigator.platform || '');
    const isCtrlOrCmd = isMac ? e.metaKey : e.ctrlKey;
    const isAltOrOpt = e.altKey;
    const isShift = e.shiftKey;
    const keyCode = e.keyCode || e.which;
    const key = (e.key || '').toUpperCase();

    // F12
    if (key === 'F12' || keyCode === 123) {
      return blockEvent(e);
    }

    // Ctrl/Cmd + Shift + I / J / C / K / E / M / S (DevTools panels & responsive mode)
    if (isCtrlOrCmd && isShift) {
      if (['I', 'J', 'C', 'K', 'E', 'M', 'S'].includes(key) || [73, 74, 67, 75, 69, 77, 83].includes(keyCode)) {
        return blockEvent(e);
      }
    }

    // Mac Cmd + Option + I / J / C / U
    if (isCtrlOrCmd && isAltOrOpt) {
      if (['I', 'J', 'C', 'U'].includes(key) || [73, 74, 67, 85].includes(keyCode)) {
        return blockEvent(e);
      }
    }

    // Ctrl/Cmd + U (View Source), S (Save), P (Print)
    if (isCtrlOrCmd && (['U', 'S', 'P'].includes(key) || [85, 83, 80].includes(keyCode))) {
      return blockEvent(e);
    }

    // Ctrl/Cmd + C / X / A outside form fields
    if (isCtrlOrCmd && !isEditableTarget(e.target)) {
      if (['C', 'X', 'A'].includes(key) || [67, 88, 65].includes(keyCode)) {
        return blockEvent(e);
      }
    }
  };

  // 3. Block copy, cut, selectstart, and dragstart outside editable form inputs
  const blockCopyCut = (e) => {
    if (!isEditableTarget(e.target)) {
      return blockEvent(e);
    }
  };

  const blockDrag = (e) => {
    if (!isEditableTarget(e.target)) {
      return blockEvent(e);
    }
  };

  window.addEventListener('contextmenu', blockContextMenu, true);
  document.addEventListener('contextmenu', blockContextMenu, true);
  window.addEventListener('keydown', blockRestrictedShortcuts, true);
  document.addEventListener('keydown', blockRestrictedShortcuts, true);
  document.addEventListener('copy', blockCopyCut, true);
  document.addEventListener('cut', blockCopyCut, true);
  document.addEventListener('selectstart', blockCopyCut, true);
  window.addEventListener('dragstart', blockDrag, true);

  // 4. Production console neutralization & runtime DevTools anti-debugging guard
  if (import.meta.env.PROD) {
    const noop = () => {};
    ['log', 'info', 'debug', 'warn', 'error', 'table', 'dir', 'trace', 'group', 'groupEnd'].forEach((method) => {
      try {
        window.console[method] = noop;
      } catch {
        // Ignore read-only console properties
      }
    });

    const probeDevTools = () => {
      try {
        const start = performance.now();
        // Only pauses execution if browser DevTools is actively open
        Function('debugger')();
        const elapsed = performance.now() - start;
        emitLockState(elapsed > 120);
      } catch {
        // Ignore CSP/eval restrictions if any
      }
    };

    const intervalId = window.setInterval(probeDevTools, 2500);
    window.addEventListener('beforeunload', () => window.clearInterval(intervalId));
  }
};
