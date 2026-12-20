/**
 * Registers the app-shell service worker (sw.js). Safe no-op in browsers
 * without service worker support.
 *
 * Also tells the worker to drop its cached photos on logout: they are
 * private trip content, and a shared device must not keep serving them to
 * the next person.
 */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function (err) {
      console.error('Service worker registration failed:', err);
    });
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (form && form.getAttribute && form.getAttribute('action') === '/logout') {
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'clear-photo-cache' });
      }
      if (window.caches) {
        caches.delete('tc-photos-v1');
      }
    }
  });
}
