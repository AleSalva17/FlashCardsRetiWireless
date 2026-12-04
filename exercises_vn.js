// Esercizi d'Esame Guidati Passo-Passo per Virtual Networks and Cloud Computing (UniPG - Prof. Gianluca Reali)
// Totale Esercizi: 10 (VLSM, Summarization/Null0, VLAN Hybrid, MTU VXLAN/MPLS/SRv6, CTMC Q, Laplace, M/M/1, Erlang-C, PABX, DHCP)

window.VN_EXERCISES = [
  {
    "id": "vn-ex-01-vlsm",
    "title": "Esercizio 1: Subnetting VLSM da un blocco /24",
    "lesson": "Lezione 02 (24 febbraio)",
    "tags": [
      "vlsm",
      "subnetting",
      "cidr",
      "ipv4"
    ],
    "difficulty": 1,
    "problem_statement": "A partire dal blocco aziendale 192.168.10.0/24, progettare l'indirizzamento VLSM senza sprechi per 3 sottoreti: Reparto A (100 host), Reparto B (50 host) e link punto-punto tra due router (2 host). Determinare per ciascuna sottorete prefisso CIDR, Subnet Mask, Network ID, range host e Broadcast.",
    "known_data": {
      "Blocco assegnato": "192.168.10.0/24 (256 indirizzi)",
      "Reparto A": "100 host",
      "Reparto B": "50 host",
      "Link P2P": "2 host"
    },
    "unknowns": [
      "Prefisso /n e Subnet Mask per A, B e P2P",
      "Network ID, Primo/Ultimo Host e Broadcast di ciascuna subnet"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Regola d'Ordine VLSM",
        "front": "In quale ordine vanno allocate le sottoreti in VLSM e perché?",
        "back": "Sempre dalla sottorete **più grande alla più piccola** (A: 100 → B: 50 → P2P: 2) affinché ogni blocco inizi su un indirizzo multiplo esatto della propria potenza di 2, evitando frammentazione e sovrapposizioni.",
        "formula": "$$2^{32-n} - 2 \\ge N_{\\text{host}}$$",
        "tip": "Partire da una subnet piccola rischierebbe di disallineare il blocco /25 successivo."
      },
      {
        "step_num": 2,
        "phase": "2. Allocazione Reparto A (100 host)",
        "front": "Quanti bit host servono per 100 host e qual è il blocco assegnato al Reparto A?",
        "back": "Serve $2^h - 2 \\ge 100$: con $h=6$ si hanno solo 62 host, quindi serve **$h = 7$** ($2^7 - 2 = 126$ host, blocco da 128 indirizzi) $\\implies$ prefisso **`/25`** (`255.255.255.128`).\n• Network ID: `192.168.10.0/25`\n• Host utili: `.1` – `.126`\n• Broadcast: `192.168.10.127`.",
        "formula": "$$n_A = 32 - 7 = 25 \\implies \\text{192.168.10.0/25}$$",
        "tip": "Il prossimo indirizzo libero subito dopo il broadcast `.127` è `.128`."
      },
      {
        "step_num": 3,
        "phase": "3. Allocazione Reparto B (50 host)",
        "front": "Determina prefisso, range e broadcast per il Reparto B (50 host) partendo da `.128`.",
        "back": "Serve $2^h - 2 \\ge 50$: **$h = 6$** ($2^6 - 2 = 62$ host, blocco da 64 indirizzi) $\\implies$ prefisso **`/26`** (`255.255.255.192`).\n• Network ID: `192.168.10.128/26`\n• Host utili: `.129` – `.190`\n• Broadcast: `192.168.10.191`.",
        "formula": "$$n_B = 32 - 6 = 26 \\implies \\text{192.168.10.128/26}$$",
        "tip": "Verifica allineamento: $128$ è multiplo esatto di $64$ ($128 = 2 \\times 64$)."
      },
      {
        "step_num": 4,
        "phase": "4. Allocazione Link P2P (2 host)",
        "front": "Determina il prefisso e gli indirizzi per il link punto-punto (2 host) partendo da `.192`.",
        "back": "Serve $2^h - 2 \\ge 2$: **$h = 2$** ($2^2 - 2 = 2$ host, blocco da 4 indirizzi) $\\implies$ prefisso **`/30`** (`255.255.255.252`).\n• Network ID: `192.168.10.192/30`\n• Host utili (i 2 router): `.193` e `.194`\n• Broadcast: `192.168.10.195`.",
        "formula": "$$n_{\\text{P2P}} = 32 - 2 = 30 \\implies \\text{192.168.10.192/30}$$",
        "tip": "Restano ancora liberi 60 indirizzi (`.196`–`.255`) per future espansioni."
      }
    ]
  },
  {
    "id": "vn-ex-02-summarization-null0",
    "title": "Esercizio 2: Route Summarization CIDR e Prevenzione Loop con Null0",
    "lesson": "Lezione 04 (3 marzo)",
    "tags": [
      "summarization",
      "cidr",
      "null0",
      "routing"
    ],
    "difficulty": 2,
    "problem_statement": "Un router R1 aggrega verso il core 3 sottoreti interne attive: 10.1.0.0/24, 10.1.1.0/24 e 10.1.2.0/24, mentre la sottorete 10.1.3.0/24 NON esiste. R1 possiede inoltre una default route 0.0.0.0/0 verso il router core R2. Calcolare il prefisso aggregato ottimo, dimostrare il routing loop per un pacchetto diretto a 10.1.3.50 e indicare la configurazione risolutiva.",
    "known_data": {
      "Sottoreti attive su R1": "10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24",
      "Sottorete mancante": "10.1.3.0/24",
      "Default route su R1": "0.0.0.0/0 -> R2"
    },
    "unknowns": [
      "Prefisso di Route Summarization",
      "Meccanismo del routing loop su 10.1.3.50",
      "Rotta anti-loop su R1"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Conversione Binaria del 3° Ottetto",
        "front": "Scrivi in binario il 3° ottetto delle 3 sottoreti per individuare i bit in comune.",
        "back": "• `10.1.0.0`: 3° ottetto `0` = **`000000`**`00`\n• `10.1.1.0`: 3° ottetto `1` = **`000000`**`01`\n• `10.1.2.0`: 3° ottetto `2` = **`000000`**`10`\nI primi 2 ottetti (16 bit) + i primi **6 bit** del 3° ottetto sono identici $\\implies$ prefisso comune = **$16 + 6 = 22$ bit**.",
        "formula": "$$\\text{Summary Route} = \\text{10.1.0.0/22} \\quad (\\text{copre } 10.1.0.0 \\div 10.1.3.255)$$",
        "tip": "Una /22 raggruppa sempre 4 reti /24 contigue ($2^{24-22} = 4$)."
      },
      {
        "step_num": 2,
        "phase": "2. Analisi del Routing Loop su 10.1.3.50",
        "front": "Cosa accade quando R2 riceve un pacchetto destinato a `10.1.3.50`?",
        "back": "1. R2 matcha la rotta aggregata `10.1.0.0/22 -> R1` e inoltra il pacchetto a **R1**.\n2. R1 cerca `10.1.3.50` nella propria routing table: non ha alcuna `/24` per `.3.0`, quindi applica la propria default route `0.0.0.0/0 -> R2` e **rispedisce il pacchetto a R2**!\n3. Il pacchetto rimbalza infinitamente `R1 <-> R2` finché il campo **TTL non scende a 0** (loop di routing!).",
        "formula": "$$R_2 \\xrightarrow{\\text{10.1.0.0/22}} R_1 \\xrightarrow{\\text{0.0.0.0/0}} R_2 \\quad (\\text{TTL} \\to 0)$$",
        "tip": "Il loop nasce perché la `/22` pubblicizza anche il 'buco' `10.1.3.0/24`."
      },
      {
        "step_num": 3,
        "phase": "3. Soluzione: Rotta Statica verso Null0",
        "front": "Quale comando su R1 risolve definitivamente il loop senza disturbare le 3 sottoreti attive?",
        "back": "Si configura su R1 la rotta statica di scarto **`ip route-static 10.1.0.0 22 NULL 0`**.\nPer la regola del **Longest Prefix Match**:\n• I pacchetti verso `.0.x`, `.1.x`, `.2.x` matchano le `/24` (più lunghe di `/22`) e vengono consegnati normalmente.\n• I pacchetti verso `.3.50` matchano `/22 -> Null0` (più lunga di `0.0.0.0/0`) e vengono **scartati istantaneamente** da R1!",
        "formula": "$$/24 \\succ /22\\;(\\text{Null0}) \\succ /0\\;(\\text{Default})$$",
        "tip": "Domanda d'esame classica della Lezione 04!"
      }
    ]
  },
  {
    "id": "vn-ex-03-vlan-hybrid",
    "title": "Esercizio 3: Isolamento Reparti e Server Condiviso con Porte Hybrid (Huawei VRP)",
    "lesson": "Lezione 07 (15 marzo)",
    "tags": [
      "vlan",
      "hybrid",
      "802.1q",
      "huawei-vrp"
    ],
    "difficulty": 2,
    "problem_statement": "Su un singolo switch Huawei VRP sono collegati: PC1 (porta GE0/0/1, Reparto Vendite - VLAN 10), PC2 (porta GE0/0/2, Reparto Tecnico - VLAN 20) e un Server Condiviso (porta GE0/0/3, VLAN 100), tutti nella stessa subnet IP 192.168.1.0/24. Configurare le porte in modo che PC1 e PC2 siano completamente isolati tra loro ma possano entrambi accedere al Server senza usare un router.",
    "known_data": {
      "PC1 (GE0/0/1)": "VLAN 10",
      "PC2 (GE0/0/2)": "VLAN 20",
      "Server (GE0/0/3)": "VLAN 100",
      "Vincolo": "Nessun router / L3 switch; comunicazione L2 selettiva"
    },
    "unknowns": [
      "Tipo di porta da adottare e perché Access/Trunk non bastano",
      "Configurazione PVID e liste untagged su GE0/0/1, GE0/0/2, GE0/0/3",
      "Tracciamento del tag 802.1Q nei percorsi PC1->Server, Server->PC1 e PC1->PC2"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Scelta della Porta Hybrid",
        "front": "Perché né una porta Access né una porta Trunk possono risolvere questo scenario verso host standard?",
        "back": "Gli host/server standard non gestiscono tag 802.1Q (devono ricevere frame **untagged**). Una porta Access accetta 1 sola VLAN; una Trunk può inviare untagged **solo 1 VLAN** (il PVID). Solo la porta **Hybrid** consente di specificare una lista multipla di VLAN in uscita **`untagged`**!",
        "formula": "$$\\text{Hybrid} \\implies \\text{untagged list} \\supseteq \\{V_1, V_2, \\dots\\}$$",
        "tip": "È l'esercizio simbolo sulle porte Hybrid della Lezione 07."
      },
      {
        "step_num": 2,
        "phase": "2. Configurazione CLI Huawei VRP",
        "front": "Scrivi i comandi PVID e `port hybrid untagged` per tutte e tre le porte.",
        "back": "• **GE0/0/1 (PC1)**: `port link-type hybrid`, `port hybrid pvid vlan 10`, **`port hybrid untagged vlan 10 100`**.\n• **GE0/0/2 (PC2)**: `port link-type hybrid`, `port hybrid pvid vlan 20`, **`port hybrid untagged vlan 20 100`**.\n• **GE0/0/3 (Server)**: `port link-type hybrid`, `port hybrid pvid vlan 100`, **`port hybrid untagged vlan 10 20 100`**.",
        "formula": "$$\\text{PC1: PVID } 10, \\{10,100\\} \\;\\mid\\; \\text{PC2: PVID } 20, \\{20,100\\} \\;\\mid\\; \\text{Srv: PVID } 100, \\{10,20,100\\}$$",
        "tip": "Ricordare di creare prima le VLAN con `vlan batch 10 20 100`."
      },
      {
        "step_num": 3,
        "phase": "3. Verifica dei 3 Flussi di Traffico",
        "front": "Verifica passo-passo cosa succede ai tag per PC1→Server, Server→PC1 e PC1→PC2.",
        "back": "1. **PC1 → Server**: entra in GE0/0/1 untagged → riceve tag **`10`** → esce da GE0/0/3 (VLAN 10 è nella lista untagged del server) → rimuove tag → **CONSEGNATO**!\n2. **Server → PC1**: entra in GE0/0/3 untagged → riceve tag **`100`** → esce da GE0/0/1 (VLAN 100 è nella lista untagged di PC1) → rimuove tag → **CONSEGNATO**!\n3. **PC1 → PC2**: entra in GE0/0/1 con tag **`10`** → GE0/0/2 ammette solo `{20, 100}` → **SCARTATO (ISOLAMENTO GARANTITO)**!",
        "formula": "$$\\text{Andata: VID } 10 \\quad\\neq\\quad \\text{Ritorno: VID } 100 \\quad\\text{(isolamento } 10 \\cap \\{20,100\\} = \\emptyset\\text{)}$$",
        "tip": "La comunicazione è asimmetrica per VLAN ID ma completamente trasparente agli host."
      }
    ]
  },
  {
    "id": "vn-ex-04-mtu-overhead",
    "title": "Esercizio 4: Calcolo Overhead, MTU Underlay e Confronto VXLAN vs SR-MPLS vs SRv6",
    "lesson": "Lezione 09 (22 marzo) · Lezione 14 (7 aprile)",
    "tags": [
      "vxlan",
      "mpls",
      "srv6",
      "mtu",
      "overhead"
    ],
    "difficulty": 2,
    "problem_statement": "Una VM genera pacchetti IPv4 da 1500 Byte (payload + header IPv4, frame Ethernet interno da 1514 B senza FCS). (a) Calcolare l'overhead totale e la MTU minima dell'underlay IPv4 per trasportarli in VXLAN (senza e con 802.1Q esterno). (b) Calcolare l'overhead di trasporto di un percorso SR a 5 segmenti confrontando SR-MPLS e SRv6 (con SRH).",
    "known_data": {
      "MTU VM interna": "1500 Byte",
      "Header Ethernet interno": "14 Byte",
      "Numero segmenti SR": "5 SID"
    },
    "unknowns": [
      "Overhead VXLAN e MTU minima underlay",
      "Confronto overhead 5 segmenti: SR-MPLS vs SRv6 SRH"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Somma degli Header VXLAN (RFC 7348)",
        "front": "Somma uno per uno i byte aggiunti dall'incapsulamento MAC-in-UDP di VXLAN.",
        "back": "• Header Ethernet interno (incapsulato nel payload): **14 B**\n• Header VXLAN (Flag I + VNI 24 bit): **8 B**\n• Outer UDP (porta dst `4789`): **8 B**\n• Outer IPv4 (IP VTEP src/dst): **20 B**\n**Totale overhead VXLAN su IPv4 = $14 + 8 + 8 + 20 = 50$ Byte** (54 Byte aggiungendo un tag 802.1Q da 4 B).",
        "formula": "$$\\text{OH}_{\\text{VXLAN}} = 14 + 8 + 8 + 20 = 50\\text{ B} \\quad (+4\\text{ B con 802.1Q} = 54\\text{ B})$$",
        "tip": "Ricordare sempre di contare i 14 B dell'Inner Ethernet, perché VXLAN incapsula l'intero frame L2!"
      },
      {
        "step_num": 2,
        "phase": "2. MTU Minima Underlay (Jumbo Frame)",
        "front": "Quale MTU minima L3 va configurata sugli switch Spine/Leaf dell'underlay per evitare frammentazione?",
        "back": "Il pacchetto Outer IPv4 ha dimensione $1500 + 50 = \\mathbf{1550\\text{ Byte}}$ (1554 B con 802.1Q). Gli switch underlay devono quindi abilitare i **Jumbo Frame** con MTU $\\ge 1550$ B (standard di fabbrica: `1600` B o `9000` B).",
        "formula": "$$\\text{MTU}_{\\text{underlay}} \\ge 1500 + 50 = 1550\\text{ B}$$",
        "tip": "Se l'underlay resta a 1500 B, i VTEP frammentano ogni pacchetto pieno degradando drasticamente il throughput."
      },
      {
        "step_num": 3,
        "phase": "3. Confronto Overhead per 5 Segmenti: SR-MPLS vs SRv6",
        "front": "Calcola l'overhead di intestazione per 5 SID in SR-MPLS e in SRv6 (con SRH).",
        "back": "• **SR-MPLS**: 5 Shim Header da 4 Byte ciascuno = **$5 \\times 4 = 20$ Byte**.\n• **SRv6 (SRH)**: Header base SRH (8 Byte) + 5 SID IPv6 da 16 Byte ciascuno = **$8 + 5 \\times 16 = 88$ Byte** (più 40 B di Basic IPv6 Header se si incapsula un pacchetto esterno).\nSRv6 paga un overhead $4{,}4\\times$ maggiore nello header di routing, compensato però dall'assenza di MPLS/LDP e dal *Network Programming*.",
        "formula": "$$\\text{SR-MPLS: } 5 \\times 4 = 20\\text{ B} \\quad\\text{vs}\\quad \\text{SRv6 SRH: } 8 + 5 \\times 16 = 88\\text{ B}$$",
        "tip": "Ottimo confronto numerico da citare all'esame sulla Lezione 14!"
      }
    ]
  },
  {
    "id": "vn-ex-05-ctmc-3stati",
    "title": "Esercizio 5: Equilibrio Statistico di una CTMC a 3 Stati da Generatore Q",
    "lesson": "Lezione 20 (5 maggio)",
    "tags": [
      "markov",
      "ctmc",
      "generatore-q",
      "equilibrio"
    ],
    "difficulty": 2,
    "problem_statement": "Una Catena di Markov a tempo continuo omogenea ed ergodica a 3 stati {0, 1, 2} ha tassi di transizione: q_01 = 2, q_02 = 1; q_10 = 3, q_12 = 1; q_20 = 2, q_21 = 2 [s^-1]. Costruire la matrice Generatore Infinitesimale Q, calcolare i tempi medi di permanenza in ciascuno stato e determinare la distribuzione di equilibrio π = [π_0, π_1, π_2].",
    "known_data": {
      "Stato 0 ->": "q_01 = 2, q_02 = 1",
      "Stato 1 ->": "q_10 = 3, q_12 = 1",
      "Stato 2 ->": "q_20 = 2, q_21 = 2"
    },
    "unknowns": [
      "Matrice Q",
      "Tempi medi di permanenza T_0, T_1, T_2",
      "Probabilità di equilibrio π_0, π_1, π_2"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Costruzione della Matrice Q",
        "front": "Come si calcolano gli elementi diagonali $q_{ii}$ e qual è la matrice $\\mathbf{Q}$ completa?",
        "back": "Ogni riga deve sommare rigorosamente a $0$ ($q_{ii} = -\\sum_{j \\ne i} q_{ij}$):\n• $q_{00} = -(2+1) = -3$\n• $q_{11} = -(3+1) = -4$\n• $q_{22} = -(2+2) = -4$.",
        "formula": "$$\\mathbf{Q} = \\begin{pmatrix} -3 & 2 & 1 \\\\ 3 & -4 & 1 \\\\ 2 & 2 & -4 \\end{pmatrix}$$",
        "tip": "Controlla sempre la somma riga per riga prima di fare qualsiasi conto: $(-3+2+1=0)$, $(3-4+1=0)$, $(2+2-4=0)$."
      },
      {
        "step_num": 2,
        "phase": "2. Tempi Medi di Permanenza",
        "front": "Quanto tempo rimane in media il sistema in ciascuno dei 3 stati prima di effettuare una transizione?",
        "back": "Il tempo medio di permanenza è l'inverso del tasso totale di uscita ($-q_{ii}$):\n• $\\bar{T}_0 = 1/3 \\approx 0{,}333\\text{ s}$\n• $\\bar{T}_1 = 1/4 = 0{,}25\\text{ s}$\n• $\\bar{T}_2 = 1/4 = 0{,}25\\text{ s}$.",
        "formula": "$$\\bar{T}_i = \\frac{1}{-q_{ii}}$$",
        "tip": "Uscendo dallo stato 0, va in 1 con probabilità $2/3$ e in 2 con probabilità $1/3$."
      },
      {
        "step_num": 3,
        "phase": "3. Impostazione del Sistema di Equilibrio π^T Q = 0",
        "front": "Scrivi le equazioni scalari di $\\boldsymbol{\\pi}^T\\mathbf{Q} = \\mathbf{0}$ e sostituisci quella ridondante con la normalizzazione.",
        "back": "Moltiplicando $[\\pi_0, \\pi_1, \\pi_2]$ per le 3 colonne di $\\mathbf{Q}$:\n1) $-3\\pi_0 + 3\\pi_1 + 2\\pi_2 = 0$\n2) $2\\pi_0 - 4\\pi_1 + 2\\pi_2 = 0$\n3) $\\pi_0 + \\pi_1 - 4\\pi_2 = 0$ (ridondante: è meno la somma delle prime due!).\nTeniamo le equazioni (2) e (3) più $\\pi_0 + \\pi_1 + \\pi_2 = 1$.",
        "formula": "$$\\begin{cases} 2\\pi_0 - 4\\pi_1 + 2\\pi_2 = 0 \\\\ \\pi_0 + \\pi_1 - 4\\pi_2 = 0 \\\\ \\pi_0 + \\pi_1 + \\pi_2 = 1 \\end{cases}$$",
        "tip": "Trucco rapido: sottrai la (3) dalla normalizzazione per isolare subito $\\pi_2$!"
      },
      {
        "step_num": 4,
        "phase": "4. Soluzione Esatta del Sistema",
        "front": "Ricava i valori numerici di $\\pi_0, \\pi_1, \\pi_2$ e verifica la prima equazione.",
        "back": "Dalla (3): $\\pi_0 + \\pi_1 = 4\\pi_2$. Sostituendo nella normalizzazione: $4\\pi_2 + \\pi_2 = 1 \\implies \\mathbf{\\pi_2 = 1/5 = 0{,}20}$.\nDalla (2) divisa per 2: $\\pi_0 - 2\\pi_1 + 0{,}2 = 0$, con $\\pi_0 = 0{,}8 - \\pi_1$: $(0{,}8 - \\pi_1) - 2\\pi_1 + 0{,}2 = 0 \\implies 3\\pi_1 = 1 \\implies \\mathbf{\\pi_1 = 1/3 \\approx 0{,}333}$.\nInfine $\\mathbf{\\pi_0 = 4/5 - 1/3 = 7/15 \\approx 0{,}467}$.\nVerifica eq. (1): $-3(7/15) + 3(5/15) + 2(3/15) = (-21+15+6)/15 = 0$ (OK!).",
        "formula": "$$\\boldsymbol{\\pi} = \\left[\\frac{7}{15},\\; \\frac{5}{15},\\; \\frac{3}{15}\\right] \\approx [0{,}467,\\; 0{,}333,\\; 0{,}200]$$",
        "tip": "Fare sempre la verifica sostituendo nell'equazione scartata!"
      }
    ]
  },
  {
    "id": "vn-ex-06-laplace-2x2",
    "title": "Esercizio 6: Soluzione Transitoria CTMC 2×2 tramite Esponenziale di Matrice (Laplace)",
    "lesson": "Lezione 20 (5 maggio)",
    "tags": [
      "markov",
      "laplace",
      "transitorio",
      "esponenziale-matrice"
    ],
    "difficulty": 3,
    "problem_statement": "Un server alterna tra stato 0 (Operativo) e stato 1 (Guasto) con tasso di guasto λ = 1 h^-1 e tasso di riparazione μ = 3 h^-1. Calcolare la matrice di transizione H(t) = e^(Qt) tramite Trasformata di Laplace e la disponibilità π_0(t) partendo dallo stato Guasto (π(0) = [0, 1]).",
    "known_data": {
      "Tasso di guasto (0 -> 1)": "λ = 1 h^-1",
      "Tasso di riparazione (1 -> 0)": "μ = 3 h^-1",
      "Stato iniziale": "π(0) = [0, 1] (Guasto a t=0)"
    },
    "unknowns": [
      "Matrice (sI - Q)^(-1)",
      "Matrice transitoria H(t) = e^(Qt)",
      "Disponibilità π_0(t) e limite per t -> ∞"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Matrice Q e Matrice (sI - Q)",
        "front": "Scrivi il generatore $\\mathbf{Q}$ e la matrice risolvente $(s\\mathbf{I} - \\mathbf{Q})$.",
        "back": "Con $q_{01}=1$ e $q_{10}=3$: $\\mathbf{Q} = \\begin{pmatrix}-1 & 1\\\\ 3 & -3\\end{pmatrix}$, quindi $s\\mathbf{I} - \\mathbf{Q} = \\begin{pmatrix}s+1 & -1\\\\ -3 & s+3\\end{pmatrix}$.",
        "formula": "$$\\det(s\\mathbf{I} - \\mathbf{Q}) = (s+1)(s+3) - 3 = s^2 + 4s = s(s+4)$$",
        "tip": "In ogni CTMC il determinante ha sempre un autovalore in $s = 0$ (corrispondente allo stato stazionario!)."
      },
      {
        "step_num": 2,
        "phase": "2. Inversione e Scomposizione in Fratti Semplici",
        "front": "Calcola $(s\\mathbf{I} - \\mathbf{Q})^{-1}$ e scomponi i termini in fratti semplici.",
        "back": "Invertendo la $2\\times 2$: $(s\\mathbf{I}-\\mathbf{Q})^{-1} = \\frac{1}{s(s+4)}\\begin{pmatrix}s+3 & 1\\\\ 3 & s+1\\end{pmatrix}$.\nFratti semplici:\n• $\\frac{s+3}{s(s+4)} = \\frac{3/4}{s} + \\frac{1/4}{s+4}$, $\\quad \\frac{1}{s(s+4)} = \\frac{1/4}{s} - \\frac{1/4}{s+4}$\n• $\\frac{3}{s(s+4)} = \\frac{3/4}{s} - \\frac{3/4}{s+4}$, $\\quad \\frac{s+1}{s(s+4)} = \\frac{1/4}{s} + \\frac{3/4}{s+4}$.",
        "formula": "$$(s\\mathbf{I}-\\mathbf{Q})^{-1} = \\frac{1}{s}\\begin{pmatrix}3/4 & 1/4\\\\ 3/4 & 1/4\\end{pmatrix} + \\frac{1}{s+4}\\begin{pmatrix}1/4 & -1/4\\\\ -3/4 & 3/4\\end{pmatrix}$$",
        "tip": "Nota che i coefficienti di $1/s$ hanno tutte le righe uguali al vettore di equilibrio $[3/4, 1/4]$!"
      },
      {
        "step_num": 3,
        "phase": "3. Antitrasformata di Laplace e Disponibilità π_0(t)",
        "front": "Antitrasforma per ottenere $\\mathbf{H}(t) = e^{\\mathbf{Q}t}$ e calcola $\\pi_0(t)$ con $\\boldsymbol{\\pi}^T(0) = [0, 1]$.",
        "back": "Poiché $\\mathcal{L}^{-1}[1/s] = 1$ e $\\mathcal{L}^{-1}[1/(s+4)] = e^{-4t}$, la seconda riga di $\\mathbf{H}(t)$ dà direttamente $\\boldsymbol{\\pi}^T(t) = [0, 1]\\mathbf{H}(t)$:\n$$\\pi_0(t) = \\frac{3}{4} - \\frac{3}{4}e^{-4t} = 0{,}75\\,(1 - e^{-4t})$$\nA $t=0$ vale $0$ (guasto); per $t \\to \\infty$ converge a $\\pi_0 = \\frac{\\mu}{\\lambda+\\mu} = 0{,}75$ (75% disponibilità).",
        "formula": "$$\\mathbf{H}(t) = \\begin{pmatrix}\\frac{3}{4} + \\frac{1}{4}e^{-4t} & \\frac{1}{4} - \\frac{1}{4}e^{-4t} \\\\ \\frac{3}{4} - \\frac{3}{4}e^{-4t} & \\frac{1}{4} + \\frac{3}{4}e^{-4t}\\end{pmatrix}$$",
        "tip": "Verifica rapida: per ogni $t \\ge 0$ ciascuna riga di $\\mathbf{H}(t)$ somma esattamente a $1$!"
      }
    ]
  },
  {
    "id": "vn-ex-07-mm1-percentili",
    "title": "Esercizio 7: Dimensionamento M/M/1 su Link di Rete, Effetto Asintoto e 95° Percentile",
    "lesson": "Lezione 21 (10 maggio) · Lezione 22 (12 maggio)",
    "tags": [
      "mm1",
      "little",
      "percentili",
      "asintoto"
    ],
    "difficulty": 2,
    "problem_statement": "Un router trasmette pacchetti su un link da C = 10 Mbps. Gli arrivi seguono un processo di Poisson con λ = 800 pkt/s e lunghezza esponenziale media L_p = 1250 Byte. Calcolare: (1) tasso di servizio μ e utilizzazione ρ; (2) utenti medi k̄, coda media l̄, tempi medi T e W; (3) il 95° percentile del tempo di attesa w_0.95 e del tempo di sistema s_0.95.",
    "known_data": {
      "Capacità link C": "10 Mbps = 10^7 bit/s",
      "Arrivi Poisson λ": "800 pkt/s",
      "Lunghezza media L_p": "1250 Byte = 10.000 bit"
    },
    "unknowns": [
      "μ e ρ (verifica stabilità)",
      "k̄, l̄, T, W",
      "Percentili w_0.95 e s_0.95"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Conversione Unità, μ e Fattore ρ",
        "front": "Converti $L_p$ in bit e calcola $\\mu$ e $\\rho$. Il sistema è stabile?",
        "back": "$\\bar{L}_p = 1250 \\times 8 = 10.000\\text{ bit}$.\n• Tempo di servizio medio: $\\bar{x} = 10.000 / 10^7 = 1\\text{ ms}$, quindi **$\\mu = 1000\\text{ pkt/s}$**.\n• Utilizzazione: **$\\rho = \\lambda / \\mu = 800 / 1000 = 0{,}8$** ($< 1 \\implies$ sistema stabile!).",
        "formula": "$$\\mu = \\frac{10^7}{10^4} = 1000\\text{ pkt/s}, \\qquad \\rho = \\frac{800}{1000} = 0{,}80$$",
        "tip": "Non dimenticare mai il fattore 8 nella conversione Byte → bit!"
      },
      {
        "step_num": 2,
        "phase": "2. Grandezze Medie (k̄, l̄, T, W)",
        "front": "Calcola numero medio di pacchetti nel sistema e in coda e tempi medi $T$ e $W$.",
        "back": "• $\\bar{k} = \\frac{0{,}8}{1 - 0{,}8} = \\mathbf{4\\text{ pkt}}$ (di cui $\\bar{h} = 0{,}8$ in trasmissione).\n• $\\bar{l} = \\frac{0{,}8^2}{0{,}2} = \\mathbf{3{,}2\\text{ pkt}}$ in coda.\n• $T = \\frac{1}{\\mu - \\lambda} = \\frac{1}{200} = \\mathbf{5\\text{ ms}}$ ($5\\times$ il tempo di servizio $\\bar{x}=1\\text{ ms}$!).\n• $W = T - \\bar{x} = \\mathbf{4\\text{ ms}}$ (verifica Little: $\\lambda W = 800 \\times 0{,}004 = 3{,}2 = \\bar{l}$).",
        "formula": "$$\\bar{k} = 4,\\quad \\bar{l} = 3{,}2,\\quad T = 5\\text{ ms},\\quad W = 4\\text{ ms}$$",
        "tip": "In un $D/D/1$ con identico $\\rho = 0{,}8$, avremmo avuto $W = 0$ e $T = 1\\text{ ms}$!"
      },
      {
        "step_num": 3,
        "phase": "3. 95° Percentile di Attesa w_0.95 e di Sistema s_0.95",
        "front": "Calcola $w_{0.95}$ e $s_{0.95}$ (soglie superate solo dal 5% dei pacchetti).",
        "back": "Poiché $r = 0{,}95 > 1 - \\rho = 0{,}20$:\n• $w_{0.95} = \\frac{1}{\\mu(1-\\rho)}\\ln\\!\\left(\\frac{\\rho}{1-r}\\right) = 5\\text{ ms}\\cdot\\ln\\!\\left(\\frac{0{,}8}{0{,}05}\\right) = 5\\cdot\\ln(16) \\approx \\mathbf{13{,}86\\text{ ms}}$.\n• $s_{0.95} = T\\ln\\!\\left(\\frac{1}{1-r}\\right) = 5\\text{ ms}\\cdot\\ln(20) \\approx \\mathbf{14{,}98\\text{ ms}}$ (circa $3\\,T$!).",
        "formula": "$$w_{0.95} = 5\\ln(16) \\approx 13{,}86\\text{ ms}, \\qquad s_{0.95} = 5\\ln(20) \\approx 14{,}98\\text{ ms}$$",
        "tip": "Il 95° percentile del tempo di risposta $M/M/1$ è sempre quasi 3 volte il valore medio ($\\ln 20 \\approx 2{,}996$)!"
      }
    ]
  },
  {
    "id": "vn-ex-08-mmm-erlangc",
    "title": "Esercizio 8: Pool di 3 Server Web (M/M/3) e Formula di Erlang-C",
    "lesson": "Lezione 22 (12 maggio)",
    "tags": [
      "mmm",
      "erlang-c",
      "cloud",
      "attesa"
    ],
    "difficulty": 2,
    "problem_statement": "Un cluster applicativo dispone di m = 3 server paralleli identici (M/M/3) con buffer infinito. Arrivano richieste Poissoniane al ritmo λ = 6 req/s e ciascun server impiega in media 1/μ = 0,4 s. Calcolare il traffico offerto A_0, l'utilizzazione ρ, la probabilità di accodamento C(3, A_0), il tempo medio di attesa W e il tempo totale di risposta T.",
    "known_data": {
      "Numero serventi m": "3",
      "Tasso arrivi λ": "6 req/s",
      "Tempo medio servizio 1/μ": "0,4 s (μ = 2,5 req/s)"
    },
    "unknowns": [
      "Traffico offerto A_0 e utilizzazione ρ",
      "Probabilità di attesa Erlang-C C(3, A_0)",
      "W, T e lunghezza media coda l̄"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Traffico Offerto A_0 e Stabilità ρ",
        "front": "Calcola $\\mu$, $A_0$ [Erlang] e $\\rho$. Il sistema è stabile?",
        "back": "$\\mu = 1 / 0{,}4 = 2{,}5\\text{ req/s}$.\n• Traffico offerto: **$A_0 = \\lambda / \\mu = 6 / 2{,}5 = 2{,}4\\text{ Erl}$**.\n• Utilizzazione per server: **$\\rho = A_0 / m = 2{,}4 / 3 = 0{,}80 < 1$** (stabile!).",
        "formula": "$$A_0 = 2{,}4\\text{ Erl}, \\qquad \\rho = \\frac{2{,}4}{3} = 0{,}80$$",
        "tip": "Se ci fossero solo $m = 2$ server, $\\rho = 1{,}2 > 1$ e il cluster collasserebbe."
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo della Formula di Erlang-C C(3, 2.4)",
        "front": "Applica la formula di Erlang-C per $m=3, A_0=2{,}4, \\rho=0{,}8$.",
        "back": "Calcoliamo i termini della sommatoria fino a $m-1=2$:\n• $k=0$: $1$; $k=1$: $2{,}4$; $k=2$: $2{,}4^2 / 2 = 2{,}88$ $\\implies$ somma parziale $= 6{,}28$.\n• Termine di coda ($k=3$): $\\frac{2{,}4^3}{6 \\cdot (1 - 0{,}8)} = \\frac{13{,}824}{1{,}2} = 11{,}52$.\n• **Erlang-C**: $C(3, 2{,}4) = \\frac{11{,}52}{6{,}28 + 11{,}52} = \\frac{11{,}52}{17{,}80} \\approx \\mathbf{0{,}6472}$ (**64,7%** di richieste attendono in coda!).",
        "formula": "$$C(3, 2{,}4) = \\frac{11{,}52}{6{,}28 + 11{,}52} \\approx 0{,}6472$$",
        "tip": "Con un singolo server equivalente a parità di $\\rho=0{,}8$, la probabilità di attesa sarebbe stata dell'80% invece del 64,7%."
      },
      {
        "step_num": 3,
        "phase": "3. Calcolo di W, T e Coda Media l̄",
        "front": "Ricava attesa media $W$, tempo di sistema $T$ e lunghezza media di coda $\\bar{l}$.",
        "back": "• $W = \\frac{C(3, 2{,}4)}{m\\mu(1-\\rho)} = \\frac{0{,}6472}{3 \\cdot 2{,}5 \\cdot 0{,}2} = \\frac{0{,}6472}{1{,}5} \\approx \\mathbf{0{,}431\\text{ s}}$.\n• $T = W + 1/\\mu = 0{,}431 + 0{,}400 = \\mathbf{0{,}831\\text{ s}}$.\n• $\\bar{l} = \\lambda W = 6 \\times 0{,}431 \\approx \\mathbf{2{,}59\\text{ req}}$ in coda (più $2{,}4$ in servizio $\\implies \\bar{k} \\approx 4{,}99$).",
        "formula": "$$W \\approx 0{,}431\\text{ s}, \\qquad T \\approx 0{,}831\\text{ s}, \\qquad \\bar{l} \\approx 2{,}59$$",
        "tip": "Nota: pur con $\\rho = 0{,}8$, il rapporto $T/\\bar{x} \\approx 2{,}08$ è molto migliore del $5\\times$ del singolo server $M/M/1$!"
      }
    ]
  },
  {
    "id": "vn-ex-09-pabx-erlangb",
    "title": "Esercizio 9: Progetto e Analisi di Degrado Centralino PABX con Erlang-B (Caso Reale Lez. 22)",
    "lesson": "Lezione 22 (12 maggio)",
    "tags": [
      "erlang-b",
      "pabx",
      "dimensionamento",
      "ricorsiva"
    ],
    "difficulty": 3,
    "problem_statement": "Un centralino PABX (M/M/m/m) riceve nell'ora di punta λ = 373 chiamate/ora di durata media 1/μ = 154 s. Le linee verso la rete pubblica (RTN) si acquistano in moduli indivisibili da 4 linee. (a) Calcolare A_0 e il numero di linee m da installare per garantire blocco B ≤ 1%. (b) Calcolare il rendimento η. (c) In seguito a crescita del traffico (traffico smaltito osservato A_s* = 20,42 Erl) e al guasto di una scheda da 4 linee (m' = 24), valutare il nuovo livello di blocco e spiegare perché A_s ≠ A_0.",
    "known_data": {
      "Arrivi ora di punta λ": "373 ch/h",
      "Durata media 1/μ": "154 s",
      "Vincolo blocco B": "≤ 1% (0,01)",
      "Modularità schede": "multipli di 4 linee"
    },
    "unknowns": [
      "Traffico offerto A_0 [Erlang]",
      "Linee minime teoriche e linee installate m (mod 4)",
      "Rendimento η e degrado su guasto scheda (m'=24)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo del Traffico Offerto A_0 in Erlang",
        "front": "Converti $\\lambda$ e $1/\\mu$ nella stessa unità di tempo e calcola $A_0$.",
        "back": "Convertendo la durata media in ore: $1/\\mu = 154 / 3600\\text{ h}$.\n$$A_0 = \\lambda \\cdot \\frac{1}{\\mu} = \\frac{373 \\times 154}{3600} = \\frac{57442}{3600} \\approx \\mathbf{15{,}96 \\approx 16\\text{ Erl}}$$",
        "formula": "$$A_0 = \\frac{373 \\times 154}{3600} \\approx 16\\text{ Erl}$$",
        "tip": "Errore classico da evitare: moltiplicare ch/ora per secondi senza dividere per 3600!"
      },
      {
        "step_num": 2,
        "phase": "2. Dimensionamento via Erlang-B Ricorsiva e Modularità",
        "front": "Quante linee richiede Erlang-B per $A_0 = 16\\text{ Erl}, B \\le 1\\%$ e quante se ne installano con moduli da 4?",
        "back": "Iterando $B(k, 16) = \\frac{16\\,B(k-1,16)}{k + 16\\,B(k-1,16)}$ a partire da $B(0,16)=1$:\n• Per $m=24$: $B(24, 16) = 1{,}46\\% > 1\\%$ (insufficiente)\n• Per **$m=25$**: $B(25, 16) = 0{,}87\\% \\le 1\\%$ (minimo teorico)\n• Poiché le schede sono **moduli da 4**, si arrotonda al multiplo superiore: **$m = 28$ linee**, ottenendo un blocco reale bassissimo $B(28, 16) \\approx \\mathbf{0{,}17\\%}$!",
        "formula": "$$m_{\\min} = 25 \\xrightarrow{\\text{mod } 4} m = 28 \\implies B(28, 16) \\approx 0{,}17\\%$$",
        "tip": "La modularità fisica offre gratis un margine di crescita futura del traffico."
      },
      {
        "step_num": 3,
        "phase": "3. Rendimento e Degrado su Guasto Scheda (m' = 24)",
        "front": "Calcola il rendimento iniziale e commenta il degrado quando una scheda si guasta ($m'=24$) con traffico smaltito $A_s^* = 20{,}42\\text{ Erl}$.",
        "back": "• Rendimento iniziale ($m=28$): $\\eta = \\frac{16(1 - 0{,}0017)}{28} \\approx \\mathbf{57\\%}$.\n• Con guasto scheda ($m'=24$): se si osserva un traffico **smaltito** $A_s^* = 20{,}42\\text{ Erl}$, il traffico **offerto** reale è più alto ($A_0^* = A_s^*/(1-B) \\approx 21\\text{ Erl}$), portando il blocco a $B \\approx \\mathbf{2{,}77\\%}$ — quasi 3 volte il limite SLA (segnale per manutenzione immediata!).",
        "formula": "$$A_s = A_0(1 - B) \\implies B(24, A_0^*) \\approx 2{,}77\\%$$",
        "tip": "In esercizio i contatori del centralino misurano sempre il traffico **smaltito** $A_s$, mai direttamente quello offerto $A_0$!"
      }
    ]
  },
  {
    "id": "vn-ex-10-dhcp-economie-scala",
    "title": "Esercizio 10: Economie di Scala Pool DHCP (117 vs 500 IP) e Insensibilità M/G/m/m",
    "lesson": "Lezione 22 (12 maggio)",
    "tags": [
      "dhcp",
      "erlang-b",
      "economie-di-scala",
      "insensibilita",
      "tesina"
    ],
    "difficulty": 2,
    "problem_statement": "Un campus universitario genera un traffico complessivo di richieste DHCP pari a A_tot = 100 Erl con durata media del lease non esponenziale (es. deterministica/uniforme). Si richiede una probabilità di blocco B ≤ 1%. (a) Giustificare perché si può comunque usare la Formula di Erlang-B. (b) Confrontare il numero di indirizzi IP necessari e il rendimento η tra 100 sottoreti isolate da 1 Erl ciascuna e un unico pool centralizzato da 100 Erl.",
    "known_data": {
      "Traffico totale A_tot": "100 Erl",
      "Blocco massimo B": "≤ 1% (0,01)",
      "Durata lease DHCP": "Distribuzione generale G (non esponenziale)"
    },
    "unknowns": [
      "Giustificazione teorica dell'uso di Erlang-B",
      "IP totali e rendimento η: 100 pool da 1 Erl vs 1 pool da 100 Erl"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Giustificazione via Teorema di Insensibilità",
        "front": "Perché è legittimo applicare la Formula di Erlang-B se il lease DHCP ha durata deterministica o uniforme (non esponenziale)?",
        "back": "Per il **Teorema di Insensibilità** dei sistemi a perdita pura **$M/G/m/m$**: purché gli arrivi delle richieste siano **Poissoniani** (e la popolazione grande rispetto al pool), la probabilità di blocco di equilibrio dipende **solo dalla media** del lease ($A_0 = \\lambda/\\mu$) e coincide esattamente con la **Formula di Erlang-B**!",
        "formula": "$$B_{M/G/m/m}(m, A_0) = B_{M/M/m/m}(m, A_0)$$",
        "tip": "Questo è esattamente uno degli esperimenti principali del simulatore della tua tesina!"
      },
      {
        "step_num": 2,
        "phase": "2. Caso Distribuito: 100 Pool Indipendenti da 1 Erl",
        "front": "Quanti IP servono per un singolo pool da $A_0 = 1\\text{ Erl}$ con $B \\le 1\\%$ e quanti in totale su 100 pool?",
        "back": "Applicando la ricorsione Erlang-B per $A_0 = 1$:\n• $B(1,1)=0{,}500$; $B(2,1)=0{,}200$; $B(3,1)=0{,}0625$; $B(4,1)=0{,}0154 > 1\\%$;\n• **$B(5, 1) = \\frac{1 \\cdot 0{,}0154}{5 + 0{,}0154} = 0{,}00307 = 0{,}31\\% \\le 1\\%$**.\nServono **5 IP per ogni pool** $\\implies 100 \\times 5 = \\mathbf{500\\text{ IP totali}}$, con un rendimento bassissimo $\\eta = \\frac{1(1-0{,}0031)}{5} \\approx \\mathbf{19{,}9\\%}$!",
        "formula": "$$m_{\\text{dist}} = 100 \\times 5 = 500\\text{ IP}, \\qquad \\eta_{\\text{dist}} \\approx 20\\%$$",
        "tip": "L'80% degli indirizzi resta inutilizzato nella maggior parte del tempo per assorbire i picchi locali."
      },
      {
        "step_num": 3,
        "phase": "3. Caso Centralizzato: Unico Pool da 100 Erl",
        "front": "Quanti IP richiede invece un singolo pool centralizzato da $A_0 = 100\\text{ Erl}$ con $B \\le 1\\%$ e qual è il risparmio?",
        "back": "Dalla formula ricorsiva di Erlang-B per $A_0 = 100$, la soglia $B \\le 1\\%$ si raggiunge già a **$m_{\\text{centr}} = 117\\text{ IP}$** ($B(117, 100) \\approx 0{,}98\\%$):\n• Rendimento per IP: $\\eta_{\\text{centr}} = \\frac{100(1 - 0{,}0098)}{117} \\approx \\mathbf{84{,}6\\%}$!\n• **Risparmio netto**: da 500 IP a 117 IP (**$-76{,}6\\%$ di risorse** a parità di qualità del servizio!).",
        "formula": "$$m_{\\text{centr}} = 117\\text{ IP} \\ll 500\\text{ IP}, \\qquad \\eta_{\\text{centr}} \\approx 84{,}6\\%$$",
        "tip": "La condivisione statistica dei picchi è la legge matematica fondamentale alla base del Cloud Computing e della Stazione Termini!"
      }
    ]
  }
];
