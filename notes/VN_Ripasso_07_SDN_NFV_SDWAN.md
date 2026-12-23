# Ripasso Cap. 7 — SDN, OpenFlow, Controllo, NFV (ETSI MANO) e SD-WAN

> **Sezione**: Cap. 7 · Ripasso Orale · **Riferimento**: Riassunto Cap. 7
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. SDN: Problemi Risolti, Ossificazione, North/Southbound & Astrazione

**Parole chiave:** `Shortest Path 6G su 5G (C-A-D)` · `Tunnel Sequenziali` · `O&M Reattivo >85% / 76 min / 3,65%` · `Closed-Loop AI` · `Mainframe-mentality & Ossificazione` · `White Boxes` · `Northbound (REST) / Southbound (OpenFlow)` · `3 Livelli Astrazione`

**Traccia per ripetere il discorso:**
- **Problemi classici:** congestione da *shortest path* cieco alla banda (link C-D 5G saturo con C-A-D libero), tunnel in sequenza fissa, O&M manuale reattivo (>85% da reclami, 76 min medi, effetto valanga allarmi).
- **Ossificazione:** router monolitici verticali (HW dedicato + OS chiuso + App baked). SDN li spezza su hardware generico (*dumb devices*).
- **Architettura & Astrazione:** separazione Control/Data Plane → **Network Map Abstraction** ('mappa olografica' nel Controller) → **API Northbound (REST)** per le applicazioni e **Southbound (OpenFlow)** verso gli switch.

> **Spunto d'esame:** I tre numeri O&M (**>85%**, **76 minuti**, **3,65%**) danno grande solidità al tuo discorso iniziale sull'SDN.

## 2. Protocollo OpenFlow, Pipeline, Failover & Controllo Distribuito

**Parole chiave:** `TCP/SSL 6633/6653` · `Controller-to-Switch / Async / Symmetric` · `Flow Entry (Match, Priority, Actions, Counters, Timeouts)` · `Pipeline Tabella 0 → goto-table` · `Table-Miss` · `Reattivo (Packet-In/Out/Flow-Mod) vs Proattivo` · `Protection (Fast-Failover Group Table) vs Restoration` · `Fisicamente Distribuito`

**Traccia per ripetere il discorso:**
- **Canale & Messaggi:** TCP/SSL (`6633`/`6653`), 3 categorie (`Flow-Mod`, `Packet-In`, `Hello/Error`).
- **Flow Table & Pipeline:** 5 campi (`Match`, `Priority`, `Actions`, `Counters`, `Timeouts`); pipeline dalla **Tabella 0** solo in avanti (`goto-table`); **Table-Miss** → `Drop` o `Packet-In`.
- **Reattivo vs Proattivo:** Reattivo (switch vuoto → `Packet-In` → `Packet-Out` + `Flow-Mod`); Proattivo (regole pre-caricate, zero ritardo iniziale).
- **Failover:** **Protection** (*Group Table `Fast-failover`* con Action Buckets e liveness locale, zero round-trip al Controller) vs **Restoration** (`Port down` → ricalcolo Controller, introduce ritardo).
- **Controllo:** SDN è **logicamente centralizzato**, ma in reti grandi è **fisicamente distribuito** (più Controller sincronizzati per HA e failover).

> **Spunto d'esame:** La distinzione **Protection (locale, istantanea) vs Restoration (via Controller, lenta)** è uno dei punti più apprezzati all'orale.

## 3. NFV (Standard ETSI MANO) & SD-WAN

**Parole chiave:** `Hardware COTS` · `4 Vantaggi (TTM/TCO/O&M/Open)` · `4 Pilastri (Indip/Partiz/Isol/Incaps)` · `NFVI / VNF / MANO (VIM-VNFM-NFVO) / OSS-BSS / EM` · `OpenStack = VIM + Neutron SDN` · `SD-WAN Backhauling` · `Underlay (MPLS+Broadband) vs Overlay` · `Application-layer Forwarding`

**Traccia per ripetere il discorso:**
- **NFV:** sposta firewall/router/EPC/IMS da HW chiuso a software (VNF) su server standard **COTS** (es. alle 17:00 un router diventa un firewall).
- **Architettura ETSI (4 blocchi):** **NFVI** (HW COTS + Hypervisor/CloudOS), **VNF**, **MANO** (**VIM** risorse infrastruttura, **VNFM** ciclo vita VNF, **NFVO** servizi end-to-end), **OSS/BSS** (+ EM per FCAPS). **OpenStack** funge da **VIM** e **Neutron** dialoga con il Controller SDN.
- **SD-WAN:** supera il **backhauling** verso il DC centrale creando una rete virtuale **Overlay** sopra qualsiasi **Underlay** (MPLS + Broadband + 4G/LTE simultaneamente) con instradamento **Application-layer** gestito da Controller centrale.

> **Spunto d'esame:** Chiarisci sempre che in SD-WAN **MPLS e Broadband sono complementari**, non alternativi (VoIP su MPLS, Cloud/Web diretto su Broadband).
