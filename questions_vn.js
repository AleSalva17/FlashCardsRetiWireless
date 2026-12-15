// Database Domande d'Esame Svolte & Approfondimenti - Virtual Networks and Cloud Computing (UniPG - Prof. Gianluca Reali)
// Riallineate in ordine esatto ai Capitoli 1–11 del riassuntoFatto (Note 12 e 19 maggio preservate invariate + Extra Lab)
// Totale Domande: 30 (18 Prof + 12 Approfondimenti/Lab)

window.VN_QUESTIONS = [
  {
    "id": "vn_prof_01",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 1,
    "title": "Ecosistema NAT (Statico, Dinamico, NAPT, Easy IP, NAT Server) e limiti architetturali",
    "question": "Illustrare le diverse tipologie di NAT (Statico, Dinamico, NAPT/PAT, Easy IP, NAT Server) spiegando come superano l'esaurimento IPv4 e quali compromessi introducono.",
    "topic": "Cap. 1 — NAT, IPv4/IPv6, Subnetting, ICMP, ARP, Routing, OSPF e TCP",
    "topic_short": "Cap. 1 · NAT",
    "note": "Riassunto Cap. 1 — NAT",
    "answer": "Il **NAT (Network Address Translation)** consente a reti private (blocchi RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) di accedere a Internet pubblico traducendo gli indirizzi IP sul router di confine.\n\n#### 1. Le 5 Modalità Principali\n- **NAT Statico**: associazione fissa `1:1` tra un IP privato e un IP pubblico (non risparmia indirizzi; usato per host che richiedono raggiungibilità bidirezionale fissa).\n- **NAT Dinamico**: attinge da un *pool* di IP pubblici assegnandoli temporaneamente con timeout (rapporto `1:1` per sessione attiva; se il pool si esaurisce, i nuovi client restano bloccati).\n- **NAPT / PAT (*Network Address Port Translation*)**: traduce **sia l'IP sia la porta L4 (TCP/UDP a 16 bit)**, realizzando un multiplexing `N:1` che permette a migliaia di host privati di condividere un solo IP pubblico.\n- **Easy IP**: caso particolare di NAPT in cui non si configura un pool separato, ma si usa direttamente l'IP pubblico dinamico assegnato all'interfaccia WAN del router.\n- **NAT Server (*Port Forwarding*)**: mappa una specifica coppia `(IP pubblico, porta)` verso `(IP privato, porta)` di un server interno (es. Web server su porta `80`), proteggendo il resto della LAN.\n\n#### 2. Compromessi Architetturali\n- **Rottura del principio End-to-End**: impedisce connessioni spontanee dall'esterno verso client privati e complica protocolli che incorporano IP nel payload o che proteggono l'header IP (es. IPsec **AH**).\n- **Stato sul gateway**: richiede tabelle di traduzione dinamiche stateful con overhead di CPU/RAM; come sottolineato dal docente, è una soluzione tampone in attesa della piena migrazione a **IPv6**.",
    "oral_tips": [
      "1. Sottolineare che solo **NAPT/PAT** (e **Easy IP**) risparmia realmente IPv4 grazie alla traduzione delle porte TCP/UDP.",
      "2. Ricordare l'incompatibilità tra NAT e **IPsec AH**, e il fatto che **Kubernetes** vieta esplicitamente il NAT nella comunicazione Pod-to-Pod."
    ],
    "tags": [
      "nat",
      "napt",
      "ipv4",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_02",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 2,
    "title": "IPv4/IPv6, Subnetting/VLSM, ICMP (Type e rischi) e ARP (Cache e Gratuitous ARP)",
    "question": "Illustrare le differenze tra IPv4 e IPv6 (incluso Anycast), il ruolo di Subnetting/VLSM/CIDR/Wildcard, il funzionamento e i rischi di sicurezza di ICMP e il meccanismo completo di ARP.",
    "topic": "Cap. 1 — NAT, IPv4/IPv6, Subnetting, ICMP, ARP, Routing, OSPF e TCP",
    "topic_short": "Cap. 1 · IP/ICMP/ARP",
    "note": "Riassunto Cap. 1 — IPv4/IPv6, Subnetting, ICMP e ARP",
    "answer": "#### 1. IPv4 Speciali, IPv6 & Subnetting\n- **IPv4 speciali**: `0.0.0.0/0` (default route), `127.0.0.0/8` (loopback), `169.254.0.0/16` (APIPA quando il DHCP non risponde).\n- **IPv4 vs IPv6**: indirizzi da 32 a **128 bit**; IPv6 elimina il broadcast e introduce nativamente **Anycast** (stesso IP su più nodi, il traffico va al più vicino).\n- **Subnetting / VLSM / CIDR / Wildcard**: VLSM consente maschere di lunghezza diversa senza sprechi; CIDR usa `/n`; la **Wildcard Mask** (`0` = confronta, `1` = ignora) è usata in ACL e OSPF. Senza segmentazione si ricade in una **rete piatta** (unico dominio di broadcast).\n\n#### 2. ICMP (Header 8 byte, Tipi e Rischi)\n- **Header base (8 B)**: `Type`, `Code`, `Checksum`, campo dati/header (4 B).\n- **Tipi principali**: `Type 8/0` (Echo Request/Reply = `ping`), `Type 3` (Destination Unreachable), `Type 11` (Time Exceeded = `traceroute`), `Type 5` (Redirect), `Type 4` (Source Quench, deprecato), `Type 12` (Parameter Problem).\n- **Rischi di sicurezza**: **ICMP Flood** (DoS), **Ping of Death**, **Covert Channel / ICMP Tunneling** per esfiltrazione dati, Redirect spoofing.\n\n#### 3. ARP (Risoluzione IPv4 → MAC)\n- **Meccanismo**: `ARP Request` (**`Op = 1`**, broadcast L2 `FF:FF:FF:FF:FF:FF`) → `ARP Reply` (**`Op = 2`**, unicast).\n- **ARP Cache**: associazioni dinamiche con timeout tipico **2–20 minuti**.\n- **Gratuitous ARP**: ARP spontaneo sul proprio IP per **rilevare IP duplicati** e aggiornare le cache ARP/CAM degli altri dispositivi dopo cambi o failover.",
    "oral_tips": [
      "1. Ricordare sempre i numeri esatti dei Type ICMP (`8/0`, `3`, `11`, `5`) e i rischi di sicurezza (Flood, Ping of Death, Tunneling).",
      "2. Specificare che ARP resta confinato nel dominio di broadcast (non attraversa il router) e chiarire bene lo scopo del **Gratuitous ARP**."
    ],
    "tags": [
      "ipv4",
      "ipv6",
      "subnetting",
      "icmp",
      "arp",
      "cap-1"
    ]
  },
  {
    "id": "vn_prof_03",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 3,
    "title": "Routing Dinamico OSPF, Adiacenze, DR/BDR, Summarization con Null0 e Controllo TCP",
    "question": "Descrivere il funzionamento del protocollo OSPF (LSDB, 7 fasi di adiacenza, elezione DR/BDR, gerarchia ad aree), il ruolo della rotta Null0 nella Route Summarization e la differenza in TCP tra controllo di flusso e congestione.",
    "topic": "Cap. 1 — NAT, IPv4/IPv6, Subnetting, ICMP, ARP, Routing, OSPF e TCP",
    "topic_short": "Cap. 1 · OSPF & TCP",
    "note": "Riassunto Cap. 1 — Routing, Summarization, OSPF e TCP",
    "answer": "#### 1. Protocollo Link-State OSPF\nOgni router OSPF diffonde lo stato dei propri collegamenti tramite **LSA** costruendo un **LSDB** identico nell'area, su cui calcola i cammini minimi con **Dijkstra (SPF)** usando la metrica $\\text{Cost} = \\frac{\\text{RefBW}}{\\text{BW}}$.\n- **7 Fasi di Adiacenza**: `Down` $\\to$ `Init` $\\to$ `2-Way` (elezione DR/BDR) $\\to$ `ExStart` $\\to$ `Exchange` (DBD) $\\to$ `Loading` (LSR/LSU/LSAck) $\\to$ `Full`.\n- **DR e BDR su LAN Broadcast**: riducono le adiacenze da $O(N^2)$ a **$O(N)$**; i DROther inviano a `224.0.0.6` e il DR inoltra su `224.0.0.5`.\n- **Aree OSPF**: tutte le aree devono connettersi all'**Area 0 (Backbone)** tramite **ABR**; le rotte esterne entrano tramite **ASBR**.\n\n#### 2. Route Summarization e Rotta di Scarto `Null0`\nAggregare più sottoreti contigue riduce la routing table, ma se una sottorete del blocco aggregato non esiste o è *down*, il traffico diretto ad essa rischia di rimbalzare verso la default route creando un **routing loop**. Configurare una rotta statica di scarto verso **`Null0`** per il prefisso aggregato intercetta e scarta in sicurezza i pacchetti diretti ai 'buchi' del sommario.\n\n#### 3. TCP: Controllo di Flusso vs Congestione\n- **Controllo di Flusso (`rwnd`)**: imposto dal **ricevitore** (*Window Advertisement*) per non saturare il proprio buffer.\n- **Controllo di Congestione (`cwnd`)**: imposto dal **mittente** in base alla rete (*Slow Start* esponenziale fino a `ssthresh`, poi *Congestion Avoidance* lineare AIMD). Finestra effettiva: $\\min(\\text{rwnd}, \\text{cwnd})$.",
    "oral_tips": [
      "1. Spiegare sempre il PERCHÉ di DR/BDR (da $N(N-1)/2$ a $O(N)$) e della rotta `Null0` (prevenzione routing loop sui prefissi non allocati del sommario).",
      "2. Non confondere mai `rwnd` (protegge il ricevitore) con `cwnd` (protegge la rete)."
    ],
    "tags": [
      "ospf",
      "null0",
      "tcp",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_04",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 4,
    "title": "Architettura Zero Trust, Crittografia Ibrida, Firma Digitale, PKI e AAA/RADIUS",
    "question": "Esporre i principi del paradigma Zero Trust, il funzionamento della crittografia ibrida e della PKI (certificati X.509 contro MITM), e il framework AAA (RADIUS vs HWTACACS).",
    "topic": "Cap. 2 — Sicurezza, Zero Trust, Crittografia, RSA, Auth, PKI, Mail, ACL e AAA",
    "topic_short": "Cap. 2 · Sicurezza & AAA",
    "note": "Riassunto Cap. 2 — Zero Trust, Crittografia, PKI, ACL e AAA",
    "answer": "#### 1. Zero Trust & Shared Responsibility\nIl modello **Zero Trust** (*Never Trust, Always Verify*) supera la sicurezza perimetrale con 3 principi: **Verify Explicitly** (PDP/PEP), **Least Privilege (JIT/JEA)** e **Assume Breach**. Nel *Shared Responsibility Model* cloud, **dati, identità e credenziali restano sempre responsabilità del cliente** (anche in SaaS).\n\n#### 2. Crittografia Ibrida, Firma Digitale e PKI\n- **Simmetrica (AES-CBC con IV)** = velocissima, ma distribuzione chiavi $O(N^2)$; **Asimmetrica (RSA)** = distribuzione $O(N)$, ma lenta. La **crittografia ibrida** usa RSA per scambiare la chiave di sessione $K_S$ e AES per cifrare i dati.\n- **Firma Digitale**: $S = K_A^-(H(m))$ verificabile con $K_A^+(S) \\stackrel{?}{=} H(m)$ $\\implies$ garantisce **Integrità, Autenticità e Non Ripudio**.\n- **PKI & Certificati X.509**: sconfigge il **Man-In-The-Middle (MITM)** (che rompeva `ap5.0`) grazie a una **Certification Authority (CA)** che lega identità e chiave pubblica in $\\text{Cert}_B = K_{\\text{CA}}^-(\\text{ID}_B, K_B^+)$, validata tramite *Trust Chain* fino al *Root Store*. Nella **Secure Mail** si combinano: $E(K_S, m \\parallel K_A^-(H(m))) + E(K_B^+, K_S)$.\n\n#### 3. Framework AAA e Confronto RADIUS vs HWTACACS\n- **Authentication** (`none`/`local`/`remote`), **Authorization** (privilegi `0–15`, ACL, VLAN), **Accounting** (**esclusivamente remoto** su server AAA!).\n- **RADIUS** (UDP `1812/1813`, AuthN+AuthZ combinate, cifra solo la password) vs **HWTACACS** (TCP `49`, funzioni separate, cifra l'intero payload, ideale per gestione CLI apparati).",
    "oral_tips": [
      "1. Ricordare che la modalità **ECB** è insicura perché rivela pattern ripetitivi del testo in chiaro: usare sempre **CBC con IV**.",
      "2. Sottolineare che l'**Accounting AAA** è solo remoto e che in Huawei VRP le ACL valutano *first-match* con step 5."
    ],
    "tags": [
      "sicurezza",
      "zero-trust",
      "pki",
      "aaa",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_05",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 5,
    "title": "VLAN IEEE 802.1Q, Porte Access/Trunk/Hybrid e Inter-VLAN Routing",
    "question": "Illustrare lo standard IEEE 802.1Q, il comportamento in ingresso/uscita delle porte Access, Trunk e Hybrid (Huawei VRP) e le modalità di Inter-VLAN Routing.",
    "topic": "Cap. 3 — VLAN (802.1Q, Access/Trunk/Hybrid) e Inter-VLAN",
    "topic_short": "Cap. 3 · VLAN",
    "note": "Riassunto Cap. 3 — VLAN 802.1Q e Inter-VLAN",
    "answer": "Le **VLAN** partizionano logicamente uno switch a **Livello 2** in domini di broadcast isolati, riducendo il *junk traffic* e aumentando la sicurezza.\n\n#### 1. Tag IEEE 802.1Q (4 Byte)\nInserito tra MAC sorgente ed EtherType (portando il frame massimo a `1522 B` con ricalcolo FCS):\n- **TPID (16 bit)**: `0x8100`; **PRI (3 bit)**: QoS 802.1p; **CFI (1 bit)**; **VID (12 bit)**: `1–4094` VLAN utili (limite che motiva VXLAN).\n\n#### 2. Porte Access, Trunk e Hybrid\n- **Access**: collega host finali (1 sola VLAN = PVID); tagga in ingresso, **untagga in uscita** se `VID == PVID`.\n- **Trunk**: collega switch/router (più VLAN nella *Permitted List*); in uscita invia **tagged** tutte le VLAN permesse tranne quella coincidente col PVID (untagged).\n- **Hybrid (VRP)**: consente liste esplicite separate `tagged` e `untagged`, permettendo di far uscire **più VLAN untagged** sulla stessa porta (es. PC1 in VLAN 10 e PC2 in VLAN 20 isolati tra loro ma entrambi in grado di accedere a un Server condiviso in VLAN 100 senza router!) ed è richiesta per le VLAN **MAC-based**.\n\n#### 3. Inter-VLAN Routing\n1. **Router-on-a-Stick**: singolo link Trunk verso sub-interfacce router `GE0/0/1.<vid>` (`dot1q termination vid` + **`arp broadcast enable`** su Huawei VRP).\n2. **Layer 3 Switch (`VLANIF`)**: routing hardware *wire-speed* tramite interfacce gateway virtuali `VLANIF 10`, `VLANIF 20`, eliminando il collo di bottiglia del singolo link.",
    "oral_tips": [
      "1. Saper spiegare subito l'esempio d'esame delle porte **Hybrid** (andata con VID del PC, ritorno con VID del server).",
      "2. Ricordare il comando `arp broadcast enable` sulle sub-interfacce Huawei del Router-on-a-Stick."
    ],
    "tags": [
      "vlan",
      "802.1q",
      "hybrid",
      "inter-vlan",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_06",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 6,
    "title": "Virtualizzazione Hardware (Hypervisor Tipo 1/2) vs Container Linux e Architettura Docker",
    "question": "Confrontare Virtual Machine (Hypervisor Tipo 1/2 e 3 generazioni x86) e Container Linux (Namespaces, cgroups, Benchmark IBM), descrivendo architettura Docker, Dockerfile, Storage e Networking.",
    "topic": "Cap. 4 — Virtualizzazione delle Risorse Interne, Containers e Docker",
    "topic_short": "Cap. 4 · VM & Docker",
    "note": "Riassunto Cap. 4 — Virtualizzazione e Docker",
    "answer": "#### 1. Virtualizzazione Hardware (VMM / Hypervisor)\nUn **VMM** soddisfa i 3 requisiti di **Popek-Goldberg** (equivalenza, efficienza, controllo risorse).\n- **Tipo 1 (Bare-Metal)**: direttamente su HW (ESXi, Xen, Hyper-V); **Tipo 2 (Hosted)**: sopra un Host OS (VirtualBox, VMware WS). **KVM** integra la virtualizzazione nel kernel Linux.\n- **3 Generazioni**: (1) Full Virtualization / Binary Translation (QEMU), (2) Paravirtualization (hypercall), (3) Hardware-Assisted (**Intel VT-x / AMD-V**, 'Ring -1'). Attenzione a vulnerabilità HW *side-channel* (**Spectre & Meltdown**) e a non fare mai overbooking sulla RAM.\n\n#### 2. Container, Primitive Kernel Linux & Benchmark IBM\nI container risolvono la *Matrix from Hell* condividendo il **kernel Linux dell'host**:\n- **Namespaces** (`PID, NET, MNT, USER, IPC, UTS`): isolamento della visibilità.\n- **cgroups**: quote e limiti di CPU, RAM, I/O, rete.\n- **Benchmark IBM**: prestazioni I/O/calcolo Docker quasi native; latenza real-time `Cyclictest` **$< 25\\,\\mu\\text{s}$ per Docker** contro picchi fino a **$9000\\,\\mu\\text{s}$ per KVM**.\n\n#### 3. Ecosistema Docker\n- Architettura Client-Server REST (`docker` CLI $\\leftrightarrow$ `dockerd` $\\leftrightarrow$ Docker Hub); immagini immutabili a layer R/O + layer R/W del container.\n- **Dockerfile**: `CMD` (sovrascrivibile da CLI) vs `ENTRYPOINT` (accoda argomenti CLI).\n- **Storage**: `tmpfs` (RAM) vs Bind Mount vs **Docker Volumes** (persistenti).\n- **Networking**: `bridge` (`-p Host:Cont`), `host`, `overlay` (VXLAN multi-host), `macvlan`. **Docker Compose** orchestra multi-container su singolo host (es. GraphApp: Flask + Neo4j + Jupyter).",
    "oral_tips": [
      "1. Citare il dato numerico del Benchmark IBM (`<25 µs` Docker vs `9000 µs` KVM): fa sempre un'ottima impressione.",
      "2. Evidenziare il compromesso di sicurezza: kernel condiviso = avvio in ms e densità altissima, ma isolamento leggermente minore rispetto a una VM."
    ],
    "tags": [
      "virtualizzazione",
      "hypervisor",
      "docker",
      "cgroups",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_07",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 7,
    "title": "Data Center Overlay VXLAN (RFC 7348): Incapsulamento MAC-in-UDP, BUM, BGP EVPN e Gateway L3",
    "question": "Spiegare perché nasce VXLAN nei Data Center cloud, la struttura del pacchetto MAC-in-UDP (overhead e MTU), la gestione del traffico BUM, il ruolo di BGP EVPN e il confronto tra Gateway L3 centralizzato e distribuito.",
    "topic": "Cap. 5 — VXLAN (Limiti DC, VTEP, Pacchetto, BUM, BGP EVPN, Gateway)",
    "topic_short": "Cap. 5 · VXLAN",
    "note": "Riassunto Cap. 5 — VXLAN",
    "answer": "#### 1. Motivazioni e Modello Underlay/Overlay\n**VXLAN (RFC 7348)** supera il limite delle 4094 VLAN 802.1Q, l'esplosione delle CAM Table e abilita la **Live Migration** delle VM su reti routed L3 (essenziale per il **consolidamento energetico**): crea una rete **Overlay L2** sopra una rete fisica **Underlay IP L3** (topologia **Spine-Leaf** con ECMP) tramite nodi **VTEP/NVE** (HW su switch Leaf o SW in hypervisor).\n\n#### 2. Pacchetto MAC-in-UDP e Overhead (50 Byte)\nOgni frame Ethernet interno è incapsulato in: **VXLAN Header (8 B, Flag `I=1`, VNI a 24 bit = 16,7 milioni di segmenti)** + **Outer UDP (8 B, Dst Port `4789`, Src Port = hash del flusso per ECMP)** + **Outer IPv4 (20 B, IP VTEP)** + **Outer Ethernet (14 B)**. Overhead = **50 B** (54 B con 802.1Q esterno) $\\implies$ richiede MTU underlay $\\ge 1550\\text{ B}$ (*Jumbo Frame*).\n\n#### 3. Traffico BUM e Controllo Dinamico BGP EVPN\n- **3 modalità BUM** (*Broadcast, Unknown Unicast, Multicast*): (1) *Ingress Replication* (copie unicast dal VTEP), (2) *Multicast Replication* (`225.0.0.1` + PIM), (3) *Centralized Replication* (flood proxy).\n- **BGP EVPN**: piano di controllo dinamico basato su MP-BGP NLRI che scopre automaticamente i VTEP, distribuisce preventivamente le coppie `(MAC, IP)` e abilita *ARP Suppression*, eliminando i tunnel manuali e il flooding BUM.\n\n#### 4. Gateway L3 (`VBDIF`): Centralizzato vs Distribuito\n- **Centralizzato (su Spine)**: semplice ma inefficiente per traffico **East-West** (effetto *hairpinning* fino allo Spine e tabelle ARP enormi).\n- **Distribuito (su Leaf)**: ogni Leaf instrada localmente il traffico inter-VNI East-West al primo hop con scalabilità orizzontale ottimale.",
    "oral_tips": [
      "1. Spiegare sempre il trucco della **porta UDP sorgente = hash del flusso interno** per far funzionare l'ECMP sull'underlay.",
      "2. Collegare VXLAN a **OpenStack Neutron (ML2)** e **Kubernetes Flannel**."
    ],
    "tags": [
      "vxlan",
      "evpn",
      "vtep",
      "datacenter",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_08",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 8,
    "title": "MPLS Completo: Shim Header, Spazio Etichette, PHP, Strutture Dati (FEC/ILM/NHLFE), LDP e QoS DiffServ",
    "question": "Descrivere l'architettura MPLS (LER/LSR, Shim Header 32 bit, spazio etichette e PHP, tabelle FIB/ILM/NHLFE, gestione TTL), il protocollo LDP (modalità e sicurezza Keychain/GTSM) e MPLS QoS (E-LSP/L-LSP e Tunnel Modes).",
    "topic": "Cap. 6 — MPLS (Control/Data Plane, Shim, Label, LDP, FEC/NHLFE, TTL, Security, QoS)",
    "topic_short": "Cap. 6 · MPLS",
    "note": "Riassunto Cap. 6 — MPLS, LDP, TTL, Security e QoS",
    "answer": "#### 1. Architettura, Shim Header e Tabelle di Inoltro\nMPLS unisce Control Plane IP e Data Plane a etichette (*Layer 2.5*): **Ingress LER (`PUSH`)** $\\to$ **Transit LSR (`SWAP`)** $\\to$ **Egress LER (`POP`)** lungo un **LSP** unidirezionale.\n- **Shim Header (32 bit)**: `Label (20b) | EXP (3b) | S (1b, 1=fondo stack) | TTL (8b)`; EtherType `0x8847` (unicast), `0x8848` (multicast).\n- **Spazio Etichette**: `0–15` riservate (**`3` = Implicit NULL per PHP**, `0`/`2` Explicit NULL, `1` Router Alert), `16–1023` statiche, `>=1024` dinamiche.\n- **PHP**: il penultimo LSR rimuove la label (`POP`) evitando il doppio lookup sull'Egress LER.\n- **Tabelle**: Ingress `FIB/FEC -> Tunnel ID -> NHLFE`; Transit `ILM -> Tunnel ID -> NHLFE`; `LSR-ID` sempre su **Loopback**.\n- **TTL**: *Uniform* vs *Pipe*; se `TTL=0` nel core senza rotta di ritorno, l'ICMP *Time Exceeded* è inoltrato **in avanti** fino all'Egress e poi rispedito alla sorgente.\n\n#### 2. LDP e Sicurezza\nDiscovery UDP (`224.0.0.2`), sessione TCP porta **`646`** (inizia l'IP trasporto più alto), distribuzione *upstream*. Default Huawei: **`DU + Ordered + Liberal`**. Sicurezza: **LDP Keychain** (rotazione chiavi; MD5 violato) + **GTSM** (controllo TTL 1-hop).\n\n#### 3. MPLS QoS DiffServ\nMapping `DSCP(8b) <-> EXP(3b) <-> 802.1p(3b)`. **E-LSP** (EXP codifica sia coda sia drop, $\\le 8$ classi) vs **L-LSP** (Label = coda, EXP = drop). Tunnel modes: **Uniform**, **Pipe** (richiede Explicit NULL, no PHP) e **Short Pipe** (usa PHP e DSCP del cliente).",
    "oral_tips": [
      "1. Ricordare il collegamento tra `Tunnel ID` (ponte tra FIB/ILM e NHLFE) e l'eccezione `TTL=0` in avanti.",
      "2. Saper spiegare chiaramente perché in **Pipe Mode** bisogna disabilitare il PHP usando Explicit NULL."
    ],
    "tags": [
      "mpls",
      "ldp",
      "php",
      "qos",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_09",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 9,
    "title": "Paradigma SDN e Protocollo OpenFlow (Architettura, Flow/Group/Meter Tables, Failover)",
    "question": "Illustrare l'architettura SDN a tre strati, le interfacce NBI/SBI, il funzionamento dettagliato di OpenFlow (messaggi, pipeline multi-tabella, Group Table e Meter Table) e la differenza tra Protection e Restoration.",
    "topic": "Cap. 7 — SDN, OpenFlow (Pipeline, Failover), Controllo, NFV (ETSI MANO) e SD-WAN",
    "topic_short": "Cap. 7 · SDN & OpenFlow",
    "note": "Riassunto Cap. 7 — SDN e Protocollo OpenFlow",
    "answer": "#### 1. Architettura SDN (Superamento della Network Ossification)\nSDN disaccoppia il **Control Plane** (logicamente centralizzato nel **Controller / NOS**, es. Ryu, OpenDaylight, iMaster NCE) dal **Data Plane** (switch semplici programmabili):\n- **Application Plane** $\\leftrightarrow$ **NBI** (REST API) $\\leftrightarrow$ **Control Plane** $\\leftrightarrow$ **SBI** (**OpenFlow**, NETCONF, OVSDB, BGP-LS) $\\leftrightarrow$ **Data Plane**.\n- Fisicamente il controller può essere *Centralized* o *Distributed* (con sincronizzazione e *deadline*). Abilita slicing, virtualizzazione di rete e **AI Closed-Loop** per superare l'O&M manuale reattivo.\n\n#### 2. Protocollo OpenFlow (Canale SSL/TCP)\n- **3 Classi Messaggi**: *Controller-to-Switch* (`Features`, `Flow-Mod`, `Packet-Out`), *Asynchronous* (`Packet-In`, `Port-Status`, `Flow-Removed`), *Symmetric* (`Hello`, `Echo`).\n- **Pipeline Multi-Tabella**: parte da Table 0, usa `Goto-Table` **solo in avanti** (no loop); ogni Flow Entry ha `Match L1–L4 (*)`, `Priority`, `Counters`, `Actions`, `Timeouts`, `Cookies`. Se manca match scatta la **Table-Miss** (priorità `0`).\n- **Group Tables (OF 1.3)**: `All` (multicast), `Select` (load balancing), `Indirect` (condivisione azione), **`Fast-Failover`** (primo bucket vivo).\n- **Meter Table (OF 1.3)**: rate policing SLA (marking DSCP/EXP o drop).\n\n#### 3. Modalità Operative e Failover\n- **Proattiva** (regole pre-installate, latenza zero) vs **Reattiva** (`Packet-In` $\\to$ `Flow-Mod`, flessibile ma latenza iniziale).\n- **Protection** (switchover immediato in hardware via `Fast-Failover Group`) vs **Restoration** (ricalcolo rotte dal controller dopo notifica guasto).",
    "oral_tips": [
      "1. Evidenziare che la **centralizzazione logica** non implica necessariamente un unico server fisico.",
      "2. Saper collegare OpenFlow al **Service Function Chaining (SFC)**."
    ],
    "tags": [
      "sdn",
      "openflow",
      "flow-table",
      "group-table",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_10",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 10,
    "title": "NFV (Architettura ETSI MANO) e Applicazione Aziendale SD-WAN",
    "question": "Descrivere l'architettura ETSI NFV MANO (macro-blocchi, ruoli di NFVO, VNFM e VIM, interfacce principali) e spiegare come l'SD-WAN risolve i limiti del Backhauling MPLS verso il Cloud.",
    "topic": "Cap. 7 — SDN, OpenFlow (Pipeline, Failover), Controllo, NFV (ETSI MANO) e SD-WAN",
    "topic_short": "Cap. 7 · NFV & SD-WAN",
    "note": "Riassunto Cap. 7 — NFV (ETSI MANO) e SD-WAN",
    "answer": "#### 1. NFV e Architettura ETSI MANO\n**NFV** sostituisce middlebox hardware proprietari con funzioni software (**VNF**) su server standard **COTS**, ottenendo rollout rapidi, riduzione TCO, elasticità *scale-in/out* ed ecosistema multi-vendor.\nI **4 macro-blocchi ETSI NFV**:\n1. **NFVI (*NFV Infrastructure*)**: risorse fisiche COTS + layer di virtualizzazione (Hypervisor/Container).\n2. **VNF + EM**: funzioni virtuali gestite da *Element Manager* secondo il modello **FCAPS** (*Fault, Configuration, Accounting, Performance, Security*).\n3. **OSS/BSS**: sistemi gestionali, CRM, billing e ordini dell'operatore.\n4. **NFV MANO (*Management and Orchestration*)**:\n   - **NFVO (*NFV Orchestrator*)**: orchestra l'intero Network Service end-to-end e le risorse globali (`Os-Ma`, `Or-Vnfm`, `Or-Vi`);\n   - **VNFM (*VNF Manager*)**: gestisce il ciclo di vita delle singole VNF (istanziazione, scaling, healing, termination — `Ve-Vnfm`);\n   - **VIM (*Virtualized Infrastructure Manager*)**: gestisce direttamente compute/storage/network della NFVI (esempio reale: **OpenStack**).\n\n#### 2. SD-WAN (Overlay + Underlay Transport-Agnostic)\nLe reti aziendali classiche convogliavano tutto il traffico delle filiali verso il data center centrale (**Backhauling MPLS**) anche per accedere a servizi Cloud SaaS, saturando i costosi link MPLS. **SD-WAN** costruisce un **Overlay cifrato transport-agnostic** sopra link eterogenei (MPLS, fibra broadband, 4G/5G, satellite) pilotato da un controller SDN centralizzato con **Application-Aware Forwarding (L7)** (es. voce su MPLS, traffico YouTube su broadband locale) e zero configurazione manuale di VPN/chiavi/ACL.",
    "oral_tips": [
      "1. Chiarire subito la relazione tra **SDN** e **NFV**: sono complementari ma ortogonali (puoi fare NFV senza SDN e viceversa, ma insieme sprigionano il massimo valore).",
      "2. Citare **OpenStack** come esempio concreto di **VIM** studiato nel corso."
    ],
    "tags": [
      "nfv",
      "mano",
      "sd-wan",
      "openstack",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_11",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 11,
    "title": "Segment Routing: SR-MPLS (SID, SRGB, SR-BE/SR-TE) e SRv6 (Header SRH e Network Programming)",
    "question": "Illustrare il paradigma Segment Routing come SDN Incrementale, confrontando SR-MPLS (Prefix/Node/Adj SID, SRGB, SR-BE vs SR-TE Strict/Loose, BGP-LS/PCEP/NETCONF) e SRv6 (Header SRH, Segments Left, assenza di POP e istruzioni End/End.X).",
    "topic": "Cap. 8 — Segment Routing: SR-MPLS (SID, SRGB, SR-BE/SR-TE) e SRv6",
    "topic_short": "Cap. 8 · Segment Routing",
    "note": "Riassunto Cap. 8 — Segment Routing (SR-MPLS e SRv6)",
    "answer": "#### 1. Principio del Segment Routing (SDN Incrementale)\nSupera **LDP** (niente TE, molti pacchetti) e **RSVP-TE** (stati per-tunnel su ogni nodo core) adottando **Source Routing**: il percorso è codificato solo sul nodo Ingress come lista di **SID**, lasciando il core **stateless**.\n\n#### 2. SR-MPLS\n- **3 SID**: **Prefix SID** (globale, subnet), **Node SID** (globale, Loopback del router $\\to$ SPF), **Adjacency SID** (locale ma visibile globalmente $\\to$ forza un link specifico).\n- **SRGB**: $\\text{OutLabel} = \\text{Start\\_SRGB}(\\text{NextHop}) + \\text{SID}$.\n- **SR-BE** (solo IGP OSPF/IS-IS + ECMP nativo, nessun controller) vs **SR-TE**: **Strict Explicit** (solo Adj SID, POP hop-by-hop) vs **Loose Explicit** (mix compatto Node SID + Adj SID). Orchestrazione SDN via **BGP-LS** (topologia), **PCEP** (calcolo percorsi PCE/PCC) e **NETCONF**.\n\n#### 3. SRv6 e Network Programming\n- Nessuno Shim MPLS: i SID sono indirizzi IPv6 a **128 bit** (`Locator : Function : Arguments`) elencati nell'Extension Header **SRH (`Routing Type = 4`)** in **ordine inverso** (`Segment List[n..0]`), elaborati *Bottom-Up* decrementando **`Segments Left (SL)`** da $n$ a $0$.\n- **Perché non si fa POP in SRv6**: (1) vincolo RFC 8200, (2) compatibilità **IPsec AH/ESP**, (3) *Path Backtracking* diagnostico.\n- **My Local SID Table**: **`End`** (= Node SID, lookup FIB), **`End.X`** (= Adj SID, OIF L3), funzioni VPN **`End.DT4/6`**, **`End.DX4/6/2`**; piena compatibilità con router IPv6 legacy (che guardano solo il `Locator`) e integrabile con **P4**.",
    "oral_tips": [
      "1. Saper elencare al volo i **3 motivi** per cui SRv6 non fa POP dei SID.",
      "2. Ricordare il trade-off di overhead: 4 Byte/SID in SR-MPLS contro 16 Byte/SID in SRv6."
    ],
    "tags": [
      "segment-routing",
      "sr-mpls",
      "srv6",
      "srh",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_12",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 12,
    "title": "Cloud Computing: Modelli NIST, Serverless, AWS (Storage & Security Groups) ed Edge/Fog/MEC",
    "question": "Esporre caratteristiche NIST, modelli di servizio e deployment del Cloud Computing, il funzionamento del Serverless (Micro-VM), i 3 livelli di storage AWS e il continuum Edge/Fog/MEC/Cloudlet.",
    "topic": "Cap. 9 — Cloud Computing (Data Center, NIST, Serverless, Sicurezza, AWS/Azure, Edge)",
    "topic_short": "Cap. 9 · Cloud & Edge",
    "note": "Riassunto Cap. 9 — Cloud Computing, AWS/Azure ed Edge",
    "answer": "#### 1. Modelli NIST, Economia Cloud e Serverless\n- **6 Caratteristiche NIST**: *On-demand self-service*, *Broad network access*, *Resource pooling*, *Rapid elasticity*, *Measured service* (vettore multidimensionale), più multi-tenancy.\n- **Servizi**: **IaaS** (EC2, OpenStack), **PaaS** (Azure App Service), **SaaS** (O365 — *SaaS Maturity Levels 1–4*). **Deployment**: *Public, Private, Community, Hybrid* (*Cloud Bursting*). Il Cloud non conviene per app monolitiche single-thread o carichi costanti 24/7.\n- **Serverless (AWS Lambda)**: esecuzione *event-driven* su **Micro-VM (~20 ms)** senza shell né server da gestire; ottimo per eventi asincroni ma inadatto a *hard real-time* per via del *cold start*.\n\n#### 2. Amazon AWS: Compute, 3 Storage e Security Groups\n- **EC2** (AMI, Auto-Scaling, Regions & Availability Zones), **RDS**.\n- **3 Storage**: (1) **Instance Store** (effimero locale), (2) **EBS** (*Block Storage* persistente), (3) **S3** (*Object Storage* REST).\n- **3-Tier Security Groups**: firewall stateful granulari a catena (`Web :443 -> App -> DB`).\n\n#### 3. Continuum Edge / Fog / MEC / Cloudlet\n**Cloud Centrale > Fog (FCN) > Edge / MEC (5G RAN) & Cloudlet (WLAN 1-hop)**. Scambia la capacità illimitata del Data Center centrale con **bassa latenza** e **Data Locality** (privacy/banda), ideale per IoT e applicazioni real-time (es. cluster Edge `k3s`).",
    "oral_tips": [
      "1. Ricordare sempre il parallelismo storage **AWS ↔ OpenStack**: Instance Store ↔ Ephemeral, EBS ↔ Cinder, S3 ↔ Swift.",
      "2. Citare i rischi specifici del Cloud: **Spectre/Meltdown**, **Snapshot Sprawl** (risurrezione virus) e backup **air-gapped**."
    ],
    "tags": [
      "cloud",
      "serverless",
      "aws",
      "edge",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_13",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 13,
    "title": "Architettura Completa di OpenStack: AMQP/RabbitMQ, Keystone, Glance, Nova, Neutron, Cinder e Swift",
    "question": "Illustrare l'architettura modulare di OpenStack spiegando il ruolo del broker AMQP/RabbitMQ, dei 4 nodi e dei servizi core (Keystone, Glance, Nova Scheduler, Neutron ML2 + Floating IP, Cinder e Swift).",
    "topic": "Cap. 10A — OpenStack Core (Architettura, RabbitMQ, Keystone/Fernet, Glance, Nova, Neutron, Storage)",
    "topic_short": "Cap. 10A · OpenStack Core",
    "note": "Riassunto Cap. 10 — OpenStack Core",
    "answer": "#### 1. Architettura Distribuita, AMQP e Reti\nOpenStack (licenza **Apache v2**, Python) separa **REST esterno** (Horizon, CLI unificata `openstack`, SDK) dal broker asincrono **AMQP / RabbitMQ interno**, che rende i servizi **loosely coupled** ed evita la perdita di richieste su errori HTTP. I DB relazionali (MariaDB) salvano **solo metadati**.\n- **4 Nodi**: Controller (DB, RabbitMQ, Horizon, Keystone, NTP), Compute (KVM in prod / **QEMU** in lab VBox, overcommit CPU 16:1 ma **RAM 1:1**), Block (Cinder), Object (Swift).\n- **3 Reti**: Management (`10.0.0.0/24`, invisibile alle VM), Provider (L2 fisica bridged), Self-Service (overlay **VXLAN**).\n\n#### 2. Servizi Core di OpenStack\n- **Keystone (IdP)**: 6 sotto-servizi (*Identity, Resource, Assignment, Token, Catalog [admin/internal/public], Policy RBAC*); namespace Domini/Progetti e token evoluti **`UUID` $\\to$ `PKI/PKIZ` $\\to$ `Fernet` (`<250 B`, MessagePack, AES+HMAC, Memcached) $\\to$ `JWS`**.\n- **Glance**: immagini VM (`QCOW2`/`Raw`/`AMI`, stato **`active`**, 4 visibilità), Domain Controller e **DBAL**.\n- **Nova**: Compute con **Placement** (condiviso con Zun), **`nova-conductor`** (scudo DB), **Cells** ad albero e **Nova Scheduler** in 2 fasi (**Filtering** $\\to$ **Weighting** su RAM libera default).\n- **Neutron**: plugin **ML2** (*Type Drivers* VXLAN/VLAN/GRE + *Mechanism Drivers* OVS, ODL/Ryu, Calico), triade `Network -> Subnet -> Port` e **Floating IP** (NAT 1:1 trasparente su router virtuale).\n- **Storage**: **Cinder** (Block, EBS) vs **Swift** (Object REST, **CAP AP**, **Ring** consistent hashing, 3 repliche, demoni **Auditor / Updater / Replicator**).",
    "oral_tips": [
      "1. La coppia **REST esterno vs AMQP/RabbitMQ interno** e l'evoluzione dei **Token Keystone** sono tra i temi preferiti del docente.",
      "2. Saper tracciare rapidamente la sequenza di avvio di una VM: Utente $\to$ Keystone (Token) $\to$ Nova API $\to$ Scheduler $\to$ Glance (Immagine) $\to$ Neutron (Porta/IP) $\to$ Compute."
    ],
    "tags": [
      "openstack",
      "keystone",
      "nova",
      "neutron",
      "swift",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_14",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 14,
    "title": "OpenStack Telemetria (Ceilometer, Gnocchi, Aodh) e Orchestrazione Heat (HOT & Auto-Scaling)",
    "question": "Descrivere l'architettura di telemetria OpenStack (Ceilometer, Gnocchi, Aodh) e illustrare come Heat orchestra uno stack di Auto-Scaling tramite template HOT, nested stack e doppia soglia.",
    "topic": "Cap. 10B — OpenStack Telemetria & Orchestrazione (Ceilometer, Gnocchi, Aodh, Heat)",
    "topic_short": "Cap. 10B · Telemetria & Heat",
    "note": "Riassunto Cap. 10 — Ceilometer, Gnocchi, Aodh e Heat",
    "answer": "#### 1. Catena di Telemetria (Ceilometer → Gnocchi → Aodh)\n- **Ceilometer**: raccoglie statistiche di utilizzo (CPU, RAM, disco, rete) tramite **Compute Agent** (sui nodi Compute), **Central Agent** (sul Controller) e **Notification Agent** (invio affidabile via **AMQP / RabbitMQ**).\n- **Gnocchi**: database *time-series* che **pre-aggrega i dati prima di memorizzarli**, garantendo query rapidissime.\n- **Aodh** (*Monitoring aaS*): composto da API Server, **Alarm Evaluator**, **Notification Listener** e **Alarm Notifier**. Stati allarme: **`ok`**, **`alarm`**, **`insufficient data`** (normale solo all'avvio; se persiste indica guasto o desincronizzazione con Ceilometer/Gnocchi).\n\n#### 2. Orchestrazione Heat e Template HOT (YAML)\n- **Stack**: aggregato completo di risorse multi-tenant (VM, reti, subnet, router, security group).\n- **Sezioni obbligatorie HOT**: solo **`heat_template_version`** e **`resources`** (più opzionali `parameters` con `default`, **`hidden: true`** per password e **`constraints`**, `outputs` con `get_attr`, `conditions`).\n\n#### 3. Auto-Scaling a 3 File e Doppia Soglia (60% / 15%)\n- **`env.yaml`** (parametri: CirrOS, `m1.nano`, `granularity = 300 s`, `cooldown = 180 s`, `threshold_high = 60%`, `threshold_low = 15%`), **`basic-server-template.yaml`** (*nested stack* della singola VM + porta Neutron), **`autoscaling-template.yaml`** (`OS::Heat::AutoScalingGroup` con `min_size: 1`, `max_size: 3`, `metadata` `stack_id`, due `OS::Heat::ScalingPolicy` `+1`/`-1`, due allarmi `OS::Aodh::GnocchiAggregationByResourcesAlarm` con `gt 60` e `lt 15`).\n- **Perché due soglie (60% e 15%)**: evita il comportamento oscillante continuo (*flapping* crea/cancella) che si avrebbe con una soglia unica, stabilizzando la CPU nella fascia `[15%, 60%]`.",
    "oral_tips": [
      "1. Spiegare bene il ruolo della **pre-aggregazione in Gnocchi** e il significato diagnostico di **`insufficient data`** persistente.",
      "2. Sottolineare il motivo delle **due soglie diverse (60% vs 15%)** + `cooldown` di 180 s per evitare oscillazioni continue."
    ],
    "tags": [
      "openstack",
      "ceilometer",
      "gnocchi",
      "aodh",
      "heat",
      "hot",
      "autoscaling",
      "cap-10b"
    ]
  },
  {
    "id": "vn_prof_15",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 15,
    "title": "Legge di Little, Fattore di Utilizzazione, Catene di Markov Tempo-Continue e Generatore Q",
    "question": "Enunciare e discutere la Legge di Little, il fattore di utilizzazione ρ (Erlang), la proprietà di assenza di memoria delle CTMC, le equazioni di Chapman-Kolmogorov, il Generatore Infinitesimale Q e il calcolo di transitorio (Laplace) ed equilibrio statistico.",
    "topic": "Cap. 11A — Sistemi a Coda (Modello, Kendall, Little, Erlang) e Catene di Markov CTMC",
    "topic_short": "Cap. 11A · Code & Markov",
    "note": "Riassunto Cap. 11 — Modello Code, Little, Erlang e CTMC",
    "answer": "#### 1. Legge di Little e Utilizzazione\nPer qualsiasi sistema a code stazionario (WSS), indipendentemente dalle distribuzioni $A, B$ e dalla disciplina:\n$$\\bar{N} = \\lambda T \\qquad (\\bar{N}_q = \\lambda W,\\quad T = W + \\bar{x},\\quad \\text{con perdite } \\lambda' = \\lambda(1-p))$$\nIl **fattore di utilizzazione** per $m$ serventi è $\\rho = \\frac{\\lambda}{m\\mu}$ (stabilità $\\rho < 1$; per $m=1$, $\\rho = 1 - p_0$), mentre $A = \\frac{\\lambda}{\\mu} = m\\rho$ è il traffico in **Erlang**.\n\n#### 2. Catene di Markov Tempo-Continue (CTMC) e Generatore $\\mathbf{Q}$\nLa proprietà **memoryless** impone tempi di permanenza **esponenziali** (o geometrici a tempo discreto). Dalle equazioni di **Chapman-Kolmogorov** $\\mathbf{H}(s,t) = \\mathbf{H}(s,u)\\mathbf{H}(u,t)$ si deriva il **Generatore Infinitesimale $\\mathbf{Q}$** (*rate matrix*):\n- $q_{ij} \\ge 0$ ($i \\ne j$, tassi di transizione $q_{ij} = 1/\\bar{T}_{ij}$);\n- $q_{ii} = -\\sum_{j \\ne i} q_{ij} < 0 \\implies$ **ogni riga somma rigorosamente a $0$**.\n- Equazioni differenziali: Forward $\\dot{\\mathbf{H}} = \\mathbf{H}\\mathbf{Q}$, Backward $\\dot{\\mathbf{H}} = \\mathbf{Q}\\mathbf{H}$ e vettore di stato $\\dot{\\boldsymbol{\\pi}}^T(t) = \\boldsymbol{\\pi}^T(t)\\mathbf{Q}$.\n\n#### 3. Transitorio (Laplace) ed Equilibrio Statistico\n- **Soluzione transitoria** (catena omogenea $\\implies$ WSS): $\\boldsymbol{\\pi}^T(t) = \\boldsymbol{\\pi}^T(0)e^{\\mathbf{Q}t}$ con $e^{\\mathbf{A}t} = \\mathcal{L}^{-1}[(s\\mathbf{I}-\\mathbf{A})^{-1}]$ (attenzione: $e^{\\mathbf{A}t}e^{\\mathbf{B}t} = e^{(\\mathbf{A}+\\mathbf{B})t}$ solo se $\\mathbf{A}\\mathbf{B}=\\mathbf{B}\\mathbf{A}$).\n- **Equilibrio statistico** (catena irriducibile ed ergodica, $\\dot{\\boldsymbol{\\pi}} = \\mathbf{0}$): $$\\boldsymbol{\\pi}^T\\mathbf{Q} = \\mathbf{0}, \\qquad \\sum_j \\pi_j = 1$$ (una riga di $\\mathbf{Q}$ è linearmente dipendente; leggibile anche per **ispezione visiva**: flusso uscente = flusso entrante per ogni stato).",
    "oral_tips": [
      "1. Ricordare sempre le **tre proprietà della matrice $\\mathbf{Q}$**: fuori diagonale $\\ge 0$, diagonale $<0$, somma riga $= 0$.",
      "2. Sottolineare che l'equilibrio $\\boldsymbol{\\pi}^T\\mathbf{Q} = \\mathbf{0}$ ha rango $N-1$, quindi la condizione $\\sum \\pi_j = 1$ è sempre indispensabile."
    ],
    "tags": [
      "little",
      "markov",
      "generatore-q",
      "laplace",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_16",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 16,
    "title": "Processi di Nascita e Morte, Processo di Poisson e Sistema M/M/1 Completo",
    "question": "Derivare la soluzione di equilibrio dei processi di Nascita e Morte, caratterizzare il Processo di Poisson (e la distribuzione di Erlang(k)) e illustrare in dettaglio il sistema M/M/1 (distribuzione, effetto asintoto, mismatch vs D/D/1, w(t), s(t) e percentili).",
    "topic": "Cap. 11B — Nascita-Morte, Processo di Poisson, Erlang(k), Blocco/Ritardo e Sistema M/M/1",
    "topic_short": "Cap. 11B · Poisson & M/M/1",
    "note": "Riassunto Cap. 11 — Nascita-Morte, Poisson e M/M/1",
    "answer": "#### 1. Nascita-Morte, Poisson ed Erlang($k$)\nPer una CTMC tridiagonale (tassi $\\lambda_k, \\mu_k$), l'equilibrio di taglio dà $p_k = p_0 \\prod_{i=0}^{k-1} \\frac{\\lambda_i}{\\mu_{i+1}}$.\n- **Processo di Poisson** (pura nascita $\\lambda$ costante): $P_k(t) = \\frac{(\\lambda t)^k}{k!}e^{-\\lambda t}$ con **$E[k]=\\text{Var}[k]=\\lambda t$**; equivalente ad interarrivi esponenziali i.i.d.; gode di *splitting* e distribuzione uniforme degli arrivi in $[0,t]$. La somma di $k$ esponenziali i.i.d. segue una **Erlang($k$)** con trasformata $\\Pi(s)=[\\lambda/(s+\\lambda)]^k$.\n\n#### 2. Sistema $M/M/1$ ($\\rho = \\lambda/\\mu < 1$)\n- **Stato (geometrica)**: $p_k = (1-\\rho)\\rho^k$; **medie**: $\\bar{k} = \\frac{\\rho}{1-\\rho}$, $\\bar{l} = \\frac{\\rho^2}{1-\\rho}$, $T = \\frac{1}{\\mu-\\lambda} = \\frac{1/\\mu}{1-\\rho}$, $W = \\frac{\\rho}{\\mu(1-\\rho)}$, $P_r = \\bar{h} = \\rho$.\n- **Effetto Asintoto & Mismatch vs $D/D/1$**: per $\\rho \\to 1$, $T \\to \\infty$ (a $\\rho=0{,}9$, $T = 10\\bar{x}$!), mentre in $D/D/1$ con $\\rho<1$ la coda è sempre nulla ($W=0$): la causa della coda è la **variabilità stocastica**!\n- **Densità e Percentili**:\n  - Tempo di attesa in coda (**densità mista** con impulso in 0!): $w(t) = (1-\\rho)\\delta(t) + \\lambda(1-\\rho)e^{-\\mu(1-\\rho)t}$, $F_w(t) = 1 - \\rho e^{-\\mu(1-\\rho)t}$, $w_r = \\frac{1}{\\mu(1-\\rho)}\\ln\\!\\left(\\frac{\\rho}{1-r}\\right)$.\n  - Tempo di sistema (**esponenziale continua pura**!): $s(t) = \\mu(1-\\rho)e^{-\\mu(1-\\rho)t}$, $F_s(t) = 1 - e^{-\\mu(1-\\rho)t}$, $s_r = T\\ln\\!\\left(\\frac{1}{1-r}\\right)$.",
    "oral_tips": [
      "1. Saper spiegare il significato fisico della delta di Dirac $(1-\\rho)\\delta(t)$ in $w(t)$ (è la probabilità $p_0$ di servire subito il pacchetto senza attendere).",
      "2. Evidenziare il paradosso apparente: $w(t)$ è mista, ma sommando il tempo di servizio $x(t)$ si ottiene $s(t)$ esponenziale **pura continua**!"
    ],
    "tags": [
      "poisson",
      "mm1",
      "asintoto",
      "percentili",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_17",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 17,
    "title": "Sistemi Multi-Servente: M/M/∞ (Serverless), M/M/m (Erlang-C), M/M/m/m (Erlang-B) e Reti di Code",
    "question": "Derivare dai processi di Nascita e Morte i sistemi M/M/∞, M/M/m (Erlang-C) e M/M/m/m (Erlang-B diretta e ricorsiva), discutendone applicazioni ingegneristiche (Serverless, Call Center, DHCP, PABX) e complessità delle Reti di Code.",
    "topic": "Nota 12 Maggio (In Attesa Revisione) — M/M/∞, M/M/m (Erlang-C), M/M/m/m (Erlang-B)",
    "topic_short": "12 Maggio · Erlang-B/C",
    "note": "Nota 12 Maggio (Invariata)",
    "answer": "Dalla formula generale di Nascita e Morte con $\\lambda_k = \\lambda$ e $A_0 = \\lambda/\\mu$:\n\n#### 1. $M/M/\\infty$ (Serverless / AWS Lambda)\nCon $\\mu_k = k\\mu$ (sempre stabile), si ottiene la legge di **Poisson** $p_k = \\frac{A_0^k}{k!}e^{-A_0}$ con $\\bar{k} = A_0$ e $T = 1/\\mu$. Modella il **Serverless** ideale (ogni richiesta avvia una micro-VM dedicata).\n\n#### 2. $M/M/m$ e Formula di Erlang-C\nCon $\\mu_k = \\min(k,m)\\mu$ e $\\rho = \\frac{A_0}{m} < 1$, la probabilità di attesa in coda è data da **Erlang-C**:\n$$C(m, A_0) = \\frac{\\frac{A_0^m}{m!(1-\\rho)}}{\\sum_{k=0}^{m-1}\\frac{A_0^k}{k!} + \\frac{A_0^m}{m!(1-\\rho)}}, \\qquad W = \\frac{C(m, A_0)}{m\\mu(1-\\rho)}$$\n\n#### 3. $M/M/m/m$ e Formula di Erlang-B (Perdita Pura)\nCon $L=0$ (nessuna coda), la probabilità di blocco è la **Formula di Erlang-B**:\n$$B(m, A_0) = \\frac{A_0^m / m!}{\\sum_{j=0}^m A_0^j / j!} \\quad \\Longleftrightarrow \\quad B(k, A_0) = \\frac{A_0 B(k-1, A_0)}{k + A_0 B(k-1, A_0)},\\; B(0, A_0)=1$$\n- **Economie di scala**: il rendimento $\\eta = \\frac{A_0(1-B)}{m}$ cresce con $m$ (es. **DHCP 100 Erl**: 117 IP centralizzati vs 500 distribuiti; **PABX** 28 linee a moduli di 4).\n- **Reti di Code** (es. pipeline OpenStack Nova/RabbitMQ/Keystone o catene VNF): i flussi in uscita da code con blocchi o priorità perdono in generale la proprietà di Poisson, rendendo l'analisi esatta difficile e motivando la simulazione.",
    "oral_tips": [
      "1. Ricordare sempre la **forma ricorsiva di Erlang-B** e spiegare che serve a evitare overflow numerici di $m!$ e $A_0^m$.",
      "2. Sottolineare il ponte con la tua tesina (simulazione $M/M/1$ e $M/M/m/m$ + insensibilità $M/G/m/m$)."
    ],
    "tags": [
      "erlang-b",
      "erlang-c",
      "serverless",
      "pabx",
      "dhcp",
      "esame-prof"
    ]
  },
  {
    "id": "vn_prof_18",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Prof. Reali)",
    "number": 18,
    "title": "Kubernetes: Control Plane, Worker, Workload Resources, Services L4, Ingress L7 e Secret",
    "question": "Descrivere l'architettura di un cluster Kubernetes (Control Plane e Worker), le principali risorse Workload (Pod, Deployment, StatefulSet, DaemonSet, Job), le 5 tipologie di Service e il funzionamento di Ingress e Secret.",
    "topic": "Nota 19 Maggio (In Attesa Revisione) — Kubernetes",
    "topic_short": "19 Maggio · Kubernetes",
    "note": "Nota 19 Maggio (Invariata)",
    "answer": "#### 1. Control Plane (Master) e Worker Node\n- **Control Plane**: **`kube-apiserver`** (REST hub scalabile orizzontalmente), **`etcd`** (KV DB coerente dello stato cluster — **backup obbligatorio!**), **`kube-scheduler`** (placement CPU/RAM/affinity), **`kube-controller-manager`** (Node, Replication, Endpoints, ServiceAccount/Token loops), **`cloud-controller-manager`** (solo su cloud provider, **assente on-premises**).\n- **Worker Node**: **`kubelet`** (esegue `PodSpec`), **`kube-proxy`** (bilanciamento Service via `iptables`/`netfilter`), **Container Runtime CRI** (`containerd`, Docker, CRI-O) + add-on `kube-system` (**`KubeDNS`/`CoreDNS`**, **Metric Server**).\n\n#### 2. Workload Resources (Gestione Dichiarativa YAML)\n- **Pod**: unità minima effimera (1+ container *tightly coupled*, stesso IP e Network Namespace); agganciato via **Label & Selector**.\n- **Deployment** (+ **ReplicaSet**): app stateless, rolling update e self-healing; **StatefulSet**: identità *sticky* + storage durevole (PVC); **DaemonSet**: 1 copia per ogni nodo; **Job / CronJob**: task fino a completamento (`TTL-after-finished`).\n\n#### 3. Services (L4), Ingress (L7) e Secret\n- **5 Service**: **`ClusterIP`** (default, VIP interno), **`NodePort`** (`30000–32767` su ogni nodo), **`LoadBalancer`** (unico IP esterno L4, include NodePort + ClusterIP), **`ExternalName`** (`CNAME` DNS senza proxying), **`Headless`** (`clusterIP: None`, no `kube-proxy`). Porte YAML: `nodePort` (nodo) $\\to$ `port` (service) $\\to$ `targetPort` (container nel Pod).\n- **Ingress (L7)**: non è un Service; opera sopra i Service per path-based routing (`/service1`, `/service2`), virtual host e **terminazione TLS** tramite risorse **`Secret` (Base64)**. Richiede l'installazione esplicita di un **Ingress Controller** (es. NGINX, Traefik), non attivo di default.",
    "oral_tips": [
      "1. Non confondere mai `nodePort`, `port` e `targetPort` (ricordare la best practice della porta nominata `http-web-svc`).",
      "2. Sottolineare che senza un **Ingress Controller** installato, un manifesto `kind: Ingress` non instrada alcun traffico."
    ],
    "tags": [
      "kubernetes",
      "services",
      "ingress",
      "secret",
      "esame-prof"
    ]
  },
  {
    "id": "vn_gen_01",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 1,
    "title": "Confronto Overlay & Incapsulamento: 802.1Q, VXLAN, MPLS e SRv6",
    "question": "Confrontare le principali tecnologie di incapsulamento e virtualizzazione di trasporto studiate nel corso (VLAN 802.1Q, VXLAN, MPLS/SR-MPLS, SRv6) per livello ISO/OSI, spazio identificativi, overhead e caso d'uso.",
    "topic": "Cap. 3 / Cap. 5 / Cap. 6 / Cap. 8 — Confronto Incapsulamento",
    "topic_short": "Confronto Overlay",
    "note": "Riassunto Cap. 3, 5, 6, 8 — 802.1Q, VXLAN, MPLS, SRv6",
    "answer": "| Tecnologia | Livello / Trasporto | Spazio ID | Overhead | Caso d'Uso Tipico |\n| :--- | :--- | :--- | :--- | :--- |\n| **VLAN 802.1Q** | L2 (EtherType `0x8100`) | 12 bit (**4.094**) | **4 Byte** | Segmentazione LAN aziendali e campus |\n| **VXLAN (RFC 7348)** | L2-over-L3/UDP (`4789`) | 24 bit (**16,7M VNI**) | **50 Byte** (54 B c/802.1Q) | Data Center Spine-Leaf, Live Migration, OpenStack Self-Service, K8s Flannel |\n| **MPLS / SR-MPLS** | L2.5 (`0x8847`/`0x8848`) | 20 bit (**~1M Label**) | **4 Byte / label** | Dorsali ISP, L3VPN/L2VPN, QoS DiffServ, SR-TE |\n| **SRv6 (SRH)** | L3 IPv6 (Routing Type `4`) | **128 bit** (`Locator:Func:Args`) | **8 B + 16 B / SID** | Backbone IPv6 nativi, Network Programming (`End`/`End.X`), migrazione incrementale |",
    "oral_tips": [
      "1. Ricordare sempre il calcolo dell'MTU sull'underlay per VXLAN (`1500 + 50 = 1550 B` → Jumbo Frame).",
      "2. Sottolineare il passaggio da **stati nel core** (RSVP-TE/LDP) a **core stateless** (Segment Routing)."
    ],
    "tags": [
      "vlan",
      "vxlan",
      "mpls",
      "srv6",
      "overhead",
      "confronto"
    ]
  },
  {
    "id": "vn_gen_02",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 2,
    "title": "Confronto Architetturale: Keystone Token (UUID vs PKI/PKIZ vs Fernet vs JWS)",
    "question": "Confrontare in dettaglio le 4 generazioni di Token in OpenStack Keystone (UUID, PKI/PKIZ, Fernet e JWS), evidenziando colli di bottiglia, dimensioni, formato binario e rotazione delle chiavi.",
    "topic": "Cap. 10A — OpenStack Core (Keystone Token UUID vs PKI vs Fernet)",
    "topic_short": "Cap. 10A · Token Keystone",
    "note": "Riassunto Cap. 10 — Keystone Token & Fernet",
    "answer": "| Generazione | Dimensione | Stato DB Keystone | Meccanismo Crittografico | Pro / Contro Chiave |\n| :--- | :--- | :--- | :--- | :--- |\n| **1. `UUID`** | 16 B (128 bit) | **Stateful (DB)** | Nessuno (ID casuale UUIDv4) | Collo di bottiglia su Keystone ('triangolo di traffico') + crescita infinita DB (*pruning*). |\n| **2. `PKI` / `PKIZ`** | **~1.700+ B** (enormi) | Quasi stateless | Firma CA asimmetrica + *Service Catalog* dentro | Validazione locale, ma header HTTP giganteschi e distribuzione certificati/revoche complessa. |\n| **3. `Fernet`** *(default)* | **< 250 B** | **Zero DB (Stateless!)** | **MessagePack** (18 B vs 27 B JSON) + **AES-CBC (IV)** + **HMAC SHA-256** | Leggerissimi, nessuna crescita DB, accelerati con **Memcached** e **Key Rotation** (`Primary`/`Staged`/`Secondary` in `/etc/keystone/fernet-keys`). |\n| **4. `JWS`** *(da Stein)* | Compatti | **Zero DB** | JSON firmato asimmetricamente (non cifrato) | Pensati per cloud **geo-distribuite** dove sincronizzare chiavi simmetriche Fernet tra regioni lontane è scomodo. |\n\n#### Rotazione Chiavi Fernet senza Downtime\nKeystone usa 3 stati di chiave: **Primary** (cifra nuovi token + valida), **Secondary** (valida vecchi token non ancora scaduti) e **Staged** (pronta a diventare Primary al ciclo successivo).",
    "oral_tips": [
      "1. Saper dire immediatamente le dimensioni: `16 B` (UUID) $\\to$ `~1700 B` (PKI) $\\to$ `<250 B` (Fernet).",
      "2. Ricordare **MessagePack** (serializzazione binaria compatta) e **Memcached** (cache RAM per i token validati)."
    ],
    "tags": [
      "openstack",
      "keystone",
      "fernet",
      "token",
      "confronto"
    ]
  },
  {
    "id": "vn_gen_03",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 3,
    "title": "Confronto Storage tra Ambienti Virtuali: Docker, OpenStack e Kubernetes",
    "question": "Confrontare i modelli di storage effimero e persistente nei tre pilastri cloud del corso: Docker, OpenStack (Cinder/Swift) e Kubernetes (Volumi regolari vs PV/PVC).",
    "topic": "Cap. 4 / Cap. 10A / 19 Maggio — Confronto Storage Virtuale",
    "topic_short": "Confronto Storage",
    "note": "Riassunto Cap. 4, 10 (+ 19 Maggio)",
    "answer": "| Piattaforma | Storage Effimero | Storage Persistente a Blocchi / Volumi | Object Storage (REST) |\n| :--- | :--- | :--- | :--- |\n| **Docker** | Layer R/W del container + `tmpfs` (RAM) | **Bind Mount** (path host) e **Docker Volumes** (gestiti da Docker, portabili) | Esterno (es. S3/Swift via API) |\n| **OpenStack** *(e AWS)* | **Ephemeral disk** *(AWS Instance Store)*: perso al terminate VM | **Cinder** *(AWS EBS)*: volumi montabili su singola VM (`cinder-api/scheduler/volume`) | **Swift** *(AWS S3)*: REST multi-tenant, **CAP AP**, Ring, 3 repliche, Auditor/Updater/Replicator |\n| **Kubernetes** | **Volumi regolari di Pod** (`volumeMounts`): condivisi tra container del Pod ma persi alla morte del Pod | **`PersistentVolume` (PV) + `PersistentVolumeClaim` (PVC)**: indipendenti dal Pod, abbinati a **`StatefulSet`**, **espandibili dinamicamente ma NON riducibili** | Esterno (S3/Swift/MinIO) |\n\n#### Filo Conduttore Architetturale\nIn tutti e tre i mondi i workload di calcolo (container, VM stateless, Pod) sono progettati per essere **effimeri e sostituibili**, mentre lo stato durevole va sempre disaccoppiato in risorse di storage dedicate.",
    "oral_tips": [
      "1. Questo confronto trasversale su 3 tecnologie diverse dimostra visione sistemistica da ingegnere magistrale.",
      "2. Non dimenticare la regola K8s sui PV: **si possono espandere dinamicamente, ma mai ridurre**."
    ],
    "tags": [
      "storage",
      "docker",
      "cinder",
      "swift",
      "pvc",
      "confronto"
    ]
  },
  {
    "id": "vn_gen_04",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 4,
    "title": "Auto-Scaling a Confronto: OpenStack Heat (Nested Stack & Isteresi) vs Kubernetes HPA (k3s & JMeter)",
    "question": "Confrontare i due meccanismi di Auto-Scaling studiati in laboratorio: OpenStack Heat (Ceilometer/Gnocchi/Aodh + Nested Stack YAML) e Kubernetes HPA (Metric Server + k3s + JMeter).",
    "topic": "Cap. 10B / 19 Maggio — Auto-Scaling Heat vs Kubernetes HPA",
    "topic_short": "Cap. 10B · Auto-Scaling",
    "note": "Riassunto Cap. 10 (+ 19 Maggio)",
    "answer": "#### 1. OpenStack Auto-Scaling con Heat (Lezione 18 — livello VM)\n- **Filiera**: `Ceilometer` (agenti AMQP) $\\to$ `Gnocchi` (TSDB con pre-aggregazione in scrittura) $\\to$ `Aodh` (allarmi `ok`/`alarm`/`insufficient data` su *sliding window*) $\\to$ webhook **`Heat`** autenticato tramite **Keystone Trust (`trust+http:`)**.\n- **Struttura HOT Nested Stack (3 file)**: `env.yaml`, `basic-server-template.yaml` (VM CirrOS), `autoscaling-template.yaml` (`min=1, max=3`).\n- **Anti-flapping**: doppia soglia con **isteresi CPU (`> 60%` scale-out / `< 15%` scale-in)** + **`cooldown = 180 s`**. Testato via CLI saturando la vCPU con `yes > /dev/null`.\n\n#### 2. Kubernetes HPA su Cluster Edge `k3s` (Lezione 23 — livello Pod/Container)\n- **Filiera**: `kubelet` $\\to$ **Metric Server** (nativo, API JSON, polling **15 s**) $\\to$ **HPA** (`kubectl autoscale deployment hello-go -n openfaas-fn --cpu-percent=30 --min=1 --max=10`).\n- **Soglia in Millicore**: `--cpu-percent=30` si calcola rispetto a **`resources.requests.cpu: 50m`** (non alla CPU fisica del nodo!).\n- **Risultati Lab JMeter (4 Raspberry Pi 4)**: **30.000 richieste HTTP** (30 thread $\\times$ 1000, ramp-up 30 s) $\\to$ CPU da `3m` a `147m`, scale `1 -> 10` repliche con **0 errori**.\n- **Anti-flapping**: **Cooldown** default **5 minuti** (ridotto a 1 min in demo); attenzione all'**overhead nascosto del Control Plane** non misurato dal Metric Server e alla coerenza del `--min`.",
    "oral_tips": [
      "1. Evidenziare la scala temporale: OpenStack scala **VM** (decine di secondi/minuti), Kubernetes HPA scala **Pod** (secondi).",
      "2. Sottolineare il ruolo di **Keystone Trust** in Heat (evita fallimenti del webhook alla scadenza del token utente)."
    ],
    "tags": [
      "autoscaling",
      "heat",
      "hpa",
      "k3s",
      "confronto"
    ]
  },
  {
    "id": "vn_gen_05",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 5,
    "title": "Teorema di Insensibilità di Erlang-B (M/G/m/m) ed Economie di Scala (DHCP e PABX)",
    "question": "Spiegare il Teorema di Insensibilità per i sistemi M/G/m/m e dimostrare con gli esempi del corso (DHCP 117 vs 500 IP e centralino PABX) perché la centralizzazione delle risorse produce economie di scala.",
    "topic": "Nota 12 Maggio (In Attesa Revisione) — Insensibilità Erlang-B & Economie di Scala",
    "topic_short": "12 Maggio · Erlang-B",
    "note": "Nota 12 Maggio (Invariata)",
    "answer": "#### 1. Teorema di Insensibilità ($M/G/m/m$)\nIn un sistema a perdita pura ($L=0$) con arrivi **Poissoniani**, la probabilità di stato $p_k$ e la **probabilità di blocco $B(m, A_0)$** calcolata con la Formula di Erlang-B **non dipendono dalla forma della distribuzione del tempo di servizio $G$** (esponenziale, deterministica, uniforme, Pareto…), ma **solo dalla sua media $1/\\mu$** tramite $A_0 = \\lambda/\\mu$. Questo rende Erlang-B uno strumento straordinariamente robusto nella pratica ingegneristica (anche se le durate reali delle sessioni DHCP o telefoniche non sono strettamente esponenziali).\n\n#### 2. Rendimento per Canale ed Economie di Scala\nIl rendimento medio di ciascun servente è $\\eta = \\frac{A_0(1-B)}{m}$. A parità di probabilità di blocco $B$:\n- **Esempio DHCP ($100\\text{ Erl}$, $B \\le 1\\%$):**\n  - 100 piccoli pool separati da $1\\text{ Erl}$ ciascuno richiedono $5$ IP per pool $\\implies \\mathbf{500\\text{ IP}}$ totali ($\\eta \\approx 20\\%$).\n  - 1 unico pool centralizzato da $100\\text{ Erl}$ richiede solo **$\\mathbf{117\\text{ IP}}$** ($\\eta \\approx 85\\%$)!\n- **Esempio Stazione Termini**: una coda unica verso $m$ sportelli minimizza drasticamente i tempi morti rispetto a $m$ code separate.\n- **Esempio PABX ($16\\text{ Erl}$, $B \\le 1\\%$, moduli da 4)**: servono $25$ linee $\\to$ si installano $m = 28$ linee ($B = 0{,}17\\%$); con 1 scheda guasta ($m=24$) e $A_s^* = 20{,}42\\text{ Erl}$, il blocco sale a $2{,}77\\%$.",
    "oral_tips": [
      "1. Attenzione al limite dell'insensibilità: vale per **$M/G/m/m$** (perdita pura) e **$M/G/\\infty$**, **NON** per $M/G/1$ (dove il tempo di attesa dipende dalla varianza del servizio via Pollaczek-Khinchin!).",
      "2. Sottolineare la differenza tra traffico **offerto** $A_0$ e traffico **smaltito** $A_s = A_0(1-B)$ nei sistemi reali."
    ],
    "tags": [
      "erlang-b",
      "insensibilita",
      "dhcp",
      "pabx",
      "tesina"
    ]
  },
  {
    "id": "vn_gen_06",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 6,
    "title": "Proprietà PASTA (e Ipotesi LAA) vs Controesempi D/D/1 e DHCP a Popolazione Finita",
    "question": "Enunciare la proprietà PASTA spiegando il ruolo dell'ipotesi LAA, e dimostrare attraverso i due controesempi del corso (D/D/1 e DHCP finito) quando e perché PASTA fallisce.",
    "topic": "Nota 12 Maggio (In Attesa Revisione) — PASTA vs D/D/1 & DHCP",
    "topic_short": "12 Maggio · PASTA",
    "note": "Nota 12 Maggio (Invariata)",
    "answer": "#### 1. Enunciato di PASTA e Condizione LAA\n**PASTA (*Poisson Arrivals See Time Averages*)** afferma che, sotto la condizione **LAA (*Lack of Anticipation Assumption*: gli arrivi futuri sono indipendenti dallo stato passato e presente del sistema)**, un processo di arrivi **Poissoniano** osserva il sistema con probabilità di stato identiche alle probabilità medie temporali:\n$$a_n = p_n \\quad \\forall n \\implies S_p = P_p, \\quad S_r = P_r$$\n(la frazione di clienti che trova il sistema pieno/occupato coincide con la frazione di tempo in cui il sistema è pieno/occupato).\n\n#### 2. Controesempio 1 — Sistema Deterministico $D/D/1$ ($\\rho = 0{,}9$)\nSupponiamo arrivi esatti ogni $10\\text{ s}$ ($\\lambda = 0{,}1$) e tempo di servizio deterministico $9\\text{ s}$ ($\\mu = 1/9$):\n- **Media temporale**: il servente è occupato per $9\\text{ s}$ su $10\\text{ s}$ $\\implies \\mathbf{p_1 = 0{,}9}$, $p_0 = 0{,}1$.\n- **Vista del cliente all'arrivo**: ogni cliente arriva esattamente $1\\text{ s}$ dopo che il precedente ha finito, quindi trova **sempre** il servente libero $\\implies \\mathbf{a_1 = 0 \\ne p_1}$! PASTA fallisce perché gli arrivi non sono Poisson.\n\n#### 3. Controesempio 2 — Server DHCP con Popolazione Finita ($n$ utenti)\nCon $n$ client finiti, quando $k$ indirizzi IP sono già assegnati restano solo $n-k$ client che possono generare nuove richieste ($\\lambda_k = (n-k)\\gamma$). Poiché il tasso di arrivo dipende dallo stato $k$ (violando Poisson/LAA), la probabilità di blocco vista dai client è **strettamente minore** della probabilità temporale che il pool sia pieno ($S_p < P_p$).",
    "oral_tips": [
      "1. Il controesempio numerico $D/D/1$ (`p_1 = 0.9` ma `a_1 = 0`) è brevissimo e dimostra padronanza immediata del teorema.",
      "2. Ricordare sempre di nominare l'ipotesi **LAA (Lack of Anticipation Assumption)**."
    ],
    "tags": [
      "pasta",
      "laa",
      "dd1",
      "dhcp",
      "markov"
    ]
  },
  {
    "id": "vn_gen_07",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 7,
    "title": "Dalla Teoria alla Simulazione: Validazione Monte Carlo di M/M/1 e M/M/m/m (Metodologia Tesina)",
    "question": "Come si imposta rigorosamente un simulatore ad eventi discreti in Python per validare la Legge di Little, l'effetto asintoto M/M/1 e la Formula di Erlang-B (incluso il Teorema di Insensibilità M/G/m/m)?",
    "topic": "Cap. 11 / 12 Maggio · Tesina — Simulazione Monte Carlo M/M/1 & Erlang-B",
    "topic_short": "Tesina · Simulazione",
    "note": "Riassunto Cap. 11 + Nota 12 Maggio",
    "answer": "#### 1. Motore ad Eventi Discreti (DES — *Discrete Event Simulation*)\nInvece di avanzare a passi temporali fissi (impreciso e lento), il simulatore mantiene una **coda di priorità di eventi futuri (*min-heap*, `heapq`)** ordinati per timestamp (eventi `ARRIVO` e `PARTENZA`), saltando direttamente da un evento al successivo:\n- **Generazione arrivi Poisson**: tempi di interarrivo $\\Delta t \\sim \\text{Exp}(\\lambda)$ tramite $-\\frac{1}{\\lambda}\\ln(U)$.\n- **Generazione servizi $G$**: per $M/M/\\cdot$ esponenziale $\\text{Exp}(\\mu)$; per verificare il **Teorema di Insensibilità ($M/G/m/m$)** si testano anche distribuzioni **Deterministica** ($1/\\mu$), **Uniforme** ($[0, 2/\\mu]$) e **Log-normale/Pareto** con identica media $1/\\mu$.\n\n#### 2. Rigore Statistico nella Validazione\n1. **Periodo di Warm-up (Transitorio)**: si scartano i primi $N_{\\text{warm}}$ eventi (es. 10%) affinché il sistema raggiunga l'equilibrio stazionario WSS prima di raccogliere le statistiche.\n2. **Media Temporale vs Media per Cliente**: $\\bar{N}$ si integra nel tempo $\\frac{1}{T_{\\text{sim}}}\\sum N(t_i)\\Delta t_i$, mentre $T, W$ e la probabilità di blocco $B$ si mediano sui clienti (verificando empiricamente **Little** $\\bar{N} = \\lambda T$ e **PASTA** $S_p = P_p$).\n3. **Intervalli di Confidenza al 95%**: eseguendo $R$ repliche indipendenti con seed distinti, si calcola $\\bar{x} \\pm t_{0.975,\\, R-1} \\frac{s}{\\sqrt{R}}$ e si verifica che le curve analitiche ($T(\\rho)$ e $B(m, A_0)$ ricorsiva) cadano interamente dentro le bande di confidenza.",
    "oral_tips": [
      "1. Questa risposta è il **biglietto da visita perfetto per la discussione della tua tesina** davanti al Prof. Reali!",
      "2. Sottolineare l'importanza di scartare il transitorio iniziale (warm-up) e di usare repliche indipendenti per gli intervalli di confidenza."
    ],
    "tags": [
      "simulazione",
      "monte-carlo",
      "erlang-b",
      "little",
      "tesina"
    ]
  },
  {
    "id": "vn_gen_08",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 8,
    "title": "Kubernetes Networking Model e Confronto Plugin CNI: Flannel (VXLAN) vs Calico (BGP/BIRD & Default Deny)",
    "question": "Spiegare i 4 livelli del networking Kubernetes (inclusi Pause container, veth pair e bridge) e confrontare architetturalmente i plugin CNI Flannel e Calico.",
    "topic": "Nota 19 Maggio (In Attesa Revisione) — Kubernetes CNI Flannel vs Calico",
    "topic_short": "19 Maggio · CNI K8s",
    "note": "Nota 19 Maggio (Invariata)",
    "answer": "#### 1. I 4 Livelli (Principio No-NAT)\n1. **Container-to-Container**: condividono stesso **Linux Network Namespace** e IP $\\to$ comunicano via `localhost`.\n2. **Pod-to-Pod Intra-Nodo**: ogni Pod ha il proprio Network Namespace tenuto in vita dal container invisibile **`pause` (`PID 1`)**, collegato al namespace `root` da una **`veth` pair** attestata su un **bridge software (`docker0`/`cbr0`)** per evitare $N(N-1)/2$ collegamenti.\n3. **Pod-to-Pod Inter-Nodo**: plugin **CNI** (CNCF) senza NAT (`kubenet` base non gestisce BGP né policy).\n4. **Pod-to-Service**: **`KubeDNS`/`CoreDNS`** risolve nel `ClusterIP` e **`kube-proxy`** applica regole `iptables`/`netfilter` (il client vede il ClusterIP, mai l'IP effimero del Pod).\n\n#### 2. Confronto Flannel vs Calico\n| Aspetto | **Flannel** | **Calico** |\n| :--- | :--- | :--- |\n| **Livello & Trasporto** | Overlay L3 semplice con **VXLAN** (`TUN` + `veth`) | Routing L3 puro **BGP** (o overlay **IP-in-IP**) |\n| **Componenti** | `flanneld` + API K8s/`etcd` (no DB esterni) | **BIRD** (router software usato in **MIX Milano** e **Namex Roma**), agente **Felix**, **`confd`** |\n| **Sicurezza** | Nessuna NetworkPolicy nativa (integrabile con Calico) | **Default Deny** con `GlobalNetworkPolicy` YAML (es. consenti solo UDP 53 verso `kube-dns`) |",
    "oral_tips": [
      "1. Citare **BIRD** negli IXP italiani (**MIX** Milano, **Namex** Roma, exchange di Perugia): aneddoto tecnico specifico del Prof. Reali!",
      "2. Ricordare che Calico funziona anche come *Mechanism Driver* ML2 in **OpenStack Neutron**."
    ],
    "tags": [
      "kubernetes",
      "cni",
      "flannel",
      "calico",
      "networking"
    ]
  },
  {
    "id": "vn_gen_09",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 9,
    "title": "Demo Kubernetes su Docker Desktop e Cluster `k3s`: Comandi CLI, `kubectl` e Best Practice Operative",
    "question": "Riassumere il flusso operativo delle due demo Kubernetes della Lezione 23 (Docker Desktop singolo nodo e cluster Edge `k3s`), elencando i comandi `kubectl` fondamentali e le best practice viste a lezione.",
    "topic": "Nota 19 Maggio (In Attesa Revisione) — Demo Kubernetes & k3s",
    "topic_short": "19 Maggio · Lab k3s",
    "note": "Nota 19 Maggio (Invariata)",
    "answer": "#### 1. Demo 1 — Docker Desktop Single-Node (Prof. Reali)\n- Abilitare Kubernetes in Settings (**senza** attivare *Show system containers* per non sporcare la vista con `pause` e `kube-system`).\n- Manifesto didattico unico `deployment.yaml` (3 blocchi separati da `---`): `Deployment` Nginx (`containerPort: 80` nominata **`http-web-svc`** — best practice per riusarla in `targetPort` senza errori), `Service` (testato live come `LoadBalancer :8080` $\\to$ `NodePort :30007` $\\to$ `ExternalName cname.dns`) e `Ingress` (`foo.bar.com/bar`, inattivo senza Ingress Controller).\n- Comandi chiave: `kubectl apply -f deployment.yaml` (idempotente: `unchanged`/`configured`), `kubectl get all`, `kubectl get svc`, **`kubectl get ingress`** (non incluso in `get all`!).\n\n#### 2. Demo 2 — Cluster Edge `k3s` su 4 Raspberry Pi 4 (Priscilla Benedetti)\n- `k3s` compatta il Control Plane in processi di sistema leggeri (`server`/`agent`, solo Linux, **Traefik** preinstallato, install/uninstall pulito via script `curl`).\n- Comandi live (sempre con `-n <namespace>`!):\n  - `kubectl get nodes -o wide`\n  - `kubectl autoscale deployment hello-go -n openfaas-fn --cpu-percent=30 --min=1 --max=10`\n  - `kubectl get hpa -n openfaas-fn` & `kubectl top pods -n openfaas-fn` (interroga Metric Server)\n  - `kubectl edit deployment hello-go -n openfaas-fn` (per ispezionare `resources.requests.cpu: 50m`).",
    "oral_tips": [
      "1. Ricordare sempre: omettendo `-n <namespace>`, `kubectl` cerca in `default` e non trova le risorse.",
      "2. Saper spiegare il ruolo del **Metric Server** rispetto a **Prometheus**."
    ],
    "tags": [
      "kubernetes",
      "kubectl",
      "k3s",
      "hpa",
      "laboratorio"
    ]
  },
  {
    "id": "vn_gen_10",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 10,
    "title": "Laboratorio SDN (Mininet/Ryu/Postman): Paradosso Firewall L3 vs ARP in `prova.py`",
    "question": "Nel laboratorio SDN con Mininet e Ryu (Lezione 13), perché inserire un filtro `if ip4.dst == '10.0.0.3': return` nel `_packet_in_handler` di `simple_switch` NON blocca in modo permanente i ping verso quell'host, e come si risolve correttamente?",
    "topic": "Extra (Fuori Riassunto) — Laboratorio SDN (Mininet/Ryu/Postman)",
    "topic_short": "Extra Lab · SDN Ryu",
    "note": "Extra Lezione 13 (5 aprile) — Lab SDN",
    "answer": "#### 1. Origine del Paradosso Sperimentale (`prova.py`)\nIn `simple_switch`, il controller ascolta gli eventi `Packet-In` in `MAIN_DISPATCHER` e installa regole di switching **Layer 2** (`OFPFlowMod` con match su `in_port`, `MAC src`, `MAC dst`).\n1. Quando un host tenta di pingare `10.0.0.3`, invia prima una richiesta **ARP** (`EtherType = 0x0806`) per risolverne il MAC.\n2. Il blocco `if eth.ethertype == ETH_TYPE_IP:` controlla **solo** i pacchetti IP (`0x0800`) e **ignora i pacchetti ARP**!\n3. I pacchetti ARP (Request e Reply) raggiungono Ryu normalmente e fanno installare nello switch OVS regole `Flow-Mod` Layer 2 con priorità superiore alla Table-Miss (`priority=1 > 0`).\n4. A quel punto i successivi pacchetti **IPv4/ICMP** verso `10.0.0.3` condividono esattamente gli stessi `in_port` e MAC delle regole L2 già presenti nello switch: **vengono inoltrati direttamente in data plane senza più salire al controller Ryu**, aggirando completamente il `return`!\n\n#### 2. Soluzione Corretta e Confronto con Postman\n- **Lato Ryu Python**: installare nello switch una regola `OFPFlowMod` **esplicita di drop a Layer 3** (`eth_type=0x0800`, `ipv4_dst='10.0.0.3'`, `actions=[]`) con **priorità superiore** alle regole L2 (es. `priority=100 > 1`).\n- **Lato Postman REST**: esattamente come nel test `POST /stats/flowentry/add` con `priority: 45000 > 32768`, `match: {\"in_port\": 3}`, `actions: []` (rimuovibile in modo chirurgico con **`delete_strict`**).",
    "oral_tips": [
      "1. Spiegare anche la **persistenza delle Flow Table**: uccidendo Ryu dopo `pingall`, i ping continuano finché non si pulisce con `sudo mn -c`.",
      "2. Citare la verifica con **Wireshark** (pacchetti ARP seguiti subito da ICMP che bypassa il controller)."
    ],
    "tags": [
      "sdn",
      "ryu",
      "arp",
      "postman",
      "laboratorio"
    ]
  },
  {
    "id": "vn_gen_11",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 11,
    "title": "Programmazione Python di Mininet (`Topo`) e Controller Ryu (`simple_switch_13.py`)",
    "question": "Descrivere come si crea una topologia Data Center parametrica in Python con Mininet e come è strutturata un'applicazione Ryu OpenFlow 1.3 (`@set_ev_cls`, Dispatcher, Table-Miss, `OFPFlowMod` e `OFPPacketOut`).",
    "topic": "Extra (Fuori Riassunto) — Programmazione Python Mininet & Ryu",
    "topic_short": "Extra Lab · Python SDN",
    "note": "Extra Lezione 13 (5 aprile) — Mininet/Ryu",
    "answer": "#### 1. Topologie Python in Mininet (`DataCenterBasic.py` / `Configurable.py`)\nSi sottoclassa `mininet.topo.Topo` implementando `build(self, n_racks=4, n_hosts=4)` con `addSwitch`, `addHost`, `addLink` e registrando la classe nel dizionario `topos`.\n- 1 switch root (`s1`, `dpid=1`) collegato ai ToR (`s1r1..s1r4`) con **`dpid = 16 * loc + 1`** (`17, 33, 49, 65`) e host `h<n>r<loc>`.\n- Lancio CLI (dopo `sudo mn -c`): `sudo mn --custom DataCenterConfigurable.py --topo dcconfig,2,8 --switch ovsk --controller remote,ip=192.168.1.10`.\n\n#### 2. Architettura Event-Driven di `simple_switch_13.py` in Ryu\nClasse derivata da `app_manager.RyuApp` con 3 fasi:\n1. **`__init__`**: dichiara `OFP_VERSIONS` e inizializza `self.mac_to_port = {}`.\n2. **`@set_ev_cls(EventOFPSwitchFeatures, CONFIG_DISPATCHER)`**: installa la **Table-Miss Flow Entry** (`priority=0`, `OFPMatch()`, `OFPP_CONTROLLER`) via `add_flow` (`OFPFlowMod` + `datapath.send_msg`).\n3. **`@set_ev_cls(EventOFPPacketIn, MAIN_DISPATCHER)`**: controlla troncamento, parsa `ethernet`, ignora `ETH_TYPE_LLDP`, apprende `mac_to_port[dpid][src] = in_port`; se `dst` è noto installa una `OFPFlowMod` (`priority=1`), altrimenti usa `OFPP_FLOOD`, e invia **`OFPPacketOut`**.",
    "oral_tips": [
      "1. Spiegare cos'è un **decoratore Python (`@set_ev_cls`)**: incapsula la funzione utente per registrarla come handler di un evento OpenFlow in uno specifico Dispatcher.",
      "2. Ricordare l'uso di **`sshfs`** per aprire in PyCharm sulla VM Ryu file residenti sulla VM Mininet."
    ],
    "tags": [
      "mininet",
      "ryu",
      "python",
      "openflow",
      "laboratorio"
    ]
  },
  {
    "id": "vn_gen_12",
    "category": "generated",
    "category_label": "Approfondimenti, Confronti & Laboratori",
    "number": 12,
    "title": "Laboratorio OpenStack (Lezione 16): Setup VirtualBox Dual-NIC, Horizon Dashboard e CLI `openrc`",
    "question": "Descrivere l'infrastruttura di laboratorio OpenStack su VirtualBox (nodi, /etc/hosts, schede di rete, QEMU vs KVM), l'autenticazione CLI con `openrc` e il lancio di istanze CirrOS su Horizon.",
    "topic": "Extra (Fuori Riassunto) — Laboratorio OpenStack Dual-NIC & Horizon",
    "topic_short": "Extra Lab · OpenStack",
    "note": "Extra Lezione 16 (21 aprile) — Lab OpenStack",
    "answer": "#### 1. Topologia VirtualBox, `/etc/hosts` e Doppia NIC\n- **Risoluzione locale (`/etc/hosts`)**: `10.0.0.11 controller`, `10.0.0.31 compute1`, `10.0.0.41 block1` (tenuto spento nella prima demo).\n- **2 Schede di Rete**: (1) **Rete con NAT `management`** (`10.0.0.0/24`) per controllo interno/DB/RabbitMQ/SSH; (2) **Scheda con bridge** sull'Ethernet fisica (L2 senza IP sull'host) per la rete **Provider** (`141.250.40.0/24`).\n- **QEMU vs KVM**: sul Compute virtualizzato si usa **QEMU** (*full virtualization*) per evitare problemi di doppia virtualizzazione con KVM. Sul Controller servono $\\ge 13\\text{–}20\\text{ GB}$ RAM e va verificato `sudo service rabbitmq-server status`.\n\n#### 2. CLI Unificata e Demo Horizon\n- **CLI**: `source admin-openrc` (o `demo-openrc`) carica URL e credenziali; `openstack compute service list` verifica `nova-compute` `up`; `openstack server list` elenca le VM; `openstack catalog list` mostra i 3 endpoint (`admin`, `internal`, `public`).\n- **Horizon (`http://controller/horizon`, dominio `default`)**: lancio istanze **`pippo`** e **`prova`** con immagine **CirrOS**, keypair `mykey`, flavor **`m1.nano`** (`1 vCPU, 64 MB RAM, 1 GB root disk`), rete `provider` e **`Create New Volume = No`** (obbligatorio perché `block1`/Cinder è spento $\\to$ storage effimero!). Transizione `Spawning -> Running`, IP DHCP `.107` e `.108`, accesso via *Open Console*.",
    "oral_tips": [
      "1. Spiegare subito perché `Create New Volume = No`: se si sceglie `Yes` con il nodo Cinder spento, il deploy si blocca.",
      "2. Ricordare l'avvertenza del docente sull'overbooking: CPU fino a 16:1, **RAM sempre 1:1**."
    ],
    "tags": [
      "openstack",
      "horizon",
      "cli",
      "cirros",
      "laboratorio"
    ]
  }
];
