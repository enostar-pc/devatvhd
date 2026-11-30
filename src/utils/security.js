/**
 * Security & Anti-Scraping Shield for Deva TV
 * 
 * - Blocks mouse right-click context menu across the website
 * - Blocks DevTools shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U, etc.)
 * - Disables media dragging and unauthorized source inspection
 * - Secures HLS stream URL using obfuscated in-memory token decryption
 */

// Decodes obfuscated stream token in memory without plain-text exposure
export const getSecureStreamUrl = (token) => {
  if (!token) return '';
  try {
    if (token.startsWith('http://') || token.startsWith('https://')) {
      return token;
    }
    // Reverse cipher and Base64 decode
    const reversed = token.split('').reverse().join('');
    return atob(reversed);
  } catch (err) {
    return '';
  }
};

export const initSecurityShield = () => {
  if (typeof window === 'undefined') return;

  // 1. Block right-click context menu globally
  const blockContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    return false;
  };

  // 2. Block Inspect & DevTools keyboard shortcuts
  const blockDevToolsShortcuts = (e) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const isCtrlOrCmd = isMac ? e.metaKey : e.ctrlKey;
    const isAltOrOpt = e.altKey;
    const isShift = e.shiftKey;
    const keyCode = e.keyCode || e.which;

    // F12 key (123)
    if (e.key === 'F12' || keyCode === 123) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl + Shift + I / J / C / K / E
    if (isCtrlOrCmd && isShift) {
      const blockedKeys = ['I', 'i', 'J', 'j', 'C', 'c', 'K', 'k', 'E', 'e'];
      if (blockedKeys.includes(e.key) || [73, 74, 67, 75, 69].includes(keyCode)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }

    // Ctrl + U (View Source) or Ctrl + S (Save Page)
    if (isCtrlOrCmd && (['U', 'u', 'S', 's'].includes(e.key) || keyCode === 85 || keyCode === 83)) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Mac Cmd + Option + I / J / C
    if (isCtrlOrCmd && isAltOrOpt) {
      if (['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key) || [73, 74, 67].includes(keyCode)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }
  };

  // 3. Block Dragging of images and media elements
  const blockMediaDrag = (e) => {
    if (e.target && ['IMG', 'VIDEO', 'SOURCE'].includes(e.target.tagName)) {
      e.preventDefault();
      return false;
    }
  };

  // Attach window & document capture listeners
  window.addEventListener('contextmenu', blockContextMenu, true);
  document.addEventListener('contextmenu', blockContextMenu, true);
  window.addEventListener('keydown', blockDevToolsShortcuts, true);
  document.addEventListener('keydown', blockDevToolsShortcuts, true);
  window.addEventListener('dragstart', blockMediaDrag, true);

  // 4. In production builds, neutralize console outputs to prevent logging stream info
  if (import.meta.env.PROD) {
    const noop = () => {};
    window.console.log = noop;
    window.console.debug = noop;
    window.console.info = noop;
  }
};
