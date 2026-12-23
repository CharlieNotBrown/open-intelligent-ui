export const DEBUG_LOG_URL = '/api/dsh-intelligent-ui/debug';

export function reportDebug(event, detail = null) {
  try {
    if (typeof fetch !== 'function') return;
    Promise.resolve(
      fetch(DEBUG_LOG_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          event,
          detail,
          time: Date.now(),
        }),
      }),
    ).catch(() => {});
  } catch {
    // Debug reporting must never break rendering.
  }
}
