// Formulario Completo di Virtual Networks and Cloud Computing (UniPG - Prof. Gianluca Reali)
// Totale Formule: 28 (Subnetting/Overhead, TCP, Kendall/Little/Erlang, CTMC/Q/Laplace, Poisson/M/M/1, Multi-Servente/Erlang-B-C/PASTA/HPA)

window.VN_FORMULAS = [
  {
    "id": "vn_f_1_1",
    "sec": 1,
    "code": "1.1",
    "title": "Host Utilizzabili e Dimensione Blocco CIDR / Subnetting IPv4",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "N_{\\text{indirizzi}} = 2^{32 - n}, \\qquad N_{\\text{host}} = 2^{32 - n} - 2",
    "parameters": [
      "$n$: lunghezza del prefisso di rete CIDR (numero di bit a 1 nella Subnet Mask, $0 \\le n \\le 32$).",
      "$N_{\\text{indirizzi}}$: dimensione totale del blocco di indirizzi della sottorete.",
      "$N_{\\text{host}}$: indirizzi assegnabili agli host (esclusi Network ID e Broadcast)."
    ],
    "purpose": "Dimensionare sottoreti VLSM e calcolare il prefisso minimo necessario per ospitare un dato numero di host.",
    "theory": "Lezione 02 24 febbraio - 02",
    "exercises": "Esercizio 1 (VLSM & Subnetting) ed Esercizio 2 (Route Summarization & Null0)."
  },
  {
    "id": "vn_f_1_2",
    "sec": 1,
    "code": "1.2",
    "title": "Metrica di Costo Interfaccia OSPF",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "\\text{Cost}_{\\text{OSPF}} = \\max\\!\\left(1,\\; \\left\\lfloor \\frac{\\text{Reference Bandwidth}}{\\text{Interface Bandwidth}} \\right\\rfloor \\right)",
    "parameters": [
      "$\\text{Reference Bandwidth}$: banda di riferimento OSPF (default $100\\text{ Mbps} = 10^8\\text{ bps}$, aumentabile su dorsali 10G/100G).",
      "$\\text{Interface Bandwidth}$: capacità nominale del collegamento fisico [bps]."
    ],
    "purpose": "Determinare il peso dei link nel grafo LSDB su cui OSPF esegue l'algoritmo SPF di Dijkstra.",
    "theory": "Lezione 04 3 marzo - 02",
    "exercises": "Calcolo dei cammini minimi OSPF e adiacenze DR/BDR ($O(N)$ vs $O(N^2)$)."
  },
  {
    "id": "vn_f_1_3",
    "sec": 1,
    "code": "1.3",
    "title": "Overhead di Incapsulamento e MTU Underlay in VXLAN (RFC 7348)",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "\\text{Overhead}_{\\text{VXLAN}} = 8_{\\text{VXLAN}} + 8_{\\text{UDP}} + 20_{\\text{IPv4}} + 14_{\\text{InnerEth}} = 50\\text{ B} \\implies \\text{MTU}_{\\text{underlay}} \\ge \\text{MTU}_{\\text{VM}} + 50\\text{ B}",
    "parameters": [
      "$8_{\\text{VXLAN}}$: header VXLAN (include Flag `I=1` e VNI a 24 bit $\\implies 2^{24} \\approx 16{,}7\\text{M}$ segmenti).",
      "$8_{\\text{UDP}}$: header Outer UDP (porta destinazione `4789`, porta sorgente = hash flusso per ECMP).",
      "$20_{\\text{IPv4}} + 14_{\\text{InnerEth}}$: header IPv4 esterno (VTEP) + header Ethernet interno ($+4\\text{ B}$ se presente tag 802.1Q)."
    ],
    "purpose": "Dimensionare correttamente l'MTU (Jumbo Frame $\\ge 1550\\text{ B}$) sull'underlay Data Center per evitare frammentazione IP.",
    "theory": "Lezione 09 22 marzo - 01",
    "exercises": "Esercizio 4 (Calcolo MTU e Overhead VXLAN / MPLS / SRv6)."
  },
  {
    "id": "vn_f_1_4",
    "sec": 1,
    "code": "1.4",
    "title": "Overhead di Stack MPLS, Label SR-MPLS (SRGB) e Header SRv6 (SRH)",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "\\text{OH}_{\\text{MPLS}} = 4 \\cdot k\\;\\text{[B]}, \\quad \\text{OutLabel}_{\\text{SR}} = \\text{Start\\_SRGB}(\\text{NextHop}) + \\text{SID}, \\quad \\text{OH}_{\\text{SRH}} = 8 + 16 \\cdot n_{\\text{SID}}\\;\\text{[B]}",
    "parameters": [
      "$k$: profondità dello stack di etichette MPLS (4 Byte = 32 bit per ogni Shim Header).",
      "$\\text{Start\\_SRGB}$: valore iniziale del blocco SRGB configurato sul router Next-Hop.",
      "$n_{\\text{SID}}$: numero di segmenti IPv6 a 128 bit (16 Byte ciascuno) nella `Segment List` dell'SRH."
    ],
    "purpose": "Calcolare l'etichetta di inoltro in SR-MPLS e confrontare l'impatto dell'overhead tra MPLS/SR-MPLS e SRv6.",
    "theory": "Lezione 09 22 marzo - 02 · Lezione 14 7 aprile - 01/02",
    "exercises": "Esercizio 4 (Overhead & MTU) e calcolo etichette SR-MPLS."
  },
  {
    "id": "vn_f_1_5",
    "sec": 1,
    "code": "1.5",
    "title": "Finestra Effettiva e Throughput Massimo TCP (BDP)",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "W_{\\text{eff}} = \\min(\\text{rwnd},\\; \\text{cwnd}), \\qquad R_{\\max} \\approx \\frac{W_{\\text{eff}}}{\\text{RTT}}, \\qquad \\text{BDP} = B \\cdot \\text{RTT}",
    "parameters": [
      "$\\text{rwnd}$: finestra di ricezione annunciata dal destinatario (Controllo di Flusso).",
      "$\\text{cwnd}$: finestra di congestione stimata dal mittente (Slow Start / AIMD).",
      "$\\text{RTT}$: Round-Trip Time [s]; $\\text{BDP}$: Bandwidth-Delay Product [bit o Byte]."
    ],
    "purpose": "Valutare il massimo throughput di una connessione TCP e distinguere l'effetto del buffer ricevitore dalla congestione di rete.",
    "theory": "Lezione 04 3 marzo - 02",
    "exercises": "Analisi prestazioni TCP e controllo di congestione Slow Start."
  },
  {
    "id": "vn_f_1_6",
    "sec": 1,
    "code": "1.6",
    "title": "Tempo Medio di Servizio e Tasso di Servizio su un Link di Rete",
    "category": "1. Subnetting, Overhead & Trasporto",
    "math": "\\bar{x} = \\frac{\\bar{L}_p}{C}\\;\\text{[s]}, \\qquad \\mu = \\frac{1}{\\bar{x}} = \\frac{C}{\\bar{L}_p}\\;\\text{[pkt/s]}",
    "parameters": [
      "$\\bar{L}_p$: lunghezza media dei pacchetti [bit] (attenzione: $1\\text{ Byte} = 8\\text{ bit}$).",
      "$C$: capacità trasmissiva del collegamento [bit/s].",
      "$\\bar{x}, \\mu$: tempo medio di trasmissione [s] e tasso medio di servizio [pkt/s]."
    ],
    "purpose": "Convertire i parametri fisici di una rete (bit/s e dimensione pacchetti) nei parametri stocastici della Teoria delle Code.",
    "theory": "Lezione 19 3 maggio - 01",
    "exercises": "Preliminare a tutti gli esercizi su $M/M/1$ e code su link di rete."
  },
  {
    "id": "vn_f_2_1",
    "sec": 2,
    "code": "2.1",
    "title": "Notazione di Kendall e Capacità Totale del Sistema",
    "category": "2. Fondamenti Teoria delle Code (Kendall, Little, Erlang)",
    "math": "A\\,/\\,B\\,/\\,m\\,/\\,L\\,/\\,n \\qquad (C_{\\text{tot}} = m + L,\\quad s_i = w_i + x_i)",
    "parameters": [
      "$A, B \\in \\{M, D, E_k, H_k, G\\}$: distribuzioni degli interarrivi e dei tempi di servizio.",
      "$m$: numero di serventi paralleli; $L$: posti di attesa in coda ($L=0 \\implies$ perdita pura); $n$: popolazione sorgenti.",
      "$s_i, w_i, x_i$: tempo totale di sistema, attesa in coda e servizio dell'$i$-esimo utente."
    ],
    "purpose": "Classificare univocamente qualsiasi sistema a code e distinguerne le ipotesi stocastiche e di capacità.",
    "theory": "Lezione 19 3 maggio - 01",
    "exercises": "Classificazione di sistemi $M/M/1$, $D/D/1$, $M/M/m$, $M/M/m/m$ e $M/G/m/m$."
  },
  {
    "id": "vn_f_2_2",
    "sec": 2,
    "code": "2.2",
    "title": "Legge di Little (Senza Perdite e con Perdite)",
    "category": "2. Fondamenti Teoria delle Code (Kendall, Little, Erlang)",
    "math": "\\bar{N} = \\lambda T, \\qquad \\bar{N}_q = \\lambda W, \\qquad \\bar{N}_s = \\lambda \\bar{x} \\qquad \\big(\\text{con perdite: } \\lambda' = \\lambda(1 - p)\\big)",
    "parameters": [
      "$\\bar{N} = \\bar{N}_q + \\bar{N}_s$: numero medio totale di utenti nel sistema (in coda + in servizio).",
      "$\\lambda$: frequenza media di arrivo [utenti/s] ($\\lambda'$: tasso effettivamente accettato se la probabilità di perdita è $p$).",
      "$T = W + \\bar{x}$: tempo medio totale di permanenza nel sistema (attesa + servizio)."
    ],
    "purpose": "Legare istantaneamente occupazione media e ritardo medio in qualsiasi sistema stazionario WSS, a prescindere dalle distribuzioni $A, B$.",
    "theory": "Lezione 19 3 maggio - 02",
    "exercises": "Usata in tutti gli esercizi $M/M/1$, $M/M/m$ e validata nel simulatore della tesina."
  },
  {
    "id": "vn_f_2_3",
    "sec": 2,
    "code": "2.3",
    "title": "Fattore di Utilizzazione ρ, Stabilità e Intensità di Traffico (Erlang)",
    "category": "2. Fondamenti Teoria delle Code (Kendall, Little, Erlang)",
    "math": "\\rho = \\frac{\\lambda}{m\\mu} < 1, \\qquad A_0 = \\frac{\\lambda}{\\mu} = m\\rho\\;\\text{[Erl]}, \\qquad \\rho = 1 - p_0\\;\\;(\\text{per } G/G/1)",
    "parameters": [
      "$\\rho$: fattore di utilizzazione medio del singolo servente (condizione necessaria e sufficiente di stabilità per code infinite: $\\rho < 1$).",
      "$A_0$: intensità di traffico offerto in **Erlang** (adimensionale).",
      "$p_0$: probabilità che il sistema sia completamente vuoto."
    ],
    "purpose": "Verificare la stabilità di un sistema a coda e calcolare il traffico offerto in Erlang per il dimensionamento.",
    "theory": "Lezione 19 3 maggio - 02",
    "exercises": "Esercizi 7, 8, 9 e 10 ($M/M/1$, $M/M/m$, PABX, DHCP)."
  },
  {
    "id": "vn_f_3_1",
    "sec": 3,
    "code": "3.1",
    "title": "Proprietà di Assenza di Memoria (Esponenziale) ed Equazioni di Chapman-Kolmogorov",
    "category": "3. Catene di Markov Tempo-Continue (CTMC)",
    "math": "P(T > t + s \\mid T > s) = P(T > t) = e^{-\\lambda t}, \\qquad \\mathbf{H}(s, t) = \\mathbf{H}(s, u)\\,\\mathbf{H}(u, t)\\;\\;(s \\le u \\le t)",
    "parameters": [
      "$T \\sim \\text{Exp}(\\lambda)$: unica distribuzione continua con proprietà *memoryless* (nel discreto è la Geometrica).",
      "$\\mathbf{H}(s,t) = [h_{ij}(s,t)]$: matrice delle probabilità di transizione dallo stato $i$ al tempo $s$ allo stato $j$ al tempo $t$."
    ],
    "purpose": "Fondare matematicamente l'evoluzione markoviana a tempo continuo e derivare le equazioni differenziali di stato.",
    "theory": "Lezione 19 3 maggio - 02 · Lezione 20 5 maggio - 01",
    "exercises": "Derivazione della matrice $\\mathbf{Q}$ e studio delle catene omogenee."
  },
  {
    "id": "vn_f_3_2",
    "sec": 3,
    "code": "3.2",
    "title": "Generatore Infinitesimale Q (Rate Matrix) ed Equazioni Differenziali C-K",
    "category": "3. Catene di Markov Tempo-Continue (CTMC)",
    "math": "q_{ij} \\ge 0\\;(i \\ne j), \\quad q_{ii} = -\\sum_{j \\ne i} q_{ij} < 0, \\quad \\sum_j q_{ij} = 0; \\qquad \\dot{\\boldsymbol{\\pi}}^T(t) = \\boldsymbol{\\pi}^T(t)\\,\\mathbf{Q}",
    "parameters": [
      "$q_{ij} = 1/\\bar{T}_{ij}$: tasso istantaneo di transizione dallo stato $i$ allo stato $j$ [$\\text{s}^{-1}$].",
      "$\\bar{T}_i = 1/(-q_{ii})$: tempo medio di permanenza nello stato $i$ prima di uscire.",
      "$\\boldsymbol{\\pi}(t)$: vettore colonna delle probabilità di stato all'istante $t$."
    ],
    "purpose": "Descrivere completamente la dinamica di una CTMC omogenea tramite i tassi di transizione del diagramma degli stati.",
    "theory": "Lezione 20 5 maggio - 01",
    "exercises": "Esercizio 5 (Equilibrio CTMC a 3 stati) ed Esercizio 6 (Transitorio via Laplace)."
  },
  {
    "id": "vn_f_3_3",
    "sec": 3,
    "code": "3.3",
    "title": "Soluzione Transitoria: Esponenziale di Matrice via Trasformata di Laplace",
    "category": "3. Catene di Markov Tempo-Continue (CTMC)",
    "math": "\\boldsymbol{\\pi}^T(t) = \\boldsymbol{\\pi}^T(0)\\,e^{\\mathbf{Q}t}, \\qquad e^{\\mathbf{A}t} = \\mathcal{L}^{-1}\\!\\left[(s\\mathbf{I} - \\mathbf{A})^{-1}\\right]",
    "parameters": [
      "$\\boldsymbol{\\pi}^T(0)$: distribuzione iniziale di probabilità degli stati a $t = 0$.",
      "$s$: variabile complessa della Trasformata di Laplace; $\\mathbf{I}$: matrice identità.",
      "Nota: $e^{\\mathbf{A}t}e^{\\mathbf{B}t} = e^{(\\mathbf{A}+\\mathbf{B})t}$ vale **solo** se $\\mathbf{A}\\mathbf{B} = \\mathbf{B}\\mathbf{A}$."
    ],
    "purpose": "Calcolare analiticamente l'evoluzione nel tempo $\\boldsymbol{\\pi}(t)$ di una catena di Markov durante il transitorio.",
    "theory": "Lezione 20 5 maggio - 02",
    "exercises": "Esercizio 6 (Soluzione transitoria CTMC $2\\times 2$ via Laplace)."
  },
  {
    "id": "vn_f_3_4",
    "sec": 3,
    "code": "3.4",
    "title": "Sistema di Equilibrio Statistico per CTMC Ergodiche",
    "category": "3. Catene di Markov Tempo-Continue (CTMC)",
    "math": "\\boldsymbol{\\pi}^T \\mathbf{Q} = \\mathbf{0}, \\qquad \\sum_{j} \\pi_j = 1",
    "parameters": [
      "$\\boldsymbol{\\pi} = [\\pi_0, \\pi_1, \\dots]^T$: vettore unico delle probabilità di stato a regime stazionario ($t \\to \\infty$).",
      "Poiché $\\text{rank}(\\mathbf{Q}) = N - 1$, si scarta una equazione ridondante e si impone la normalizzazione $\\sum \\pi_j = 1$."
    ],
    "purpose": "Ricavare le probabilità stazionarie di qualunque sistema markoviano tramite un sistema algebrico lineare (o ispezione visiva dei flussi).",
    "theory": "Lezione 20 5 maggio - 02",
    "exercises": "Esercizio 5 (Calcolo equilibrio CTMC a 3 stati)."
  },
  {
    "id": "vn_f_4_1",
    "sec": 4,
    "code": "4.1",
    "title": "Equilibrio Generale dei Processi di Nascita e Morte (Birth-Death)",
    "category": "4. Nascita-Morte, Poisson, Erlang(k) & M/M/1",
    "math": "p_k = p_0 \\prod_{i=0}^{k-1} \\frac{\\lambda_i}{\\mu_{i+1}}, \\qquad p_0 = \\left(1 + \\sum_{k=1}^{\\infty} \\prod_{i=0}^{k-1} \\frac{\\lambda_i}{\\mu_{i+1}}\\right)^{-1}",
    "parameters": [
      "$\\lambda_i$: tasso di nascita (arrivo) nello stato $i$ ($i \\to i+1$).",
      "$\\mu_i$: tasso di morte (servizio/partenza) nello stato $i$ ($i \\to i-1$).",
      "$p_k$: probabilità di equilibrio di avere $k$ utenti nel sistema."
    ],
    "purpose": "Formula madre da cui discendono tutti i modelli $M/M/1$, $M/M/\\infty$, $M/M/m$ e $M/M/m/m$.",
    "theory": "Lezione 21 10 maggio - 01",
    "exercises": "Derivazione diretta delle distribuzioni di equilibrio dei sistemi a code."
  },
  {
    "id": "vn_f_4_2",
    "sec": 4,
    "code": "4.2",
    "title": "Processo di Poisson (Conteggi, Media = Varianza) e Distribuzione di Erlang(k)",
    "category": "4. Nascita-Morte, Poisson, Erlang(k) & M/M/1",
    "math": "P_k(t) = \\frac{(\\lambda t)^k}{k!} e^{-\\lambda t}, \\quad E[k] = \\text{Var}[k] = \\lambda t; \\qquad f_{E_k}(t) = \\frac{\\lambda(\\lambda t)^{k-1}}{(k-1)!}e^{-\\lambda t}",
    "parameters": [
      "$P_k(t)$: probabilità di osservare esattamente $k$ arrivi in un intervallo di durata $t$.",
      "$\\lambda$: tasso medio di arrivo costante [arrivi/s].",
      "$f_{E_k}(t)$: densità di Erlang($k$) = somma di $k$ v.a. esponenziali($\\lambda$) i.i.d. (Laplace $\\Pi(s) = [\\lambda/(s+\\lambda)]^k$)."
    ],
    "purpose": "Modellare flussi di traffico aggregati casuali (test empirico media $\u0007pprox$ varianza) e tempi di attesa somma di più fasi esponenziali.",
    "theory": "Lezione 21 10 maggio - 01",
    "exercises": "Analisi traffico Poissoniano, proprietà di splitting e calcolo tempi Erlang."
  },
  {
    "id": "vn_f_4_3",
    "sec": 4,
    "code": "4.3",
    "title": "Sistema M/M/1: Distribuzione Geometrica e Valori Medi",
    "category": "4. Nascita-Morte, Poisson, Erlang(k) & M/M/1",
    "math": "p_k = (1-\\rho)\\rho^k, \\quad \\bar{k} = \\frac{\\rho}{1-\\rho}, \\quad \\bar{l} = \\frac{\\rho^2}{1-\\rho}, \\quad T = \\frac{1}{\\mu-\\lambda} = \\frac{1/\\mu}{1-\\rho}, \\quad W = \\frac{\\rho}{\\mu(1-\\rho)}",
    "parameters": [
      "$\\rho = \\lambda/\\mu < 1$: fattore di utilizzazione del singolo servente.",
      "$\\bar{k}, \\bar{l}$: numero medio di utenti nel sistema e in coda ($\\bar{h} = \\rho$ in servizio).",
      "$T, W$: tempo medio totale nel sistema e tempo medio di attesa in coda ($P_r = \\rho$)."
    ],
    "purpose": "Dimensionare link o server a singolo servente valutando l'effetto asintoto per $\rho \to 1$.",
    "theory": "Lezione 21 10 maggio - 02",
    "exercises": "Esercizio 7 (Dimensionamento $M/M/1$, effetto asintoto e percentili)."
  },
  {
    "id": "vn_f_4_4",
    "sec": 4,
    "code": "4.4",
    "title": "Sistema M/M/1: Densità Mista del Tempo di Attesa w(t) e r-esimo Percentile w_r",
    "category": "4. Nascita-Morte, Poisson, Erlang(k) & M/M/1",
    "math": "w(t) = (1-\\rho)\\delta(t) + \\lambda(1-\\rho)e^{-\\mu(1-\\rho)t}, \\quad F_w(t) = 1 - \\rho e^{-\\mu(1-\\rho)t}, \\quad w_r = \\frac{1}{\\mu(1-\\rho)}\\ln\\!\\left(\\frac{\\rho}{1-r}\\right)",
    "parameters": [
      "$(1-\\rho)\\delta(t)$: impulso di Dirac in $t=0$ (probabilità $p_0 = 1-\\rho$ di attesa nulla).",
      "$F_w(t) = P(W \\le t)$: funzione di ripartizione del tempo di attesa in coda ($t \\ge 0$).",
      "$w_r$: $r$-esimo percentile dell'attesa ($0 < r < 1$; se $r \\le 1-\\rho$ allora $w_r = 0$)."
    ],
    "purpose": "Garantire SLA probabilistici sul tempo di attesa in coda (es. 95° o 99° percentile del ritardo).",
    "theory": "Lezione 21 10 maggio - 02 · Lezione 22 12 maggio - 01",
    "exercises": "Esercizio 7 (Calcolo 90° e 95° percentile $w_r$ ed $s_r$ in $M/M/1$)."
  },
  {
    "id": "vn_f_4_5",
    "sec": 4,
    "code": "4.5",
    "title": "Sistema M/M/1: Densità Esponenziale Pura del Tempo di Sistema s(t) e Percentile s_r",
    "category": "4. Nascita-Morte, Poisson, Erlang(k) & M/M/1",
    "math": "s(t) = \\mu(1-\\rho)e^{-\\mu(1-\\rho)t}, \\qquad F_s(t) = 1 - e^{-\\mu(1-\\rho)t}, \\qquad s_r = T \\ln\\!\\left(\\frac{1}{1-r}\\right)",
    "parameters": [
      "$s(t)$: densità continua pura (nessuna delta in 0 perché il servizio dura sempre $x > 0$!).",
      "$T = \\frac{1}{\\mu(1-\\rho)}$: tempo medio totale di permanenza nel sistema.",
      "$s_r$: $r$-esimo percentile del tempo di risposta end-to-end (es. $s_{0.95} \\approx 3\\,T$)."
    ],
    "purpose": "Dimensionare il tempo di risposta complessivo di un server garantendo che l'$r\\%$ delle richieste rientri entro la soglia SLA.",
    "theory": "Lezione 22 12 maggio - 01",
    "exercises": "Esercizio 7 (Confronto $s_{0.95}$ vs $T$ medio)."
  },
  {
    "id": "vn_f_5_1",
    "sec": 5,
    "code": "5.1",
    "title": "Sistema M/M/∞ (Modello Serverless / AWS Lambda)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "p_k = \\frac{A_0^k}{k!}\\,e^{-A_0}, \\qquad \\bar{k} = A_0 = \\frac{\\lambda}{\\mu}, \\qquad T = \\frac{1}{\\mu}, \\qquad W = 0",
    "parameters": [
      "$A_0 = \\lambda/\\mu$: traffico offerto in Erlang (coincide esattamente col numero medio di istanze attive $\\bar{k}$).",
      "Tasso di morte proporzionale allo stato: $\\mu_k = k\\mu$ (sempre stabile per qualsiasi $\\lambda/\\mu$)."
    ],
    "purpose": "Modellare sistemi a capacità elastica virtualmente illimitata (es. funzioni Serverless / Micro-VM) stimando il numero medio e di picco di istanze concorrenti.",
    "theory": "Lezione 22 12 maggio - 01",
    "exercises": "Dimensionamento della concorrenza in architetture Serverless."
  },
  {
    "id": "vn_f_5_2",
    "sec": 5,
    "code": "5.2",
    "title": "Sistema M/M/m: Formula di Erlang-C (Probabilità di Attesa in Coda)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "C(m, A_0) = P(\\text{attesa}) = \\frac{\\frac{A_0^m}{m!(1-\\rho)}}{\\sum_{k=0}^{m-1}\\frac{A_0^k}{k!} + \\frac{A_0^m}{m!(1-\\rho)}}, \\qquad \\rho = \\frac{A_0}{m} < 1",
    "parameters": [
      "$m$: numero di serventi paralleli; $A_0 = \\lambda/\\mu$: traffico offerto [Erl].",
      "$\\rho = A_0/m < 1$: utilizzazione media di ciascun servente (stabilità obbligatoria).",
      "$C(m, A_0)$: probabilità che un utente trovi tutti gli $m$ serventi occupati e si accodi."
    ],
    "purpose": "Calcolare la probabilità di accodamento in call center, pool di worker o server multi-core con buffer infinito.",
    "theory": "Lezione 22 12 maggio - 01",
    "exercises": "Esercizio 8 (Dimensionamento pool server $M/M/m$ con Erlang-C)."
  },
  {
    "id": "vn_f_5_3",
    "sec": 5,
    "code": "5.3",
    "title": "Sistema M/M/m: Attesa Media, Tempo di Sistema e Coda Media da Erlang-C",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "W = \\frac{C(m, A_0)}{m\\mu(1-\\rho)}, \\qquad T = W + \\frac{1}{\\mu}, \\qquad \\bar{l} = \\lambda W = \\frac{\\rho}{1-\\rho}\\,C(m, A_0)",
    "parameters": [
      "$W$: tempo medio di attesa in coda; $T$: tempo medio totale nel sistema.",
      "$\\bar{l}$: lunghezza media della coda (utenti in attesa, esclusi gli $\\bar{h} = A_0$ in servizio)."
    ],
    "purpose": "Valutare ritardo medio e lunghezza di coda in un sistema multi-servente una volta calcolata $C(m, A_0)$.",
    "theory": "Lezione 22 12 maggio - 01",
    "exercises": "Esercizio 8 (Calcolo $W$, $T$ e $\\bar{l}$ in $M/M/3$)."
  },
  {
    "id": "vn_f_5_4",
    "sec": 5,
    "code": "5.4",
    "title": "Sistema M/M/m/m: Formula di Erlang-B Diretta (Perdita Pura)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "B(m, A_0) = p_m = \\frac{A_0^m / m!}{\\sum_{j=0}^{m} A_0^j / j!}",
    "parameters": [
      "$m$: numero di canali/linee/IP disponibili (0 posti in coda $\\implies L=0$).",
      "$A_0 = \\lambda/\\mu$: traffico offerto [Erl] (sempre stabile anche per $A_0 > m$!).",
      "$B(m, A_0)$: probabilità di blocco/rifiuto vista dagli arrivi Poissoniani (per PASTA $S_p = P_p = p_m$)."
    ],
    "purpose": "Dimensionare sistemi a perdita pura: centralini telefonici PABX/RTN, pool di indirizzi DHCP, canali radio.",
    "theory": "Lezione 22 12 maggio - 02",
    "exercises": "Esercizi 9 (PABX) e 10 (Pool DHCP ed economie di scala)."
  },
  {
    "id": "vn_f_5_5",
    "sec": 5,
    "code": "5.5",
    "title": "Formula Ricorsiva di Erlang-B (Stabile Numericamente)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "B(0, A_0) = 1, \\qquad B(k, A_0) = \\frac{A_0 \\, B(k-1, A_0)}{k + A_0 \\, B(k-1, A_0)} \\qquad (k = 1, \\dots, m)",
    "parameters": [
      "$B(0, A_0) = 1$: caso base (con 0 canali ogni richiesta è bloccata).",
      "$k$: indice iterativo fino al numero desiderato di canali $m$."
    ],
    "purpose": "Calcolare $B(m, A_0)$ anche per $m$ e $A_0$ grandi (es. $m=117, A_0=100$) evitando overflow del fattoriale $m!$ e della potenza $A_0^m$.",
    "theory": "Lezione 22 12 maggio - 02",
    "exercises": "Esercizi 9 e 10 + implementazione analitica di riferimento nel simulatore Python della tesina."
  },
  {
    "id": "vn_f_5_6",
    "sec": 5,
    "code": "5.6",
    "title": "Traffico Smaltito, Rendimento per Canale ed Economie di Scala",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "A_s = A_0 \\big(1 - B(m, A_0)\\big), \\qquad \\eta = \\frac{A_s}{m} = \\frac{A_0\\big(1 - B(m, A_0)\\big)}{m}",
    "parameters": [
      "$A_s$: traffico effettivamente smaltito (misurabile in esercizio sui server/centralini).",
      "$A_p = A_0 B(m, A_0)$: traffico perso/rifiutato.",
      "$\\eta \\in [0,1]$: rendimento medio del singolo servente (cresce con $m$ a parità di blocco $B \\implies$ economie di scala!)."
    ],
    "purpose": "Quantificare l'efficienza della centralizzazione (DHCP 117 vs 500 IP) e risalire al traffico offerto reale $A_0$ dal traffico smaltito osservato $A_s$.",
    "theory": "Lezione 22 12 maggio - 02",
    "exercises": "Esercizio 9 (Degrado PABX) ed Esercizio 10 (Economie di scala DHCP)."
  },
  {
    "id": "vn_f_5_7",
    "sec": 5,
    "code": "5.7",
    "title": "Teorema di Insensibilità di Erlang-B (M/G/m/m)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "B_{M/G/m/m}(m, A_0) = B_{M/M/m/m}(m, A_0) = \\frac{A_0^m / m!}{\\sum_{j=0}^{m} A_0^j / j!} \\qquad \\forall\\, G \\text{ con media } \\bar{x} = \\frac{1}{\\mu}",
    "parameters": [
      "$G$: qualsiasi distribuzione del tempo di servizio (Esponenziale, Deterministica, Uniforme, Pareto…) purché di media finita $1/\\mu$.",
      "Ipotesi essenziale: arrivi **Poissoniani** e sistema a **perdita pura** ($L=0$)."
    ],
    "purpose": "Giustificare l'uso della Formula di Erlang-B anche quando i tempi di servizio reali non seguono una legge esponenziale.",
    "theory": "Lezione 22 12 maggio - 02",
    "exercises": "Esercizio 10 + verifica sperimentale Monte Carlo al cuore della tesina!"
  },
  {
    "id": "vn_f_5_8",
    "sec": 5,
    "code": "5.8",
    "title": "Relazione Algebrica tra Erlang-C ed Erlang-B",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "C(m, A_0) = \\frac{m\\, B(m, A_0)}{m - A_0 \\big(1 - B(m, A_0)\\big)} \\qquad (\\text{per } A_0 < m)",
    "parameters": [
      "$B(m, A_0)$: probabilità di blocco Erlang-B calcolata facilmente in forma ricorsiva.",
      "$C(m, A_0)$: probabilità di attesa Erlang-C (sempre $\\ge B(m, A_0)$ perché i clienti in coda mantengono occupati i serventi)."
    ],
    "purpose": "Calcolare numericamente Erlang-C senza overflow sfruttando la ricorsione stabile di Erlang-B.",
    "theory": "Lezione 22 12 maggio - 01/02",
    "exercises": "Esercizio 8 ($M/M/m$ con Erlang-C)."
  },
  {
    "id": "vn_f_5_9",
    "sec": 5,
    "code": "5.9",
    "title": "Proprietà PASTA (Poisson Arrivals See Time Averages) e Reti di Jackson",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "\\text{Arrivi Poisson + LAA} \\implies a_n = p_n \\;\\;(\\forall n); \\qquad \\text{Jackson: } P(k_1, \\dots, k_J) = \\prod_{j=1}^{J} p_j(k_j)",
    "parameters": [
      "$a_n$: probabilità che un utente in arrivo trovi il sistema nello stato $n$; $p_n$: probabilità media temporale dello stato $n$.",
      "LAA (*Lack of Anticipation Assumption*): arrivi futuri indipendenti dallo stato corrente (violata con popolazione finita).",
      "$P(k_1,\\dots,k_J)$: forma prodotto per reti aperte di Jackson con code $M/M/m_j$ infinite (flusso totale $\\lambda_j = \\gamma_j + \\sum_i \\lambda_i r_{ij}$)."
    ],
    "purpose": "Collegare probabilità viste dagli utenti e medie temporali, e capire quando una rete di code si scompone (e quando no, es. OpenStack/NFV con blocchi).",
    "theory": "Lezione 21 10 maggio - 01 · Lezione 22 12 maggio - 02",
    "exercises": "Controesempi $D/D/1$ ($p_1=0.9, a_1=0$) e DHCP a popolazione finita."
  },
  {
    "id": "vn_f_5_10",
    "sec": 5,
    "code": "5.10",
    "title": "Calcolo Repliche HPA Kubernetes (Horizontal Pod Autoscaler)",
    "category": "5. Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)",
    "math": "\\text{desiredReplicas} = \\left\\lceil \\text{currentReplicas} \\times \\frac{\\text{currentMetricValue}}{\\text{desiredMetricValue}} \\right\\rceil",
    "parameters": [
      "$\\text{currentMetricValue}$: consumo medio reale di CPU rilevato dal Metric Server [millicore, es. $147\\text{m}$].",
      "$\\text{desiredMetricValue}$: soglia target calcolata come `cpu-percent` $\\times$ `resources.requests.cpu` (es. $30\\% \\times 50\\text{m} = 15\\text{m}$).",
      "Vincolato entro `[minReplicas, maxReplicas]` (es. `[1, 10]`) con finestra di **cooldown** (default 5 min) sullo scale-down."
    ],
    "purpose": "Prevedere la scalatura orizzontale automatica dei Pod in un cluster Kubernetes/`k3s` sotto carichi di picco.",
    "theory": "Lezione 23 19 maggio - 03",
    "exercises": "Demo 2 `k3s` / Apache JMeter (Lezione 23)."
  }
];
