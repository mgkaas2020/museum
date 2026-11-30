/* Service worker: core files are cached on install, everything else on first use.
   Audio is never pre-downloaded; each clip is cached when it is played or when the
   visitor taps "Save for offline" for one language. */
var CORE = 'vm-core-v9';
var MEDIA = 'vm-media-v1';
var CORE_FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'data/index.js',
  'data/museums/egypt.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'assets/fonts/cairo-400.ttf', 'assets/fonts/cairo-600.ttf', 'assets/fonts/cairo-700.ttf', 'assets/fonts/cairo-800.ttf'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CORE).then(function (c) { return c.addAll(CORE_FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CORE && k !== MEDIA; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function rangeResponse(full, range) {
  return full.blob().then(function (b) {
    var m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    var start = m[1] ? parseInt(m[1], 10) : 0;
    var end = m[2] ? Math.min(parseInt(m[2], 10), b.size - 1) : b.size - 1;
    return new Response(b.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': full.headers.get('Content-Type') || 'audio/ogg',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + b.size,
      'Accept-Ranges': 'bytes' } });
  });
}

function audio(req) {
  var url = req.url, range = req.headers.get('range');
  return caches.open(MEDIA).then(function (c) {
    return c.match(url).then(function (hit) {
      if (hit) return range ? rangeResponse(hit, range) : hit;
      return fetch(url).then(function (res) {
        if (!res.ok) return res;
        c.put(url, res.clone());
        return range ? rangeResponse(res, range) : res;
      });
    });
  });
}

function netFirst(req) {
  return caches.open(CORE).then(function (c) {
    return fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) c.put(req, res.clone());
      return res;
    }).catch(function () { return c.match(req).then(function (hit) { return hit || Promise.reject(); }); });
  });
}

function swr(req, cacheName) {
  return caches.open(cacheName).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin === location.origin && /\.ogg$/.test(u.pathname)) { e.respondWith(audio(req)); return; }
  if (u.origin === location.origin && /\.(jpg|png|webp)$/.test(u.pathname)) {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) { if (res.ok) { var cp = res.clone(); caches.open(MEDIA).then(function (c) { c.put(req, cp); }); } return res; });
    })); return;
  }
  if (u.origin === location.origin) { e.respondWith(netFirst(req).catch(function () { return caches.match('index.html'); })); return; }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(swr(req, MEDIA)); }
});
