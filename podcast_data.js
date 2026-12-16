// Dati delle 17 Video-Lezioni Orali HD (Sulafat · Gemini TTS) — 1-a-1 con le 17 Guide di Virtual Networks
window.VN_PODCAST_EPISODES = [
  {
    "id": "pod_01_nat_ip",
    "badge": "🎓 01 · NAT, IPv4/IPv6 & Subnetting",
    "title": "01 — NAT (5 modalità), IPv4 Speciali, IPv6/Anycast, VLSM, CIDR e Wildcard",
    "guides": "Guida 01",
    "relatedGuideId": "sum_vn_guida_01",
    "desc": "Ripetizione orale guidata su tutto il primo riassunto: perché nasce il NAT e le sue 5 modalità (Statico, Dinamico, NAPT/PAT, Easy IP, NAT Server), indirizzi IPv4 speciali, IPv6/Anycast, VLSM, CIDR e Wildcard Mask.",
    "audio": "audio/podcast_01.mp3",
    "duration": 200.69,
    "durationLabel": "3:20",
    "scenes": [
      "1. Le 5 modalità NAT",
      "2. IPv4 Speciali & IPv6",
      "3. Rete Piatta & VLSM",
      "4. CIDR & Wildcard"
    ],
    "sceneStarts": [
      0.0,
      82.69,
      126.49,
      164.79
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_01_t0_nat5.png",
        "keywords": [
          "Esaurimento IPv4",
          "NAT Statico (1:1)",
          "NAT Dinamico (Pool 1:1)",
          "NAPT / PAT (N:1)"
        ],
        "tip": "Solo NAPT/PAT (e la sua variante Easy IP) risparmiano davvero IPv4 pubblici grazie al multiplexing delle porte!",
        "sub": "Il NAT nasce per l'esaurimento degli IPv4 pubblici: NAT Statico e Dinamico restano mappature 1 a 1.",
        "tStart": 0.0,
        "tEnd": 42.98
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "Porte L4 (16 bit)",
          "Easy IP (IP WAN)",
          "NAT Server (Port Forwarding)",
          "Tabella di traduzione"
        ],
        "tip": "Easy IP non usa un pool separato: sfrutta l'IP dinamico assegnato dal provider sull'interfaccia WAN.",
        "sub": "NAPT/PAT traduce anche le porte L4 (N:1); Easy IP usa l'IP della WAN; NAT Server espone un server interno.",
        "tStart": 42.98,
        "tEnd": 82.69
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_01_t2_ipv4_ipv6.png",
        "keywords": [
          "0.0.0.0/0 (Default Route)",
          "127.0.0.0/8 (Loopback)",
          "169.254.0.0/16 (APIPA)",
          "IPv6 128 bit & Anycast"
        ],
        "tip": "169.254.0.0/16 compare quando il client cerca un DHCP e non riceve risposta; IPv6 elimina il broadcast!",
        "sub": "IPv4 speciali (0.0.0.0/0, 127.0.0.0/8, 169.254.0.0/16) e IPv6 (128 bit, no broadcast, Anycast).",
        "tStart": 82.69,
        "tEnd": 126.49
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_01_t3_subnetting_vlsm.png",
        "keywords": [
          "Rete Piatta (Broadcast)",
          "Network ID (AND)",
          "Host = 2^h - 2",
          "VLSM (maschere variabili)"
        ],
        "tip": "Se il prof chiede perché si segmenta, parti sempre dai problemi della 'rete piatta' (broadcast ovunque, nessuna sicurezza).",
        "sub": "Dalla 'rete piatta' al Subnetting: Network ID via AND, 2^h - 2 host e VLSM per evitare sprechi.",
        "tStart": 126.49,
        "tEnd": 164.79
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_01_t4_cidr_wildcard.png",
        "keywords": [
          "CIDR (/n classless)",
          "Wildcard Mask",
          "0 = confronta · 1 = ignora",
          "Bit anche non contigui"
        ],
        "tip": "Subnet Mask = bit 1 sempre contigui per confini di rete; Wildcard Mask = bit 0/1 anche non contigui (es. IP pari/dispari).",
        "sub": "CIDR supera le classi fisse; nella Wildcard Mask (ACL e OSPF) 0 confronta, 1 ignora e i bit possono non essere contigui.",
        "tStart": 164.79,
        "tEnd": 200.69
      }
    ]
  },
  {
    "id": "pod_02_icmp_arp_routing",
    "badge": "🎓 02 · ICMP, ARP, Routing & Null0",
    "title": "02 — ICMP (8B & Rischi), ARP/Gratuitous, LPM, Preference/Cost, AS/BGP e Null0",
    "guides": "Guida 02",
    "relatedGuideId": "sum_vn_guida_02",
    "desc": "Ripetizione orale su diagnostica ICMP, risoluzione IP-MAC con ARP e Gratuitous ARP, processo decisionale del router (LPM -> Preference -> Cost, ECMP e Backup), IGP vs BGP e protezione dai loop con Null0.",
    "audio": "audio/podcast_02.mp3",
    "duration": 209.0,
    "durationLabel": "3:29",
    "scenes": [
      "1. ICMP & Sicurezza",
      "2. ARP & Gratuitous ARP",
      "3. LPM, Preference & Cost",
      "4. AS/BGP & Rotta Null0"
    ],
    "sceneStarts": [
      0.0,
      53.67,
      102.9,
      148.68
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_02_t0_icmp.png",
        "keywords": [
          "ICMP L3 (Header 8B)",
          "Type 8/0 (Ping) · 11 (Traceroute)",
          "Type 3 · 5 · 4 · 12",
          "Flood / Ping of Death / Covert"
        ],
        "tip": "Collegare ICMP a ping (8/0), traceroute (11) e ai 3 rischi di sicurezza rende subito completa la risposta.",
        "sub": "ICMP lavora a Livello 3 (header 8 byte): diagnostica errori, abilita ping/traceroute, ma va filtrato contro abusi.",
        "tStart": 0.0,
        "tEnd": 53.67
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/vn/cap01_arp.jpg",
        "keywords": [
          "ARP Op=1 Broadcast / Op=2 Unicast",
          "Cache ARP (2–20 min)",
          "MAC del Default Gateway",
          "Gratuitous ARP"
        ],
        "tip": "Gratuitous ARP serve a rilevare IP duplicati e ad aggiornare proattivamente le tabelle ARP/CAM dopo un failover o migrazione.",
        "sub": "ARP traduce IPv4 in MAC nella stessa LAN; per reti remote cerca il MAC del Default Gateway.",
        "tStart": 53.67,
        "tEnd": 102.9
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_02_t2_routing_decision.png",
        "keywords": [
          "LPM (prefisso più lungo)",
          "Direct 0 · OSPF 10 · Static 60",
          "ECMP vs Backup (70)",
          "AS: IGP vs BGP (EGP)"
        ],
        "tip": "Ordine decisionale del router: 1) Longest Prefix Match, 2) Preference più bassa, 3) Cost più basso.",
        "sub": "Il router sceglie con LPM -> Preference (0/10/60/70) -> Cost; pari costo = ECMP. Dentro l'AS gli IGP, tra AS BGP.",
        "tStart": 102.9,
        "tEnd": 148.68
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap01_summarization.jpg",
        "keywords": [
          "Aggregazione Prefissi",
          "Buco nel Sommario",
          "Ping-pong con Default Route",
          "Interfaccia Null0"
        ],
        "tip": "La rotta specifica /24 vince sul sommario /22 per LPM; i pacchetti verso un 'buco' vengono scartati su Null0 senza loop!",
        "sub": "Route Summarization e Null0: le sottoreti valide vincono per LPM, mentre i buchi vanno su Null0 azzerando i loop.",
        "tStart": 148.68,
        "tEnd": 209.0
      }
    ]
  },
  {
    "id": "pod_03_ospf_tcp",
    "badge": "🎓 03 · OSPF & Trasporto TCP",
    "title": "03 — OSPF (5 Pacchetti, 7 Stati, Bit I/M/MS, DR/BDR, Aree) e TCP (Handshake, Reno)",
    "guides": "Guida 03",
    "relatedGuideId": "sum_vn_guida_03",
    "desc": "Ripetizione ordinata su OSPF (LSDB e Dijkstra, i 5 pacchetti, la macchina a 7 stati, i bit I/M/MS, DR/BDR e i 4 tipi di router) e sul trasporto TCP (header, 3-Way Handshake, MSS/MTU, Slow Start e TCP Reno).",
    "audio": "audio/podcast_03.mp3",
    "duration": 237.31,
    "durationLabel": "3:57",
    "scenes": [
      "1. OSPF: 5 Pacchetti & 7 Stati",
      "2. DR/BDR & 4 Router Aree",
      "3. Header TCP & Handshake",
      "4. Flusso vs Congestione Reno"
    ],
    "sceneStarts": [
      0.0,
      61.15,
      127.27,
      187.01
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap01_ospf_fasi.jpg",
        "keywords": [
          "Link-State (LSDB + Dijkstra)",
          "Hello · DBD · LSR · LSU · LSAck",
          "7 Stati (Down -> Full)",
          "Bit I=1, M=1, MS=1 (ExStart)"
        ],
        "tip": "OSPF non usa TCP: garantisce affidabilità tramite LSAck; in ExStart diventa Master il router con Router ID più alto!",
        "sub": "OSPF costruisce un LSDB identico con 5 pacchetti e 7 stati; in ExStart i bit I, M, MS eleggono Master e Slave.",
        "tStart": 0.0,
        "tEnd": 61.15
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_03_t1_ospf_dr_aree.png",
        "keywords": [
          "DR/BDR: O(N²) -> 2(N-2)+1",
          "DROther resta in 2-Way!",
          "Area 0 (Backbone)",
          "IR / BR / ABR / ASBR"
        ],
        "tip": "Limite di OSPF: sceglie sempre lo shortest path ignorando il carico reale sui link -> porta a MPLS-TE e SDN!",
        "sub": "DR/BDR riducono le adiacenze a O(N); tra due DROther ci si ferma a 2-Way. 4 ruoli: IR, BR, ABR, ASBR.",
        "tStart": 61.15,
        "tEnd": 127.27
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap01_tcp_handshake.jpg",
        "keywords": [
          "UDP (8B) vs TCP",
          "Control Bits: 6 -> 8 (+CWR/ECE)",
          "3-Way Handshake",
          "MTU 1500 -> MSS 1460 B"
        ],
        "tip": "FIN chiude ordinatamente in 4 passaggi consegnando i dati residui; RST tronca bruscamente la connessione.",
        "sub": "TCP assicura affidabilità (Seq, ACK, Window, 8 Control Bits) e negozia l'MSS nel 3-Way Handshake. Chiusura FIN vs RST.",
        "tStart": 127.27,
        "tEnd": 187.01
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap01_tcp_congestion.jpg",
        "keywords": [
          "Controllo Flusso (Window)",
          "Controllo Congestione (cwnd)",
          "Slow Start 2^N -> ssthresh",
          "TCP Reno (Dente di Sega)"
        ],
        "tip": "Mai confondere Controllo di Flusso (protegge il buffer del ricevitore) con Controllo di Congestione (protegge la rete)!",
        "sub": "Flow Control usa Window per il ricevitore; Congestion Control regola cwnd (Slow Start esponenziale + Reno a dente di sega).",
        "tStart": 187.01,
        "tEnd": 237.31
      }
    ]
  },
  {
    "id": "pod_04_sicurezza_pki",
    "badge": "🎓 04 · Zero Trust, Crittografia & PKI",
    "title": "04 — CIA, IdP/SSO, Zero Trust, AES/RSA, ap1.0→ap5.0, Hash, CA e Secure Mail",
    "guides": "Guida 04",
    "relatedGuideId": "sum_vn_guida_04",
    "desc": "Ripetizione orale sulla sicurezza: dalla triade CIA al modello Zero Trust senza perimetro, Shared Responsibility, cifratura simmetrica vs RSA, progressione ap1.0->ap5.0->CA e Secure Mail.",
    "audio": "audio/podcast_04.mp3",
    "duration": 208.27,
    "durationLabel": "3:28",
    "scenes": [
      "1. CIA, IdP & Zero Trust",
      "2. Simmetrica vs RSA",
      "3. Escalation ap1.0→ap5.0",
      "4. Hash, CA & Secure Mail"
    ],
    "sceneStarts": [
      0.0,
      62.02,
      113.44,
      163.53
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_04_t0_cia_zerotrust.png",
        "keywords": [
          "Triade CIA",
          "IdP / SSO / Federation",
          "Zero Trust (3 prin. · 6 pil.)",
          "Shared Responsibility & Salt"
        ],
        "tip": "Nel Cloud cade il perimetro ('castello medievale'): in Shared Responsibility dati e identità restano sempre del cliente!",
        "sub": "CIA, Identity Provider (SSO e federazione come eduroam), Zero Trust sui 6 pilastri, Shared Responsibility e Salt.",
        "tStart": 0.0,
        "tEnd": 62.02
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_04_t1_simm_rsa.png",
        "keywords": [
          "DES 56b/16r · 3DES",
          "AES 128/192/256 bit",
          "RSA: n=pq, ed≡1 mod φ(n)",
          "Fattorizzazione di n"
        ],
        "tip": "Simmetrica = velocissima ma problema scambio chiave; Asimmetrica (RSA) = lenta ma elimina il segreto condiviso.",
        "sub": "Simmetrica (DES, 3DES, AES) con chiave unica condivisa vs Asimmetrica (RSA) con chiave pubblica e privata.",
        "tStart": 62.02,
        "tEnd": 113.44
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_04_t2_ap1_ap5_mitm.png",
        "keywords": [
          "ap1/ap2: Spoofing & IP",
          "ap3: Replay Attack",
          "ap4: Nonce simmetrico",
          "ap5: Nonce RSA -> MITM!"
        ],
        "tip": "La progressione ap1.0 -> ap5.0 spiega esattamente quale attacco motiva l'introduzione di Nonce e poi delle CA.",
        "sub": "Progressione ap1.0 -> ap5.0: spoofing -> IP spoofing -> replay -> Nonce simmetrico -> Nonce RSA (esposto a MITM).",
        "tStart": 113.44,
        "tEnd": 163.53
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap02_secure_mail.jpg",
        "keywords": [
          "Hash: MD5 128b / SHA-1 160b",
          "Firma Digitale K_A^-(H(m))",
          "Certification Authority (CA)",
          "Secure Mail: Ks + Firma"
        ],
        "tip": "Nella Secure Mail completa si cifra messaggio+firma con chiave simmetrica di sessione Ks, e si cifra solo Ks con la pubblica del destinatario!",
        "sub": "La CA lega identità e chiave pubblica; Hash + firma danno non ripudio; Secure Mail combina Ks veloce e RSA.",
        "tStart": 163.53,
        "tEnd": 208.27
      }
    ]
  },
  {
    "id": "pod_05_acl_aaa",
    "badge": "🎓 05 · ACL & Framework AAA / RADIUS",
    "title": "05 — ACL (Basic/Advanced/L2, First-Match, Step 5, config/auto) e AAA/RADIUS",
    "guides": "Guida 05",
    "relatedGuideId": "sum_vn_guida_05",
    "desc": "Ripetizione orale su controllo accessi e filtraggio pacchetti: le 3 fasce ACL (2000/3000/4000), regola First-Match, step=5, modalità config/auto, wildcard speciali, AAA (Accounting solo remoto) e RADIUS.",
    "audio": "audio/podcast_05.mp3",
    "duration": 178.26,
    "durationLabel": "2:58",
    "scenes": [
      "1. Tipi di ACL (2000–4000)",
      "2. First-Match, Step 5 & Wildcard",
      "3. Le 3 'A' di AAA",
      "4. RADIUS & Comandi CLI"
    ],
    "sceneStarts": [
      0.0,
      37.72,
      100.21,
      146.07
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap02_acl.jpg",
        "keywords": [
          "Basic ACL (2000–2999)",
          "Advanced ACL (3000–3999)",
          "Layer 2 ACL (4000–4999)",
          "permit / deny"
        ],
        "tip": "Basic guarda solo l'IP sorgente; Advanced guarda IP src/dst, protocollo e porte L4; L2 filtra MAC ed EtherType!",
        "sub": "ACL: Basic (2000–2999, solo IP sorgente), Advanced (3000–3999, IP/proto/porte L4) e Layer 2 (4000–4999, MAC).",
        "tStart": 0.0,
        "tEnd": 37.72
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_05_t1_acl_eval_wildcard.png",
        "keywords": [
          "First-Match (ordine critico)",
          "Step = 5 (5, 10, 15...)",
          "config vs auto (specificità)",
          "Wildcard 0.0.0.0 / .255 / 0.0.0.1"
        ],
        "tip": "Usa `display acl all` per verificare le regole attive e quanti pacchetti hanno fatto match!",
        "sub": "First-Match esegue la prima regola valida; step=5 permette inserimenti; config vs auto; Wildcard 0.0.0.1 per IP pari/dispari.",
        "tStart": 37.72,
        "tEnd": 100.21
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_05_t2_aaa_pillars.png",
        "keywords": [
          "Authentication (Chi sei?)",
          "Authorization (Privilegi 0–15)",
          "Accounting (Cosa hai fatto?)",
          "Accounting SOLO Remoto!"
        ],
        "tip": "Dettaglio cruciale d'esame: l'Accounting funziona ESCLUSIVAMENTE in modalità remota su un server AAA!",
        "sub": "AAA: Authentication (none/local/remote), Authorization (privilegi) e Accounting (auditing, SOLO su server remoto!).",
        "tStart": 100.21,
        "tEnd": 146.07
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap02_aaa_radius.jpg",
        "keywords": [
          "NAS <-> AAA Server",
          "RADIUS (UDP)",
          "Auth + Authz insieme!",
          "display aaa offline-record"
        ],
        "tip": "RADIUS unifica Authentication e Authorization nello stesso scambio; `display aaa offline-record` aiuta il debug.",
        "sub": "RADIUS dialoga tra NAS e AAA Server unificando Authentication e Authorization; verifica con display aaa offline-record.",
        "tStart": 146.07,
        "tEnd": 178.26
      }
    ]
  },
  {
    "id": "pod_06_vlan",
    "badge": "🎓 06 · VLAN 802.1Q & Inter-VLAN",
    "title": "06 — Junk Traffic, Tag 802.1Q (12b), PVID, Access/Trunk/Hybrid e L3 Switch",
    "guides": "Guida 06",
    "relatedGuideId": "sum_vn_guida_06",
    "desc": "Ripetizione orale sulle VLAN: separazione dei domini di broadcast, header IEEE 802.1Q a 12 bit (4094 VLAN), PVID, assegnazione porta vs utenti mobili, porte Access/Trunk/Hybrid e Inter-VLAN Routing.",
    "audio": "audio/podcast_06.mp3",
    "duration": 149.84,
    "durationLabel": "2:29",
    "scenes": [
      "1. Junk Traffic & 802.1Q",
      "2. PVID & Assegnazione",
      "3. Access, Trunk & Hybrid",
      "4. Inter-VLAN Routing"
    ],
    "sceneStarts": [
      0.0,
      41.44,
      72.77,
      114.45
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap03_vlan_8021q.jpg",
        "keywords": [
          "Junk Traffic (Broadcast)",
          "IEEE 802.1Q (4 B, 0x8100)",
          "VID 12 bit = 4096 (4094)",
          "PVID (frame untagged)"
        ],
        "tip": "I PC mandano frame senza tag (untagged): lo switch applica loro il PVID configurato sulla porta d'ingresso!",
        "sub": "Le VLAN spezzano il dominio di broadcast eliminando il junk traffic: tag 802.1Q da 4 byte con 4094 VLAN usabili.",
        "tStart": 0.0,
        "tEnd": 41.44
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_06_t1_pvid_assign.png",
        "keywords": [
          "PVID in ingresso",
          "Interface-based (statica)",
          "MAC-based (utenti mobili)",
          "Subnet / Policy-based"
        ],
        "tip": "Con assegnazione per utenti mobili (MAC/IP) la VLAN segue il laptop anche se cambia presa fisica di rete!",
        "sub": "PVID etichetta i frame untagged in ingresso; assegnazione per porta fissa vs MAC/Subnet per utenti mobili.",
        "tStart": 41.44,
        "tEnd": 72.77
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap03_vlan_porte.jpg",
        "keywords": [
          "Access (1 VLAN, untagged)",
          "Trunk (più VLAN tagged)",
          "Trunk ≠ Eth-Trunk (LAG)!",
          "Hybrid (tagged/untagged selettivo)"
        ],
        "tip": "Trunk toglie il tag solo per una VLAN (PVID); Hybrid sceglie VLAN per VLAN se uscire tagged o untagged!",
        "sub": "Porte Access (verso PC), Trunk (tra switch, ≠ da Eth-Trunk!) e Hybrid (controllo tagged/untagged per ogni VLAN).",
        "tStart": 72.77,
        "tEnd": 114.45
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap03_intervlan.jpg",
        "keywords": [
          "Router-on-a-Stick (.10/.20)",
          "Layer 3 Switch (VLANIF)",
          "Stesso MAC condivisibile",
          "Ponte verso VXLAN (4094)"
        ],
        "tip": "Il Layer 3 Switch instrada in hardware molto più velocemente del router esterno, e le sue VLANIF condividono lo stesso MAC!",
        "sub": "Inter-VLAN con Router (sub-interfacce .10/.20) oppure Layer 3 Switch (VLANIF in hardware); limite 4094 -> VXLAN.",
        "tStart": 114.45,
        "tEnd": 149.84
      }
    ]
  },
  {
    "id": "pod_07_docker",
    "badge": "🎓 07 · Virtualizzazione & Docker",
    "title": "07 — VMM/ISA, Tipo 1 vs 2, 3 Generazioni, Namespaces/cgroups, Cyclictest e Docker",
    "guides": "Guida 07",
    "relatedGuideId": "sum_vn_guida_07",
    "desc": "Ripetizione orale sulla virtualizzazione dei sistemi: VMM (Dispatcher, Allocator, Interpreter), Hypervisor Tipo 1 vs Tipo 2, le 3 generazioni fino a VT-x/AMD-V, Container (Cyclictest <25µs vs 9000µs), Dockerfile e Compose.",
    "audio": "audio/podcast_07.mp3",
    "duration": 193.59,
    "durationLabel": "3:13",
    "scenes": [
      "1. VMM & Tipo 1 vs 2",
      "2. Le 3 Generazioni x86",
      "3. Container & Cyclictest",
      "4. Docker, Dockerfile & Compose"
    ],
    "sceneStarts": [
      0.0,
      45.77,
      92.01,
      143.84
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap04_virtualizzazione.jpg",
        "keywords": [
          "VMM / Hypervisor",
          "Dispatcher / Allocator / Interpreter",
          "Tipo 1 (Bare-Metal)",
          "Tipo 2 (Hosted)"
        ],
        "tip": "Dispatcher cattura le trap delle istruzioni privilegiate, Allocator assegna risorse, Interpreter le emula in sicurezza.",
        "sub": "Il VMM media l'ISA privilegiata tramite Dispatcher, Allocator e Interpreter; Hypervisor Tipo 1 (ferro) vs Tipo 2 (Host OS).",
        "tStart": 0.0,
        "tEnd": 45.77
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_07_t1_3gen_virt.png",
        "keywords": [
          "1ª Gen: Full (QEMU)",
          "2ª Gen: Paravirtualizzazione",
          "3ª Gen: HW-Assisted (VT-x/AMD-V)",
          "Guest intatto + alte prestazioni"
        ],
        "tip": "Le 3 generazioni risolvono il costo della Binary Translation fino al supporto nativo integrato nelle CPU moderne!",
        "sub": "3 generazioni: Full Virtualization via SW (QEMU) -> Paravirtualizzazione (OS modificato) -> HW-Assisted (VT-x/AMD-V).",
        "tStart": 45.77,
        "tEnd": 92.01
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap04_containers.jpg",
        "keywords": [
          "Kernel Condiviso",
          "namespaces (visibilità)",
          "cgroups (limiti risorse)",
          "Cyclictest <25µs vs 9000µs"
        ],
        "tip": "Cita sempre il benchmark IBM Cyclictest: Container < 25 µs vs VM KVM fino a 9000 µs!",
        "sub": "I Container condividono il kernel Linux tramite namespaces e cgroups; latenza Cyclictest < 25 µs contro 9000 µs delle VM.",
        "tStart": 92.01,
        "tEnd": 143.84
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap04_docker_compose.jpg",
        "keywords": [
          "Matrix from Hell",
          "Client-Server REST",
          "Immagini / Container / Volumi",
          "Dockerfile -> Compose -> K8s"
        ],
        "tip": "Compose orchestra un'app multi-container su 1 host via YAML; su tanti server entrano Swarm o Kubernetes!",
        "sub": "Docker risolve la Matrice Infernale: architettura Client-Server, Dockerfile, Volumi per persistenza e Docker Compose YAML.",
        "tStart": 143.84,
        "tEnd": 193.59
      }
    ]
  },
  {
    "id": "pod_08_vxlan",
    "badge": "🎓 08 · VXLAN & Data Center",
    "title": "08 — Limiti VLAN, Overlay/Underlay, VNI 24b, Pacchetto 50B, BUM, EVPN e Gateway",
    "guides": "Guida 08",
    "relatedGuideId": "sum_vn_guida_08",
    "desc": "Ripetizione orale su Data Center e VXLAN RFC 7348: i 3 limiti delle VLAN classiche, modello Underlay IP / Overlay L2, VNI 24 bit, VTEP, pacchetto MAC-in-UDP (4789, 50B), traffico BUM, BGP EVPN e Gateway sui Leaf.",
    "audio": "audio/podcast_08.mp3",
    "duration": 195.73,
    "durationLabel": "3:15",
    "scenes": [
      "1. 3 Limiti VLAN & DC",
      "2. Overlay, VNI 24b & VTEP",
      "3. Pacchetto 50B & BUM",
      "4. BGP EVPN & Leaf GW"
    ],
    "sceneStarts": [
      0.0,
      52.04,
      99.47,
      151.87
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_08_t0_vlan_crisis.png",
        "keywords": [
          "Limite 4094 VLAN",
          "Esplosione tabelle MAC",
          "Live Migration / vMotion",
          "CSS / iStack & Energia"
        ],
        "tip": "Live Migration permette di spostare VM accese per manutenzione o consolidamento energetico senza cambiargli IP/MAC!",
        "sub": "Nei Data Center 4094 VLAN non bastano, le tabelle MAC saturano e la Live Migration esige domini L2 estesi su rete L3.",
        "tStart": 0.0,
        "tEnd": 52.04
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "Underlay L3 (Spine-Leaf)",
          "Overlay L2 (VXLAN)",
          "VNI 24 bit (16 milioni)",
          "VTEP / NVE"
        ],
        "tip": "Gli switch Spine dell'Underlay vedono solo pacchetti IP/UDP con ECMP attivo su tutti i link!",
        "sub": "Modello Overlay su Underlay: rete fisica IP L3 (Spine-Leaf) sotto, 16 milioni di reti virtuali L2 (VNI 24 bit) sopra.",
        "tStart": 52.04,
        "tEnd": 99.47
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap05_vxlan_pacchetto.jpg",
        "keywords": [
          "MAC-in-UDP (50B / 54B)",
          "UDP Dest. 4789",
          "UDP Src random (ECMP!)",
          "3 Modalità BUM"
        ],
        "tip": "Ricorda 50 B di overhead (MTU >= 1550 B) e UDP Source Port calcolata via hash del flusso per abilitare ECMP!",
        "sub": "Incapsulamento MAC-in-UDP: Dst 4789, Src Port hash per ECMP, overhead 50 Byte; 3 modalità per traffico BUM.",
        "tStart": 99.47,
        "tEnd": 151.87
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_08_t3_evpn_gw.png",
        "keywords": [
          "BGP EVPN (Control Plane)",
          "ARP Suppression",
          "Gateway Centralizzato (Spine)",
          "Gateway Distribuito (Leaf)"
        ],
        "tip": "Gateway Distribuito sui Leaf elimina l'hairpinning sugli Spine facendo routing L3 inter-VNI subito al primo salto!",
        "sub": "BGP EVPN sposta l'apprendimento nel Control Plane (ARP Suppression); Gateway L3 Distribuito sui Leaf batte il Centralizzato.",
        "tStart": 151.87,
        "tEnd": 195.73
      }
    ]
  },
  {
    "id": "pod_09_mpls",
    "badge": "🎓 09 · MPLS, LDP, PHP, TTL & QoS",
    "title": "09 — MPLS (Shim 32b, PHP Label 3, LDP, FIB/ILM/NHLFE, TTL, Sicurezza e QoS)",
    "guides": "Guida 09",
    "relatedGuideId": "sum_vn_guida_09",
    "desc": "Ripetizione orale completa su MPLS: sintesi tra IP e ATM, perché oggi serve per VPN/TE/QoS, PUSH/SWAP/POP, Shim 32b, PHP Label 3, LDP, tabelle FEC/ILM/NHLFE, TTL Uniform/Pipe, Keychain/GTSM e QoS.",
    "audio": "audio/podcast_09.mp3",
    "duration": 223.78,
    "durationLabel": "3:43",
    "scenes": [
      "1. Perché MPLS & PUSH/SWAP/POP",
      "2. Shim 32b & Label 3 (PHP)",
      "3. LDP & FEC/ILM/NHLFE",
      "4. TTL, Sicurezza & QoS"
    ],
    "sceneStarts": [
      0.0,
      55.73,
      108.13,
      162.5
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap06_mpls_shim_pos.jpg",
        "keywords": [
          "IP vs ATM -> MPLS",
          "Oggi: VPN, TE & QoS!",
          "LER (PUSH/POP) vs LSR (SWAP)",
          "Control vs Forwarding Plane"
        ],
        "tip": "Oggi gli ASIC rendono velocissimo anche il routing IP puro: MPLS resta centrale per VPN, Traffic Engineering e QoS!",
        "sub": "MPLS ispeziona IP solo ai bordi (LER: PUSH/POP) e commuta etichette fisse nel core (LSR: SWAP); oggi usato per VPN, TE e QoS.",
        "tStart": 0.0,
        "tEnd": 55.73
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/vn/cap06_mpls_header_32bit.jpg",
        "keywords": [
          "Shim 32b: 20 + 3 + 1 + 8",
          "Label 0/2 Explicit Null",
          "Label 3 = Implicit Null (PHP!)",
          "16–1023 Static · ≥1024 Dynamic"
        ],
        "tip": "Label 3 attiva il Penultimate Hop Popping: toglie l'etichetta al penultimo salto risparmiando una doppia lookup all'Egress!",
        "sub": "Shim Header 32 bit (Label 20, EXP 3, S 1, TTL 8); Label 3 abilita PHP al penultimo hop; ≥1024 dinamiche.",
        "tStart": 55.73,
        "tEnd": 108.13
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap06_mpls_ldp_setup.jpg",
        "keywords": [
          "LDP: UDP 224.0.0.2 -> TCP",
          "Downstream -> Upstream",
          "DU · Ordered · Liberal",
          "FEC / ILM / NHLFE / Tunnel ID"
        ],
        "tip": "Il Tunnel ID punta all'interfaccia di Loopback così se cade una scheda fisica il tunnel non crolla!",
        "sub": "LDP scopre i vicini via UDP 224.0.0.2, apre TCP e propaga da valle a monte; FEC all'Ingress, ILM in transito, NHLFE.",
        "tStart": 108.13,
        "tEnd": 162.5
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap06_mpls_6pe.jpg",
        "keywords": [
          "TTL Uniform vs Pipe",
          "TTL=0 -> avanti all'Egress!",
          "Keychain & GTSM (no MD5)",
          "QoS: E-LSP vs L-LSP · Short Pipe"
        ],
        "tip": "In QoS Short Pipe interviene il PHP e l'Egress decide la coda direttamente dal DSCP IP originale; in Pipe guarda ancora EXP!",
        "sub": "TTL Uniform vs Pipe (+ trucco TTL=0); sicurezza LDP (Keychain + GTSM); QoS E-LSP/L-LSP e Tunnel Modes.",
        "tStart": 162.5,
        "tEnd": 223.78
      }
    ]
  },
  {
    "id": "pod_10_sdn_nfv",
    "badge": "🎓 10 · SDN, OpenFlow, NFV & Lab Ryu",
    "title": "10 — SDN/OpenFlow (Pipeline, Failover), NFV ETSI MANO, SD-WAN e Lab Mininet/Ryu",
    "guides": "Guida 10",
    "relatedGuideId": "sum_vn_guida_10",
    "desc": "Ripetizione orale su SDN (ossificazione, NBI REST / SBI OpenFlow, pipeline multi-tabella, Protection vs Restoration), NFV ETSI MANO (VIM OpenStack), SD-WAN e laboratorio Mininet/Ryu (prova.py).",
    "audio": "audio/podcast_10.mp3",
    "duration": 197.65,
    "durationLabel": "3:17",
    "scenes": [
      "1. SDN & 3 Astrazioni",
      "2. OpenFlow & Failover",
      "3. NFV MANO & SD-WAN",
      "4. Lab Mininet & Ryu"
    ],
    "sceneStarts": [
      0.0,
      50.31,
      104.35,
      160.05
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_10_t0_sdn_arch.png",
        "keywords": [
          "Ossificazione della rete",
          "Control vs Data Plane",
          "NBI (REST) / SBI (OpenFlow)",
          "3 Livelli di Astrazione"
        ],
        "tip": "SDN separa il cervello (Controller centralizzato) dai muscoli (switch che inoltrano); NBI = REST, SBI = OpenFlow!",
        "sub": "SDN supera congestione, O&M manuale e ossificazione estraendo il Control Plane su un Controller con interfacce NBI e SBI.",
        "tStart": 0.0,
        "tEnd": 50.31
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "Canale SSL :6633 / :6653",
          "Flow / Group / Meter Tables",
          "Packet-In -> Packet-Out/Flow-Mod",
          "Protection (ff) vs Restoration"
        ],
        "tip": "Protection (Group Table Fast-Failover) commuta in locale istantaneamente; Restoration chiama il Controller con ritardo!",
        "sub": "OpenFlow (:6633/:6653): pipeline solo avanti (goto-table), modalità reattiva/proattiva e Failover Protection vs Restoration.",
        "tStart": 50.31,
        "tEnd": 104.35
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap07_nfv_mano.jpg",
        "keywords": [
          "NFV: 4 Vantaggi & 4 Pilastri",
          "NFVI (COTS + Virt)",
          "VNF (funzioni software)",
          "MANO: NFVO / VNFM / VIM"
        ],
        "tip": "SDN e NFV sono complementari ma indipendenti; nello standard ETSI MANO il VIM è tipicamente OpenStack!",
        "sub": "NFV trasforma hardware dedicato in software VNF su server x86 standard; ETSI MANO coordina NFVO, VNFM e VIM (OpenStack).",
        "tStart": 104.35,
        "tEnd": 160.05
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_10_t3_lab_ryu.png",
        "keywords": [
          "Dual-VM Mininet + Ryu",
          "Postman REST (add/delete_strict)",
          "simple_switch_13",
          "prova.py: L3 vs ARP!"
        ],
        "tip": "In prova.py le regole su IP (L3) non catturano i pacchetti ARP (L2) -> vanno gestiti esplicitamente per far comunicare gli host!",
        "sub": "Lab Mininet + Ryu: controllo REST con Postman (add/delete_strict), simple_switch_13 e trappola ARP di prova.py.",
        "tStart": 160.05,
        "tEnd": 197.65
      }
    ]
  },
  {
    "id": "pod_11_segment_routing",
    "badge": "🎓 11 · Segment Routing (SR-MPLS & SRv6)",
    "title": "11 — SR-MPLS (SRGB, Prefix/Node/Adj SID, BGP-LS/PCEP) e SRv6 (SRH, No POP, End/End.X)",
    "guides": "Guida 11",
    "relatedGuideId": "sum_vn_guida_11",
    "desc": "Ripetizione orale su Segment Routing: superamento di LDP e RSVP-TE ('SDN incrementale'), vocabolario SRGB e SID, 3 modalità SR-MPLS, controller BGP-LS/PCEP, SRv6 con SRH e perché NON si fa mai POP in transito.",
    "audio": "audio/podcast_11.mp3",
    "duration": 195.46,
    "durationLabel": "3:15",
    "scenes": [
      "1. Perché SR & SRGB",
      "2. 3 Modi SR-MPLS & SDN",
      "3. SRv6 & SRH (No POP!)",
      "4. Locator:Function:Args"
    ],
    "sceneStarts": [
      0.0,
      54.92,
      103.92,
      155.18
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_11_t0_sr_srgb.png",
        "keywords": [
          "Limiti LDP & RSVP-TE",
          "SDN Incrementale",
          "Label = SRGB_base + SID",
          "Prefix / Node / Adj SID"
        ],
        "tip": "Due nodi con SRGB diversi (es. [2000-2999] e [3000-3999]) collaborano tranquillamente: ciascuno somma la propria base!",
        "sub": "Segment Routing elimina gli stati per-tunnel dai nodi centrali inserendo tutta la lista SID alla sorgente; Label = SRGB_base + SID.",
        "tStart": 0.0,
        "tEnd": 54.92
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/vn/cap08_sr_mpls_strict.jpg",
        "keywords": [
          "SR-BE (Best Effort)",
          "SR-TE Strict (Adj-SID)",
          "SR-TE Loose (Misto)",
          "BGP-LS + PCEP + NETCONF"
        ],
        "tip": "Nel controllo SR-TE il Controller legge la topologia via BGP-LS e istruisce via PCEP/NETCONF SOLO il nodo sorgente!",
        "sub": "SR-MPLS offre 3 modalità (BE, Strict con Adj-SID, Loose misto); Controller raccoglie con BGP-LS e programma l'ingresso via PCEP.",
        "tStart": 54.92,
        "tEnd": 103.92
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap08_ipv6_ext_headers.jpg",
        "keywords": [
          "SRv6 (IPv6 nativo)",
          "SRH (Routing Type = 4)",
          "Segments Left (NO POP!)",
          "Next Header (4/41/58)"
        ],
        "tip": "Domanda classica: in SRv6 NON si fa mai POP in transito (solo decremento Segments Left) -> velocità HW + tracciamento ritorno!",
        "sub": "SRv6 usa IPv6 nativo e l'Extension Header SRH (Type 4): in transito non si fa mai POP ma si decrementa Segments Left.",
        "tStart": 103.92,
        "tEnd": 155.18
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap08_srv6_sid_struct.jpg",
        "keywords": [
          "SID 128b: Locator : Function : Args",
          "End (≡ Node SID -> FIB)",
          "End.X (≡ Adj SID -> link)",
          "Network Programming"
        ],
        "tip": "`End` equivale al Node SID (fa lookup in FIB); `End.X` equivale all'Adjacency SID (inoltra direttamente su un link)!",
        "sub": "Nel SID SRv6 a 128 bit (Locator : Function : Arguments) il routing diventa programmazione: istruzioni End ed End.X.",
        "tStart": 155.18,
        "tEnd": 195.46
      }
    ]
  },
  {
    "id": "pod_12_cloud_edge",
    "badge": "🎓 12 · Cloud, AWS/Azure & Edge",
    "title": "12 — Multi-Tenancy, Quando NON Conviene, SaaS/PaaS/IaaS, Serverless, AWS & Edge/Fog/MEC",
    "guides": "Guida 12",
    "relatedGuideId": "sum_vn_guida_12",
    "desc": "Ripetizione orale su Cloud Computing: caratteristiche, vantaggi e quando non conviene, modelli SaaS/PaaS/IaaS, Serverless (~20ms), deployment (cloud bursting), sicurezza snapshot, AWS EC2/S3 ed Edge ⊂ Fog.",
    "audio": "audio/podcast_12.mp3",
    "duration": 201.59,
    "durationLabel": "3:21",
    "scenes": [
      "1. Vantaggi & Quando NON conviene",
      "2. SaaS/PaaS/IaaS & Serverless",
      "3. Deployment & Sicurezza Snapshot",
      "4. AWS EC2/S3 & Edge/Fog/MEC"
    ],
    "sceneStarts": [
      0.0,
      49.94,
      101.32,
      158.88
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_12_t0_cloud_pros_cons.png",
        "keywords": [
          "Multi-Tenancy & Pay-per-Use",
          "Scalabilità & Disaster Recovery",
          "Quando NON conviene!",
          "Carico fisso H24 & Lock-in"
        ],
        "tip": "Un carico piatto al 100% H24 o app monolitiche non elastiche costano spesso meno on-premise (auto comprata vs noleggio)!",
        "sub": "Cloud multi-tenant e pay-per-use: 4 vantaggi chiave, ma sconsigliato su carico fisso H24, app monolitiche o vincoli privacy.",
        "tStart": 0.0,
        "tEnd": 49.94
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_12_t1_iaas_paas_saas.png",
        "keywords": [
          "IaaS / PaaS / SaaS",
          "Serverless (~20 ms)",
          "Pubblico / Privato / Community",
          "Ibrido (Cloud Bursting)"
        ],
        "tip": "Serverless usa micro-VM accese on-demand (~20 ms): ottimo per videosorveglianza, inadatto per la guida autonoma!",
        "sub": "SaaS, PaaS e IaaS; Serverless (~20 ms avvio); 4 modelli di deployment incluso Ibrido con cloud bursting.",
        "tStart": 49.94,
        "tEnd": 101.32
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_12_t2_aws_security.png",
        "keywords": [
          "Snapshot: 'virus preistoria'!",
          "Spear Phishing & CVE",
          "AWS Instance / EBS / S3",
          "Security Group 3 livelli"
        ],
        "tip": "Storage AWS: Instance = effimero; EBS = Block Storage montabile (DB); S3 = Object Storage HTTP/REST (file+metadati)!",
        "sub": "Rischio sicurezza negli snapshot VM ('virus preistorici'); in AWS EC2 distingui Instance, EBS (block) ed S3 (object).",
        "tStart": 101.32,
        "tEnd": 158.88
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "Edge Computing (latenza)",
          "Fog Computing (nodi eterogenei)",
          "MEC (stazioni radio 5G)",
          "Gerarchia: Edge (MEC) ⊂ Fog!"
        ],
        "tip": "Regola precisa del prof: l'Edge (e il MEC) è ricompreso nel Fog Computing, ma non vale il viceversa! + Cloudlet su WLAN.",
        "sub": "Edge Computing abbatte latenza e banda spostando calcolo vicino agli utenti; gerarchia esatta: Edge (MEC) ⊂ Fog + Cloudlet.",
        "tStart": 158.88,
        "tEnd": 201.59
      }
    ]
  },
  {
    "id": "pod_13_openstack_core",
    "badge": "🎓 13 · OpenStack Core & Keystone",
    "title": "13 — OpenStack: RabbitMQ, Lab CirrOS, Keystone Fernet, Glance, Nova, Neutron & Swift",
    "guides": "Guida 13",
    "relatedGuideId": "sum_vn_guida_13",
    "desc": "Ripetizione orale completa su OpenStack Core: REST fuori / RabbitMQ dentro, NTP e overcommit RAM 1:1, Lab CirrOS, Keystone 6 servizi & token UUID->PKI->Fernet, Glance, Nova Filtering/Weighting, Neutron ML2/Floating IP e Swift.",
    "audio": "audio/podcast_13.mp3",
    "duration": 222.96,
    "durationLabel": "3:42",
    "scenes": [
      "1. Nodi, RabbitMQ & Lab 1",
      "2. Keystone & Token Fernet",
      "3. Glance & Nova Scheduler",
      "4. Neutron, Cinder & Swift"
    ],
    "sceneStarts": [
      0.0,
      53.75,
      113.45,
      166.23
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/vn/cap10_openstack_arch.jpg",
        "keywords": [
          "REST fuori · AMQP (RabbitMQ) dentro",
          "Controller (13GB) + Compute",
          "Management / Provider / Self-Service",
          "Overcommit CPU 16:1 · RAM 1:1"
        ],
        "tip": "NTP sincronizza tutti i nodi! Nel Lab 1 CirrOS si imposta Create New Volume = No perché il nodo block1 (Cinder) è spento!",
        "sub": "OpenStack usa REST all'esterno e RabbitMQ all'interno; 2 nodi, 3 reti, NTP obbligatorio e mai overbooking sulla RAM (1:1).",
        "tStart": 0.0,
        "tEnd": 53.75
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_13_t1_keystone_tokens.png",
        "keywords": [
          "6 Sotto-servizi Keystone",
          "UUID (16B, DB bottleneck)",
          "PKI (>1600B, catalogo)",
          "Fernet (<250B, MessagePack/AES)"
        ],
        "tip": "Chiavi Fernet in /etc/keystone/fernet-keys: Primary (cifra nuovi), Staged (pronta), Secondary (valida vecchi)!",
        "sub": "Keystone (6 sotto-servizi) ed evoluzione dei token: da UUID (DB pesante) a PKI (>1600B) fino a Fernet (<250B, no DB).",
        "tStart": 53.75,
        "tEnd": 113.45
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/vn/cap10_nova_arch.jpg",
        "keywords": [
          "Glance (Bare / QCOW2)",
          "Nova Conductor & Placement",
          "Filtering -> Weighting (RAM)",
          "Cells ad albero"
        ],
        "tip": "Nova Conductor scherma il DB del Controller dai nodi Compute; lo Scheduler esegue prima Filtering e poi Weighting!",
        "sub": "Glance fornisce immagini (active, 4 visibilità); Nova divide Controller e Compute con Conductor, Placement e Scheduler.",
        "tStart": 113.45,
        "tEnd": 166.23
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/vn/cap10_neutron_arch.jpg",
        "keywords": [
          "Neutron ML2 (Type + Mech)",
          "Network -> Subnet -> Port",
          "Floating IP (sul router!)",
          "Cinder vs Swift (CAP + Ring)"
        ],
        "tip": "Il Floating IP sta nel router virtuale di Neutron (ignoto alla VM!); Swift applica CAP AP con Auditor, Updater e Replicator.",
        "sub": "Neutron usa plugin ML2 (Type + Mechanism) e Floating IP nel router virtuale; Storage: Effimero, Cinder (blocchi) e Swift (AP).",
        "tStart": 166.23,
        "tEnd": 222.96
      }
    ]
  },
  {
    "id": "pod_14_heat",
    "badge": "🎓 14 · Telemetria & Heat Auto-Scaling",
    "title": "14 — Ceilometer, Gnocchi (pre-aggregazione), Aodh, Template HOT e Lab Auto-Scaling",
    "guides": "Guida 14",
    "relatedGuideId": "sum_vn_guida_14",
    "desc": "Ripetizione orale su telemetria e orchestrazione OpenStack: Ceilometer->Gnocchi (pre-aggregazione)->Aodh (3 stati), template HOT, i 3 YAML del Lab Auto-Scaling, isteresi 60%/15% e delega trust+http.",
    "audio": "audio/podcast_14.mp3",
    "duration": 194.84,
    "durationLabel": "3:14",
    "scenes": [
      "1. Ceilometer, Gnocchi & Aodh",
      "2. Struttura Template HOT",
      "3. Lab a 3 File & Isteresi",
      "4. Trust+HTTP & Stress Test"
    ],
    "sceneStarts": [
      0.0,
      46.84,
      90.4,
      147.68
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_14_t0_telemetry.png",
        "keywords": [
          "Ceilometer (3 Agenti)",
          "Gnocchi (Pre-aggregazione!)",
          "Aodh (ok / alarm / insuff. data)",
          "Granularity 300s"
        ],
        "tip": "Gnocchi pre-aggrega le serie prima di scrivere su disco; `insufficient data` persistente indica un servizio fermo nella catena!",
        "sub": "Ceilometer raccoglie statistiche via RabbitMQ, Gnocchi le pre-aggrega su disco e Aodh valuta gli allarmi (ok, alarm, insufficient data).",
        "tStart": 0.0,
        "tEnd": 46.84
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_14_t1_hot_yaml.png",
        "keywords": [
          "heat_template_version",
          "resources (obbligatorie!)",
          "parameters (hidden: true)",
          "get_param / get_resource / get_attr"
        ],
        "tip": "In un template HOT sono obbligatorie SOLO 2 sezioni: `heat_template_version` e `resources`!",
        "sub": "I template YAML HOT creano interi Stack: obbligatorie solo version e resources; buona norma usare parameters, constraints e outputs.",
        "tStart": 46.84,
        "tEnd": 90.4
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_14_t2_nested_hysteresis.png",
        "keywords": [
          "env.yaml",
          "basic-server-template.yaml",
          "autoscaling-template.yaml",
          "Isteresi 60%/15% + Cooldown 180s"
        ],
        "tip": "Doppia soglia (deadband 15%–60%) + Cooldown 180s eliminano l'effetto ping-pong attorno a una soglia unica!",
        "sub": "Lab Auto-Scaling diviso in 3 file YAML (Nested Stack) con doppia soglia a isteresi (60% / 15%) e cooldown 180s.",
        "tStart": 90.4,
        "tEnd": 147.68
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_14_t3_trust_live.png",
        "keywords": [
          "metering.server_group",
          "Keystone Trust (trust+http:)",
          "yes > /dev/null & (96% CPU)",
          "1 -> 2 -> 3 -> 1 VM"
        ],
        "tip": "Keystone Trust (trust+http:) fa delegare dal Trustor ad Aodh (Trustee) l'autorizzazione per chiamare Heat anche offline!",
        "sub": "Tag `metering.server_group`, delega Keystone Trust (`trust+http:`) e verifica live con `yes > /dev/null &`.",
        "tStart": 147.68,
        "tEnd": 194.84
      }
    ]
  },
  {
    "id": "pod_15_code_markov",
    "badge": "🎓 15 · Code & Catene di Markov CTMC",
    "title": "15 — Modello Code, WSS, Kendall, Little, Erlang, CTMC, Chapman-Kolmogorov e Matrice Q",
    "guides": "Guida 15",
    "relatedGuideId": "sum_vn_guida_15",
    "desc": "Ripetizione orale sui fondamenti matematici delle prestazioni: classificazione code, tempi di servizio e WSS, Kendall, Legge di Little, Erlang, CTMC, distribuzione esponenziale/geometrica e Generatore Infinitesimale Q.",
    "audio": "audio/podcast_15.mp3",
    "duration": 183.04,
    "durationLabel": "3:03",
    "scenes": [
      "1. Modello Code & WSS",
      "2. Kendall, Little & Erlang",
      "3. Markov & Senza Memoria",
      "4. Generatore Q & πQ=0"
    ],
    "sceneStarts": [
      0.0,
      47.32,
      99.06,
      130.97
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_15_t0_queue_basics.png",
        "keywords": [
          "C = m + L · s = w + x",
          "Attesa vs Perdita Pura",
          "Interarrivi T_i & WSS",
          "Transitorio vs Regime"
        ],
        "tip": "La WSS richiede solo media costante e autocorrelazione dipendente dal lag (meno restrittiva della stazionarietà stretta!).",
        "sub": "Modello a coda (capacità C = m + L, s = w + x), 3 famiglie di sistemi, tempi di interarrivo T_i e ipotesi WSS.",
        "tStart": 0.0,
        "tEnd": 47.32
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_15_t1_kendall_little.png",
        "keywords": [
          "Kendall A/B/m/L/n",
          "Legge di Little (N̄ = λ·T̄)",
          "1 Erlang = 1 server pieno",
          "Stabilità: ρ = λ/(mμ) < 1"
        ],
        "tip": "Little NON fa alcuna ipotesi sulle distribuzioni A(t) e B(t)! Con perdite si usa la frequenza effettiva λ' = λ(1-p).",
        "sub": "Kendall A/B/m/L/n, Legge di Little universale (N = λ·T) e fattore di utilizzazione ρ = λ/(mμ) = 1 - p0 < 1.",
        "tStart": 47.32,
        "tEnd": 99.06
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_15_t2_markov_memoryless.png",
        "keywords": [
          "Stato = traccia del passato",
          "Proprietà di Markov",
          "Esponenziale (CTMC)",
          "Geometrica (DTMC)"
        ],
        "tip": "Le UNICHE due distribuzioni prive di memoria sono l'Esponenziale negativa (tempo continuo) e la Geometrica (tempo discreto)!",
        "sub": "Proprietà di Markov: il futuro dipende solo dallo stato attuale -> uniche leggi senza memoria sono Esponenziale e Geometrica.",
        "tStart": 99.06,
        "tEnd": 130.97
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_15_t3_ck_generator_q.png",
        "keywords": [
          "Chapman-Kolmogorov",
          "Generatore Q (righe somma 0)",
          "Transitorio: e^(At) / Laplace",
          "Regime: π^T Q = 0 & Σπ = 1"
        ],
        "tip": "Perché bisogna aggiungere Σπ_k = 1? Perché le righe di Q sommano a 0, quindi le equazioni πQ = 0 sono linearmente dipendenti!",
        "sub": "Da Chapman-Kolmogorov nasce il Generatore Q: nel transitorio si usa Laplace; a regime π^T Q = 0 più normalizzazione Σπ = 1.",
        "tStart": 130.97,
        "tEnd": 183.04
      }
    ]
  },
  {
    "id": "pod_16_nascitamorte_erlang",
    "badge": "🎓 16 · Nascita-Morte, M/M/1 & Erlang-B",
    "title": "16 — Nascita-Morte, Poisson/Erlang(k), Blocco vs Rifiuto, M/M/1, Multi-Servente e PASTA",
    "guides": "Guida 16",
    "relatedGuideId": "sum_vn_guida_16",
    "desc": "Ripetizione orale completa su Nascita-Morte, Poisson (no regime, media=varianza, Erlang(k)), blocco vs rifiuto (DHCP in aula), M/M/1 vs D/D/1, SLA, M/M/∞, Erlang-C/B, Insensibilità, DHCP/PABX e PASTA.",
    "audio": "audio/podcast_16.mp3",
    "duration": 218.84,
    "durationLabel": "3:38",
    "scenes": [
      "1. Nascita-Morte & Poisson",
      "2. Blocco vs Rifiuto & M/M/1",
      "3. Multi-Servente & Erlang-B",
      "4. DHCP, PABX & PASTA"
    ],
    "sceneStarts": [
      0.0,
      52.01,
      104.13,
      158.79
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides/slide_16_t0_bd_poisson.png",
        "keywords": [
          "Q tridiagonale",
          "λ_{k-1} p_{k-1} = μ_k p_k",
          "Poisson: NO regime!",
          "Media = Varianza = λt · Erlang(k)"
        ],
        "tip": "Domanda trappola su Poisson: NON ammette regime (p_k(t) -> 0)! Nel continuo è l'unico processo con Media = Varianza = λt.",
        "sub": "Nascita-Morte (Q tridiagonale -> flusso su = flusso giù) e processo di Poisson (solo nascite: no regime, Media = Varianza).",
        "tStart": 0.0,
        "tEnd": 52.01
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides/slide_16_t1_mm1_sla.png",
        "keywords": [
          "Blocco vs Rifiuto (DHCP 10 IP)",
          "M/M/1: p_k = (1-ρ)ρ^k",
          "Mismatch vs D/D/1 (Asintoto)",
          "SLA: s(t) & s95 ≈ 3·s̄"
        ],
        "tip": "Con 10 IP e 10 studenti in aula: sistema pieno (P_B > 0) ma NESSUNO può chiedere IP -> P_rifiuto = 0! In M/M/1 s95 è ~3× la media.",
        "sub": "Blocco vs Rifiuto (controesempio DHCP finito), M/M/1 (geometrica e mismatch vs D/D/1) ed esponenziale pura s(t) per gli SLA.",
        "tStart": 52.01,
        "tEnd": 104.13
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides/slide_16_t2_multiserver_erlang.png",
        "keywords": [
          "M/M/∞ -> Poisson (Serverless)",
          "M/M/m -> Erlang-C",
          "M/M/m/m -> Erlang-B ricorsiva",
          "Insensibilità M/G/m/m"
        ],
        "tip": "Erlang-B ricorsiva evita l'overflow dei fattoriali; il Teorema di Insensibilità garantisce stessa B per qualsiasi distribuzione G!",
        "sub": "Multi-servente cambiando μ_k: M/M/∞ (Poisson/Serverless), M/M/m (Erlang-C), M/M/m/m (Erlang-B ricorsiva + Insensibilità).",
        "tStart": 104.13,
        "tEnd": 158.79
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/slides/slide_16_t3_dhcp_pabx_pasta.png",
        "keywords": [
          "DHCP: 500 -> 117 IP (-76,6%)",
          "PABX 28 linee (373 ch/h)",
          "Reti di Code (Jackson)",
          "PASTA: M/M/1 ✓ vs D/D/1 ✖"
        ],
        "tip": "PASTA (con LAA) vale in M/M/1 (~50% vs ~50%) ma fallisce in D/D/1 (50% occupazione temporale ma 0% vista dagli arrivi!).",
        "sub": "Economie di scala DHCP (500->117 IP, η=84,5%) e PABX (28 linee); Reti di Code; Teorema PASTA e controesempio D/D/1.",
        "tStart": 158.79,
        "tEnd": 218.84
      }
    ]
  },
  {
    "id": "pod_17_kubernetes",
    "badge": "🎓 17 · Kubernetes & Auto-Scaling HPA",
    "title": "17 — Kubernetes: Master/Worker, Services/Ingress, Rete No-NAT, Flannel/Calico & Demo k3s",
    "guides": "Guida 17",
    "relatedGuideId": "sum_vn_guida_17",
    "desc": "Ripetizione orale completa su Kubernetes: Control Plane vs Worker (etcd, pause, cloud-controller-manager), Workload, i 5 Service e 3 porte, Ingress+Secret, rete No-NAT a 4 livelli, Flannel vs Calico, PV/PVC, kubeadm e le 2 Demo.",
    "audio": "audio/podcast_17.mp3",
    "duration": 240.0,
    "durationLabel": "4:00",
    "scenes": [
      "1. Master, Worker & Workload",
      "2. 5 Service, 3 Porte & Ingress",
      "3. Rete No-NAT & Flannel/Calico",
      "4. Volumi, kubeadm & 2 Demo"
    ],
    "sceneStarts": [
      0.0,
      63.05,
      121.8,
      181.33
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/k8s/k8s_architecture_control_plane_worker.png",
        "keywords": [
          "Dichiarativo YAML",
          "apiserver & etcd (BACKUP!)",
          "scheduler & controller",
          "kubelet · kube-proxy · pause"
        ],
        "tip": "cloud-controller-manager è assente in lab; i Pod sono effimeri -> aggancio con Label/Selector tramite Deployment, StatefulSet, DaemonSet.",
        "sub": "Control Plane (apiserver, etcd da salvare, scheduler, controller) vs Worker (kubelet, kube-proxy); Pod gestiti da Workload Resources.",
        "tStart": 0.0,
        "tEnd": 63.05
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/k8s/k8s_services_ingress_secret_flow.png",
        "keywords": [
          "ClusterIP · NodePort · LB",
          "ExternalName · Headless",
          "nodePort -> port -> targetPort",
          "Ingress + Controller + Secret Base64"
        ],
        "tip": "Un Ingress YAML da solo NON instrada nulla senza Ingress Controller (NGINX/Traefik), e `kubectl get all` NON lo mostra!",
        "sub": "5 Service (L4) con le 3 porte YAML da distinguere; sopra lavora l'Ingress (L7) + Ingress Controller + Secret in Base64.",
        "tStart": 63.05,
        "tEnd": 121.8
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/k8s/k8s_networking_cni_flannel_calico.png",
        "keywords": [
          "Modello No-NAT (4 livelli)",
          "pause (PID 1) + veth + cbr0",
          "Flannel (VXLAN, no policy)",
          "Calico (BGP BIRD + Default Deny)"
        ],
        "tip": "Calico usa BIRD (usato negli IXP MIX Milano e Namex Roma!) + Felix Default Deny e si integra anche con OpenStack Neutron!",
        "sub": "Rete No-NAT su 4 livelli (localhost, veth/cbr0, CNI, CoreDNS/kube-proxy) e confronto Flannel VXLAN vs Calico BGP/Default Deny.",
        "tStart": 121.8,
        "tEnd": 181.33
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 3,
        "image": "images/k8s/k8s_hpa_k3s_autoscaling_lab.png",
        "keywords": [
          "PV/PVC (espandi sì, riduci no!)",
          "kubeadm (init/join)",
          "Demo 1: Docker Desktop (---)",
          "Demo 2: k3s HPA 30% di 50m + JMeter"
        ],
        "tip": "Demo 2 k3s: 4 RPi 4, Metric Server 15s (≠ Prometheus), 30% di 50m = 15m, JMeter 30.000 req / 0 errori, Cooldown 5 min / 1 min!",
        "sub": "PV/PVC durevoli (non riducibili), bootstrap kubeadm e le 2 Demo live: Docker Desktop (deployment.yaml) e HPA su k3s Edge.",
        "tStart": 181.33,
        "tEnd": 240.0
      }
    ]
  }
];
