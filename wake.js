// Keep the screen awake while the Hunter planner is visible and the option is on.
(() => {
  const toggle = document.getElementById('keepAwake');
  const status = document.getElementById('awakeStatus');
  let lock = null;
  let pending = false;
  let pageActive = true;
  try { toggle.checked = localStorage.getItem('hunter-keep-awake') !== 'false'; } catch { toggle.checked = true; }
  const supported = 'wakeLock' in navigator && window.isSecureContext;
  const wanted = () => supported && toggle.checked && pageActive && document.visibilityState === 'visible';
  const idleMessage = () => !toggle.checked ? 'Screen awake is off.' : document.visibilityState !== 'visible' ? 'Return to this tab to keep the screen awake.' : 'Screen awake was released. Toggle the option to retry.';
  async function update() {
    if (!supported) { toggle.disabled = true; status.textContent = 'Screen awake is unavailable in this browser. Use an up-to-date browser that supports keeping the screen awake.'; return; }
    if (!wanted()) {
      const previous = lock;
      lock = null;
      if (previous) { try { await previous.release(); } catch {} }
      status.textContent = idleMessage();
      return;
    }
    if (lock && !lock.released) { status.textContent = 'Screen awake is active while this app stays visible.'; return; }
    if (pending) return;
    pending = true;
    status.textContent = 'Requesting screen awake…';
    try {
      const acquired = await navigator.wakeLock.request('screen');
      if (!wanted()) { await acquired.release(); status.textContent = idleMessage(); return; }
      lock = acquired;
      acquired.addEventListener('release', () => {
        if (lock !== acquired) return;
        lock = null;
        status.textContent = idleMessage();
      });
      status.textContent = 'Screen awake is active while this app stays visible.';
    } catch { status.textContent = 'Screen awake could not activate. Battery saver or browser settings may block it. Toggle the option to retry.'; }
    finally { pending = false; }
  }
  toggle.addEventListener('change', () => { try { localStorage.setItem('hunter-keep-awake', String(toggle.checked)); } catch {} update(); });
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', () => { pageActive = true; update(); });
  window.addEventListener('pagehide', async () => { pageActive = false; const previous = lock; lock = null; if (previous) try { await previous.release(); } catch {} });
  update();
})();
