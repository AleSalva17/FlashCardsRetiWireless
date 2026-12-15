// Dati dei 9 Episodi Podcast Video a Due Voci (Marco & Giulia) — Virtual Networks (UniPG)
window.VN_PODCAST_EPISODES = [
  {
    "id": "pod_ep01_reti_vlan",
    "badge": "🎙️ Ep. 01 · Reti IP, Routing, OSPF, TCP & VLAN",
    "title": "Episodio 01 — NAT, ICMP/ARP, Routing & Null0, OSPF, TCP e VLAN",
    "guides": "Guide 01, 02, 03 e 06",
    "relatedGuideId": "sum_vn_guida_01",
    "desc": "Marco e Giulia ripassano le fondamenta di rete: come il NAPT salva IPv4, perché la rotta Null0 evita i loop nella summarization, le 7 fasi di OSPF, il dente di sega di TCP Reno e le porte Access/Trunk/Hybrid delle VLAN.",
    "audio": "audio/podcast_ep01.mp3",
    "duration": 261.0,
    "durationLabel": "4:21",
    "scenes": [
      "1. NAT & Subnetting",
      "2. ICMP, ARP & Null0",
      "3. OSPF & TCP Reno",
      "4. VLAN 802.1Q"
    ],
    "sceneStarts": [
      0.0,
      70.3,
      145.37,
      218.3
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "Esaurimento IPv4",
          "NAT Dinamico (1:1)",
          "NAPT / PAT (N:1)",
          "Easy IP"
        ],
        "tip": "Mai confondere NAT Dinamico (1:1 su pool) con NAPT/Easy IP (N:1 grazie alle porte L4!).",
        "sub": "Giulia: Partiamo dalle basi di rete! Sul NAT il prof insiste sempre su una distinzione precisa, vero?",
        "tStart": 0.0,
        "tEnd": 9.89
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap01_napt_porte.jpg",
        "keywords": [
          "NAT Statico 1:1",
          "NAT Dinamico Pool",
          "NAPT Porte 16 bit",
          "NAT Server"
        ],
        "tip": "NAT Server = Port Forwarding per esporre un server interno su Internet.",
        "sub": "Marco: Sì! NAT Statico e Dinamico restano 1 a 1; è il NAPT a salvare davvero IPv4 traducendo anche le porte TCP/UDP.",
        "tStart": 10.13,
        "tEnd": 43.34
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap01_ipv4_vs_ipv6.jpg",
        "keywords": [
          "IPv6 128 bit & Anycast",
          "VLSM / CIDR",
          "Wildcard (0=match)",
          "Rete Piatta"
        ],
        "tip": "IPv6 elimina il broadcast e introduce Anycast; nella Wildcard 0 confronta, 1 ignora.",
        "sub": "Giulia: Chiarissimo! E per subnetting e IPv6, qual è il filo logico da tenere a mente?",
        "tStart": 43.58,
        "tEnd": 70.06
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap01_arp.jpg",
        "keywords": [
          "ICMP 8B (8/0, 3, 11)",
          "Covert Tunnel",
          "ARP Broadcast/Unicast",
          "Gratuitous ARP"
        ],
        "tip": "Per host remoti, ARP cerca sempre il MAC del Default Gateway, mai dell'host remoto!",
        "sub": "Marco: Perfetto! Poi ci sono ICMP (diagnostica L3, ping 8/0, traceroute 11) e ARP (IP->MAC nella LAN).",
        "tStart": 70.3,
        "tEnd": 110.09
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap01_summarization.jpg",
        "keywords": [
          "LPM (prefisso più lungo)",
          "Preference -> Cost",
          "ECMP vs Backup",
          "Rotta Null0"
        ],
        "tip": "Senza Null0, un 'buco' nella summarization rimbalza con la default route creando un loop!",
        "sub": "Giulia: Ok, e nei router come si evita il loop quando facciamo Route Summarization? C'entra Null0, giusto?",
        "tStart": 110.33,
        "tEnd": 145.13
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap01_ospf_fasi.jpg",
        "keywords": [
          "LSDB + Dijkstra",
          "5 Pacchetti OSPF",
          "7 Stati (Down->Full)",
          "DR/BDR: 2(N-2)+1"
        ],
        "tip": "Tra due router DROther l'adiacenza si ferma volontariamente allo stato 2-Way!",
        "sub": "Marco: Esatto! Passando a OSPF: è Link-State, costruisce un LSDB identico e usa 5 pacchetti, 7 stati e DR/BDR.",
        "tStart": 145.37,
        "tEnd": 184.03
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap01_tcp_congestion.jpg",
        "keywords": [
          "3-Way Handshake",
          "MSS 1460 vs MTU 1500",
          "Flow vs Congestion",
          "TCP Reno (Dente di Sega)"
        ],
        "tip": "Flow Control protegge il buffer del ricevitore; Congestion Control protegge la rete!",
        "sub": "Giulia: E su TCP non devo mai confondere controllo di flusso e congestione, giusto? Con Slow Start e Reno a dente di sega.",
        "tStart": 184.27,
        "tEnd": 218.06
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap03_vlan_porte.jpg",
        "keywords": [
          "IEEE 802.1Q (4B, 12 bit)",
          "Max 4094 VLAN",
          "Access / Trunk / Hybrid",
          "Trunk ≠ Eth-Trunk!"
        ],
        "tip": "Il limite di 4094 VLAN è il ponte perfetto per introdurre VXLAN nei Data Center!",
        "sub": "Marco: Chiudiamo con le VLAN: tag 802.1Q a 12 bit (4094 VLAN), porte Access/Trunk/Hybrid e L3 Switch.",
        "tStart": 218.3,
        "tEnd": 261.0
      }
    ]
  },
  {
    "id": "pod_ep02_sicurezza",
    "badge": "🎙️ Ep. 02 · Sicurezza, Zero Trust, PKI, ACL & AAA",
    "title": "Episodio 02 — Zero Trust, Crittografia/RSA, ap1.0→CA, Secure Mail, ACL e AAA",
    "guides": "Guide 04 e 05",
    "relatedGuideId": "sum_vn_guida_04",
    "desc": "Dal tramonto del 'castello medievale' allo Zero Trust, la storia completa dei protocolli ap1.0→ap5.0 che spiega perché servono le CA, la Secure Mail e il controllo accessi con ACL (step 5) e AAA/RADIUS.",
    "audio": "audio/podcast_ep02.mp3",
    "duration": 197.35,
    "durationLabel": "3:17",
    "scenes": [
      "1. Zero Trust & Cloud",
      "2. AES, RSA & ap1→ap5",
      "3. Hash, CA & Secure Mail",
      "4. ACL & AAA/RADIUS"
    ],
    "sceneStarts": [
      0.0,
      50.42,
      107.42,
      139.06
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "Triade CIA",
          "Zero Trust (3 principi)",
          "Shared Responsibility",
          "Defense in Depth"
        ],
        "tip": "Nel Cloud non esiste più il perimetro ('castello medievale'): dati e identità restano sempre al cliente!",
        "sub": "Giulia: Passiamo alla sicurezza! Come collego Zero Trust, Shared Responsibility e Identità in un discorso unico?",
        "tStart": 0.0,
        "tEnd": 12.38
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "Verify Explicitly",
          "Least Privilege",
          "Assume Breach",
          "IdP / SSO / Salt"
        ],
        "tip": "Azure AD aggiunge Risk Detection (viaggi impossibili, IP anonimi) rispetto ad AD DS on-premise.",
        "sub": "Marco: Parti dal crollo del perimetro: oggi gli utenti lavorano ovunque, quindi servono i 3 principi Zero Trust.",
        "tStart": 12.62,
        "tEnd": 50.18
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "DES 56b -> 3DES -> AES",
          "RSA (n=p·q)",
          "ap1.0 -> ap5.0",
          "Nonce & MITM"
        ],
        "tip": "Usa la sequenza ap1.0 -> ap5.0 -> CA come filo narrativo: spiega da sola perché esistono i certificati!",
        "sub": "Giulia: Ok, ora la crittografia! Mi piace un sacco la storia dei protocolli da ap1.0 ad ap5.0, me la ricordi al volo?",
        "tStart": 50.42,
        "tEnd": 73.8
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 1,
        "image": "images/vn/cap02_crittografia.jpg",
        "keywords": [
          "ap3: Replay attack",
          "ap4: Nonce simmetrico",
          "ap5: Nonce RSA",
          "Vulnerabile a MITM!"
        ],
        "tip": "Il Nonce blocca il Replay Attack, ma senza una CA ap5.0 resta vulnerabile al Man-in-the-Middle!",
        "sub": "Marco: Ogni versione chiude una falla: ap3 soffre il replay -> ap4 usa il Nonce -> ap5 usa RSA, ma resta il MITM!",
        "tStart": 74.04,
        "tEnd": 107.18
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 2,
        "image": "images/vn/cap02_secure_mail.jpg",
        "keywords": [
          "Hash (MD5/SHA-1)",
          "Firma Digitale K-(H(m))",
          "Certification Authority",
          "Secure Mail (3 modi)"
        ],
        "tip": "Nella Secure Mail combinata la firma sta DENTRO la cifratura con chiave di sessione simmetrica Ks.",
        "sub": "Giulia: Ecco dove entra la Certification Authority (CA)! E per la Secure Mail combiniamo Hash, firma e chiave di sessione.",
        "tStart": 107.42,
        "tEnd": 138.82
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 3,
        "image": "images/vn/cap02_acl.jpg",
        "keywords": [
          "Basic / Advanced / L2",
          "First-Match & step=5",
          "config vs auto",
          "Wildcard 0.0.0.1"
        ],
        "tip": "Step=5 lascia spazio per inserire nuove regole senza riscrivere tutta la lista!",
        "sub": "Marco: Esatto! Ora scendiamo sui router: ACL (Basic 2000, Advanced 3000, L2 4000) con First-Match e step=5.",
        "tStart": 139.06,
        "tEnd": 172.85
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap02_aaa_radius.jpg",
        "keywords": [
          "Authentication",
          "Authorization",
          "Accounting (SOLO Remoto!)",
          "RADIUS"
        ],
        "tip": "Dettaglio d'oro all'orale: l'Accounting in AAA funziona SOLO in modalità remota su server!",
        "sub": "Giulia: E su AAA c'è quel dettaglio d'oro: l'Accounting funziona SOLO in remoto, e RADIUS unisce Auth e Authz!",
        "tStart": 173.09,
        "tEnd": 197.35
      }
    ]
  },
  {
    "id": "pod_ep03_docker",
    "badge": "🎙️ Ep. 03 · Virtualizzazione, Hypervisor & Docker",
    "title": "Episodio 03 — VMM, Hypervisor Tipo 1/2, Container Linux, Cyclictest e Docker",
    "guides": "Guida 07",
    "relatedGuideId": "sum_vn_guida_07",
    "desc": "Perché siamo passati dalle VM pesanti ai Container: VMM/ISA, le 3 generazioni di virtualizzazione, il benchmark Cyclictest (<25µs vs 9000µs), Namespaces & cgroups, Dockerfile e Docker Compose.",
    "audio": "audio/podcast_ep03.mp3",
    "duration": 152.04,
    "durationLabel": "2:32",
    "scenes": [
      "1. VMM & 3 Generazioni",
      "2. VM vs Container",
      "3. Architettura Docker",
      "4. Compose & Rete"
    ],
    "sceneStarts": [
      0.0,
      56.28,
      93.14,
      125.98
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap04_virtualizzazione.jpg",
        "keywords": [
          "VMM / Hypervisor",
          "Dispatcher / Allocator",
          "Tipo 1 vs Tipo 2",
          "3 Generazioni x86"
        ],
        "tip": "Tipo 1 (Bare-Metal) gira sul ferro nei Data Center; Tipo 2 (Hosted, es. VirtualBox) sopra un Host OS.",
        "sub": "Giulia: Passiamo alla virtualizzazione! Come fa un Hypervisor a far credere a ogni VM di avere il server tutto per sé?",
        "tStart": 0.0,
        "tEnd": 14.02
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap04_virtualizzazione.jpg",
        "keywords": [
          "ISA privilegiata",
          "1ª Full (QEMU)",
          "2ª Paravirt",
          "3ª HW-Assisted (VT-x)"
        ],
        "tip": "Le 3 generazioni risolvono la lentezza della traduzione software delle istruzioni privilegiate.",
        "sub": "Marco: Media le istruzioni privilegiate con Dispatcher, Allocator e Interpreter; in 3 generazioni fino a VT-x/AMD-V.",
        "tStart": 14.26,
        "tEnd": 56.04
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap04_containers.jpg",
        "keywords": [
          "Kernel Condiviso",
          "Namespaces (isolamento)",
          "cgroups (limiti CPU/RAM)",
          "Cyclictest <25µs vs 9000µs"
        ],
        "tip": "Cita sempre il benchmark IBM Cyclictest: Container < 25 µs vs VM fino a 9000 µs!",
        "sub": "Giulia: Però le VM duplicano un intero OS guest! I Container invece condividono il kernel Linux con Namespaces e cgroups.",
        "tStart": 56.28,
        "tEnd": 92.9
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap04_docker_compose.jpg",
        "keywords": [
          "Matrix from Hell",
          "Client-Server REST",
          "Immagini / Container / Volumi",
          "Dockerfile"
        ],
        "tip": "L'immagine è un template immutabile a layer; il container è l'istanza viva in esecuzione!",
        "sub": "Marco: Esatto! E Docker ha risolto la 'Matrice Infernale' con l'analogia del container navale, Dockerfile e Registry.",
        "tStart": 93.14,
        "tEnd": 125.74
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap04_docker_network.jpg",
        "keywords": [
          "Docker Compose YAML",
          "Bridge / Host / Overlay",
          "Single-host vs Cluster",
          "Swarm -> Kubernetes"
        ],
        "tip": "Compose orchestra più container su UN solo host; per tanti server serve Kubernetes!",
        "sub": "Giulia: E con Docker Compose tiro su più container da un solo YAML, ma per tanti server poi serve Kubernetes!",
        "tStart": 125.98,
        "tEnd": 152.04
      }
    ]
  },
  {
    "id": "pod_ep04_vxlan",
    "badge": "🎙️ Ep. 04 · Data Center, VXLAN & BGP EVPN",
    "title": "Episodio 04 — VXLAN (RFC 7348), Overhead 50B, BUM, BGP EVPN e Spine-Leaf",
    "guides": "Guida 08",
    "relatedGuideId": "sum_vn_guida_08",
    "desc": "Perché 4094 VLAN non bastano nei Data Center: modello Overlay su Underlay, VNI a 24 bit (16M reti), incapsulamento MAC-in-UDP porta 4789, traffico BUM e salto di qualità con BGP EVPN.",
    "audio": "audio/podcast_ep04.mp3",
    "duration": 144.82,
    "durationLabel": "2:24",
    "scenes": [
      "1. Limiti VLAN & DC",
      "2. Overlay & VNI 24 bit",
      "3. Pacchetto 50B & BUM",
      "4. BGP EVPN & Gateway"
    ],
    "sceneStarts": [
      0.0,
      53.4,
      80.21,
      115.51
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "Limite 4094 VLAN",
          "Live Migration VM",
          "Tabella MAC switch",
          "STP blocca link"
        ],
        "tip": "Nei Data Center servono milioni di tenant e Live Migration senza cambiare IP/MAC alle VM!",
        "sub": "Giulia: Nei Data Center moderni perché le VLAN tradizionali vanno in crisi? Ricordo 3 limiti precisi!",
        "tStart": 0.0,
        "tEnd": 10.25
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "Underlay L3 (ECMP)",
          "Overlay L2 (VXLAN)",
          "VNI 24 bit = 16M",
          "VTEP / NVE"
        ],
        "tip": "VXLAN porta una rete L2 virtuale (Overlay) sopra una rete fisica IP L3 (Underlay) con ECMP attivo!",
        "sub": "Marco: 3 limiti: solo 4094 VLAN, tabelle MAC piene sugli switch e STP che spegne i link; VXLAN usa Overlay su Underlay!",
        "tStart": 10.49,
        "tEnd": 53.16
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap05_vxlan_pacchetto.jpg",
        "keywords": [
          "MAC-in-UDP",
          "Porta dest. 4789",
          "Source Port Hash ECMP",
          "Overhead 50 Byte"
        ],
        "tip": "Ricorda l'overhead esatto: 50 Byte (MTU >= 1550 B) e Source Port calcolata via hash per bilanciare su ECMP!",
        "sub": "Giulia: E il pacchetto VXLAN è MAC-in-UDP su porta 4789, con overhead di 50 Byte! Perché la porta sorgente è random?",
        "tStart": 53.4,
        "tEnd": 79.97
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap05_vxlan_pacchetto.jpg",
        "keywords": [
          "Known Unicast",
          "BUM: Head-End Replication",
          "Multicast Underlay",
          "Data-Plane Flooding"
        ],
        "tip": "La porta sorgente variabile permette ai router L3 dell'Underlay di spalmare i flussi su più cammini ECMP!",
        "sub": "Marco: Serve a far bilanciare i flussi sui cammini ECMP dell'Underlay! Poi occhio al traffico BUM (3 modalità).",
        "tStart": 80.21,
        "tEnd": 115.27
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap05_vxlan_modello.jpg",
        "keywords": [
          "BGP EVPN (Control Plane)",
          "ARP Suppression",
          "GW Centralizzato (Spine)",
          "GW Distribuito (Leaf)"
        ],
        "tip": "Con Gateway Distribuito sui Leaf eviti il traffico a tromba (hairpinning) verso gli Spine!",
        "sub": "Giulia: Ecco perché entra BGP EVPN nel Control Plane con ARP Suppression, e il Gateway Distribuito direttamente sui Leaf!",
        "tStart": 115.51,
        "tEnd": 144.82
      }
    ]
  },
  {
    "id": "pod_ep05_mpls_sr",
    "badge": "🎙️ Ep. 05 · MPLS & Segment Routing (SRv6)",
    "title": "Episodio 05 — MPLS (Shim 32b, PHP, LDP, TTL/QoS) e Segment Routing (SR-MPLS & SRv6)",
    "guides": "Guide 09 e 11",
    "relatedGuideId": "sum_vn_guida_09",
    "desc": "Tutto su MPLS (PUSH/SWAP/POP, Penultimate Hop Popping Label 3, LDP, TTL Uniform vs Pipe, QoS E-LSP/L-LSP) e perché Segment Routing elimina gli stati nel core fino alla rivoluzione SRv6 senza POP!",
    "audio": "audio/podcast_ep05.mp3",
    "duration": 169.25,
    "durationLabel": "2:49",
    "scenes": [
      "1. MPLS & Shim 32 bit",
      "2. PHP, LDP & TTL/QoS",
      "3. SR-MPLS & SRGB",
      "4. SRv6 & SRH (No POP!)"
    ],
    "sceneStarts": [
      0.0,
      57.46,
      87.82,
      130.97
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap06_mpls_header_32bit.jpg",
        "keywords": [
          "Livello 2.5 (Shim 32b)",
          "Label 20b · EXP 3b · S · TTL 8b",
          "LER vs LSR",
          "PUSH / SWAP / POP"
        ],
        "tip": "S=1 (Bottom of Stack) indica l'ultima etichetta prima del pacchetto IP!",
        "sub": "Giulia: MPLS e Segment Routing sono giganteschi! Partiamo da MPLS: in pratica è un 'livello 2.5' tra L2 e L3, giusto?",
        "tStart": 0.0,
        "tEnd": 12.36
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap06_mpls_shim_pos.jpg",
        "keywords": [
          "FEC (classe pacchetti)",
          "FIB / ILM / NHLFE",
          "Label 3 = Implicit Null",
          "PHP (Penultimate Hop Popping)"
        ],
        "tip": "PHP (Label 3) fa togliere l'etichetta al penultimo router così l'Egress LER fa 1 sola lookup invece di 2!",
        "sub": "Marco: Sì! Shim Header da 32 bit; PUSH all'Ingress LER, SWAP sugli LSR e POP (spesso al penultimo hop con PHP Label 3!).",
        "tStart": 12.6,
        "tEnd": 57.22
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap06_mpls_ldp_setup.jpg",
        "keywords": [
          "LDP (DU / Ordered / Liberal)",
          "TTL Uniform vs Pipe",
          "QoS E-LSP vs L-LSP",
          "Limiti LDP / RSVP-TE"
        ],
        "tip": "TTL Pipe nasconde la topologia interna MPLS a traceroute; in LDP si usa DU + Ordered + Liberal.",
        "sub": "Giulia: Ok, e poi c'è LDP che distribuisce le etichette, TTL Uniform vs Pipe, e QoS... ma perché siamo passati a Segment Routing?",
        "tStart": 57.46,
        "tEnd": 87.58
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap08_sr_mpls_strict.jpg",
        "keywords": [
          "SDN Incrementale",
          "No LDP / No RSVP-TE",
          "Prefix / Node / Adj SID",
          "SRGB & SR-BE / SR-TE"
        ],
        "tip": "SR mette TUTTA la lista di istruzioni (SID) nell'header alla sorgente: zero stati sui nodi di transito!",
        "sub": "Marco: Perché LDP e RSVP-TE riempiono di stati i router centrali! Segment Routing mette l'intero percorso nello stack alla sorgente.",
        "tStart": 87.82,
        "tEnd": 130.73
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap08_srv6_sid_struct.jpg",
        "keywords": [
          "SRv6 (IPv6 nativo)",
          "SRH & Segments Left",
          "NO POP in transito!",
          "Locator : Function : Args"
        ],
        "tip": "Domanda cult del prof: in SRv6 NON si fa mai POP in transito — si decrementa solo Segments Left!",
        "sub": "Giulia: E poi arriva SRv6 su IPv6 nativo! Qui c'è la super domanda d'esame: perché in SRv6 NON si fa mai POP dell'header?",
        "tStart": 130.97,
        "tEnd": 169.25
      }
    ]
  },
  {
    "id": "pod_ep06_sdn_nfv",
    "badge": "🎙️ Ep. 06 · SDN, OpenFlow, NFV & Lab Ryu",
    "title": "Episodio 06 — SDN/OpenFlow, NFV (ETSI MANO), SD-WAN e Lab Mininet/Ryu",
    "guides": "Guida 10",
    "relatedGuideId": "sum_vn_guida_10",
    "desc": "Come SDN separa Control e Data Plane (OpenFlow, Flow/Group/Meter Tables), come NFV virtualizza le funzioni di rete (ETSI MANO + OpenStack VIM), SD-WAN e il trucco di prova.py nel Lab Ryu!",
    "audio": "audio/podcast_ep06.mp3",
    "duration": 148.49,
    "durationLabel": "2:28",
    "scenes": [
      "1. SDN & Astrazioni",
      "2. OpenFlow & Pipeline",
      "3. NFV MANO & SD-WAN",
      "4. Lab Mininet & Ryu"
    ],
    "sceneStarts": [
      0.0,
      50.33,
      81.31,
      117.19
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "Network Ossification",
          "Control vs Data Plane",
          "NBI (REST) / SBI (OpenFlow)",
          "3 Astrazioni SDN"
        ],
        "tip": "SDN separa il cervello (Controller centralizzato) dai muscoli (Switch semplici che inoltrano).",
        "sub": "Giulia: Adesso SDN e NFV! All'inizio li confondevo sempre: qual è la differenza secca tra i due?",
        "tStart": 0.0,
        "tEnd": 14.62
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "SDN = controllo software",
          "NFV = funzioni su server x86",
          "Complementari, non dipendenti",
          "Controller centralizzato"
        ],
        "tip": "SDN e NFV sono complementari: puoi usare uno senza l'altro, ma insieme si potenziano!",
        "sub": "Marco: SDN separa il cervello dagli switch (programmabilità); NFV trasforma scatole hardware (firewall/NAT) in software su server standard.",
        "tStart": 14.86,
        "tEnd": 50.09
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap07_openflow.jpg",
        "keywords": [
          "Flow / Group / Meter Tables",
          "Match + Priority + Actions",
          "Reattivo vs Proattivo",
          "Fast-Failover"
        ],
        "tip": "Packet-In (reattivo) contatta il controller su table-miss; le regole proattive azzerano la latenza iniziale!",
        "sub": "Giulia: Chiarissimo! E dentro uno switch OpenFlow come viaggia un pacchetto? Flow Table in pipeline, Group e Meter!",
        "tStart": 50.33,
        "tEnd": 81.07
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap07_nfv_mano.jpg",
        "keywords": [
          "NFVI (HW + Virt)",
          "VNF (software di rete)",
          "MANO: NFVO / VNFM / VIM",
          "SD-WAN Overlay"
        ],
        "tip": "Nel blocco ETSI MANO, il VIM (Virtualized Infrastructure Manager) è quasi sempre OpenStack!",
        "sub": "Marco: E su NFV ricorda i 4 blocchi ETSI (NFVI, VNF, OSS/BSS e MANO con NFVO/VNFM/VIM OpenStack) + SD-WAN.",
        "tStart": 81.31,
        "tEnd": 116.95
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap07_sdwan.jpg",
        "keywords": [
          "Mininet + Ryu (Dual VM)",
          "Postman REST (add/delete_strict)",
          "simple_switch_13",
          "prova.py: L3 vs ARP!"
        ],
        "tip": "In prova.py le regole L3 con IP non catturano i pacchetti ARP (L2) -> ecco perché serve gestirli a parte!",
        "sub": "Giulia: E nel laboratorio pratico con Mininet e Ryu, qual è quel trucco famoso di `prova.py` sull'ARP?",
        "tStart": 117.19,
        "tEnd": 148.49
      }
    ]
  },
  {
    "id": "pod_ep07_openstack",
    "badge": "🎙️ Ep. 07 · Cloud Computing, OpenStack & Heat",
    "title": "Episodio 07 — Cloud/Edge, OpenStack Core (Keystone Fernet) e Auto-Scaling Heat",
    "guides": "Guide 12, 13 e 14",
    "relatedGuideId": "sum_vn_guida_13",
    "desc": "Modelli NIST/Serverless/Edge, architettura OpenStack (RabbitMQ, Keystone UUID→PKI→Fernet, Nova/Neutron/Cinder/Swift CAP AP) e il lab reale di Auto-Scaling con Heat (3 file, isteresi 60%/15% e trust+http).",
    "audio": "audio/podcast_ep07.mp3",
    "duration": 166.56,
    "durationLabel": "2:46",
    "scenes": [
      "1. Cloud, Serverless & Edge",
      "2. Keystone & Token Fernet",
      "3. Nova, Neutron & Storage",
      "4. Telemetria & Heat Lab"
    ],
    "sceneStarts": [
      0.0,
      44.83,
      88.37,
      126.86
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "IaaS / PaaS / SaaS",
          "Serverless (FaaS)",
          "CapEx vs OpEx",
          "Edge / Fog / MEC"
        ],
        "tip": "Il Cloud non conviene sempre: se il carico è piatto al 100% H24 o i dati sono ultra-regolati, l'on-premise costa meno!",
        "sub": "Giulia: Ora il gigante del corso: Cloud e OpenStack! Prima cosa: quando il Cloud NON conviene, e perché nasce l'Edge?",
        "tStart": 0.0,
        "tEnd": 14.71
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap09_edge_computing.jpg",
        "keywords": [
          "Carico piatto H24",
          "Vendor Lock-in",
          "Latenza IoT / 5G",
          "OpenStack IaaS Open Source"
        ],
        "tip": "Nell'Edge sposti calcolo vicino ai dispositivi IoT/utenti per abbattere latenza e banda verso il Cloud centrale.",
        "sub": "Marco: Non conviene su carichi piatti H24 o per lock-in; l'Edge nasce per abbattere latenza e banda su IoT e 5G.",
        "tStart": 14.95,
        "tEnd": 44.59
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap10_fernet_validation.jpg",
        "keywords": [
          "AMQP / RabbitMQ",
          "Keystone (6 sotto-servizi)",
          "UUID -> PKI -> Fernet (<250B)",
          "RAM overcommit 1:1!"
        ],
        "tip": "Fernet risolve sia il DB stateful di UUID sia i 1700B giganti di PKI: MessagePack + AES, <250 Byte!",
        "sub": "Giulia: E dentro OpenStack adoro la storia dei token di Keystone: da UUID a PKI fino a Fernet sotto i 250 Byte!",
        "tStart": 44.83,
        "tEnd": 88.13
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap10_neutron_arch.jpg",
        "keywords": [
          "Glance (Immagini)",
          "Nova Scheduler",
          "Neutron ML2 & Floating IP",
          "Cinder vs Swift (CAP AP)"
        ],
        "tip": "Nel Lab 1 CirrOS: Create New Volume = No perché il nodo block1 (Cinder) era spento!",
        "sub": "Marco: Perfetto! Poi Glance (immagini), Nova (compute), Neutron (reti & Floating IP) e Cinder (blocchi) vs Swift (oggetti AP).",
        "tStart": 88.37,
        "tEnd": 126.62
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap10_heat_autoscaling.jpg",
        "keywords": [
          "Ceilometer -> Gnocchi -> Aodh",
          "Heat Nested Stack (3 YAML)",
          "Isteresi 60%/15% + Cooldown 180s",
          "Keystone Trust (trust+http:)"
        ],
        "tip": "Keystone Trust (trust+http:) permette ad Aodh di chiamare Heat anche dopo che il token utente è scaduto!",
        "sub": "Giulia: E infine il lab di Auto-Scaling con Heat! 3 file YAML, isteresi 60%/15% contro il ping-pong e delega trust+http!",
        "tStart": 126.86,
        "tEnd": 166.56
      }
    ]
  },
  {
    "id": "pod_ep08_kubernetes",
    "badge": "🎙️ Ep. 08 · Kubernetes, Rete No-NAT & HPA k3s",
    "title": "Episodio 08 — Kubernetes: Master/Worker, Ingress & 3 Porte, Flannel/Calico e HPA",
    "guides": "Guida 17 + Lab K8s",
    "relatedGuideId": "sum_vn_lab_k8s",
    "desc": "Podcast a due voci su tutto Kubernetes: cosa fa kubectl apply, Pod effimeri e container pause, Service L4 vs Ingress L7, Flannel VXLAN vs Calico BGP/Default Deny e la demo k3s su 4 Raspberry Pi 4.",
    "audio": "audio/podcast_ep08.mp3",
    "duration": 183.14,
    "durationLabel": "3:03",
    "scenes": [
      "1. Master, Worker & Pod",
      "2. Service, 3 Porte & Ingress",
      "3. Rete No-NAT & CNI",
      "4. Volumi & Demo k3s HPA"
    ],
    "sceneStarts": [
      0.0,
      58.27,
      103.22,
      144.58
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
          "kubelet & pause (PID 1)"
        ],
        "tip": "etcd conserva l'intero stato del cluster (obbligo backup); cloud-controller-manager manca nei lab locali!",
        "sub": "Giulia: Eccoci a Kubernetes! Dimmi il trucco per ricordare tutti i pezzi del cluster senza impararli a memoria.",
        "tStart": 0.0,
        "tEnd": 12.7
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/k8s/k8s_architecture_control_plane_worker.png",
        "keywords": [
          "Deployment / ReplicaSet",
          "StatefulSet (DB)",
          "DaemonSet (1/nodo)",
          "Job & CronJob"
        ],
        "tip": "I Pod sono effimeri per design: se un Pod muore rinasce con un IP diverso -> per questo si usano le Label!",
        "sub": "Marco: Segui un `kubectl apply`! apiserver -> etcd (backup!) -> controller/scheduler -> sul Worker kubelet (pause + app) e kube-proxy.",
        "tStart": 12.94,
        "tEnd": 58.03
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/k8s/k8s_services_ingress_secret_flow.png",
        "keywords": [
          "ClusterIP / NodePort / LB",
          "ExternalName & Headless",
          "nodePort -> port -> targetPort",
          "Ingress + Controller + Secret"
        ],
        "tip": "Trappole d'esame: `kubectl get all` NON mostra gli Ingress, e un Ingress YAML senza Controller non instrada nulla!",
        "sub": "Giulia: Chiarissimo! E per esporre i Pod effimeri usiamo i 5 Service (3 porte YAML) + Ingress L7 con Controller e Secret Base64!",
        "tStart": 58.27,
        "tEnd": 102.98
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/k8s/k8s_networking_cni_flannel_calico.png",
        "keywords": [
          "Modello No-NAT (4 livelli)",
          "veth pair + bridge cbr0",
          "Flannel (VXLAN, no policy)",
          "Calico (BGP BIRD + Default Deny)"
        ],
        "tip": "Calico usa il router software BIRD (come negli IXP MIX/Namex) + Felix e si integra anche con OpenStack Neutron!",
        "sub": "Marco: Esatto! Sulla rete No-NAT ricorda i 4 livelli e il duello CNI: Flannel (VXLAN semplice) vs Calico (BGP BIRD + Default Deny).",
        "tStart": 103.22,
        "tEnd": 144.34
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/k8s/k8s_hpa_k3s_autoscaling_lab.png",
        "keywords": [
          "PV/PVC (espandi sì, riduci no!)",
          "k3s (server/agent + Traefik)",
          "Metric Server (15s) vs Prometheus",
          "HPA 30% di 50m = 15m + Cooldown"
        ],
        "tip": "La soglia --cpu-percent=30 dell'HPA è calcolata su resources.requests.cpu (50m -> 15m), NON sulla CPU del Raspberry!",
        "sub": "Giulia: Chiudiamo con i PV/PVC (si espandono ma NON si riducono!) e la demo k3s su 4 Raspberry Pi con JMeter e HPA!",
        "tStart": 144.58,
        "tEnd": 183.14
      }
    ]
  },
  {
    "id": "pod_ep09_code",
    "badge": "🎙️ Ep. 09 · Teoria delle Code, Markov & Erlang-B",
    "title": "Episodio 09 — Markov CTMC, Nascita-Morte, M/M/1 vs D/D/1, Erlang-B, DHCP/PABX & PASTA",
    "guides": "Guide 15 e 16 + Tesina",
    "relatedGuideId": "sum_vn_guida_16",
    "desc": "Il podcast finale sull'intero modulo di Valutazione delle Prestazioni collegato alla tua tesina: Little, generatore Q, taglio Nascita-Morte, mismatch M/M/1, Erlang-B ricorsiva, Insensibilità, DHCP 500→117 IP, PABX 28 linee e PASTA!",
    "audio": "audio/podcast_ep09.mp3",
    "duration": 172.61,
    "durationLabel": "2:52",
    "scenes": [
      "1. Kendall, Little & CTMC",
      "2. Nascita-Morte & M/M/1",
      "3. M/M/∞, Erlang-C & B",
      "4. DHCP, PABX & PASTA"
    ],
    "sceneStarts": [
      0.0,
      49.18,
      87.98,
      129.53
    ],
    "turns": [
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 0,
        "image": "images/vn/cap11_little.jpg",
        "keywords": [
          "Kendall A/B/m/L/n",
          "Legge di Little (k̄ = λ·s̄)",
          "CTMC (senza memoria)",
          "Matrice Q & πQ = 0"
        ],
        "tip": "La Legge di Little vale per QUALSIASI coda stabile (nella tua tesina verificata con errore < 0,03%!).",
        "sub": "Giulia: Ultimo episodio, il tuo terreno di casa grazie alla tesina! Come lego Kendall, Little e Markov senza perdermi nelle formule?",
        "tStart": 0.0,
        "tEnd": 12.6
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 0,
        "image": "images/vn/cap11_generatore_q.jpg",
        "keywords": [
          "Generatore Q (righe somma 0)",
          "Ergodicità & Regime",
          "Nascita-Morte (tridiagonale)",
          "λ_{k-1} p_{k-1} = μ_k p_k"
        ],
        "tip": "In Nascita-Morte basta 1 principio fisico: flusso che sale = flusso che scende!",
        "sub": "Marco: Parti da Kendall e Little, poi CTMC (esponenziali senza memoria, πQ=0) e l'unica regola di Nascita-Morte: flusso su = flusso giù!",
        "tStart": 12.84,
        "tEnd": 48.94
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 1,
        "image": "images/vn/cap11_nascita_morte.jpg",
        "keywords": [
          "M/M/1 geometrica",
          "Mismatch vs D/D/1",
          "Effetto Asintoto (ρ->1-)",
          "SLA: s(t) & s95 ≈ 3·s̄"
        ],
        "tip": "s(t) è esponenziale pura (ZERO impulso in t=0, a differenza di w(t)!): per questo s95 ≈ 3× la media!",
        "sub": "Giulia: E mettendo μ costante in Nascita-Morte esce M/M/1! Qui aggancio subito il mismatch vs D/D/1 e i percentili SLA!",
        "tStart": 49.18,
        "tEnd": 87.74
      },
      {
        "speaker": "Marco",
        "speakerCode": "M",
        "scene": 2,
        "image": "images/vn/cap11_triade_poisson.jpg",
        "keywords": [
          "M/M/∞ -> Poisson (Serverless)",
          "M/M/m -> Erlang-C",
          "M/M/m/m -> Erlang-B ricorsiva",
          "Insensibilità M/G/m/m"
        ],
        "tip": "La forma ricorsiva di Erlang-B evita l'overflow di m!; per Insensibilità conta SOLO la media 1/μ!",
        "sub": "Marco: Poi i 3 multi-servente cambiando solo μ_k: M/M/∞ (Serverless), M/M/m (Erlang-C), M/M/m/m (Erlang-B ricorsiva + Insensibilità)!",
        "tStart": 87.98,
        "tEnd": 129.29
      },
      {
        "speaker": "Giulia",
        "speakerCode": "G",
        "scene": 3,
        "image": "images/vn/cap11_diagramma_temporale.jpg",
        "keywords": [
          "DHCP: 500 -> 117 IP (-76,6%)",
          "Efficienza η: 19,9% -> 84,5%",
          "PABX 28 linee (7 mod. da 4)",
          "PASTA: M/M/1 ✓ vs D/D/1 ✖"
        ],
        "tip": "PASTA vale SOLO con arrivi Poissoniani (LAA): in D/D/1 il server lavora al 50% ma 0% degli arrivi lo trova occupato!",
        "sub": "Giulia: E chiudo con i casi della tesina: DHCP centralizzato risparmia il 76,6% di IP, PABX 28 linee e il controesempio PASTA!",
        "tStart": 129.53,
        "tEnd": 172.61
      }
    ]
  }
];
