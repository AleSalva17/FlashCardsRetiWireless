# 11 — Segment Routing: SR-MPLS e SRv6

> **In una frase — Che problema risolve il Segment Routing?**  
> Realizza il **Traffic Engineering senza dover mantenere stati sui nodi intermedi** (superando i limiti di LDP, RSVP-TE e dell'SDN puro sulle reti territoriali), inserendo l'intera lista di istruzioni del percorso direttamente nell'intestazione del pacchetto al **nodo sorgente (*Source Routing*)** sopra **MPLS** o **IPv6**.

---

## 1. Il filo logico del discorso — Parte I: Perché nasce e SR-MPLS

### A. Limiti di LDP, RSVP-TE e SDN territoriale → "SDN Incrementale"
Parti confrontando le soluzioni precedenti:
- **Limiti di LDP:** richiede un protocollo dedicato (circa **11 tipi di pacchetti**), sincronizzazione con l'IGP, spreca etichette e **non permette di fare Traffic Engineering**.
- **Limiti di RSVP-TE:** permette lo *steering* del traffico, ma obbliga **ogni nodo intermedio** lungo andata e ritorno a mantenere e aggiornare in memoria **stati per ogni tunnel**, generando enorme complessità e carico di segnalazione.
- **Limiti di SDN puro (OpenFlow) sulle reti territoriali:** SDN ha trionfato nei Data Center (reti nuove), ma nelle reti dei provider sul territorio rimpiazzare da zero gli apparati esistenti è economicamente e operativamente problematico.
- **La soluzione Segment Routing (SR) = "SDN Incrementale":**
  - Si basa sul paradigma del **Source Routing**: **solo il nodo sorgente** inserisce nell'intestazione del pacchetto la lista ordinata di segmenti (**Segment List**); i nodi intermedi non devono mantenere stati di tunnel!
  - Sul **Control Plane** estende semplicemente i protocolli già presenti (**IS-IS, OSPF, BGP**); sul **Data Plane** riusa **MPLS (SR-MPLS)** o **IPv6 (SRv6)**, offrendo un'evoluzione graduale per separare traffico, alleggerire link e fare QoS.

---

### B. Vocabolario SR, Regole dell'SRGB e le 3 Tipologie di Segmento
Memorizza con precisione i 5 termini chiave:
- **Segment:** istruzione di trattamento del pacchetto (una porzione di cammino).
- **SID (*Segment ID*):** identificativo numerico del segmento (in SR-MPLS equivale a una label MPLS).
- **Segment List:** sequenza ordinata di SID impilata nel pacchetto.
- **SRGB (*Segment Routing Global Block*):** blocco di etichette MPLS riservate localmente su ciascun nodo per i segmenti globali.
  - **Regole sull'SRGB:** **non è fissato dallo standard** (nodi/vendor diversi possono avere range diversi), va **configurato manualmente**, e una volta riservato deve essere usato **esclusivamente per SR** (il traffico MPLS tradizionale nella stessa rete continua a esistere ma deve usare etichette *fuori* dall'SRGB).

Le **3 tipologie di segmento** in SR-MPLS:
1. **Adjacency Segment (*Adj-SID*):** associato a una specifica **interfaccia/link di uscita** di un nodo (es. `1100, 1200, 1300`).
   - **Significato LOCALE** (due nodi possono riusare `1100` per link diversi), ma **conoscenza GLOBALE** (viene distribuito a tutti così il nodo sorgente/Controller può usarlo per il Traffic Engineering **Strict**).
2. **Prefix Segment (*Prefix-SID*):** associato a una **subnet di destinazione** (es. `SID = 100`). **Significato GLOBALE** (è il più simile al funzionamento IP classico).
3. **Node Segment (*Node-SID*):** identifica un **nodo** associandolo al suo **indirizzo di Loopback** (perché lo "scatolotto" fisico non è rappresentabile in binario!). **Significato GLOBALE**; serve per forzare il passaggio del traffico per quel nodo.

---

### C. I 3 Modi di Inoltro SR-MPLS: Best Effort (SR-BE), Strict (SR-TE) e Misto (Loose)
1. **SR-BE (*Best Effort* — Prefix/Node SID + IS-IS/OSPF + ECMP):**
   - Ogni nodo riceve via flooding IGP (IS-IS/OSPF) il SID globale (es. `100`) e calcola l'etichetta MPLS sommando il SID alla base dell'SRGB del salto successivo:
     $$\text{Label} = \text{SRGB\_base} + \text{SID}$$
   - *Esempio numerico del riassunto:* Prefix SID = `100`; su un nodo con SRGB `[2000–2999]` la label è **`2100`**; sul nodo successivo con SRGB `[3000–3999]` diventa **`3100`**. I nodi intermedi fanno **SWAP** (`2100 → 3100`) e l'ultimo fa **POP**. Se ci sono due percorsi a pari priorità e costo, si attiva automaticamente **ECMP** (nessun Traffic Engineering).
2. **SR-TE Strict Explicit Path (solo Adjacency SID):**
   - All'ingresso del dominio SR si impila uno stack di Adjacency SID (es. `102, 204, 405, 507, 709`). Ogni nodo legge l'etichetta in cima allo stack, inoltra il pacchetto esattamente sull'interfaccia corrispondente ed esegue **POP** (sull'ultimo salto `709` si fa **PHP** così PE2 riceve il pacchetto IP nudo). Costringi il pacchetto sui cavi esatti che vuoi!
3. **SR-TE Loose Explicit Path (Misto Node + Adjacency + Prefix):**
   - Combina vincoli parziali (es. passa per quel nodo/link) con il routing best-effort nel resto della rete, evitando stack troppo profondi.

---

### D. Piano di Controllo SR-TE con Controller SDN (BGP-LS, PCEP, NETCONF)
Per calcolare percorsi espliciti ottimali torna il **Controller SDN**, ma al posto di OpenFlow usa **3 protocolli Southbound**:
1. **BGP-LS (*BGP Link-State*):** ogni nodo (dopo aver allocato e inondato i propri Adj-SID e SRGB via IS-IS SR) invia la topologia al Controller → equivale allo scambio di *Features* in OpenFlow, permette al Controller di costruire la mappa globale.
2. **PCEP (*Path Computation Element Protocol*):** protocollo client-server tra **PCE** (il Controller che calcola il percorso) e **PCC** (il nodo) per comunicare il percorso e monitorare lo stato del tunnel.
3. **NETCONF:** configura gli attributi del tunnel e consegna la **Segment List (stack di etichette)** **ESCLUSIVAMENTE al nodo di ingresso (sorgente)**!
- *Vantaggio enorme su OpenFlow puro:* il Controller **non deve configurare tutti i nodi intermedi** lungo il cammino, ma solo il nodo di ingresso.

---

## 2. Il filo logico del discorso — Parte II: SRv6 (Segment Routing su IPv6)

### A. Ripasso IPv4 vs IPv6 ed Extension Header
Prima di SRv6, ricorda le differenze chiave tra header IPv4 e header base IPv6:
- **Spariscono in IPv6:** **`IHL`** (header base di **lunghezza fissa**; niente Options/Padding) e l'intera **riga della Frammentazione** (i router IPv6 **non frammentano** dentro la rete; solo il mittente frammenta con un Extension Header).
- **Cambiano nome/dimensione:** `ToS` → **`Traffic Class`** (DiffServ), `Total Length` → **`Payload Length`**, `TTL` → **`Hop Limit`**, `Protocol` → **`Next Header`** (punta a un Extension Header o al protocollo L4), indirizzi da 32 a **128 bit**.
- **Novità assoluta:** **`Flow Label` (20 bit)**, per definire flussi di traffico gestibili con stati precisi nei router (es. RSVP).
- **Extension Header:** intestazioni modulari incatenate tra header base e payload (`Hop-by-Hop`, `Fragment`, `IPsec/ESP`, `AH`, `Options`, `Routing Header`).
- **Confronto Data Plane:** in **SR-MPLS**, `1 Segmento = 1 Etichetta MPLS (32 bit)` (basta un SW upgrade su HW MPLS); in **SRv6** (RFC 8200), `1 Segmento = 1 Indirizzo IPv6 (128 bit)` elencato nell'Extension Header **SRH**.

---

### B. L'SRH (*Segment Routing Header*), `Segments Left` e perché NON si fa POP in transito
L'**SRH** è un Extension Header IPv6 identificato univocamente da **`Routing Type = 4`**:
- **Campi principali:** `Next Header` (8 b: es. `4` IPv4, `41` IPv6, `58` ICMPv6), `Hdr Ext Len` (8 b, esclusi i primi 8 B), `Routing Type = 4`, **`Segments Left (SL)`** (8 b, quanti segmenti mancano), **`Last Entry`** (8 b, indice ultimo elemento), `Flags` (inutilizzati; draft OAM sul 2° bit), `Tag` (16 b, classifica gruppi di pacchetti) e **`Segment List[0..n]`** (indirizzi IPv6 a 128 bit).
- **Ordine inverso (fondamentale!):** a differenza dello stack LIFO MPLS, la Segment List SRv6 si legge **dal fondo verso l'alto**:
  - **`Segment List[n]`** è il **PRIMO** segmento da visitare; **`Segment List[0]`** è l'**ULTIMO**.
  - Nell'header base IPv6 il *Destination Address* contiene inizialmente il **primo nodo lungo il percorso** (`Segment List[n]`, con `SL = n`).
  - A ogni nodo SRv6: (1) decrementa `SL` di 1; (2) copia `Segment List[SL]` nel *Destination Address* IPv6; (3) inoltra. Quando `SL = 0`, si rimuove l'SRH e si consegna alla destinazione finale.
- **Perché SRv6 NON butta via (POP) i segmenti a ogni salto (le 3 motivazioni da sapere a memoria!):**
  1. **Design IPv6:** lo standard IPv6 non prevedeva di accorciare un Routing Header lungo il cammino.
  2. **Compatibilità con IPsec (cifratura/autenticazione):** l'SRH può essere legato a campi di integrità/cifratura di altri Extension Header; buttare via pezzi costringerebbe a ricalcolarli.
  3. **Tracciamento del percorso di ritorno:** conservare l'intera lista dei nodi attraversati permette eventualmente di far fare alle risposte lo stesso percorso a ritroso.

---

### C. Network Programming in SRv6: `Locator : Function : Arguments`, `End` ed `End.X`
In SRv6 un SID è una stringa da **128 bit** (formalmente un indirizzo IPv6), ma ha una struttura semantica a **3 parti** che rende **programmabile il comportamento del singolo nodo** (il pacchetto "dice" al nodo cosa fare):
1. **`Locator`** (bit più significativi): identifica il nodo (tutti i SID di quel nodo hanno lo stesso Locator; serve per instradare il pacchetto fino a quel nodo).
2. **`Function`** (bit successivi): identifica la **funzione/istruzione** da eseguire sul pacchetto in quel nodo.
3. **`Arguments`** (opzionale, bit meno significativi): parametri extra di flusso/servizio.

Ogni nodo SRv6 mantiene la **`My Local SID Table`** (che genera la FIB) con i propri SID locali e le relative istruzioni. I due SID principali sono:
- **`End` SID** *(equivalente al Node SID di SR-MPLS)*: decrementa `Segments Left`, copia il segmento successivo nel *Destination Address* e fa un normale **lookup nella FIB**.
- **`End.X` SID** *(equivalente all'Adjacency SID di SR-MPLS)*: decrementa `Segments Left` e aggiorna il *Destination Address*, ma invece del lookup generale inoltra il pacchetto direttamente sull'**adiacenza/interfaccia L3 specifica** associata (con hash in caso di più link) → chiave del **Traffic Engineering in SRv6**.

---

## 3. Numeri, sigle e formule da non dimenticare
- **LDP:** ~11 pacchetti, no TE · **RSVP-TE:** stati per-tunnel su ogni nodo.
- **SR-MPLS:** `Label = SRGB_base + SID` · `Adj-SID` (significato locale, conoscenza globale) · `Node-SID` (Loopback) · **SR-TE Controller:** `BGP-LS` + `PCEP` + `NETCONF` (solo al nodo sorgente!).
- **SRv6:** `Routing Type = 4` · `Segment List[n]` = primo salto, `Segment List[0]` = ultimo · `Next Header`: `4` IPv4, `41` IPv6, `58` ICMPv6 · **SID 128 bit** = `Locator : Function : Arguments` · `End` (= Node) vs `End.X` (= Adjacency).

---

## 4. Possibili domande del professore & collegamenti
- ***"Che differenza c'è tra come SR-MPLS e SRv6 gestiscono la lista dei segmenti a ogni salto?"*** → SR-MPLS usa uno stack LIFO ed esegue **POP** a ogni hop (in SR-TE Strict); SRv6 scorre la lista dal fondo verso l'alto con `Segments Left` **senza mai rimuovere i segmenti in transito** (per i 3 motivi: design IPv6, compatibilità IPsec, tracciamento ritorno).
- ***"In SR-MPLS, un nodo con SRGB `[2000–2999]` e uno con `[3000–3999]` possono collaborare?"*** → Sì, assolutamente: l'SRGB non è fissato dallo standard ed è locale al nodo; ciascuno somma il SID globale alla base dell'SRGB del vicino.
- **Collegamenti col resto del corso:** unisce direttamente **MPLS (`09_MPLS...`)**, **SDN (`10_SDN...`)** e **IPv6 (`01_NAT_IPv4_IPv6...`)**.
