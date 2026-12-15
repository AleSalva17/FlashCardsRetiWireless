# 06 — VLAN (IEEE 802.1Q) e Inter-VLAN Communication

> **In una frase — Che problema risolvono questi argomenti?**  
> Le **VLAN** permettono di **dividere una singola rete fisica switchata in più reti logiche isolate (domini di broadcast separati)** eliminando il *junk traffic* e aumentando la sicurezza; l'**Inter-VLAN Routing** spiega come far comunicare tra loro, quando serve, host appartenenti a VLAN diverse.

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Il problema del *Junk Traffic* e la nascita delle VLAN
Un normale switch di Livello 2 separa i domini di collisione (uno per porta), ma mantiene un **unico grande dominio di broadcast**: ogni frame broadcast (come una richiesta ARP) viene inondato su tutte le porte di tutti gli switch collegati.
- **Conseguenza (*Junk Traffic*):** i PC ricevono continuamente traffico inutile che spreca banda e CPU, e tutti i reparti aziendali (es. Amministrazione, Studenti, Server) condividono la stessa rete L2 senza isolamento.
- **Soluzione VLAN (*Virtual LAN*):** invece di comprare switch fisici separati per ogni reparto, si **virtualizza** lo switch creando più LAN logiche indipendenti sulla stessa infrastruttura fisica. Il traffico broadcast di una VLAN resta rigorosamente confinato dentro quella VLAN.

---

### B. Standard IEEE 802.1Q, Tag a 12 bit e PVID
Come fa uno switch a capire a quale VLAN appartiene un frame Ethernet che transita tra due switch?  
Lo standard **IEEE 802.1Q** inserisce nell'intestazione Ethernet un **Tag di 4 byte** (identificato dal TPID `0x8100`), contenente il campo **VID (*VLAN Identifier*) a 12 bit**:
- Con 12 bit si possono rappresentare **$2^{12} = 4096$ VLAN** (di cui **4094 utilizzabili**, perché `0` e `4095` sono riservati).
- **Che cos'è il PVID (*Port VLAN ID*)?** I PC normali non capiscono i tag 802.1Q e inviano frame Ethernet standard (*untagged*). Ogni porta dello switch ha quindi un **PVID**, ovvero la VLAN di default che lo switch appiccica internamente a qualsiasi frame *untagged* ricevuto in ingresso su quella porta.

---

### C. Tipologie di assegnazione VLAN: Porta fissa vs Utenti mobili
Esistono due filosofie per assegnare un host a una VLAN:
1. **Interface-based (per porta):** si associa staticamente ogni porta fisica dello switch a una VLAN (tramite PVID). È semplicissima e standard per postazioni fisse, ma ha un limite: se l'utente stacca il cavo e si sposta su una presa di un altro ufficio, cambia VLAN.
2. **Per utenti mobili (MAC-based / Subnet-based / Policy-based):** la VLAN è legata all'identità del dispositivo (indirizzo MAC o IP). Quando un utente mobile si collega a una porta diversa, lo switch riconosce il suo MAC e lo inserisce automaticamente nella VLAN corretta.

---

### D. Le 3 tipologie di porte Switch: Access, Trunk (≠ Eth-Trunk!) e Hybrid
Questo è il punto operativo più importante delle VLAN:
1. **Porta `Access`:** collega gli **host finali** (PC, stampanti, server).
   - Appartiene a **una sola VLAN** (il suo PVID).
   - In ingresso accetta frame *untagged* e applica il PVID; in uscita **rimuove sempre il tag 802.1Q** prima di consegnare il frame al PC.
2. **Porta `Trunk`:** collega **switch-a-switch** (o switch-a-router).
   - Trasporta traffico di **più VLAN contemporaneamente** sullo stesso cavo fisico, mantenendo il **tag 802.1Q** così lo switch ricevente sa a quale VLAN appartiene ogni frame (rimuove il tag solo per l'eventuale VLAN che coincide con il proprio PVID, se permesso).
   - **Attenzione all'errore classico:** non confondere mai una **porta Trunk (VLAN 802.1Q)** con un **`Eth-Trunk` (Link Aggregation / LAG)**, che è invece l'aggregazione di più cavi fisici in un unico link logico!
3. **Porta `Hybrid`:** è la modalità più flessibile (tipica degli apparati Huawei VRP) e può collegare sia host sia switch.
   - Permette di decidere **VLAN per VLAN** quali frame escono **`tagged`** e quali escono **`untagged`** sulla stessa porta (permettendo, ad esempio, a due reparti isolati su VLAN 10 e VLAN 20 di raggiungere entrambi un server condiviso su VLAN 100 senza usare un router).

---

### E. Inter-VLAN Communication: Router vs Layer 3 Switch
Poiché due VLAN sono domini di broadcast isolati e corrispondono a **sottoreti IP diverse**, un normale switch L2 **non può** farle parlare tra loro: serve un dispositivo di **Livello 3**. Ci sono due soluzioni:
1. **Router esterno con sub-interfacce (*Router-on-a-Stick*):**
   - Si collega una singola interfaccia fisica del router a una porta **Trunk** (o Hybrid *tagged*) dello switch.
   - Sul router si creano **sub-interfacce logiche**, una per ogni VLAN (es. **`0/0/1.10`** per la VLAN 10 e **`0/0/1.20`** per la VLAN 20), ciascuna dotata dell'IP gateway della rispettiva subnet e della decodifica 802.1Q.
   - *Limite:* tutto il traffico inter-VLAN entra ed esce dallo stesso cavo fisico tra switch e router (possibile collo di bottiglia).
2. **Layer 3 Switch (soluzione moderna ad alte prestazioni):**
   - È uno switch che integra internamente funzioni di routing hardware ad altissima velocità.
   - Per ogni VLAN si crea un'**interfaccia virtuale L3 (`VLANIF`)** che funge da default gateway per quella VLAN.
   - *Dettaglio notevole da citare:* tutte le interfacce virtuali L3 create sullo stesso Layer 3 Switch **possono condividere esattamente lo stesso indirizzo MAC**, perché si affacciano su VLAN (domini di broadcast) completamente separate e non creano alcun conflitto.

---

## 2. Numeri, sigle e regole da non dimenticare
- **Tag IEEE 802.1Q:** 4 byte (`0x8100`) · **VID = 12 bit** → **$2^{12} = 4096$** (**4094** VLAN usabili).
- **PVID:** VLAN assegnata ai frame *untagged* in ingresso.
- **Porte:** `Access` (1 VLAN, esce untagged) · `Trunk` (più VLAN tagged; **≠ Eth-Trunk!**) · `Hybrid` (`tagged`/`untagged` selettivo per singola VLAN).
- **Inter-VLAN:** Router sub-interfacce (`0/0/1.10`, `.20`) vs **Layer 3 Switch (`VLANIF`, stesso MAC condivisibile)**.

---

## 3. Possibili domande del professore & collegamenti
- ***"Che differenza c'è tra porta Trunk e porta Hybrid?"*** → Una Trunk può rimuovere il tag solo per una VLAN (il PVID) e lascia tutte le altre *tagged*; una Hybrid può rimuovere il tag (`untagged`) per **più VLAN diverse** contemporaneamente sulla stessa porta.
- ***"Perché le VLAN 802.1Q non bastano più nei grandi Data Center Cloud?"*** → Per il **limite di 4094 VLAN**, l'esplosione delle tabelle MAC e la necessità di migrare VM a caldo su rete L3 → collegamento diretto a **VXLAN** (`08_VXLAN_DataCenter.md`)!
