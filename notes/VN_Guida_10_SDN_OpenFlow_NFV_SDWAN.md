# 10 — SDN, OpenFlow, Controllo Centralizzato/Distribuito, NFV (ETSI MANO) e SD-WAN

> **In una frase — Che problema risolvono questi argomenti?**  
> Trasformano la rete da un insieme di "scatole chiuse" rigide e configurate una a una in un'**infrastruttura software programmabile e centralizzata (SDN + OpenFlow)**, capace di **virtualizzare le funzioni di rete su server standard (NFV)** e di **pilotare in modo intelligente le reti aziendali geografiche (SD-WAN)**.

---

## 1. Il filo logico del discorso — Parte I: SDN e OpenFlow

### A. Perché nasce l'SDN: congestione, O&M manuale e ossificazione
Parti dai tre grandi difetti delle reti tradizionali distribuite:
1. **Congestione frequente (*Frequent Network Congestion*):**
   - I protocolli classici come OSPF scelgono sempre lo ***shortest path*** senza guardare la banda reale: se tra i nodi C e D c'è un link da **5G** e arrivano **6G** di traffico, il link si satura e perde pacchetti anche se la deviazione **C–A–D** è completamente libera!
   - Inoltre, allocando tunnel di Traffic Engineering in **sequenza fissa**, i primi tunnel (es. A–E, A–G) occupano tutta la banda su un link condiviso bloccando un terzo tunnel (C–H) anche se altrove la rete ha risorse libere.
2. **Gestione guasti (O&M manuale) lenta e reattiva:**
   - Oltre l'**85%** dei guasti viene scoperto solo dopo il reclamo del cliente ("punta dell'iceberg").
   - In media servono **76 minuti** per localizzare un guasto in un Data Center tradizionale.
   - I flussi anomali sono circa il **3,65%** del traffico e un singolo guasto innesca un **"effetto valanga"** di migliaia di allarmi simultanei (BGP/OSPF *flapping*), rendendo difficilissima la **Root Cause Analysis** (es. outage Facebook).
   - *Soluzione SDN + AI:* telemetria continua (*holographic data*), analisi proattiva con *knowledge graph* e risoluzione **Closed-loop** (simulazione + rollback/isolamento automatico).
3. **Ossificazione della rete (*mainframe-mentality*):**
   - Nei router classici (Cisco/Huawei/Juniper) **Hardware dedicato** (*Forwarding Plane*, power-hungry), **OS proprietario** (*Management Plane*) e **Applicazioni baked** (*Control Plane* — OSPF, BGP, NAT) sono fusi insieme dal vendor. Nessuna università o terza parte può installare facilmente un nuovo algoritmo.

---

### B. I 4 Concetti SDN, North/Southbound e i 3 Livelli di Astrazione
L'**SDN (*Software-Defined Networking*)** rompe questa integrazione verticale (come fecero i PC):
- **Separa fisicamente Control Plane e Data Plane:** estrae l'intelligenza dai router e la mette su un **Controller centralizzato** (Network OS su server standard), trasformando gli switch in hardware generico programmabile (*dumb devices / white boxes* con Flow Table). Si passa da gestione *device-centric* a gestione *orientata al sistema*.
- **Due interfacce aperte:**
  - **Northbound (Applicazioni ↔ Controller):** API aperte di tipo **REST** (il "cervello" ascolta il programmatore, es. script Python).
  - **Southbound (Controller ↔ Switch):** protocollo aperto (tipicamente **OpenFlow**) con cui il "cervello" muove i "muscoli" (gli switch).
- **I 3 livelli di astrazione:** (1) Separazione Data/Control Plane → (2) **Network Map Abstraction** (il Controller costruisce la "mappa olografica" coerente dell'intera rete) → (3) **Network Virtualization via Northbound API** (le app lavorano sulla mappa astratta ignorando i dettagli fisici).

---

### C. Il Protocollo OpenFlow: Canale, Flow Table, Pipeline, Reattivo/Proattivo e Failover
**OpenFlow** è lo standard Southbound per popolare le **Flow Table** degli switch (che possono mantenere anche un *Control Path* locale per retrocompatibilità legacy):
- **Secure Channel:** connessione **TCP cifrata SSL** su porta **`6633`** o **`6653`**, su cui transitano 3 tipi di messaggi:
  - **Controller-to-Switch:** es. `Features Request`, **`Flow-Mod`**, `Packet-Out`.
  - **Asynchronous** (Switch → Controller): es. **`Packet-In`**, `Port-Status`.
  - **Symmetric:** `Hello`, `Error`, `Echo`.
- **Flow Entry (5 campi):** `Match Fields` (porta ingresso + header L2–L4 con wildcard `*`), `Priority` (vince la più alta), `Instructions/Actions` (inoltra, manda al controller, modifica header, `Drop`), `Counters` (pacchetti/byte), `Timeouts` (`Idle` e `Hard`).
- **Pipeline multi-tabella:** ogni pacchetto entra sempre dalla **Tabella 0**; il comando **`goto-table`** lo invia **solo in avanti** (mai all'indietro, per evitare loop). Se nessuna regola coincide scatta il **Table-Miss** (default: `Drop` o invio al Controller via `Packet-In`).
- **Modalità Reattiva vs Proattiva:**
  - **Reattiva:** lo switch parte vuoto → arriva un flusso nuovo → Table-Miss → `Packet-In` al Controller → il Controller risponde con **`Packet-Out`** (smaltisce quel pacchetto) + **`Flow-Mod`** (installa la regola fissa per i pacchetti successivi).
  - **Proattiva:** il Controller pre-carica le regole in anticipo → **zero ritardo iniziale**, ma regole più statiche/aggregate.
- **OpenFlow Failover (domanda frequentissima!):**
  - **1. Protection (proattiva — Fast-Failover):** il Controller pre-installa *working path* e *backup path* in una **Group Table di tipo `Fast-failover (ff)`** con **Action Buckets**. Lo switch controlla localmente la *liveness* delle porte e, se cade la primaria, commuta subito sul bucket di backup **senza alcun round-trip verso il Controller** (ripristino istantaneo impercettibile).
  - **2. Restoration (reattiva):** lo switch invia `Port down` al Controller, che individua i flussi colpiti, ricalcola nuove rotte e spedisce nuovi `Flow-Mod` → introduce un **ritardo (delay)**.

---

### D. Controllo Centralizzato vs Distribuito in SDN
Chiarisci sempre questa distinzione fondamentale: **SDN è sempre *logicamente* centralizzato** (vista globale unica), ma a livello **fisico** OpenFlow supporta due modelli:
- **Fisicamente Centralizzato:** un solo server Controller gestisce tutti gli switch (semplice per test/reti piccole, ma è un **Single Point of Failure** e non scala).
- **Fisicamente Distribuito:** la rete è divisa in sottodomini con **più Controller sincronizzati tra loro** tramite protocollo di gestione così da agire all'unisono. Ogni switch conosce più Controller e, se il principale non risponde entro una *deadline*, fa **failover automatico** su un altro Controller senza perdere la vista globale.

*(Spunto dai laboratori SDN: con Mininet + Open vSwitch + Ryu + Postman si vede in pratica come le priorità delle Flow Table e la gestione di ARP `0x0806` rispetto a IP `0x0800` determinino il funzionamento reale di firewall e switch OpenFlow).*

---

## 2. Il filo logico del discorso — Parte II: NFV (Standard ETSI MANO)

### A. Cos'è NFV, vantaggi e pilastri
**NFV (*Network Functions Virtualization*)** prende le funzioni di rete tradizionalmente chiuse dentro costosi apparati dedicati (firewall, router, load balancer, EPC, IMS) e le trasforma in **puro software (VNF)** eseguito su **hardware standard commerciale COTS** (server x86/ARM, switch, storage).  
*Esempio del prof:* se alle 17:00 non mi serve più un router ma un firewall, non compro nulla: riprogrammo via software il nodo!
- **4 Vantaggi (*NFV Value*):** (1) **Time-to-market ridotto**, (2) **Riduzione TCO** (HW commerciale + pool cloud condiviso), (3) **Migliore O&M** (automazione), (4) **Ecosistema aperto** (API aperte, terze parti).
- **4 Pilastri della virtualizzazione NFVI:** **Indipendenza dall'hardware**, **Partizionamento** (più VM su 1 server), **Isolamento** (crash di 1 VM non blocca le altre), **Incapsulamento** (VM salvata come file → facile da spostare/clonare).

### B. I 4 macro-blocchi dello standard ETSI NFV (e ruolo di OpenStack)
Definito dal 2012 da **ETSI NFV ISG**:
1. **NFVI (*NFV Infrastructure*):** **Hardware Layer (COTS)** + **Virtualization Layer (Hypervisor / CloudOS**, es. OpenStack o Huawei FusionSphere).
2. **VNF (*Virtualized Network Function*):** il software della funzione di rete che gira nelle VM dell'NFVI.
3. **MANO (*Management and Orchestration* — il cervello in 3 moduli):**
   - **VIM (*Virtualized Infrastructure Manager*):** alloca e monitora le risorse fisiche/virtuali dell'NFVI (ruolo tipico di **OpenStack**).
   - **VNFM (*VNF Manager*):** gestisce il ciclo di vita della singola VNF (creazione, scaling, spegnimento).
   - **NFVO (*NFV Orchestrator*):** coordina più VNF e risorse per creare servizi end-to-end complessi.
4. **OSS/BSS:** i sistemi tradizionali dell'operatore (**BSS** = ordini/clienti/fatturazione, **OSS** = provisioning/guasti) collegati via API al MANO; tra MANO e VNF c'è anche **EM (*Element Management*)** per la gestione funzionale FCAPS della singola VNF.
- **Collegamento SDN + OpenStack:** il modulo di rete **Neutron** di OpenStack può essere pilotato direttamente da un **Controller SDN** per creare dinamicamente le reti virtuali tra VNF.

---

## 3. Il filo logico del discorso — Parte III: SD-WAN
**SD-WAN (*Software-Defined WAN*)** è l'applicazione aziendale di maggior successo dell'SDN sulle reti geografiche:
- **Il problema delle WAN classiche (Backhauling):** tutte le filiali erano costrette a mandare il traffico sul costoso circuito MPLS fino al Data Center centrale per i controlli di sicurezza prima di uscire verso il Cloud (Office 365, Salesforce) → enormi latenze e colli di bottiglia.
- **Architettura Underlay + Overlay:**
  - **Underlay (*Transport Agnostic*):** usa **simultaneamente** qualsiasi combinazione di link fisici (**MPLS + Broadband Internet + Fibra + 4G/LTE + Satellite**).
  - **Overlay:** rete virtuale cifrata gestita da un **Controller centrale** che instrada il traffico a **livello applicativo (*Application-layer*)** — es. VoIP critico su MPLS affidabile, traffico Cloud/Web in modo diretto e sicuro sulla connessione Broadband locale!
- **4 Driver aziendali:** (1) **Abbattimento costi** (meno banda MPLS costosa), (2) **Semplificazione O&M** (niente configurazione manuale di chiavi VPN/certificati per ogni filiale), (3) **Cruscotto centralizzato con analytics** (*top talkers*, prestazioni), (4) **Uso simultaneo dei link** senza vecchie e rigide regole manuali ACL/PBR.

---

## 4. Numeri, sigle e regole da non dimenticare
- **O&M classico:** **`>85%`** reattivo · **`76 min`** medi per localizzare un guasto · **`3,65%`** flussi anomali.
- **OpenFlow:** TCP/SSL porte **`6633`/`6653`** · Pipeline dalla **Tabella 0** (solo avanti) · Reattivo (`Packet-In` → `Packet-Out` + `Flow-Mod`) vs Proattivo · Failover: **Protection (`Fast-failover` Group Table)** vs **Restoration**.
- **ETSI NFV:** `NFVI` + `VNF` + `MANO (VIM, VNFM, NFVO)` + `OSS/BSS` (+ `EM`).
- **SD-WAN:** risolve il **Backhauling** · **MPLS e Broadband sono complementari** sotto un Overlay Application-layer.

---

## 5. Possibili domande del professore & collegamenti
- ***"Che differenza c'è tra Protection e Restoration nel failover OpenFlow?"*** → *Protection* è pre-configurata nella `Group Table (ff)` e commuta localmente sullo switch senza contattare il Controller (istantanea); *Restoration* manda `Port down` al Controller e aspetta il ricalcolo (introduce latenza).
- ***"Perché SDN non è sinonimo di un unico server centrale?"*** → Perché la centralizzazione è **logica**, mentre fisicamente si usano più Controller sincronizzati per scalabilità e alta affidabilità.
- **Collegamenti col resto del corso:**
  - Quando provi a portare SDN puro sulle reti geografiche dei provider emergono problemi di retrocompatibilità → nasce il **Segment Routing (`11_Segment_Routing...`)** come *SDN incrementale*.
  - Il ruolo di **OpenStack come VIM** e l'integrazione di **Neutron con SDN** tornano in `13_OpenStack_Core.md`.
