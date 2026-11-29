let asked = false;

/** The first time the user saves something, ask the browser to keep this site's storage
 *  (presets, components, autosave) out of its automatic cleanup. Once per page load; failures are ignored. */
export function keepStorage() {
  if (asked) return;
  asked = true;
  try {
    const s = navigator.storage;
    if (!s?.persist) return;
    void (async () => { if (!(await s.persisted?.())) await s.persist(); })().catch(() => {});
  } catch { /* not available */ }
}
