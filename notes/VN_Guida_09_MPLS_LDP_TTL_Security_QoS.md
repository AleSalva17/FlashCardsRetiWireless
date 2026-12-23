# 09 — MPLS (Control/Data Plane, Shim Header, Label, LDP, FEC/NHLFE, TTL, Applicazioni, Security e QoS)

> **In una frase — Che problema risolve MPLS?**  
> **MPLS (*Multiprotocol Label Switching*)** combina la flessibilità ed economicità del routing IP (L3) con la velocità e il comportamento orientato alla connessione dello switching a etichette fisse (L2), diventando la spina dorsale degli operatori per **VPN aziendali, Traffic Engineering (TE) e Qualità del Servizio (QoS)**.

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Perché nasce MPLS negli anni '90 e perché si usa ancora oggi
Parti sempre dal confronto storico tra tre tecnologie:
1. **Traditional IP Forwarding:** ogni router lungo il cammino scarta l'header L2 e cerca l'IP di destinazione nella tabella di routing con l'algoritmo software di ***longest prefix match***. Negli anni '90 questo creava un grave collo di bottiglia, richiedeva a tutti i router di conoscere tutte le rotte ed era pessimo per la QoS (vantaggio: semplicissimo ed economico).
2. **ATM Cell Forwarding:** usava **etichette a lunghezza fissa** con tabelle piccolissime e velocissime, ma era **complesso e costosissimo**.
3. **La sintesi MPLS:** analizza l'intestazione IP **solo ai bordi della rete** (Ingress/Egress LER) e dentro il dominio instrada i pacchetti usando **etichette fisse** lungo percorsi predefiniti (**LSP — *Label Switched Path***).
- **Evoluzione moderna (frase d'oro all'orale!):** oggi grazie agli **ASIC** hardware, anche il routing IP puro è velocissimo; quindi MPLS **non si usa più solo per la velocità**, ma resta indispensabile grazie alle **etichette multistrato** per fare **MPLS VPN, Traffic Engineering e QoS**.

---

### B. Control Plane vs Forwarding Plane (e le 3 operazioni PUSH, SWAP, POP)
MPLS separa nettamente due piani:
- **Control Plane (la "mente", connectionless — lavora PRIMA che arrivino i dati):**
  1. **Routing Protocol Module** (OSPF, IS-IS, BGP): costruisce la normale IP Routing Table.
  2. **Label Distribution Protocol** (LDP, RSVP-TE, MP-BGP): alloca e scambia le etichette costruendo le "autostrade" (**LSP**).
- **Forwarding / Data Plane (il "braccio operativo", a velocità hardware):** usa la IP Forwarding Table e la Label Forwarding Table eseguendo **3 operazioni**:
  - **PUSH** (all'*Ingress LER*): riceve un pacchetto IP nudo, appiccica l'etichetta MPLS e lo immette nell'LSP.
  - **SWAP** (nei *Transit LSR*): legge la sola etichetta in ingresso (senza guardare l'IP!), la sostituisce con la nuova etichetta per il salto successivo e inoltra.
  - **POP** (all'*Egress LER* o al penultimo hop): rimuove l'etichetta e consegna il pacchetto IP nudo alla rete convenzionale.

---

### C. Lo "Shim Header" (32 bit) e lo Spazio delle Etichette (incluso PHP!)
Nella modalità Frame, l'header MPLS è incuneato **tra l'header di Livello 2 (Ethernet/PPP) e l'header di Livello 3 (IP)** → per questo si chiama **Shim Header** ("cuneo", spesso detto *Livello 2.5*). Il Livello 2 riconosce che il payload è MPLS tramite il campo **PID / EtherType**.

Ha dimensione fissa di **4 byte (32 bit)** suddivisi in **4 campi**:
1. **`Label` (20 bit):** valore dell'etichetta (fino a $2^{20} \approx 1$ milione di etichette).
2. **`EXP` (3 bit):** *Experimental Use*, usato per la **QoS / Class of Service** (fino a $2^3 = 8$ priorità).
3. **`S` (1 bit):** *Bottom of Stack* — vale **`1`** se è l'ultima etichetta dello stack (segue subito IP), **`0`** se sotto c'è un'altra etichetta MPLS (es. VPN o 6PE).
4. **`TTL` (8 bit):** *Time To Live* (anti-loop e `traceroute`).

**Spazio delle etichette (da sapere con precisione):**
- **`0–15` (Riservate / Speciali):**
  - **`0` (IPv4 Explicit NULL):** mantiene l'etichetta fino all'Egress per **preservare i bit EXP (QoS)**, poi POP + inoltro IPv4.
  - **`1` (Router Alert):** consegna il pacchetto a un modulo software locale del router.
  - **`2` (IPv6 Explicit NULL):** come `0`, ma per IPv6.
  - **`3` (Implicit NULL — chiave del PHP!):** abilita il **PHP (*Penultimate Hop Popping*)** — il penultimo router rimuove l'etichetta (POP) prima di mandare il pacchetto all'Egress, evitando all'Egress la doppia ricerca (prima Label Table e poi IP Table).
  - **`14` (OAM Router Alert):** per pacchetti OAM (monitoraggio guasti).
- **`16–1023`:** etichette per **LSP Statici** (configurazione manuale).
- **`≥ 1024`:** etichette distribuite **dinamicamente** (LDP, RSVP-TE, MP-BGP).

---

### D. LSP Setup (Statico vs Dinamico) e il protocollo LDP nel dettaglio
Un LSP (sempre unidirezionale) si crea in due modi:
- **Static LSP:** configurato a mano su ogni nodo rispettando la regola d'oro **`out-label` del nodo precedente = `in-label` del nodo successivo**. Zero banda di controllo, ma **non reagisce ai guasti** → solo per reti minuscole e stabili.
- **Dynamic LSP:** creato automaticamente da **LDP** (standard hop-by-hop basato su OSPF/BGP), **RSVP-TE** (crea **CR-LSP** con vincoli di banda/percorso esplicito per Traffic Engineering) o **MP-BGP** (per MPLS VPN).

**Come funziona LDP (si appoggia sopra IP):**
1. **Discovery / Adiacenza (su UDP):** i nodi si scoprono con messaggi `Hello` UDP → **Adiacenze Locali** (automatiche su multicast **`224.0.0.2`**) vs **Adiacenze Remote** (IP destinatario configurato a mano, es. backup tra PE).
2. **Sessione LDP (su TCP):** dopo la discovery aprono una connessione **TCP affidabile** (3-way handshake) per scambiarsi *Session Messages* (inclusi **Keepalive**), *Advertisement Messages* (mapping etichette) e *Notification Messages* (errori). Se i timer di Hello/Keepalive scadono a zero, adiacenza e sessione vengono abbattute.
3. **Regola d'oro della distribuzione:** le etichette si propagano sempre **da valle (*downstream*, Egress) verso monte (*upstream*, Ingress)**, in **direzione opposta** al flusso dati! Ogni nodo di transito accetta il mapping verificando che il mittente sia il proprio *next-hop IP*, alloca la propria in-label e propaga a monte.
4. **Le 3 coppie di modalità LDP:**
   - *Advertisement:* **DU (*Downstream Unsolicited*, spontanea)** vs **DoD (*Downstream on Demand*, su richiesta)**.
   - *Control:* **Ordered** (alloca solo dopo aver ricevuto dal nodo a valle) vs **Independent** (alloca subito autonomamente).
   - *Retention:* **Liberal** (salva tutte le etichette ricevute → failover rapido) vs **Conservative** (salva solo quella del next-hop ottimo → risparmia memoria).

---

### E. Strutture dati: FEC, ILM, NHLFE e Tunnel ID
- **FEC (*Forwarding Equivalence Class*):** gruppo logico di pacchetti che ricevono lo stesso trattamento (classificati per **subnet**, **QoS**, ecc.). Usata **solo all'Ingress LER**.
- **ILM (*Incoming Label Map*):** tabella usata nei **Transit LSR** che mappa `(interfaccia ingresso, in-label)` verso il Tunnel ID (qui non si guarda più la FEC!).
- **NHLFE (*Next Hop Label Forwarding Entry*):** dice *l'azione fisica* da fare: Next Hop, interfaccia di uscita, operazione (`PUSH/SWAP/POP`) e incapsulamento L2.
- **Tunnel ID:** è il "ponte" che collega FIB/FEC (all'Ingress) o ILM (in transito) alla NHLFE. Va associato all'**interfaccia di Loopback**, così se un'interfaccia fisica cade il tunnel non viene perso.

---

### F. Gestione del TTL (Uniform vs Pipe), Eccezione TTL=0, Applicazioni, Sicurezza e QoS
1. **TTL MPLS:**
   - **Uniform Mode:** all'Ingress il TTL IP scende di 1 e viene **copiato** nel TTL MPLS; nel dominio scende solo il TTL MPLS; all'Egress viene **ricopiato** nel TTL IP (tutti i nodi interni sono visibili).
   - **Pipe Mode:** il dominio MPLS è un **tubo opaco** (il TTL IP non registra i salti interni, trattando il tunnel come 1 solo salto — ideale per tunnel annidati).
   - **Se TTL arriva a 0 dentro il tunnel:** il pacchetto è scartato e si genera un errore ICMP. Se il Transit LSR non ha una rotta IP per tornare al mittente, **spinge il messaggio ICMP in avanti lungo lo stesso tunnel MPLS** fino all'Egress/destinazione, che avendo piena visibilità lo rimanda al mittente!
2. **Le 3 Applicazioni di MPLS:**
   - **MPLS VPN** (la più diffusa): collega sedi remote su rete provider condivisa (router **PE** e **CE**) garantendo isolamento e **QoS**.
   - **MPLS TE (*Traffic Engineering*):** supera lo *shortest path* IP forzando i flussi su percorsi specifici per evitare congestioni.
   - **MPLS 6PE** (secondaria, oggi meno usata): trasporta "isole" IPv6 su dorsale IPv4 usando **2 etichette nidificate** (*Inner Label* per il prefisso IPv6, *Outer Label* per il tunnel IPv4).
3. **Sicurezza LDP (3 meccanismi):**
   - **MD5:** sconsigliata dal prof (*"l'algoritmo più violato al mondo"*).
   - **LDP Keychain:** portachiavi simmetrico con **rotazione/scadenza automatica (`expiring` dinamico)** delle chiavi.
   - **GTSM (*Generalized TTL Security Mechanism*):** protegge le **adiacenze locali** controllando il TTL degli Hello (i vicini diretti distano 1 solo hop; un TTL anomalo rivela un intruso remoto e scarta il pacchetto).
4. **MPLS QoS (modello DiffServ):**
   - Sceglie **DiffServ** (poche classi/code: Gold, Silver, BE → scalabile nel core) invece di **IntServ** (riserva per singolo flusso con RSVP → non scalabile).
   - Mappa il **DSCP IP** nei **3 bit EXP** (8 classi / PHB IETF: `BE`, `AF`, `EF` per la voce).
   - **E-LSP vs L-LSP:** **E-LSP** (standard, fino a 8 classi gestite solo da EXP su 1 tunnel) vs **L-LSP** (>8 classi: la *Label* decide percorso/scheduling, *EXP* solo la drop priority → più costoso).
   - **3 Tunnel Modes ai bordi:** **Uniform** (modifiche a EXP nel tunnel riscrivono il DSCP IP in uscita), **Pipe** (all'Egress EXP decide la coda ma il DSCP IP originale resta intatto), **Short Pipe** (con **PHP** non arriva l'etichetta MPLS all'Egress, che schedula quindi usando il **DSCP originale del cliente**).

---

## 2. Numeri, sigle e regole da non dimenticare
- **Shim Header (32 bit):** `Label 20b + EXP 3b + S 1b + TTL 8b`.
- **Spazio Label:** `0` (IPv4 Explicit NULL), `1` (Router Alert), `2` (IPv6 Explicit NULL), **`3` (Implicit NULL → PHP)**, `14` (OAM) · `16–1023` Static · `≥1024` Dynamic.
- **LDP:** Discovery **UDP `224.0.0.2`** → Sessione **TCP** · Distribuzione **Downstream → Upstream** · Modes: `DU/DoD`, `Ordered/Independent`, `Liberal/Conservative`.
- **Data structures:** Ingress `FIB/FEC → Tunnel ID (Loopback) → NHLFE (PUSH)` · Transit `ILM → Tunnel ID → NHLFE (SWAP)`.
- **TTL:** 2 modalità (`Uniform`, `Pipe`) · **QoS:** 3 modalità (`Uniform`, `Pipe`, `Short Pipe`) + `E-LSP` vs `L-LSP`.

---

## 3. Possibili domande del professore & collegamenti
- ***"Perché si usa ancora MPLS se oggi gli ASIC fanno routing IP velocissimo?"*** → Per il supporto alle etichette multistrato che abilita **VPN, Traffic Engineering e QoS**.
- ***"Che differenza c'è tra Pipe e Short Pipe nella QoS MPLS?"*** → In *Pipe* l'Egress legge ancora l'EXP per scegliere la coda (senza modificare il DSCP IP); in *Short Pipe* interviene il **PHP**, quindi l'Egress riceve il pacchetto IP nudo e usa direttamente il **DSCP del cliente**.
- **Collegamenti col resto del corso:**
  - I limiti di LDP (~11 tipi di pacchetti, niente TE) e di RSVP-TE (stati pesanti su ogni nodo intermedio) sono il trampolino diretto verso il **Segment Routing (`11_Segment_Routing...`)**.
  - MPLS come circuito affidabile di Underlay torna in **SD-WAN** (`10_SDN_OpenFlow_NFV_SDWAN.md`) abbinato a Broadband Internet.
