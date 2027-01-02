const CACHE_PREFIX = 'taxi-daily-'; // このアプリ専用のキャッシュ接頭辞
const CACHE_NAME = CACHE_PREFIX + 'v507';
// アプリ本体（同一オリジン）。install 時に原子的にプリキャッシュする。
const STATIC_FILES = [
  './',
  './index.html',
  './login.html',
  './js/startup.js?b=e18271eaab4c',
  './input.html',
  './ocr-import.html',
  './detail.html',
  './calendar.html',
  './review.html',
  './support.html',
  './settings.html',
  './groups.html',
  './bulk-input.html',
  './guide.html',
  './subscribe.html',
  './tools.html',
  './setup-request.html',
  './tools/index.html',
  './tools/ic.html',
  './tools/arrivals.html',
  './tools/noriba-trends.html',
  './tools/stand-days.html',
  './tools/js/stand-days.js?b=e18271eaab4c',
  './tools/stands.html',
  './tools/radar.html',
  './tools/js/radar-app.js?b=e18271eaab4c',
  './tools/js/radar-data.js?b=e18271eaab4c',
  './tools/js/radar-weather.js?b=e18271eaab4c',
  './vendor/maplibre/maplibre-gl.js?b=e18271eaab4c',
  './vendor/maplibre/maplibre-gl.css',
  './tools/js/koji-data.js?b=e18271eaab4c',
  './tools/js/koji-layer.js?b=e18271eaab4c',
  './tools/js/koji-ui.js?b=e18271eaab4c',
  './tools/js/koji-lane-scene.js?b=e18271eaab4c',
  './tools/js/koji-lane-anim.js?b=e18271eaab4c',
  './tools/js/jartic-data.js?b=e18271eaab4c',
  './tools/js/jartic-layer.js?b=e18271eaab4c',
  './tools/img/koji/car-taxi-black.png',
  './tools/img/koji/car-white.png',
  './tools/img/koji/car-blue.png',
  './tools/img/koji/car-silver.png',
  './tools/img/koji/car-truck.png',
  './tools/img/koji/car-red.png',
  './tools/img/koji/car-taxi-yellow.png',
  './tools/img/koji/car-gray.png',
  './tools/img/koji/cone.png',
  './tools/img/koji/barrier.png',
  './tools/img/koji/worker.png',
  './tools/js/traffic-count-data.js?b=e18271eaab4c',
  './tools/js/traffic-count-layer.js?b=e18271eaab4c',
  './tools/data/koji.json',
  './tools/data/expressways.geojson',
  './tools/data/muni.json',
  './tools/airport-fare.html',
  './tools/js/airport-fare-app.js?b=e18271eaab4c',
  './tools/js/airport-fare-data.js?b=e18271eaab4c',
  './tools/js/airport-fare-map.js?b=e18271eaab4c',
  './tools/js/airport-fare-card.js?b=e18271eaab4c',
  './tools/data/airport-fixed-fares.json',
  './tools/data/tokyo-ward-shapes.json',
  './tools/js/stands-app.js?b=e18271eaab4c',
  './tools/js/stands-tab.js?b=e18271eaab4c',
  './tools/js/stands-data.js?b=e18271eaab4c',
  './tools/js/stands-map.js?b=e18271eaab4c',
  './tools/js/stands-geo.js?b=e18271eaab4c',
  './tools/js/stands-schema.js?b=e18271eaab4c',
  './tools/js/stands-editor.js?b=e18271eaab4c',
  './tools/js/stands-georef.js?b=e18271eaab4c',
  './tools/js/stands-georef-ui.js?b=e18271eaab4c',
  './tools/js/util.js?b=e18271eaab4c',
  './tools/js/geo.js?b=e18271eaab4c',
  './vendor/leaflet/leaflet.js?b=e18271eaab4c',
  './vendor/leaflet/leaflet.css',
  './css/style.css',
  './css/ocr-import.css',
  './js/app.js?b=e18271eaab4c',
  './js/app-update.js?b=e18271eaab4c',
  './js/first-run.js?b=e18271eaab4c',
  './js/parser.js?b=e18271eaab4c',
  './js/payroll.js?b=e18271eaab4c',
  './js/home-metrics.js?b=e18271eaab4c',
  './js/storage.js?b=e18271eaab4c',
  './js/cache.js?b=e18271eaab4c',
  './js/userid.js?b=e18271eaab4c',
  './js/weather.js?b=e18271eaab4c',
  './js/chart-helpers.js?b=e18271eaab4c',
  './js/featured-days.js?b=e18271eaab4c',
  './js/featured-days-view.js?b=e18271eaab4c',
  './js/data/featured-city-names.js?b=e18271eaab4c',
  './js/jp-holidays.js?b=e18271eaab4c',
  './js/rec-area.js?b=e18271eaab4c',
  './js/area-geo.js?b=e18271eaab4c',
  './js/data/area-coords.json',
  './js/gps-privacy-banner.js?b=e18271eaab4c',
  './js/user-doc.js?b=e18271eaab4c',
  './js/invite-url.js?b=e18271eaab4c',
  './js/slug-gen.js?b=e18271eaab4c',
  './js/qr-code.js?b=e18271eaab4c',
  './js/aggregate-access.js?b=e18271eaab4c',
  './js/help-toggle.js?b=e18271eaab4c',
  './js/help-video.js?b=e18271eaab4c',
  './js/help-video-registry.js?b=e18271eaab4c',
  './js/legal-footer.js?b=e18271eaab4c',
  './js/subscription-state.js?b=e18271eaab4c',
  './js/signup-notify.js?b=e18271eaab4c',
  './js/access-control.js?b=e18271eaab4c',
  './js/planned-shifts.js?b=e18271eaab4c',
  './js/ocr-import.js?b=e18271eaab4c',
  './js/default-config.js?b=e18271eaab4c',
  './js/firebase-init.js?b=e18271eaab4c',
  './js/firebase-auth.js?b=e18271eaab4c',
  './js/admin-password-reset.js?b=e18271eaab4c',
  './js/login-routing.js?b=e18271eaab4c',
  './js/auth-state.js?b=e18271eaab4c',
  './js/firebase-storage.js?b=e18271eaab4c',
  './js/drive-cache.js?b=e18271eaab4c',
  './js/load-error-banner.js?b=e18271eaab4c',
  './js/company-config.js?b=e18271eaab4c',
  './js/admin-companies.js?b=e18271eaab4c',
  './js/admin-assign-company.js?b=e18271eaab4c',
  './js/admin-user-list.js?b=e18271eaab4c',
  './js/sub-cache.js?b=e18271eaab4c',
  './js/crypto-utils.js?b=e18271eaab4c',
  './js/invite-crypto.js?b=e18271eaab4c',
  './js/vehicle-filter.js?b=e18271eaab4c',
  './js/setup-request-app.js?b=e18271eaab4c',
  './js/setup-request-validate.js?b=e18271eaab4c',
  './js/group-client.js?b=e18271eaab4c',
  './js/groups-app.js?b=e18271eaab4c',
  './tools/js/countdown.js?b=e18271eaab4c',
  './tools/js/timer-sync.js?b=e18271eaab4c',
  './tools/js/timer-cloud.js?b=e18271eaab4c',
  './tools/js/arrivals-app.js?b=e18271eaab4c',
  './tools/js/arrivals-data.js?b=e18271eaab4c',
  './tools/js/arrivals-pax.js?b=e18271eaab4c',
  './tools/js/arrivals-render.js?b=e18271eaab4c',
  './tools/js/forecast-section.js?b=e18271eaab4c',
  './tools/js/noriba-trends.js?b=e18271eaab4c',
  './tools/js/pool-status-section.js?b=e18271eaab4c',
  './tools/js/stand-flow.js?b=e18271eaab4c',
  './tools/js/airline-color.js?b=e18271eaab4c',
  './tools/js/exit-favorites.js?b=e18271eaab4c',
  './legal/tokuteishou.html',
  './legal/terms.html',
  './legal/privacy.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png',
  './coach.html',
  './js/coach/daily-goal.js?b=e18271eaab4c',
  './js/coach/fact-engine.js?b=e18271eaab4c',
  './js/coach/answer-composer.js?b=e18271eaab4c',
  './js/coach/answer-format.js?b=e18271eaab4c',
  './js/coach/place.js?b=e18271eaab4c',
  './js/coach/coach-context.js?b=e18271eaab4c',
  './js/coach/coach-run.js?b=e18271eaab4c',
  './js/coach/coach-ui.js?b=e18271eaab4c',
  './js/coach/coach-flag.js?b=e18271eaab4c'
];
// 外部依存（Firebase SDK・バージョン固定で不変）。失敗が install 全体を壊さないよう個別に追加。
const EXTERNAL_FILES = [
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // 新版でもHTTPキャッシュの旧JSがmax-age内だと再利用されるため、ネットから再取得する。
    // 同一オリジン: 原子的（1つでも失敗で install 失敗）。
    await cache.addAll(STATIC_FILES.map(url => new Request(url, { cache: 'reload' })));
    await Promise.allSettled(EXTERNAL_FILES.map(u => cache.add(u))); // 外部: 失敗許容
  })());
  self.skipWaiting();
});

// 画面の「今すぐ更新」からの合図。待機中のまま止まっている新SWを即座に交代させる。
// install で skipWaiting() を呼んでいても、インストール中にタップされた等で
// 待機のまま残ることがある。そのときリロードだけしても古いSWが応答し続けるため、
// 「押しても更新されない」状態になっていた(2026-09-12 本人報告)。
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    // このアプリ自身(taxi-daily-)の旧版キャッシュのみ削除。
    // 同一オリジンの他アプリ（タイマー等）のキャッシュには絶対に触れない。
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

// Only reuse packaged assets. Query parameters on a navigation (date, invite,
// etc.) are read by the page itself and do not change the HTML shell.
let packaged;
function packagedUrl(request, url) {
  const scope = self.registration.scope;
  if (!url.href.startsWith(scope)) return null;
  if (!packaged) {
    packaged = new Map(STATIC_FILES.map(path => {
      const asset = new URL(path, scope);
      return [asset.pathname, asset.href];
    }));
  }
  let path = url.pathname;
  if (request.mode === 'navigate') {
    if (path.endsWith('/') && !packaged.has(path)) path += 'index.html';
    if (!path.endsWith('.html') && !path.endsWith('/')) return null;
  } else if (!path.endsWith('.js') || url.search) {
    // An explicit version must never be satisfied with another release.
    return null;
  }
  return packaged.get(path) || null;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; // POST等（Firestore通信など）は素通し
  const url = new URL(e.request.url);
  // GitHub API・天候API・migrate/admin はキャッシュせず素通し
  if (url.hostname === 'api.github.com' || url.hostname.includes('open-meteo')) return;
  // 雨雲レーダーのタイルと時刻一覧は素通し。5分ごとに新しいURLが増えるので
  // キャッシュに入れると際限なく溜まり、古い雨雲が残る。
  if (url.hostname === 'www.jma.go.jp') return;
  if (url.pathname.includes('/migrate.html') || url.pathname.includes('/admin.html')) return;
  // 強制アップデート(復旧)ページは絶対にキャッシュさせない＝常に最新をネットから取得。
  // （このページ自身が SW/キャッシュを消す役目なので、古い版が出ると意味がない）
  if (url.pathname.includes('/update.html')) return;
  // 使い方動画は素通し（キャッシュしない）。<video> の range/シークを壊さないため・オフライン非対応。
  if (/\.(mp4|webm|mov)$/i.test(url.pathname)) return;
  // 使い方動画のサムネ(media/help/*.jpg)もキャッシュに溜めない（差し替え時の陳腐化防止）。
  if (url.pathname.includes('/media/help/')) return;

  // データJSON（arrivals 等、デプロイ外で随時更新される）はネットワーク優先で即反映。
  // ただし js/data/ はアプリに同梱した静的データ（町の代表座標など）で、デプロイでしか
  // 変わらない。下のアプリ本体と同じキャッシュ優先に任せる（毎回200KB取りに行かせない）。
  if (/\.(geo)?json$/i.test(url.pathname) && !url.pathname.includes('/js/data/')) {
    e.respondWith(
      fetch(e.request).then(async res => {
        if (res && res.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(e.request, res.clone());
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // アプリ本体（HTML/JS/CSS/画像/Firebase SDK 等）はキャッシュ優先 = 即起動。
  // キャッシュヒット時は裏でネットワーク更新を取得し次回に備える（stale-while-revalidate）。
  // デプロイ時の更新は CACHE_NAME のbumpで新SWが全ファイルを再キャッシュして反映する。
  e.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Production versions the precache, but nested ES module imports are plain.
    const asset = packagedUrl(e.request, url);
    if (asset && asset !== url.href) {
      const shell = await cache.match(asset);
      if (shell) return shell;
    }
    const cached = await cache.match(e.request);
    const network = fetch(e.request).then(res => {
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    });
    if (cached) {
      e.waitUntil(network.catch(() => {})); // 裏で更新（起動はブロックしない）
      return cached;
    }
    return network.catch(() => caches.match(e.request));
  })());
});
