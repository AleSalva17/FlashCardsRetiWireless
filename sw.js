const CACHE_NAME = 'flashcards-multi-v21';
const ASSETS = [
  './',
  './index.html',
  './topics.js?v=21',
  './exercises.js?v=21',
  './questions.js?v=21',
  './formulas.js?v=21',
  './summaries.js?v=21',
  './topics_vn.js?v=21',
  './exercises_vn.js?v=21',
  './questions_vn.js?v=21',
  './formulas_vn.js?v=21',
  './summaries_vn.js?v=21',
  './manifest.json',
  './images/maps/DimensionamentoDellaCella.svg',
  './images/maps/RetiCellulari.svg',
  './images/maps/LTE.svg',
  './images/maps/5G.svg',
  './images/maps/WiFi.svg',
  './images/maps/IoT.svg',
  './images/maps/Riassunto_5G.svg',
  './images/maps/Riassunto_LTE_17_22_Marzo.svg',
  './notes/Riassunto_5G.md',
  './notes/Riassunto_LTE_17_22_Marzo.md',
  './notes/Riassunto_WiFi_Lezioni_13_19.md',
  './notes/Riassunto_IoT_Lezioni_20_22.md',
  './notes/Riassunto_Laboratorio_SDR_WiFi_Linux.md',
  './notes/Formulario_Reti_Wireless.md',
  './images/maps/VN_Mappa_01_Reti_VLAN.svg',
  './images/maps/VN_Mappa_02_Sicurezza_AAA.svg',
  './images/maps/VN_Mappa_03_Virtualizzazione_Docker.svg',
  './images/maps/VN_Mappa_04_DataCenter_VXLAN.svg',
  './images/maps/VN_Mappa_05_MPLS_SegmentRouting.svg',
  './images/maps/VN_Mappa_06_SDN_NFV_LabRyu.svg',
  './images/maps/VN_Mappa_07_Cloud_OpenStack_K8s.svg',
  './images/maps/VN_Mappa_08_Markov_TeoriaCode.svg',
  './notes/VN_Riassunto_01_Reti_VLAN.md',
  './notes/VN_Riassunto_02_Sicurezza_AAA.md',
  './notes/VN_Riassunto_03_Virtualizzazione_Docker.md',
  './notes/VN_Riassunto_04_DataCenter_VXLAN.md',
  './notes/VN_Riassunto_05_MPLS_SegmentRouting.md',
  './notes/VN_Riassunto_06_SDN_NFV_LabRyu.md',
  './notes/VN_Riassunto_07_Cloud_OpenStack_K8s.md',
  './notes/VN_Riassunto_08_Markov_TeoriaCode.md'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

// Network-First strategy per file HTML, JS, JSON, SVG e MD (così gli aggiornamenti si riflettono subito)
// Cache-First di supporto solo se offline
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  const isDynamicAsset = e.request.mode === 'navigate' || 
                         url.pathname.endsWith('.html') || 
                         url.pathname.endsWith('.js') || 
                         url.pathname.endsWith('.json') || 
                         url.pathname.endsWith('.svg') || 
                         url.pathname.endsWith('.md') || 
                         url.pathname === '/' ||
                         url.pathname.endsWith('/');

  if (isDynamicAsset) {
    e.respondWith(
      fetch(e.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
          }
          return networkRes;
        })
        .catch(() => caches.match(e.request).then((res) => res || caches.match('./index.html')))
    );
  } else {
    e.respondWith(
      caches.match(e.request).then((res) => {
        return res || fetch(e.request);
      })
    );
  }
});
