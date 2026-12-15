// Dati dei 17 Episodi Podcast Video a Due Voci (Marco & Giulia) — 1-a-1 con le 17 Guide di Virtual Networks
window.VN_PODCAST_EPISODES = [
  {
    "id": "pod_01_nat_ip",
    "badge": "🎙️ 01 · NAT, IPv4/IPv6 & Subnetting",
    "title": "01 — NAT (5 modalità), IPv4 Speciali, IPv6/Anycast, VLSM, CIDR e Wildcard",
    "guides": "Guida 01",
    "relatedGuideId": "sum_vn_guida_01",
    "desc": "Marco e Giulia smontano tutti i dubbi su NAT Statico, Dinamico, NAPT/PAT, Easy IP e NAT Server, gli IPv4 speciali, IPv6 Anycast e la differenza vera tra Subnet Mask e Wildcard Mask.",
    "audio": "audio/podcast_01.mp3",
    "duration": 180.12,
    "durationLabel": "3:00",
    "scenes": [
      "1. Le 5 modalità NAT",
      "2. IPv4 Speciali & IPv6",
      "3. Rete Piatta & VLSM",
      "4. CIDR & Wildcard"
    ],
    "sceneStarts": [
      0.0,
      68.69,
      107.45,
      150.48
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "Esaurimento IPv4",
          "NAT Statico (1:1)",
          "NAT Dinamico (Pool)",
          "NAPT / PAT (N:1)"
        ],
        "tip": "NAT Statico e NAT Dinamico restano 1:1! Solo NAPT/PAT (e Easy IP) risparmiano davvero IPv4 pubblici.",
        "sub": "Giulia: Partiamo dalla prima nota! Sul NAT quasi tutti rispondono 'serve a risparmiare IPv4', ma c'è una trappola, vero?",
        "tStart": 0.0,
        "tEnd": 17.33
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "Porte L4 (16 bit)",
          "Easy IP (IP WAN)",
          "NAT Server (Port Fwd)",
          "Multiplexing N:1"
        ],
        "tip": "Easy IP = NAPT senza pool (usa l'IP dinamico della WAN); NAT Server = espone un server interno (es. porta 80).",
        "sub": "Marco: Esatto! Solo NAPT/PAT traduce anche le porte L4 (N:1); Easy IP usa l'IP della WAN; NAT Server espone server interni.",
        "tStart": 17.57,
        "tEnd": 68.45
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap01_ipv4_vs_ipv6.jpg",
        "keywords": [
          "0.0.0.0/0 (Default)",
          "127.0.0.0/8 (Loopback)",
          "169.254.0.0/16 (APIPA)",
          "IPv6 128 bit & Anycast"
        ],
        "tip": "169.254.0.0/16 compare quando il client non trova il server DHCP; IPv6 elimina il broadcast e introduce Anycast!",
        "sub": "Giulia: Chiarissimo! Passiamo agli IPv4 speciali (0.0.0.0/0, 127.0.0.0/8, 169.254.0.0/16) e al salto verso IPv6 con Anycast.",
        "tStart": 68.69,
        "tEnd": 107.21
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap01_ipv4_vs_ipv6.jpg",
        "keywords": [
          "Rete Piatta (Broadcast)",
          "Network ID (AND)",
          "Host = 2^h - 2",
          "VLSM (maschere variabili)"
        ],
        "tip": "La rete piatta soffoca per il broadcast e non isola i reparti: ecco perché si segmenta con VLSM!",
        "sub": "Marco: Poi c'è la 'rete piatta': un solo dominio di broadcast ingestibile -> si segmenta con Network ID (AND), 2^h - 2 host e VLSM.",
        "tStart": 107.45,
        "tEnd": 150.24
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "CIDR (/n)",
          "Wildcard Mask",
          "0 = confronta · 1 = ignora",
          "Bit anche non contigui!"
        ],
        "tip": "Differenza chiave: la Subnet Mask ha bit 1 contigui; la Wildcard Mask può avere bit 0/1 anche NON contigui (es. IP pari/dispari)!",
        "sub": "Giulia: E in chiusura, la differenza vera tra Subnet Mask e Wildcard Mask: non è solo l'inversione tra 0 e 1!",
        "tStart": 150.48,
        "tEnd": 180.12
      }
    ]
  },
  {
    "id": "pod_02_icmp_arp_routing",
    "badge": "🎙️ 02 · ICMP, ARP, Routing & Null0",
    "title": "02 — ICMP (8B & Rischi), ARP/Gratuitous, LPM, Preference/Cost, AS/BGP e Null0",
    "guides": "Guida 02",
    "relatedGuideId": "sum_vn_guida_02",
    "desc": "Header ICMP e i suoi rischi, scambio ARP e Gratuitous ARP, come decide un router (LPM → Preference → Cost, ECMP e Backup), IGP vs BGP e perché la rotta Null0 uccide i loop nella summarization.",
    "audio": "audio/podcast_02.mp3",
    "duration": 183.74,
    "durationLabel": "3:03",
    "scenes": [
      "1. ICMP & Sicurezza",
      "2. ARP & Gratuitous ARP",
      "3. LPM, Preference & Cost",
      "4. AS/BGP & Rotta Null0"
    ],
    "sceneStarts": [
      0.0,
      52.39,
      90.43,
      146.38
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap01_arp.jpg",
        "keywords": [
          "ICMP L3 (Header 8B)",
          "Type 8/0 (Ping) · 11 (Traceroute)",
          "Type 3 · 5 · 4 · 12",
          "Flood / Ping of Death / Covert"
        ],
        "tip": "Citate sempre Type 8/0 (ping), Type 11 (traceroute con TTL=0) e i 3 rischi: Flood, Ping of Death e Covert Tunnel!",
        "sub": "Giulia: Nota 2! Partiamo da ICMP: oltre a ping e traceroute, quali tipi e quali rischi di sicurezza bisogna ricordare?",
        "tStart": 0.0,
        "tEnd": 13.66
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap01_arp.jpg",
        "keywords": [
          "ARP Op=1 Broadcast",
          "ARP Op=2 Unicast",
          "Cache 2–20 min",
          "Gratuitous ARP"
        ],
        "tip": "Gratuitous ARP fa 2 cose: rileva IP duplicati e aggiorna le cache ARP/CAM altrui (es. failover o Live Migration!).",
        "sub": "Marco: Header 8 byte, tipi 8/0, 3, 11, 5, 4, 12 e i 3 rischi; poi ARP (Request broadcast, Reply unicast, cache 2-20 min) e Gratuitous ARP!",
        "tStart": 13.9,
        "tEnd": 52.15
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap01_arp.jpg",
        "keywords": [
          "IPv4 -> MAC nella LAN",
          "Default Gateway MAC",
          "Aging Cache ARP",
          "Conflitti IP & Failover"
        ],
        "tip": "Se la destinazione è in un'altra rete, ARP NON cerca il MAC dell'host remoto, ma il MAC del Default Gateway!",
        "sub": "Giulia: E per ARP: dentro la LAN manda Request broadcast e Reply unicast salvata 2–20 min; fuori LAN cerca il MAC del Gateway!",
        "tStart": 52.39,
        "tEnd": 90.19
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap01_autonomous_system.jpg",
        "keywords": [
          "LPM (prefisso più lungo)",
          "Direct 0 · OSPF 10 · Static 60",
          "ECMP vs Backup (70)",
          "AS (16/32b): IGP vs BGP"
        ],
        "tip": "Gerarchia router Huawei: 1) LPM, 2) Preference (più bassa vince: 0/10/60/70), 3) Cost (stesso protocollo).",
        "sub": "Marco: Nei router vince LPM -> poi Preference (Direct 0, OSPF 10, Static 60, Backup 70) -> poi Cost (pari = ECMP). AS: IGP vs BGP.",
        "tStart": 90.43,
        "tEnd": 146.14
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap01_summarization.jpg",
        "keywords": [
          "Aggregazione Prefissi",
          "Buco nel Sommario",
          "Ping-pong con Default Route",
          "Interfaccia Null0"
        ],
        "tip": "Perché Null0 non blocca le sottoreti valide? Perché le rotte /24 vincono sul sommario /22 grazie all'LPM!",
        "sub": "Giulia: E chiudiamo con la chicca della Route Summarization e Null0: LPM salva le /24 attive, Null0 uccide i 'buchi' evitando il loop!",
        "tStart": 146.38,
        "tEnd": 183.74
      }
    ]
  },
  {
    "id": "pod_03_ospf_tcp",
    "badge": "🎙️ 03 · OSPF & Trasporto TCP",
    "title": "03 — OSPF (5 Pacchetti, 7 Stati, Bit I/M/MS, DR/BDR, Aree) e TCP (Handshake, Reno)",
    "guides": "Guida 03",
    "relatedGuideId": "sum_vn_guida_03",
    "desc": "Tutto su OSPF Link-State (LSDB, Dijkstra, bit I/M/MS, formula 2(N-2)+1, IR/BR/ABR/ASBR e il limite shortest-path) e tutto su TCP (8 Control Bits, MSS/MTU, Controllo di Flusso vs Congestione Reno).",
    "audio": "audio/podcast_03.mp3",
    "duration": 188.71,
    "durationLabel": "3:08",
    "scenes": [
      "1. OSPF: 5 Pacchetti & 7 Stati",
      "2. DR/BDR & 4 Router Aree",
      "3. Header TCP & Handshake",
      "4. Flusso vs Congestione Reno"
    ],
    "sceneStarts": [
      0.0,
      65.57,
      110.35,
      159.5
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap01_ospf_fasi.jpg",
        "keywords": [
          "Link-State (LSDB + SPF)",
          "Hello · DBD · LSR · LSU · LSAck",
          "7 Stati (Down -> Full)",
          "Bit I=1, M=1, MS=1"
        ],
        "tip": "OSPF non usa TCP: usa LSAck per la propria affidabilità! In ExStart vince Master il Router ID più alto.",
        "sub": "Giulia: Nota 3: OSPF e TCP! Su OSPF memorizziamo bene i 5 pacchetti, i 7 stati e quei tre bit I, M, MS in ExStart.",
        "tStart": 0.0,
        "tEnd": 13.61
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap01_ospf_fasi.jpg",
        "keywords": [
          "Down -> Init -> 2-Way",
          "ExStart (Master/Slave)",
          "Exchange (DBD) -> Loading",
          "Full (LSDB identico)"
        ],
        "tip": "In Exchange I scende a 0, M resta 1 finché ci sono altri DBD e va a 0 sull'ultimo!",
        "sub": "Marco: 5 pacchetti (Hello, DBD, LSR, LSU, LSAck); in 2-Way si eleggono DR/BDR; in ExStart i bit I, M, MS decidono il Master.",
        "tStart": 13.85,
        "tEnd": 65.33
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap01_ospf_router_types.jpg",
        "keywords": [
          "DR/BDR: O(N²) -> 2(N-2)+1",
          "DROther resta in 2-Way!",
          "Area 0 (Backbone)",
          "IR / BR / ABR / ASBR"
        ],
        "tip": "Limite di OSPF: usa sempre lo shortest path ignorando il traffico reale sui link -> porta a MPLS-TE e SDN!",
        "sub": "Giulia: E su una LAN DR/BDR abbattono le adiacenze a 2(N-2)+1 (tra due DROther si resta in 2-Way!), più i 4 router IR/BR/ABR/ASBR.",
        "tStart": 65.57,
        "tEnd": 110.11
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap01_tcp_handshake.jpg",
        "keywords": [
          "UDP 8B vs TCP affidabile",
          "Control Bits: 6 -> 8 (+CWR/ECE)",
          "3-Way Handshake",
          "MTU 1500 -> MSS 1460 B"
        ],
        "tip": "FIN chiude in modo ordinato (4-way); RST tronca bruscamente la connessione!",
        "sub": "Marco: Passando a TCP: header con Seq, ACK, Window, 6->8 Control Bits (+CWR/ECE), Handshake a 3 vie (negozia MSS) e FIN vs RST.",
        "tStart": 110.35,
        "tEnd": 159.26
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap01_tcp_congestion.jpg",
        "keywords": [
          "Controllo Flusso (Window)",
          "Controllo Congestione (cwnd)",
          "Slow Start 2^N -> ssthresh",
          "TCP Reno (Dente di Sega)"
        ],
        "tip": "Flow Control protegge il buffer del ricevitore; Congestion Control protegge i router della rete!",
        "sub": "Giulia: E in chiusura il confronto secco: Controllo di Flusso (ricevitore) vs Congestione (rete: Slow Start 2^N, lineare e Reno a dente di sega)!",
        "tStart": 159.5,
        "tEnd": 188.71
      }
    ]
  },
  {
    "id": "pod_04_sicurezza_pki",
    "badge": "🎙️ 04 · Zero Trust, Crittografia & PKI",
    "title": "04 — CIA, IdP/SSO, Zero Trust, AES/RSA, ap1.0→ap5.0, Hash, CA e Secure Mail",
    "guides": "Guida 04",
    "relatedGuideId": "sum_vn_guida_04",
    "desc": "Triade CIA, AD DS vs Azure AD, i 3 principi e 6 pilastri Zero Trust, Shared Responsibility, DES/3DES/AES, matematica RSA, la storia completa ap1.0→ap5.0→CA e le 3 modalità della Secure Mail.",
    "audio": "audio/podcast_04.mp3",
    "duration": 179.69,
    "durationLabel": "2:59",
    "scenes": [
      "1. CIA, IdP & Zero Trust",
      "2. Simmetrica vs RSA",
      "3. Escalation ap1.0→ap5.0",
      "4. Hash, CA & Secure Mail"
    ],
    "sceneStarts": [
      0.0,
      58.8,
      100.13,
      141.19
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "Triade CIA",
          "IdP / SSO / Federation",
          "AD DS vs Azure AD",
          "Zero Trust (3 prin. · 6 pil.)"
        ],
        "tip": "In Shared Responsibility dati, identità e dispositivi restano SEMPRE del cliente (anche in SaaS)!",
        "sub": "Giulia: Nota 4! Come collego CIA, Identità federata (eduroam), Zero Trust e Shared Responsibility?",
        "tStart": 0.0,
        "tEnd": 13.87
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "Verify · Least Priv. · Breach",
          "Shared Responsibility",
          "Defense in Depth",
          "Rest / Transit / Salt"
        ],
        "tip": "Il Salt aggiunto alle password prima dell'hash impedisce gli attacchi con rainbow tables!",
        "sub": "Marco: Col Cloud cade il perimetro ('castello medievale'): l'identità guida i 3 principi Zero Trust sui 6 pilastri + cifratura e Salt.",
        "tStart": 14.11,
        "tEnd": 58.56
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "DES 56b/16r · 3DES",
          "AES 128/192/256 bit",
          "RSA: n=pq, ed≡1 mod φ(n)",
          "Fattorizzazione di n"
        ],
        "tip": "Simmetrica = velocissima ma problema scambio chiave; Asimmetrica (RSA) = lenta ma risolve lo scambio chiave!",
        "sub": "Giulia: Passiamo alla crittografia: simmetrica (DES 56b rotto, 3DES, AES 128/192/256) vs asimmetrica RSA basata su n=pq!",
        "tStart": 58.8,
        "tEnd": 99.89
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "ap1/ap2: Spoofing & IP",
          "ap3: Replay Attack",
          "ap4: Nonce simmetrico",
          "ap5: Nonce RSA -> MITM!"
        ],
        "tip": "La sequenza ap1.0→ap5.0 è il miglior discorso d'esame per arrivare naturalmente alle Certification Authority!",
        "sub": "Marco: Ora la storia ap1.0->ap5.0: spoofing -> IP spoofing -> replay -> Nonce simmetrico -> Nonce asimmetrico... ma resta il MITM!",
        "tStart": 100.13,
        "tEnd": 140.95
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap02_secure_mail.jpg",
        "keywords": [
          "Hash: MD5 128b / SHA-1 160b",
          "Firma K_A^-(H(m))",
          "CA (Certificato firmato)",
          "Secure Mail: Ks + Firma"
        ],
        "tip": "Nella Secure Mail NON si cifra l'email con RSA (troppo lento!): si usa una chiave di sessione simmetrica Ks cifrata con K_B^+!",
        "sub": "Giulia: Ed ecco la CA che elimina il MITM, la Firma Digitale sull'hash, e la Secure Mail combinata con chiave di sessione Ks!",
        "tStart": 141.19,
        "tEnd": 179.69
      }
    ]
  },
  {
    "id": "pod_05_acl_aaa",
    "badge": "🎙️ 05 · ACL & Framework AAA / RADIUS",
    "title": "05 — ACL (Basic/Advanced/L2, First-Match, Step 5, config/auto) e AAA/RADIUS",
    "guides": "Guida 05",
    "relatedGuideId": "sum_vn_guida_05",
    "desc": "Controllo del traffico sui router con ACL (2000/3000/4000, step=5, wildcard 0.0.0.0 / 255.255.255.255 / 0.0.0.1) e controllo degli utenti con AAA, Accounting SOLO remoto e protocollo RADIUS.",
    "audio": "audio/podcast_05.mp3",
    "duration": 155.21,
    "durationLabel": "2:35",
    "scenes": [
      "1. Tipi di ACL (2000–4000)",
      "2. First-Match, Step 5 & Wildcard",
      "3. Le 3 'A' di AAA",
      "4. RADIUS & Comandi CLI"
    ],
    "sceneStarts": [
      0.0,
      62.74,
      94.1,
      133.39
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap02_acl.jpg",
        "keywords": [
          "Basic ACL (2000–2999)",
          "Advanced ACL (3000–3999)",
          "Layer 2 ACL (4000–4999)",
          "permit / deny"
        ],
        "tip": "Basic guarda solo l'IP sorgente; Advanced guarda IP src/dst, protocollo e porte L4; L2 guarda MAC ed EtherType!",
        "sub": "Giulia: Nota 5: ACL e AAA! Partiamo dalle ACL sui router Huawei: quali sono le 3 fasce numeriche da sapere?",
        "tStart": 0.0,
        "tEnd": 13.54
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap02_acl.jpg",
        "keywords": [
          "First-Match (ordine critico)",
          "Step = 5 (5, 10, 15...)",
          "config vs auto (depth-first)",
          "display acl all"
        ],
        "tip": "Se metti 'deny any' in cima in modalità config, nessuna regola sotto verrà mai letta per il first-match!",
        "sub": "Marco: Basic 2000, Advanced 3000, L2 4000; matching First-Match, numerazione step=5 e ordine config vs auto!",
        "tStart": 13.78,
        "tEnd": 62.5
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap02_acl.jpg",
        "keywords": [
          "0.0.0.0 = singolo host",
          "255.255.255.255 = any",
          "0.0.0.1 = ignora ultimo bit",
          "0.0.0.254 = IP pari/dispari"
        ],
        "tip": "Usa `display acl all` per vedere regole e contatori dei pacchetti che hanno fatto match!",
        "sub": "Giulia: E le 3 Wildcard speciali da sapere al volo: 0.0.0.0 (1 host), 255.255.255.255 (any) e 0.0.0.1 / 0.0.0.254 (pari/dispari)!",
        "tStart": 62.74,
        "tEnd": 93.86
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap02_aaa_radius.jpg",
        "keywords": [
          "Authentication (Chi sei?)",
          "Authorization (Cosa puoi fare?)",
          "Accounting (Cosa hai fatto?)",
          "Accounting SOLO Remoto!"
        ],
        "tip": "Domanda sicura: l'Accounting funziona ESCLUSIVAMENTE in modalità remota su un server AAA (mai locale!).",
        "sub": "Marco: Poi passiamo ad AAA: Authentication (utente@dominio), Authorization (privilegi 0-15) e Accounting — SOLO remoto!",
        "tStart": 94.1,
        "tEnd": 133.15
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap02_aaa_radius.jpg",
        "keywords": [
          "NAS <-> AAA Server",
          "RADIUS (UDP)",
          "Auth + Authz insieme!",
          "display aaa offline-record"
        ],
        "tip": "RADIUS unifica Authentication e Authorization nello stesso scambio; `display aaa offline-record` mostra le disconnessioni.",
        "sub": "Giulia: E tra NAS e server gira RADIUS (unifica Auth e Authz insieme!), verificabile con `display aaa offline-record`!",
        "tStart": 133.39,
        "tEnd": 155.21
      }
    ]
  },
  {
    "id": "pod_06_vlan",
    "badge": "🎙️ 06 · VLAN 802.1Q & Inter-VLAN",
    "title": "06 — Junk Traffic, Tag 802.1Q (12b), PVID, Access/Trunk/Hybrid e L3 Switch",
    "guides": "Guida 06",
    "relatedGuideId": "sum_vn_guida_06",
    "desc": "Come le VLAN eliminano il junk traffic: tag IEEE 802.1Q (4B, 4094 VLAN), PVID, assegnazione porta vs utenti mobili, differenze tra Access/Trunk/Hybrid (e Trunk ≠ Eth-Trunk!) e Router vs Layer 3 Switch.",
    "audio": "audio/podcast_06.mp3",
    "duration": 122.71,
    "durationLabel": "2:02",
    "scenes": [
      "1. Junk Traffic & 802.1Q",
      "2. PVID & Assegnazione",
      "3. Access, Trunk & Hybrid",
      "4. Inter-VLAN Routing"
    ],
    "sceneStarts": [
      0.0,
      0.0,
      54.36,
      87.79
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap03_vlan_8021q.jpg",
        "keywords": [
          "Junk Traffic (Broadcast)",
          "IEEE 802.1Q (4 Byte, 0x8100)",
          "VID 12 bit = 4096 (4094)",
          "PVID (frame untagged)"
        ],
        "tip": "I PC inviano frame untagged: è la porta dello switch che applica il proprio PVID in ingresso!",
        "sub": "Giulia: Nota 6: VLAN! Parti sempre dal 'Junk Traffic' e dal tag 802.1Q da 4 byte con VID a 12 bit (4094 VLAN usabili).",
        "tStart": 0.0,
        "tEnd": 16.46
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap03_vlan_8021q.jpg",
        "keywords": [
          "Interface-based (statica)",
          "MAC/Subnet-based (mobili)",
          "Tag 4 Byte nell'Ethernet",
          "Isolamento L2"
        ],
        "tip": "Con assegnazione MAC/Subnet-based la VLAN segue l'utente mobile anche se cambia presa di rete!",
        "sub": "Marco: Inserisce 4 byte nel frame Ethernet (VID 12 bit -> max 4094 VLAN); PVID etichetta i frame untagged; assegnazione porta vs mobili.",
        "tStart": 16.7,
        "tEnd": 54.12
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap03_vlan_porte.jpg",
        "keywords": [
          "Access (1 VLAN, untagged)",
          "Trunk (più VLAN tagged)",
          "Trunk ≠ Eth-Trunk (LAG)!",
          "Hybrid (tagged/untagged selettivo)"
        ],
        "tip": "Domanda tipica: Trunk toglie il tag solo per il PVID; Hybrid sceglie VLAN per VLAN se uscire tagged o untagged!",
        "sub": "Giulia: Poi le 3 porte dello switch: Access, Trunk (MAI confonderla con Eth-Trunk!) e la flessibilissima Hybrid di Huawei!",
        "tStart": 54.36,
        "tEnd": 87.55
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap03_intervlan.jpg",
        "keywords": [
          "Router-on-a-Stick (.10/.20)",
          "Layer 3 Switch (VLANIF)",
          "Stesso MAC condivisibile",
          "Ponte verso VXLAN (4094)"
        ],
        "tip": "Il Layer 3 Switch instrada in hardware molto più velocemente del router esterno, e le sue VLANIF possono condividere lo stesso MAC!",
        "sub": "Marco: E per far parlare due VLAN servono o un Router con sub-interfacce (.10/.20) oppure un Layer 3 Switch (VLANIF, più veloce)!",
        "tStart": 87.79,
        "tEnd": 122.71
      }
    ]
  },
  {
    "id": "pod_07_docker",
    "badge": "🎙️ 07 · Virtualizzazione & Docker",
    "title": "07 — VMM/ISA, Tipo 1 vs 2, 3 Generazioni, Namespaces/cgroups, Cyclictest e Docker",
    "guides": "Guida 07",
    "relatedGuideId": "sum_vn_guida_07",
    "desc": "Hypervisor (Dispatcher/Allocator/Interpreter), le 3 generazioni fino a VT-x/AMD-V, Container Linux (kernel condiviso, Cyclictest <25µs vs 9000µs), Matrix from Hell, Dockerfile e Compose.",
    "audio": "audio/podcast_07.mp3",
    "duration": 138.94,
    "durationLabel": "2:18",
    "scenes": [
      "1. VMM & Tipo 1 vs 2",
      "2. Le 3 Generazioni x86",
      "3. Container & Cyclictest",
      "4. Docker, Dockerfile & Compose"
    ],
    "sceneStarts": [
      0.0,
      14.57,
      62.09,
      99.34
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap04_virtualizzazione.jpg",
        "keywords": [
          "VMM / Hypervisor",
          "Dispatcher / Allocator / Interpreter",
          "Tipo 1 (Bare-Metal)",
          "Tipo 2 (Hosted)"
        ],
        "tip": "Dispatcher intercetta le trap privilegiate, Allocator assegna risorse, Interpreter emula in sicurezza!",
        "sub": "Giulia: Nota 7: dalle VM ai Container! Cominciamo dall'Hypervisor: quali sono i 3 pezzi del VMM e Tipo 1 vs Tipo 2?",
        "tStart": 0.0,
        "tEnd": 14.33
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap04_virtualizzazione.jpg",
        "keywords": [
          "1ª Gen: Full (QEMU)",
          "2ª Gen: Paravirtualizzazione",
          "3ª Gen: HW-Assisted (VT-x/AMD-V)",
          "Guest intatto + alta velocità"
        ],
        "tip": "Le 3 generazioni superano la lentezza della Binary Translation senza dover modificare il sistema operativo guest!",
        "sub": "Marco: Dispatcher, Allocator e Interpreter; Tipo 1 sul ferro vs Tipo 2 su Host OS; poi le 3 generazioni da QEMU fino a VT-x/AMD-V.",
        "tStart": 14.57,
        "tEnd": 61.85
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap04_containers.jpg",
        "keywords": [
          "Kernel Linux Condiviso",
          "namespaces (visibilità)",
          "cgroups (limiti risorse)",
          "Cyclictest <25µs vs 9000µs"
        ],
        "tip": "Differenza d'oro: `namespaces` isola cosa VEDE il container; `cgroups` limita QUANTE risorse fisiche consuma!",
        "sub": "Giulia: Poi i Container eliminano l'OS duplicato! Kernel condiviso, namespaces vs cgroups e benchmark Cyclictest (<25µs vs 9000µs)!",
        "tStart": 62.09,
        "tEnd": 99.1
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap04_docker_compose.jpg",
        "keywords": [
          "Matrix from Hell",
          "Client-Server REST",
          "Immagini / Container / Volumi",
          "Dockerfile -> Compose -> K8s"
        ],
        "tip": "Docker Compose supera l'approccio 'naive' su 1 host; per cluster di tanti server serve Kubernetes!",
        "sub": "Marco: E Docker risolve la 'Matrice Infernale' (analogia container navale): Dockerfile -> Immagini/Volumi -> Compose YAML -> Kubernetes.",
        "tStart": 99.34,
        "tEnd": 138.94
      }
    ]
  },
  {
    "id": "pod_08_vxlan",
    "badge": "🎙️ 08 · VXLAN & Data Center",
    "title": "08 — Limiti VLAN, Overlay/Underlay, VNI 24b, Pacchetto 50B, BUM, EVPN e Gateway",
    "guides": "Guida 08",
    "relatedGuideId": "sum_vn_guida_08",
    "desc": "Perché le VLAN crollano nei Data Center (4096, MAC, Live Migration), VXLAN RFC 7348 (VNI 24 bit, VTEP, UDP 4789, Src Port ECMP, 50B), 3 modalità BUM, BGP EVPN e Gateway Spine vs Leaf.",
    "audio": "audio/podcast_08.mp3",
    "duration": 134.16,
    "durationLabel": "2:14",
    "scenes": [
      "1. 3 Limiti VLAN & DC",
      "2. Overlay, VNI 24b & VTEP",
      "3. Pacchetto 50B & BUM",
      "4. BGP EVPN & Leaf GW"
    ],
    "sceneStarts": [
      0.0,
      13.34,
      58.73,
      99.53
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "4096 VLAN insufficienti",
          "Esplosione tabelle MAC",
          "Live Migration / vMotion",
          "CSS / iStack & Energia"
        ],
        "tip": "Nei Data Center serve consolidare VM per spegnere server fisici e ridurre il consumo energetico!",
        "sub": "Giulia: Nota 8: VXLAN! Quali sono i 3 motivi precisi per cui le VLAN tradizionali esplodono nei grandi Data Center?",
        "tStart": 0.0,
        "tEnd": 13.1
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "Underlay L3 (Spine-Leaf)",
          "Overlay L2 (VXLAN)",
          "VNI 24 bit ≈ 16 milioni",
          "VTEP (incapsula/decapsula)"
        ],
        "tip": "Gli switch Spine dell'Underlay vedono solo pacchetti IP/UDP e non conoscono nemmeno i MAC delle VM!",
        "sub": "Marco: Limite 4096, tabelle MAC sature e Live Migration tra rack! VXLAN crea fino a 16M di reti L2 (VNI 24 bit) sopra IP L3!",
        "tStart": 13.34,
        "tEnd": 58.49
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap05_vxlan_pacchetto.jpg",
        "keywords": [
          "MAC-in-UDP (50 B / 54 B)",
          "UDP Dest. 4789",
          "UDP Src random (ECMP!)",
          "3 Modalità BUM"
        ],
        "tip": "Domanda d'esame: la porta UDP sorgente è un hash del flusso interno per bilanciare su ECMP senza riordinare i pacchetti!",
        "sub": "Giulia: Nel pacchetto MAC-in-UDP: porta 4789, overhead 50B (54B con 802.1Q) e Src Port random per l'ECMP! E per il traffico BUM?",
        "tStart": 58.73,
        "tEnd": 99.29
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "BGP EVPN (Control Plane)",
          "ARP Suppression",
          "GW Centralizzato (Spine)",
          "GW Distribuito (Leaf)"
        ],
        "tip": "Gateway Distribuito sui Leaf = routing L3 inter-VNI subito al primo salto, zero hairpinning verso gli Spine!",
        "sub": "Marco: Infine BGP EVPN elimina il flooding (ARP Suppression), e il Gateway Distribuito sui Leaf evita il collo di bottiglia sugli Spine!",
        "tStart": 99.53,
        "tEnd": 134.16
      }
    ]
  },
  {
    "id": "pod_09_mpls",
    "badge": "🎙️ 09 · MPLS, LDP, PHP, TTL & QoS",
    "title": "09 — MPLS (Shim 32b, PHP Label 3, LDP, FIB/ILM/NHLFE, TTL, Sicurezza e QoS)",
    "guides": "Guida 09",
    "relatedGuideId": "sum_vn_guida_09",
    "desc": "Tutto su MPLS: perché si usa ancora oggi, PUSH/SWAP/POP, Shim 32b, spazio etichette (0, 1, 2, 3 PHP, 14), LDP (DU/Ordered/Liberal), FEC/ILM/NHLFE/Tunnel ID, TTL Uniform/Pipe, Keychain/GTSM e QoS.",
    "audio": "audio/podcast_09.mp3",
    "duration": 183.38,
    "durationLabel": "3:03",
    "scenes": [
      "1. Perché MPLS & PUSH/SWAP/POP",
      "2. Shim 32b & Label 3 (PHP)",
      "3. LDP & FEC/ILM/NHLFE",
      "4. TTL, Sicurezza & QoS"
    ],
    "sceneStarts": [
      0.0,
      0.0,
      70.82,
      139.78
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap06_mpls_shim_pos.jpg",
        "keywords": [
          "IP vs ATM -> MPLS",
          "Oggi: VPN, TE & QoS!",
          "Control vs Data Plane",
          "PUSH / SWAP / POP"
        ],
        "tip": "Frase d'oro: oggi gli ASIC rendono veloce anche IP puro, ma MPLS resta vitale per VPN, Traffic Engineering e QoS!",
        "sub": "Giulia: Nota 9 tutta dedicata a MPLS! Perché negli anni '90 nasceva per velocità e oggi invece si usa per altro?",
        "tStart": 0.0,
        "tEnd": 15.34
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap06_mpls_header_32bit.jpg",
        "keywords": [
          "Shim 32b: 20+3+1+8",
          "Label 0/2 Explicit Null",
          "Label 3 = Implicit Null (PHP!)",
          "16–1023 Static · ≥1024 Dyn"
        ],
        "tip": "Label 3 (Implicit NULL) abilita PHP: il penultimo hop fa POP così l'Egress LER fa una sola lookup!",
        "sub": "Marco: Oggi si usa per VPN, TE e QoS! Shim Header 32 bit (Label 20, EXP 3, S 1, TTL 8); Label 3 = PHP al penultimo hop!",
        "tStart": 15.58,
        "tEnd": 70.58
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap06_mpls_ldp_setup.jpg",
        "keywords": [
          "Discovery UDP 224.0.0.2",
          "Sessione TCP + Keepalive",
          "Downstream -> Upstream",
          "DU / Ordered / Liberal"
        ],
        "tip": "Le etichette LDP si propagano da valle (Egress) verso monte (Ingress), in senso OPPOSTO al traffico dati!",
        "sub": "Giulia: Poi LDP: Hello UDP su 224.0.0.2 -> sessione TCP -> distribuzione da valle a monte in DU, Ordered e Liberal!",
        "tStart": 70.82,
        "tEnd": 105.5
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap06_mpls_6pe.jpg",
        "keywords": [
          "FEC (solo all'Ingress)",
          "ILM (nei Transit LSR)",
          "NHLFE (azione fisica)",
          "Tunnel ID su Loopback"
        ],
        "tip": "Il Tunnel ID si aggancia alla Loopback così se cade un'interfaccia fisica il tunnel sopravvive!",
        "sub": "Marco: Strutture dati: Ingress usa FIB/FEC -> Tunnel ID (Loopback) -> NHLFE; Transit usa ILM -> Tunnel ID -> NHLFE!",
        "tStart": 105.74,
        "tEnd": 139.54
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap06_mpls_6pe.jpg",
        "keywords": [
          "TTL Uniform vs Pipe",
          "TTL=0 -> avanti all'Egress!",
          "Keychain & GTSM (no MD5)",
          "QoS: E-LSP vs L-LSP · 3 Modes"
        ],
        "tip": "Se TTL=0 dentro un tunnel e l'LSR non ha rotta di ritorno, inoltra l'ICMP in avanti lungo l'LSP fino all'Egress!",
        "sub": "Giulia: Infine TTL (Uniform vs Pipe, + trucco TTL=0), sicurezza LDP (Keychain & GTSM, no MD5) e QoS (E-LSP/L-LSP, Pipe vs Short Pipe)!",
        "tStart": 139.78,
        "tEnd": 183.38
      }
    ]
  },
  {
    "id": "pod_10_sdn_nfv",
    "badge": "🎙️ 10 · SDN, OpenFlow, NFV & Lab Ryu",
    "title": "10 — SDN/OpenFlow (Pipeline, Failover), NFV ETSI MANO, SD-WAN e Lab Mininet/Ryu",
    "guides": "Guida 10",
    "relatedGuideId": "sum_vn_guida_10",
    "desc": "Congestione e ossificazione, Northbound/Southbound, OpenFlow (porte 6633/6653, Flow/Group/Meter, Protection vs Restoration), NFV MANO (VIM OpenStack), SD-WAN e il lab Mininet/Ryu (prova.py).",
    "audio": "audio/podcast_10.mp3",
    "duration": 136.63,
    "durationLabel": "2:16",
    "scenes": [
      "1. SDN & 3 Astrazioni",
      "2. OpenFlow & Failover",
      "3. NFV MANO & SD-WAN",
      "4. Lab Mininet & Ryu"
    ],
    "sceneStarts": [
      0.0,
      18.79,
      69.53,
      110.02
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "Ossificazione della rete",
          "Control vs Data Plane",
          "NBI (REST) / SBI (OpenFlow)",
          "3 Livelli Astrazione"
        ],
        "tip": "SDN supera congestione, O&M manuale e ossificazione separando il cervello (Controller) dagli switch!",
        "sub": "Giulia: Nota 10: SDN, OpenFlow, NFV e SD-WAN! Come introdurre bene SDN parlando di ossificazione e delle due interfacce?",
        "tStart": 0.0,
        "tEnd": 18.55
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "Canale SSL :6633 / :6653",
          "Flow / Group / Meter Tables",
          "Packet-In -> Packet-Out/Flow-Mod",
          "Protection (ff) vs Restoration"
        ],
        "tip": "Protection (Group Table Fast-Failover) commuta in locale istantaneamente; Restoration chiama il Controller con delay!",
        "sub": "Marco: Sì! Poi OpenFlow su SSL 6633/6653: Pipeline solo in avanti (`goto-table`), Reattivo vs Proattivo, e Failover Protection vs Restoration!",
        "tStart": 18.79,
        "tEnd": 69.29
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap07_nfv_mano.jpg",
        "keywords": [
          "NFV: 4 Vantaggi & 4 Pilastri",
          "NFVI (COTS + Virt)",
          "VNF (software di rete)",
          "MANO: NFVO / VNFM / VIM"
        ],
        "tip": "Nell'architettura ETSI NFV, il VIM (Virtualized Infrastructure Manager) è quasi sempre OpenStack!",
        "sub": "Giulia: Poi NFV virtualizza firewall e router su server standard (COTS): 4 blocchi ETSI (NFVI, VNF, OSS/BSS, MANO) + SD-WAN!",
        "tStart": 69.53,
        "tEnd": 109.78
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap07_sdwan.jpg",
        "keywords": [
          "Dual-VM Mininet + Ryu",
          "Postman REST (add/delete_strict)",
          "simple_switch_13",
          "prova.py: L3 vs ARP!"
        ],
        "tip": "In prova.py le regole su IP (L3) ignorano ARP (L2) -> bisogna gestire esplicitamente ARP per non bloccare la rete!",
        "sub": "Marco: E chiudi col Lab Mininet+Ryu: Postman REST (`delete_strict`), `simple_switch_13` e il famoso bug ARP di `prova.py`!",
        "tStart": 110.02,
        "tEnd": 136.63
      }
    ]
  },
  {
    "id": "pod_11_segment_routing",
    "badge": "🎙️ 11 · Segment Routing (SR-MPLS & SRv6)",
    "title": "11 — SR-MPLS (SRGB, Prefix/Node/Adj SID, BGP-LS/PCEP) e SRv6 (SRH, No POP, End/End.X)",
    "guides": "Guida 11",
    "relatedGuideId": "sum_vn_guida_11",
    "desc": "Perché Segment Routing supera LDP e RSVP-TE ('SDN incrementale'), SRGB locale e formula Label=SRGB+SID, SR-BE/Strict/Loose, controller PCEP/BGP-LS, e SRv6 (SRH Routing Type 4, perché NON si fa POP, End vs End.X).",
    "audio": "audio/podcast_11.mp3",
    "duration": 140.14,
    "durationLabel": "2:20",
    "scenes": [
      "1. Perché SR & SRGB",
      "2. 3 Modi SR-MPLS & SDN",
      "3. SRv6 & SRH (No POP!)",
      "4. Locator:Function:Args"
    ],
    "sceneStarts": [
      0.0,
      15.72,
      65.52,
      110.14
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap08_sr_segmenti.jpg",
        "keywords": [
          "Limiti LDP & RSVP-TE",
          "SDN Incrementale",
          "Label = SRGB_base + SID",
          "Prefix / Node / Adj SID"
        ],
        "tip": "Due nodi con SRGB diversi (es. [2000-2999] e [3000-3999]) collaborano senza problemi: ognuno somma il proprio SRGB!",
        "sub": "Giulia: Nota 11: Segment Routing! Mi è piaciuta tantissimo l'idea di 'SDN incrementale' che toglie tutti gli stati dai nodi di transito!",
        "tStart": 0.0,
        "tEnd": 15.48
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap08_sr_mpls_strict.jpg",
        "keywords": [
          "SR-BE (Best Effort)",
          "SR-TE Strict (Adj-SID)",
          "SR-TE Loose (Misto)",
          "BGP-LS + PCEP + NETCONF"
        ],
        "tip": "Con SR-TE il Controller parla via PCEP/NETCONF SOLO al nodo sorgente (niente stati sui nodi intermedi!).",
        "sub": "Marco: Sì! Tutto il percorso sta nello stack alla sorgente: SR-BE, Strict (Adj-SID) e Loose; il Controller parla solo all'ingresso!",
        "tStart": 15.72,
        "tEnd": 65.28
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap08_ipv6_ext_headers.jpg",
        "keywords": [
          "SRv6 (IPv6 nativo)",
          "SRH (Routing Type = 4)",
          "Segments Left (no POP!)",
          "Next Header (4/41/58)"
        ],
        "tip": "Domanda cult del prof: in SRv6 NON si fa mai POP in transito (si decrementa solo Segments Left) -> velocità HW + tracciamento ritorno!",
        "sub": "Giulia: E poi arriva SRv6 su IPv6 nativo con l'SRH! Ricorda bene: in SRv6 NON si fa mai POP in transito!",
        "tStart": 65.52,
        "tEnd": 109.9
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap08_srv6_sid_struct.jpg",
        "keywords": [
          "SID 128b: Locator : Function : Args",
          "End (≡ Node SID -> FIB)",
          "End.X (≡ Adj SID -> link)",
          "Network Programming"
        ],
        "tip": "`End` equivale al Node SID (fa lookup in FIB); `End.X` equivale all'Adjacency SID (inoltra su un link preciso)!",
        "sub": "Marco: E il SID da 128 bit diventa vera 'Network Programming': Locator + Function + Arguments, con istruzioni End ed End.X!",
        "tStart": 110.14,
        "tEnd": 140.14
      }
    ]
  },
  {
    "id": "pod_12_cloud_edge",
    "badge": "🎙️ 12 · Cloud, AWS/Azure & Edge",
    "title": "12 — Multi-Tenancy, Quando NON Conviene, SaaS/PaaS/IaaS, Serverless, AWS & Edge/Fog/MEC",
    "guides": "Guida 12",
    "relatedGuideId": "sum_vn_guida_12",
    "desc": "Vantaggi e limiti reali del Cloud, SaaS/PaaS/IaaS, Serverless (~20ms), modelli di deployment (cloud bursting), sicurezza e rischio 'virus della preistoria' negli snapshot, AWS EC2/EBS/S3 e Edge ⊂ Fog.",
    "audio": "audio/podcast_12.mp3",
    "duration": 142.51,
    "durationLabel": "2:22",
    "scenes": [
      "1. Vantaggi & Quando NON conviene",
      "2. SaaS/PaaS/IaaS & Serverless",
      "3. Deployment & Sicurezza Snapshot",
      "4. AWS EC2/S3 & Edge/Fog/MEC"
    ],
    "sceneStarts": [
      0.0,
      21.02,
      69.14,
      110.9
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "Multi-Tenancy & Pay-per-Use",
          "Scalabilità & Disaster Recovery",
          "Quando NON conviene!",
          "App monolitiche & Lock-in"
        ],
        "tip": "Il prof adora chiedere quando il Cloud NON conviene: carico costante H24, app monolitiche, privacy/liability, lock-in!",
        "sub": "Giulia: Nota 12: Cloud Computing! Oltre ai vantaggi (costi sub-lineari, disaster recovery), il prof chiede sempre quando il Cloud NON conviene!",
        "tStart": 0.0,
        "tEnd": 20.78
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "IaaS / PaaS / SaaS",
          "Serverless (~20 ms)",
          "Pubblico / Privato / Community",
          "Ibrido (Cloud Bursting)"
        ],
        "tip": "Serverless non vuol dire 'senza server', ma che lo sviluppatore non dimensiona server: avvio ~20ms (ok telecamere, no guida autonoma!).",
        "sub": "Marco: Non conviene su carico fisso H24 o app monolitiche; poi SaaS/PaaS/IaaS, Serverless (~20ms) e i 4 deployment (cloud bursting)!",
        "tStart": 21.02,
        "tEnd": 68.9
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "OpenStack (Apache v2.0)",
          "Snapshot: 'virus preistoria'!",
          "Spear Phishing & CVE",
          "AWS Instance / EBS / S3"
        ],
        "tip": "Differenza chiave storage AWS: EBS = Block montabile come disco (DB); S3 = Object REST immutabile (file+metadati)!",
        "sub": "Giulia: Adoro la battuta del prof sugli Snapshot VM ('virus della preistoria')! E su AWS mai confondere Instance, EBS e S3!",
        "tStart": 69.14,
        "tEnd": 110.66
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "Edge Computing (latenza)",
          "Fog Computing (nodi eterogenei)",
          "MEC (stazioni radio 5G)",
          "Regola: Edge (MEC) ⊂ Fog!"
        ],
        "tip": "Regola esatta del prof: l'Edge (e il MEC) è ricompreso nel Fog Computing, ma NON viceversa! + Cloudlet su WLAN.",
        "sub": "Marco: E in chiusura l'Edge Computing: porta il calcolo vicino agli utenti! Ricorda la gerarchia esatta: Edge (MEC) ⊂ Fog + Cloudlet!",
        "tStart": 110.9,
        "tEnd": 142.51
      }
    ]
  },
  {
    "id": "pod_13_openstack_core",
    "badge": "🎙️ 13 · OpenStack Core & Keystone",
    "title": "13 — OpenStack: RabbitMQ, Lab CirrOS, Keystone Fernet, Glance, Nova, Neutron & Swift",
    "guides": "Guida 13",
    "relatedGuideId": "sum_vn_guida_13",
    "desc": "Architettura OpenStack (REST fuori, AMQP RabbitMQ dentro, NTP, RAM 1:1), i 6 servizi di Keystone e l'evoluzione UUID→PKI→Fernet (<250B), Nova Filtering/Weighting, Neutron ML2/Floating IP e Swift CAP.",
    "audio": "audio/podcast_13.mp3",
    "duration": 172.25,
    "durationLabel": "2:52",
    "scenes": [
      "1. Nodi, RabbitMQ & Lab 1",
      "2. Keystone & Token Fernet",
      "3. Glance & Nova Scheduler",
      "4. Neutron, Cinder & Swift"
    ],
    "sceneStarts": [
      0.0,
      17.78,
      82.15,
      122.21
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap10_openstack_arch.jpg",
        "keywords": [
          "REST fuori · AMQP (RabbitMQ) dentro",
          "Controller (13GB) + Compute",
          "Management / Provider / Self-Service",
          "Overcommit CPU 16:1 · RAM 1:1"
        ],
        "tip": "NTP è obbligatorio su tutti i nodi! Nel Lab 1 CirrOS si mette Create New Volume = No perché block1 (Cinder) è spento!",
        "sub": "Giulia: Nota 13: OpenStack Core! Perché usa REST all'esterno ma RabbitMQ (AMQP) all'interno, e cosa ricordare del Lab 1?",
        "tStart": 0.0,
        "tEnd": 17.54
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap10_fernet_validation.jpg",
        "keywords": [
          "6 Sotto-servizi Keystone",
          "UUID (16B, DB bottleneck)",
          "PKI (>1600B, catalogo)",
          "Fernet (<250B, MessagePack/AES)"
        ],
        "tip": "Chiavi Fernet in /etc/keystone/fernet-keys: Primary (cifra nuovi), Staged (pronta), Secondary (decifra vecchi)!",
        "sub": "Marco: RabbitMQ disaccoppia in asincrono! Poi Keystone: evoluzione UUID -> PKI/PKIZ -> Fernet (<250B, no DB, 3 chiavi) -> token in chiaro firmati!",
        "tStart": 17.78,
        "tEnd": 81.91
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap10_nova_arch.jpg",
        "keywords": [
          "Glance (Bare / QCOW2)",
          "Nova Conductor & Placement",
          "Filtering -> Weighting (RAM)",
          "Cells ad albero"
        ],
        "tip": "Nova Conductor fa da schermo così i nodi Compute non toccano mai direttamente il DB del Controller!",
        "sub": "Giulia: Chiarissimo! Poi Glance per le immagini (active, 4 visibilità) e Nova diviso tra Controller e Compute con Filtering e Weighting!",
        "tStart": 82.15,
        "tEnd": 121.97
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap10_neutron_arch.jpg",
        "keywords": [
          "Neutron ML2 (Type + Mech)",
          "Network -> Subnet -> Port",
          "Floating IP (sul router!)",
          "Cinder vs Swift (CAP + Ring)"
        ],
        "tip": "Il Floating IP risiede nel router virtuale di Neutron (la VM conosce solo il proprio IP privato!); Swift usa Auditor, Updater e Replicator.",
        "sub": "Marco: Infine Neutron (ML2 Type/Mechanism, Floating IP sul router virtuale) e Storage: Effimero, Cinder (blocchi) e Swift (oggetti CAP + Ring)!",
        "tStart": 122.21,
        "tEnd": 172.25
      }
    ]
  },
  {
    "id": "pod_14_heat",
    "badge": "🎙️ 14 · Telemetria & Heat Auto-Scaling",
    "title": "14 — Ceilometer, Gnocchi (pre-aggregazione), Aodh, Template HOT e Lab Auto-Scaling",
    "guides": "Guida 14",
    "relatedGuideId": "sum_vn_guida_14",
    "desc": "La filiera telemetrica Ceilometer→Gnocchi→Aodh, struttura dei template HOT (`heat_template_version`, `resources`, `hidden: true`), il Lab a 3 file YAML, isteresi 60%/15% + cooldown 180s e Keystone Trust.",
    "audio": "audio/podcast_14.mp3",
    "duration": 139.78,
    "durationLabel": "2:19",
    "scenes": [
      "1. Ceilometer, Gnocchi & Aodh",
      "2. Struttura Template HOT",
      "3. Lab a 3 File & Isteresi",
      "4. Trust+HTTP & Stress Test"
    ],
    "sceneStarts": [
      0.0,
      12.94,
      62.57,
      102.98
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap10_heat_autoscaling.jpg",
        "keywords": [
          "Ceilometer (3 Agenti)",
          "Gnocchi (Pre-aggregazione!)",
          "Aodh (ok / alarm / insuff. data)",
          "Granularity 300s"
        ],
        "tip": "Gnocchi è velocissimo perché PRE-AGGREGA prima di scrivere! Se `insufficient data` persiste, c'è un servizio fermo!",
        "sub": "Giulia: Nota 14: Telemetria e Heat! Partiamo dai 3 servizi Ceilometer, Gnocchi e Aodh: cosa fa ciascuno di speciale?",
        "tStart": 0.0,
        "tEnd": 12.7
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap10_heat_autoscaling.jpg",
        "keywords": [
          "heat_template_version",
          "resources (obbligatorie!)",
          "parameters (hidden: true)",
          "get_param / get_resource / get_attr"
        ],
        "tip": "In un template HOT sono obbligatorie SOLO 2 sezioni: `heat_template_version` e `resources`!",
        "sub": "Marco: Ceilometer raccoglie (3 agenti -> RabbitMQ), Gnocchi pre-aggrega su disco, Aodh valuta gli allarmi! Poi i template HOT di Heat.",
        "tStart": 12.94,
        "tEnd": 62.33
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap10_heat_autoscaling.jpg",
        "keywords": [
          "env.yaml",
          "basic-server-template.yaml",
          "autoscaling-template.yaml",
          "Isteresi 60%/15% + Cooldown 180s"
        ],
        "tip": "Doppia soglia (deadband 15%–60%) + Cooldown 180s eliminano l'effetto ping-pong (thrashing)!",
        "sub": "Giulia: E nel Lab di Auto-Scaling dividiamo tutto in 3 file (Nested Stack) con doppia soglia 60%/15% e cooldown 180s!",
        "tStart": 62.57,
        "tEnd": 102.74
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap10_heat_autoscaling.jpg",
        "keywords": [
          "metering.server_group",
          "Keystone Trust (trust+http:)",
          "yes > /dev/null & (96% CPU)",
          "1 -> 2 -> 3 -> 1 VM"
        ],
        "tip": "Trustor delega al Trustee (Aodh) il diritto di chiamare Heat anche a token scaduto; `openstack stack delete` smonta tutto!",
        "sub": "Marco: Non dimenticare il tag `metering.server_group`, la delega `trust+http:` e la demo con `yes > /dev/null &` (1->2->3->1 VM)!",
        "tStart": 102.98,
        "tEnd": 139.78
      }
    ]
  },
  {
    "id": "pod_15_code_markov",
    "badge": "🎙️ 15 · Code & Catene di Markov CTMC",
    "title": "15 — Modello Code, WSS, Kendall, Little, Erlang, CTMC, Chapman-Kolmogorov e Matrice Q",
    "guides": "Guida 15",
    "relatedGuideId": "sum_vn_guida_15",
    "desc": "Classificazione dei sistemi a coda (attesa vs perdita), diagramma temporale, WSS, Kendall, Legge di Little, utilizzazione ρ/Erlang, assenza di memoria (Esponenziale/Geometrica), Generatore Q, Laplace ed equilibrio πQ=0.",
    "audio": "audio/podcast_15.mp3",
    "duration": 139.73,
    "durationLabel": "2:19",
    "scenes": [
      "1. Modello Code & WSS",
      "2. Kendall, Little & Erlang",
      "3. Markov & Senza Memoria",
      "4. Generatore Q & πQ=0"
    ],
    "sceneStarts": [
      0.0,
      13.46,
      63.34,
      90.22
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap11_modello_code.jpg",
        "keywords": [
          "C = m + L · s = w + x",
          "Attesa vs Perdita Pura",
          "Interarrivi T_i & WSS",
          "Transitorio vs Regime"
        ],
        "tip": "La WSS richiede solo media costante e autocorrelazione dipendente dal lag (meno restrittiva della stazionarietà stretta!).",
        "sub": "Giulia: Nota 15: fondamenti di Teoria delle Code e Markov! Partiamo dai 3 tipi di sistemi, tempo di servizio e ipotesi WSS.",
        "tStart": 0.0,
        "tEnd": 13.22
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap11_little.jpg",
        "keywords": [
          "Kendall A/B/m/L/n",
          "Legge di Little (N̄ = λ·T̄)",
          "1 Erlang = 1 server pieno",
          "Stabilità: ρ = λ/(mμ) < 1"
        ],
        "tip": "Little NON fa alcuna ipotesi sulle distribuzioni A(t) e B(t)! Con perdite si sostituisce λ con λ' = λ(1-p).",
        "sub": "Marco: Capacità C=m+L, s=w+x, Kendall A/B/m/L/n, Legge di Little (universale!) e utilizzazione ρ = 1 - p0 < 1 (in Erlang).",
        "tStart": 13.46,
        "tEnd": 63.1
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap11_markov_class.jpg",
        "keywords": [
          "Stato = traccia del passato",
          "Proprietà di Markov",
          "Esponenziale (CTMC)",
          "Geometrica (DTMC)"
        ],
        "tip": "Le UNICHE due distribuzioni prive di memoria sono l'Esponenziale (tempo continuo) e la Geometrica (tempo discreto)!",
        "sub": "Giulia: Poi passiamo a Markov: il futuro dipende solo dallo stato presente -> le uniche 2 distribuzioni senza memoria sono Esponenziale e Geometrica!",
        "tStart": 63.34,
        "tEnd": 89.98
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap11_generatore_q.jpg",
        "keywords": [
          "Chapman-Kolmogorov",
          "Generatore Q (righe somma 0)",
          "Transitorio: e^(At) / Laplace",
          "Regime: π^T Q = 0 & Σπ = 1"
        ],
        "tip": "Perché serve aggiungere Σπ_k = 1? Perché le righe di Q sommano a 0, quindi il sistema πQ=0 è singolare (dipendente)!",
        "sub": "Marco: Da Chapman-Kolmogorov -> Generatore Q -> nel transitorio Laplace (sI-A)^(-1); a regime sistema algebrico πQ = 0 + Σπ = 1!",
        "tStart": 90.22,
        "tEnd": 139.73
      }
    ]
  },
  {
    "id": "pod_16_nascitamorte_erlang",
    "badge": "🎙️ 16 · Nascita-Morte, M/M/1 & Erlang-B",
    "title": "16 — Nascita-Morte, Poisson/Erlang(k), Blocco vs Rifiuto, M/M/1, Multi-Servente e PASTA",
    "guides": "Guida 16",
    "relatedGuideId": "sum_vn_guida_16",
    "desc": "Matrice Q tridiagonale, Poisson (Media=Varianza, NO regime!, Erlang(k)), Blocco vs Rifiuto (DHCP 10 studenti), M/M/1 vs D/D/1 e percentili SLA, M/M/∞, Erlang-C, Erlang-B ricorsiva, Insensibilità, DHCP/PABX e PASTA.",
    "audio": "audio/podcast_16.mp3",
    "duration": 156.7,
    "durationLabel": "2:36",
    "scenes": [
      "1. Nascita-Morte & Poisson",
      "2. Blocco vs Rifiuto & M/M/1",
      "3. Multi-Servente & Erlang-B",
      "4. DHCP, PABX & PASTA"
    ],
    "sceneStarts": [
      0.0,
      16.68,
      72.38,
      111.84
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap11_q_tridiagonale.jpg",
        "keywords": [
          "Q tridiagonale",
          "λ_{k-1} p_{k-1} = μ_k p_k",
          "Poisson: NO regime!",
          "Media = Varianza = λt · Erlang(k)"
        ],
        "tip": "Trappola del prof su Poisson (sole nascite): NON esiste regime (p_k(t) -> 0)! È l'unico processo continuo con Media = Varianza!",
        "sub": "Giulia: Nota 16, il cuore della tua tesina! Partiamo da Nascita-Morte (Q tridiagonale) e dalle trappole del processo di Poisson!",
        "tStart": 0.0,
        "tEnd": 16.44
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap11_triade_poisson.jpg",
        "keywords": [
          "Blocco vs Rifiuto",
          "DHCP 10 studenti (0% rifiuto!)",
          "M/M/1: Mismatch vs D/D/1",
          "SLA: s(t) & s95 ≈ 3·s̄"
        ],
        "tip": "Con 10 IP e 10 studenti in aula: sistema pieno (P_B > 0) ma NESSUNO fuori può chiedere IP -> P_rifiuto = 0!",
        "sub": "Marco: Poisson NON ha regime e ha Media = Varianza = λt (Erlang(k) per k arrivi)! Poi Blocco vs Rifiuto, M/M/1 vs D/D/1 e percentili SLA!",
        "tStart": 16.68,
        "tEnd": 72.14
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap11_nascita_morte.jpg",
        "keywords": [
          "M/M/∞ -> Poisson (Serverless)",
          "M/M/m -> Erlang-C",
          "M/M/m/m -> Erlang-B ricorsiva",
          "Insensibilità M/G/m/m"
        ],
        "tip": "Erlang-B ricorsiva evita l'overflow di m!; per il Teorema di Insensibilità conta SOLO la media 1/μ!",
        "sub": "Giulia: Poi i 3 multi-servente cambiando solo μ_k: M/M/∞ (Serverless), M/M/m (Erlang-C), M/M/m/m (Erlang-B ricorsiva + Insensibilità)!",
        "tStart": 72.38,
        "tEnd": 111.6
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap11_diagramma_temporale.jpg",
        "keywords": [
          "DHCP: 500 -> 117 IP (-76,6%)",
          "PABX 28 linee (373 ch/h)",
          "Reti di Code (OpenStack/VNF)",
          "PASTA: M/M/1 ✓ vs D/D/1 ✖"
        ],
        "tip": "PASTA (con ipotesi LAA) fallisce sia in D/D/1 (50% vs 0%) sia nel DHCP a popolazione finita!",
        "sub": "Marco: Chiudi coi casi del prof e della tesina: DHCP 500->117 IP (Stazione Termini), PABX 28 linee e PASTA (M/M/1 vs D/D/1)!",
        "tStart": 111.84,
        "tEnd": 156.7
      }
    ]
  },
  {
    "id": "pod_17_kubernetes",
    "badge": "🎙️ 17 · Kubernetes & Auto-Scaling HPA",
    "title": "17 — Kubernetes: Master/Worker, Services/Ingress, Rete No-NAT, Flannel/Calico & Demo k3s",
    "guides": "Guida 17",
    "relatedGuideId": "sum_vn_guida_17",
    "desc": "Copione completo dalla Guida 17: Control Plane vs Worker (etcd, pause, cloud-controller-manager), i 5 Service e le 3 porte, Ingress+Secret, 4 livelli No-NAT, Flannel vs Calico, PV/PVC, kubeadm e le 2 Demo live.",
    "audio": "audio/podcast_17.mp3",
    "duration": 193.66,
    "durationLabel": "3:13",
    "scenes": [
      "1. Master, Worker & Workload",
      "2. 5 Service, 3 Porte & Ingress",
      "3. Rete No-NAT & Flannel/Calico",
      "4. Volumi, kubeadm & 2 Demo"
    ],
    "sceneStarts": [
      0.0,
      61.34,
      106.61,
      146.78
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/k8s/k8s_architecture_control_plane_worker.png",
        "keywords": [
          "Dichiarativo YAML",
          "apiserver & etcd (BACKUP!)",
          "scheduler & controller",
          "kubelet · kube-proxy · pause"
        ],
        "tip": "cloud-controller-manager manca nei lab locali; i Pod sono effimeri -> Deployment, StatefulSet, DaemonSet, Job!",
        "sub": "Giulia: Ultima nota, la 17: Kubernetes! Ricordiamo subito i 2 piani (Control Plane vs Worker) e le 4 Workload Resources!",
        "tStart": 0.0,
        "tEnd": 14.86
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/k8s/k8s_architecture_control_plane_worker.png",
        "keywords": [
          "Deployment (+ReplicaSet)",
          "StatefulSet (DB stabili)",
          "DaemonSet (1 Pod/nodo)",
          "Job & CronJob"
        ],
        "tip": "Kubernetes NON costruisce immagini Docker: le orchestra in produzione garantendo self-healing e scaling!",
        "sub": "Marco: Master: apiserver, etcd (backup!), scheduler, controller-manager (no cloud-ctrl in lab). Worker: kubelet, kube-proxy, CRI.",
        "tStart": 15.1,
        "tEnd": 61.1
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/k8s/k8s_services_ingress_secret_flow.png",
        "keywords": [
          "ClusterIP · NodePort · LB",
          "ExternalName · Headless",
          "nodePort (30000-32767) -> port -> targetPort",
          "Ingress + Controller + Secret Base64"
        ],
        "tip": "Un Ingress YAML da solo NON funziona senza Ingress Controller (NGINX/Traefik), e `kubectl get all` NON lo mostra!",
        "sub": "Giulia: Poi i 5 Service (L4), le 3 porte YAML da non confondere mai, e l'Ingress (L7) con Controller e Secret Base64!",
        "tStart": 61.34,
        "tEnd": 106.37
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/k8s/k8s_networking_cni_flannel_calico.png",
        "keywords": [
          "3 Regole No-NAT · 4 Livelli",
          "pause (PID 1) + veth + cbr0",
          "Flannel (VXLAN, no policy)",
          "Calico (BGP BIRD + Default Deny)"
        ],
        "tip": "Calico usa BIRD (usato negli IXP MIX Milano e Namex Roma!) + Felix Default Deny e si integra con OpenStack Neutron!",
        "sub": "Marco: Sulla rete No-NAT ricorda i 4 livelli (localhost -> veth/cbr0 -> CNI -> CoreDNS/kube-proxy) e il duello Flannel vs Calico!",
        "tStart": 106.61,
        "tEnd": 146.54
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/k8s/k8s_hpa_k3s_autoscaling_lab.png",
        "keywords": [
          "PV/PVC (espandi sì, riduci no!)",
          "kubeadm (init/join)",
          "Demo 1: Docker Desktop (---)",
          "Demo 2: k3s HPA 30% di 50m + JMeter"
        ],
        "tip": "Demo 2 k3s: 4 RPi 4, Metric Server 15s (≠ Prometheus), 30% di 50m = 15m, JMeter 30.000 req / 0 errori, Cooldown 5 min / 1 min!",
        "sub": "Giulia: Infine PV/PVC (non riducibili!), kubeadm, Demo 1 (LoadBalancer->NodePort 30007->ExternalName) e Demo 2 HPA su 4 Raspberry Pi!",
        "tStart": 146.78,
        "tEnd": 193.66
      }
    ]
  }
];
