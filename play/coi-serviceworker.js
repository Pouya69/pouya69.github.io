// ============================================================================
// Scoped Cross-Origin Isolation Service Worker (for /play/ ONLY)
// Enables SharedArrayBuffer on static hosts like GitHub Pages ($0) so an
// embedded Unreal Engine 5.9 WASM + WebGPU itch.io iframe can run directly
// inside pouyasalehi.com/play/ without breaking YouTube embeds on other pages.
// ============================================================================
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response.status === 0) return response;

        const headers = new Headers(response.headers);
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        // `credentialless` enables SharedArrayBuffer in Chrome/Edge (UE 5.9 WebGPU targets)
        // while still allowing cross-origin itch.io iframes and Google Fonts to load cleanly.
        headers.set('Cross-Origin-Embedder-Policy', 'credentialless');
        headers.set('Cross-Origin-Resource-Policy', 'cross-origin');

        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      })
      .catch((err) => {
        throw err;
      })
  );
});
