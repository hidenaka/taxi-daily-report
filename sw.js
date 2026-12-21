const CACHE_PREFIX = 'taxi-daily-'; // このアプリ専用のキャッシュ接頭辞
const CACHE_NAME = CACHE_PREFIX + 'v490';
// アプリ本体（同一オリジン）。install 時に原子的にプリキャッシュする。
const STATIC_FILES = [
  './',
  './index.html',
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
  './tools/js/stand-days.js?b=7a21c83017cb',
  './tools/stands.html',
  './tools/radar.html',
  './tools/js/radar-app.js?b=7a21c83017cb',
  './tools/js/radar-data.js?b=7a21c83017cb',
  './tools/js/radar-weather.js?b=7a21c83017cb',
  './vendor/maplibre/maplibre-gl.js?b=7a21c83017cb',
  './vendor/maplibre/maplibre-gl.css',
  './tools/js/koji-data.js?b=7a21c83017cb',
  './tools/js/koji-layer.js?b=7a21c83017cb',
  './tools/js/koji-ui.js?b=7a21c83017cb',
  './tools/js/koji-lane-scene.js?b=7a21c83017cb',
  './tools/js/koji-lane-anim.js?b=7a21c83017cb',
  './tools/js/jartic-data.js?b=7a21c83017cb',
  './tools/js/jartic-layer.js?b=7a21c83017cb',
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
  './tools/js/traffic-count-data.js?b=7a21c83017cb',
  './tools/js/traffic-count-layer.js?b=7a21c83017cb',
  './tools/data/koji.json',
  './tools/data/expressways.geojson',
  './tools/data/muni.json',
  './tools/airport-fare.html',
  './tools/js/airport-fare-app.js?b=7a21c83017cb',
  './tools/js/airport-fare-data.js?b=7a21c83017cb',
  './tools/js/airport-fare-map.js?b=7a21c83017cb',
  './tools/js/airport-fare-card.js?b=7a21c83017cb',
  './tools/data/airport-fixed-fares.json',
  './tools/data/tokyo-ward-shapes.json',
  './tools/js/stands-app.js?b=7a21c83017cb',
  './tools/js/stands-tab.js?b=7a21c83017cb',
  './tools/js/stands-data.js?b=7a21c83017cb',
  './tools/js/stands-map.js?b=7a21c83017cb',
  './tools/js/stands-geo.js?b=7a21c83017cb',
  './tools/js/stands-schema.js?b=7a21c83017cb',
  './tools/js/stands-editor.js?b=7a21c83017cb',
  './tools/js/stands-georef.js?b=7a21c83017cb',
  './tools/js/stands-georef-ui.js?b=7a21c83017cb',
  './tools/js/util.js?b=7a21c83017cb',
  './tools/js/geo.js?b=7a21c83017cb',
  './vendor/leaflet/leaflet.js?b=7a21c83017cb',
  './vendor/leaflet/leaflet.css',
  './css/style.css',
  './css/ocr-import.css',
  './js/app.js?b=7a21c83017cb',
  './js/app-update.js?b=7a21c83017cb',
  './js/first-run.js?b=7a21c83017cb',
  './js/parser.js?b=7a21c83017cb',
  './js/payroll.js?b=7a21c83017cb',
  './js/home-metrics.js?b=7a21c83017cb',
  './js/storage.js?b=7a21c83017cb',
  './js/cache.js?b=7a21c83017cb',
  './js/userid.js?b=7a21c83017cb',
  './js/weather.js?b=7a21c83017cb',
  './js/chart-helpers.js?b=7a21c83017cb',
  './js/featured-days.js?b=7a21c83017cb',
  './js/featured-days-view.js?b=7a21c83017cb',
  './js/data/featured-city-names.js?b=7a21c83017cb',
  './js/jp-holidays.js?b=7a21c83017cb',
  './js/rec-area.js?b=7a21c83017cb',
  './js/area-geo.js?b=7a21c83017cb',
  './js/data/area-coords.json',
  './js/gps-privacy-banner.js?b=7a21c83017cb',
  './js/user-doc.js?b=7a21c83017cb',
  './js/invite-url.js?b=7a21c83017cb',
  './js/slug-gen.js?b=7a21c83017cb',
  './js/qr-code.js?b=7a21c83017cb',
  './js/aggregate-access.js?b=7a21c83017cb',
  './js/help-toggle.js?b=7a21c83017cb',
  './js/help-video.js?b=7a21c83017cb',
  './js/help-video-registry.js?b=7a21c83017cb',
  './js/legal-footer.js?b=7a21c83017cb',
  './js/subscription-state.js?b=7a21c83017cb',
  './js/signup-notify.js?b=7a21c83017cb',
  './js/access-control.js?b=7a21c83017cb',
  './js/planned-shifts.js?b=7a21c83017cb',
  './js/ocr-import.js?b=7a21c83017cb',
  './js/default-config.js?b=7a21c83017cb',
  './js/firebase-init.js?b=7a21c83017cb',
  './js/firebase-auth.js?b=7a21c83017cb',
  './js/admin-password-reset.js?b=7a21c83017cb',
  './js/login-routing.js?b=7a21c83017cb',
  './js/auth-state.js?b=7a21c83017cb',
  './js/firebase-storage.js?b=7a21c83017cb',
  './js/drive-cache.js?b=7a21c83017cb',
  './js/load-error-banner.js?b=7a21c83017cb',
  './js/company-config.js?b=7a21c83017cb',
  './js/admin-companies.js?b=7a21c83017cb',
  './js/admin-assign-company.js?b=7a21c83017cb',
  './js/admin-user-list.js?b=7a21c83017cb',
  './js/sub-cache.js?b=7a21c83017cb',
  './js/crypto-utils.js?b=7a21c83017cb',
  './js/invite-crypto.js?b=7a21c83017cb',
  './js/vehicle-filter.js?b=7a21c83017cb',
  './js/setup-request-app.js?b=7a21c83017cb',
  './js/setup-request-validate.js?b=7a21c83017cb',
  './js/group-client.js?b=7a21c83017cb',
  './js/groups-app.js?b=7a21c83017cb',
  './tools/js/countdown.js?b=7a21c83017cb',
  './tools/js/timer-sync.js?b=7a21c83017cb',
  './tools/js/timer-cloud.js?b=7a21c83017cb',
  './tools/js/arrivals-app.js?b=7a21c83017cb',
  './tools/js/arrivals-data.js?b=7a21c83017cb',
  './tools/js/arrivals-render.js?b=7a21c83017cb',
  './tools/js/forecast-section.js?b=7a21c83017cb',
  './tools/js/noriba-trends.js?b=7a21c83017cb',
  './tools/js/pool-status-section.js?b=7a21c83017cb',
  './tools/js/stand-flow.js?b=7a21c83017cb',
  './tools/js/airline-color.js?b=7a21c83017cb',
  './tools/js/exit-favorites.js?b=7a21c83017cb',
  './legal/tokuteishou.html',
  './legal/terms.html',
  './legal/privacy.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png',
  './coach.html',
  './js/coach/daily-goal.js?b=7a21c83017cb',
  './js/coach/fact-engine.js?b=7a21c83017cb',
  './js/coach/answer-composer.js?b=7a21c83017cb',
  './js/coach/answer-format.js?b=7a21c83017cb',
  './js/coach/place.js?b=7a21c83017cb',
  './js/coach/coach-context.js?b=7a21c83017cb',
  './js/coach/coach-run.js?b=7a21c83017cb',
  './js/coach/coach-ui.js?b=7a21c83017cb',
  './js/coach/coach-flag.js?b=7a21c83017cb'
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
