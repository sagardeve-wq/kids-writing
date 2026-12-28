export function trackEvent(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.trackEvent === 'function') {
      window.trackEvent(name, params);
    }
  } catch (_err) {
    // Safe no-op when analytics blocked
  }
}
