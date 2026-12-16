const CACHE_NAME = 'flashcards-multi-v33';
const ASSETS = [
  './',
  './index.html',
  './topics.js?v=33',
  './exercises.js?v=33',
  './questions.js?v=33',
  './formulas.js?v=33',
  './summaries.js?v=33',
  './topics_vn.js?v=33',
  './exercises_vn.js?v=33',
  './questions_vn.js?v=33',
  './formulas_vn.js?v=33',
  './summaries_vn.js?v=33',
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
  './notes/VN_Riassunto_08_Markov_TeoriaCode.md',
  './notes/VN_Ripasso_01A_NAT_IP_ICMP_ARP.md',
  './notes/VN_Ripasso_01B_Routing_OSPF_TCP.md',
  './notes/VN_Ripasso_02_Sicurezza_ACL_AAA.md',
  './notes/VN_Ripasso_03_VLAN_InterVLAN.md',
  './notes/VN_Ripasso_04_Virtualizzazione_Docker.md',
  './notes/VN_Ripasso_05_VXLAN.md',
  './notes/VN_Ripasso_06_MPLS.md',
  './notes/VN_Ripasso_07_SDN_NFV_SDWAN.md',
  './notes/VN_Ripasso_08_Segment_Routing.md',
  './notes/VN_Ripasso_09_Cloud_Computing.md',
  './notes/VN_Ripasso_10A_OpenStack_Core.md',
  './notes/VN_Ripasso_10B_OpenStack_Telemetria_Heat.md',
  './notes/VN_Ripasso_11A_Code_Markov_CTMC.md',
  './notes/VN_Ripasso_11B_Poisson_MM1.md',
  './notes/VN_Ripasso_12_19_Maggio_Provvisorio.md',
  './notes/VN_Guida_00_Metodo_Studio_K8s_e_Code.md',
  './notes/VN_Guida_01_NAT_IPv4_IPv6_Subnetting.md',
  './notes/VN_Guida_02_ICMP_ARP_Routing_e_Summarization.md',
  './notes/VN_Guida_03_OSPF_e_Trasporto_TCP.md',
  './notes/VN_Guida_04_Sicurezza_ZeroTrust_Crittografia_PKI_Mail.md',
  './notes/VN_Guida_05_ACL_e_Framework_AAA_RADIUS.md',
  './notes/VN_Guida_06_VLAN_e_InterVLAN.md',
  './notes/VN_Guida_07_Virtualizzazione_Hypervisor_Containers_Docker.md',
  './notes/VN_Guida_08_VXLAN_DataCenter.md',
  './notes/VN_Guida_09_MPLS_LDP_TTL_Security_QoS.md',
  './notes/VN_Guida_10_SDN_OpenFlow_NFV_SDWAN.md',
  './notes/VN_Guida_11_Segment_Routing_SRMPLS_e_SRv6.md',
  './notes/VN_Guida_12_Cloud_Computing_AWS_Azure_Edge.md',
  './notes/VN_Guida_13_OpenStack_Core.md',
  './notes/VN_Guida_14_OpenStack_Telemetria_e_Heat_AutoScaling.md',
  './notes/VN_Guida_15_Teoria_delle_Code_e_Catene_di_Markov_CTMC.md',
  './notes/VN_Guida_16_NascitaMorte_Poisson_MM1_e_MultiServente.md',
  './notes/VN_Guida_17_Kubernetes.md',
  './notes/VN_Guida_18_Lab_Kubernetes_Spiegato_Facile.md',
  './notes/VN_Guida_00_Panoramica_Lezioni_12_e_19_Maggio.md',
  './podcast_player.html',
  './podcast_data.js?v=33',
  './video_kubernetes.html',
  './video_teoria_code.html',
  './images/k8s/k8s_architecture_control_plane_worker.png',
  './images/k8s/k8s_services_ingress_secret_flow.png',
  './images/k8s/k8s_networking_cni_flannel_calico.png',
  './images/k8s/k8s_hpa_k3s_autoscaling_lab.png',
  './audio/k8s_s1.mp3',
  './audio/k8s_s2.mp3',
  './audio/k8s_s3.mp3',
  './audio/k8s_s4.mp3',
  './audio/code_s1.mp3',
  './audio/code_s2.mp3',
  './audio/code_s3.mp3',
  './audio/code_s4.mp3',
  './audio/podcast_01.mp3',
  './audio/podcast_02.mp3',
  './audio/podcast_03.mp3',
  './audio/podcast_04.mp3',
  './audio/podcast_05.mp3',
  './audio/podcast_06.mp3',
  './audio/podcast_07.mp3',
  './audio/podcast_08.mp3',
  './audio/podcast_09.mp3',
  './audio/podcast_10.mp3',
  './audio/podcast_11.mp3',
  './audio/podcast_12.mp3',
  './audio/podcast_13.mp3',
  './audio/podcast_14.mp3',
  './audio/podcast_15.mp3',
  './audio/podcast_16.mp3',
  './audio/podcast_17.mp3'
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
