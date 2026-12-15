# 08 — VXLAN e Data Center Networking (BUM, BGP EVPN, Gateway)

> **In una frase — Che problema risolve VXLAN?**  
> Permette di **creare fino a 16 milioni di reti virtuali di Livello 2 completamente isolate sopra una rete fisica IP di Livello 3**, risolvendo i limiti delle VLAN nei moderni Data Center Cloud e consentendo la **migrazione a caldo delle VM** tra rack diversi.

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Perché le VLAN tradizionali crollano nei Data Center: i 3 limiti + le sfide DC
Parti sempre spiegando perché il mondo Cloud ha dovuto superare le VLAN 802.1Q:
1. **Limite di 4096 VLAN (12 bit):** in un Data Center multi-tenant con decine di migliaia di clienti/progetti, 4094 reti isolate sono del tutto insufficienti.
2. **Esplosione delle tabelle MAC:** con la virtualizzazione, un singolo server fisico ospita decine di VM (ognuna col suo MAC), saturando le tabelle MAC degli switch L2 tradizionali (*Top of Rack*).
3. **Migrazione delle VM a caldo (*vMotion / Live Migration*):** per spostare una VM accesa da un server in un rack a un server in un altro rack (magari per manutenzione o per **consolidare i server e risparmiare energia**) senza far cadere le sue connessioni TCP/IP, la VM deve conservare lo **stesso indirizzo IP e vedere la stessa rete L2** anche se fisicamente si sposta attraverso una rete di Data Center di **Livello 3**.

Oltre a questi 3 limiti, il riassunto ricorda altre sfide dei Data Center moderni:
- **Low Latency** sul traffico interno tra server (*East-West*).
- **Consumo energetico:** concentrare le VM sul minimo numero di server fisici per spegnere gli altri.
- **Clustering degli switch (`CSS` e `iStack`):** tecnologie che fondono più switch fisici in un **unico switch logico** per semplificare gestione, ridondanza e utilizzo attivo dei link.

---

### B. Il modello VXLAN: Overlay su Underlay, VNI 24 bit e VTEP
L'idea geniale di **VXLAN (*Virtual eXtensible LAN*)** è creare **tunnel virtuali L2-over-L3** incapsulando l'intero frame Ethernet della VM dentro un normale pacchetto **IP/UDP** (**MAC-in-UDP**):
- **Underlay:** la rete fisica IP L3 ad alta velocità del Data Center (tipicamente architettura **Spine-Leaf**). Gli switch Spine vedono solo banali pacchetti IP/UDP e non sanno nulla delle VM.
- **Overlay:** la rete virtuale L2 percepita dalle VM (che credono di stare sullo stesso switch anche se si trovano in rack diversi).
- **VNI (*VXLAN Network Identifier*):** campo a **24 bit** che identifica la rete virtuale → fino a **$2^{24} \approx 16$ milioni** di domini L2 isolati (contro 4096 delle VLAN!).
- **VTEP (*VXLAN Tunnel Endpoint*):** è il nodo ai confini del tunnel che **incapsula** il frame Ethernet in uscita e lo **decapsula** in ingresso. Opera sopra UDP, ha un indirizzo IP nell'Underlay e può essere implementato sia in **Hardware** (switch Leaf/ToR) sia in **Software** (vSwitch dentro l'hypervisor, es. Open vSwitch).

---

### C. Struttura del pacchetto VXLAN: Porta 4789, Source Port random e Overhead
Descrivere il pacchetto dall'esterno all'interno dimostra che hai capito esattamente cosa viaggia sul cavo:
$$\text{Outer Eth (14/18 B)} \;|\; \text{Outer IP (20 B)} \;|\; \text{Outer UDP (8 B)} \;|\; \text{VXLAN Header (8 B, VNI 24b)} \;|\; \mathbf{\text{Inner Ethernet Frame}}$$
Tre dettagli numerici/tecnici fondamentali:
1. **Overhead di incapsulamento:** **50 byte** (oppure **54 byte** se l'Outer Ethernet include un tag VLAN 802.1Q). Questo è il "costo" di VXLAN: riduce leggermente l'efficienza o impone di alzare l'MTU sull'underlay per evitare frammentazione.
2. **Outer UDP Destination Port:** fissa allo standard **`4789`**.
3. **Outer UDP Source Port:** generata in modo **pseudo-casuale tramite hash del flusso interno**. *Perché?* Così i router L3 dell'underlay possono distribuire flussi diversi sui percorsi paralleli (**ECMP**) usando la 5-tupla esterna, garantendo al tempo stesso che i pacchetti dello *stesso* flusso seguano sempre la stessa strada senza arrivare fuori ordine!

---

### D. Traffico Known Unicast vs Traffico BUM (3 modalità di replica)
- **Known Unicast:** il VTEP sorgente sa già dietro quale VTEP remoto si trova il MAC della VM destinataria → incapsula il frame in un normale pacchetto unicast verso quell'IP VTEP.
- **Traffico BUM (*Broadcast, Unknown Unicast, Multicast*, es. ARP Request):** su una rete L3 il broadcast L2 non esiste, quindi il VTEP deve emularlo scegliendo tra **3 meccanismi**:
  1. **Ingress Replication (*Head-End Replication*):** il VTEP sorgente duplica il pacchetto e invia una copia unicast a ogni altro VTEP dello stesso VNI (semplice sull'underlay perché non serve multicast, ma sovraccarica il VTEP sorgente).
  2. **Multicast nell'Underlay:** ogni VNI è mappato a un gruppo multicast IP; il VTEP invia una sola copia e i router dell'underlay la duplicano lungo l'albero multicast (efficiente, ma richiede protocolli multicast complessi nell'underlay).
  3. **Centralized Replication:** il VTEP sorgente manda una sola copia a un nodo replicatore centrale che la distribuisce agli altri VTEP.

---

### E. Evoluzione: BGP EVPN e Gateway Centralizzato (Spine) vs Distribuito (Leaf)
- **BGP EVPN (il Control Plane di VXLAN):** nel VXLAN "base" (*flood-and-learn* sul data plane) i VTEP scoprono i MAC facendo flooding BUM. Con **BGP EVPN** i VTEP si scambiano proattivamente nel control plane le associazioni **`MAC/IP ↔ VTEP`**, abbattendo il traffico BUM, velocizzando la mobilità delle VM e rendendo la fabric scalabile.
- **Come parlano tra loro VM su VNI/sottoreti diverse (Gateway L3):**
  - **Gateway Centralizzato (sugli Spine):** tutto il traffico inter-VNI deve salire fino agli switch Spine per essere instradato e poi riscendere → gestione semplice, ma percorsi inutilmente lunghi (anche per due VM nello stesso rack!) e rischio collo di bottiglia sugli Spine.
  - **Gateway Distribuito (sui Leaf):** ogni switch **Leaf** fa anche da gateway L3 locale per le VM sottostanti → il routing tra VNI avviene subito al primo salto, garantendo bassa latenza e scalabilità orizzontale.

---

## 2. Numeri, sigle e regole da non dimenticare
- **3 limiti VLAN:** 4096 VLAN · esplosione MAC · Live Migration / vMotion.
- **VNI:** **24 bit** ($\approx 16$ milioni di reti).
- **Pacchetto:** incapsulamento **MAC-in-UDP** · **UDP Dst `4789`** · **UDP Src random (ECMP)** · **Overhead `50 B` (`54 B` con 802.1Q)**.
- **BUM:** Ingress Replication · Multicast Underlay · Centralized Replication.
- **Control Plane & L3:** **BGP EVPN** · **Gateway Centralizzato (Spine)** vs **Distribuito (Leaf)**.

---

## 3. Possibili domande del professore & collegamenti
- ***"Perché la porta UDP sorgente nel pacchetto VXLAN è pseudo-casuale?"*** → Per abilitare il bilanciamento **ECMP** sui link dell'underlay mantenendo in ordine i pacchetti del singolo flusso.
- ***"Che differenza c'è tra Gateway Centralizzato e Distribuito in VXLAN?"*** → Centralizzato concentra il routing L3 sugli Spine (percorsi lunghi/collo di bottiglia); Distribuito mette il gateway L3 direttamente su ogni Leaf (ottimale per traffico East-West).
- **Collegamenti col resto del corso:**
  - VXLAN è esattamente la tecnologia usata da **OpenStack Neutron** per creare le reti virtuali *self-service* dei tenant (`13_OpenStack_Core.md`) e dal plugin CNI **Flannel** in **Kubernetes** (`17_Kubernetes.md`).
