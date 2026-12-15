# 02 — ICMP, ARP, Tabella di Routing, AS/BGP e Route Summarization (`Null0`)

> **In una frase — Che problema risolvono questi argomenti?**  
> Spiegano **come i pacchetti trovano fisicamente la strada** dalla LAN locale fino alle reti remote di Internet, come vengono diagnosticate le anomalie (**ICMP**), come si traduce un IP in MAC (**ARP**) e come i router decidono la rotta migliore senza creare **loop infiniti** (**Summarization + `Null0`**).

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. ICMP: diagnostica, tipi principali e rischi di sicurezza
**ICMP (*Internet Control Message Protocol*)** è un protocollo di **Livello 3** (incapsulato direttamente nel payload IP) che non trasporta dati utente, ma serve esclusivamente per **diagnostica e segnalazione di errori** verso il mittente.
- **Header base (8 byte):** `Type` (1 B), `Code` (1 B), `Checksum` (2 B) e 4 byte di dati/parametri specifici del messaggio.
- **Tipi principali da citare all'esame:**
  - **`Type 8` / `Type 0`** (*Echo Request / Echo Reply*): è la coppia su cui si basa il comando **`ping`**.
  - **`Type 3`** (*Destination Unreachable*): segnala che rete, host o porta non sono raggiungibili (o serve frammentazione con bit DF attivo).
  - **`Type 11`** (*Time Exceeded*): inviato quando il **TTL scende a 0** su un router; è il meccanismo sfruttato da **`traceroute`** (inviando pacchetti con TTL crescente 1, 2, 3...) per scoprire ogni hop del percorso.
  - **`Type 5`** (*Redirect*): avvisa l'host che esiste un gateway migliore sulla stessa LAN.
  - **`Type 4`** (*Source Quench*): vecchia segnalazione di congestione (deprecata).
  - **`Type 12`** (*Parameter Problem*): errore sintattico nell'header IP.
- **Rischi di sicurezza (perché i firewall spesso lo limitano):** se lasciato aperto senza filtri, ICMP espone ad attacchi come **ICMP Flood** (DoS per saturare banda/CPU), **Ping of Death** (pacchetti oversize malformati), **ICMP Tunneling / Covert Channel** (nascondere dati da esfiltrare dentro il payload dei pacchetti Echo) e dirottamento del traffico tramite finti *Redirect*.

---

### B. ARP: tradurre IP in MAC nella rete locale
Quando un host deve inviare un pacchetto IP dentro una LAN Ethernet, conosce l'IP di destinazione (o del default gateway) ma ha bisogno dell'**indirizzo MAC** per costruire il frame di Livello 2. Qui interviene **ARP (*Address Resolution Protocol*)**:
1. **ARP Request (`Op = 1`):** inviata in **broadcast L2** (`FF:FF:FF:FF:FF:FF`) a tutti gli host della LAN: *"Chi ha questo IP? Risponda al mio MAC"*.
2. **ARP Reply (`Op = 2`):** solo il destinatario interessato risponde in **unicast** fornendo il proprio MAC.
3. **ARP Cache:** l'host salva l'associazione `IP -> MAC` in cache dinamica (timeout tipico **2–20 minuti**) per non generare broadcast continui; l'aging serve ad adattarsi se cambia una scheda di rete.
4. **Gratuitous ARP:** è un messaggio ARP inviato spontaneamente da un host chiedendo/annunciando il **proprio stesso IP**. Ha due scopi pratici fondamentali: **rilevare conflitti di IP duplicati** sulla LAN e **forzare l'aggiornamento delle cache ARP/CAM** degli altri dispositivi (es. dopo un failover o una migrazione di VM).
- *Attenzione:* ARP opera solo dentro il dominio di broadcast; **non attraversa mai un router**. Se l'IP destinazione è remoto, l'host fa ARP sull'IP del proprio **Default Gateway**.

---

### C. Come decide un router: Tabella di Routing, LPM, Preference, Cost, ECMP e Backup
Quando un router riceve un pacchetto IP, consulta la propria **Tabella di Routing** seguendo una gerarchia precisa:
1. **Longest Prefix Match (LPM):** tra tutte le voci che fanno match con l'IP di destinazione, vince **sempre la rotta con il prefisso `/n` più lungo (più specifico)**. La **Default Route (`0.0.0.0/0`)** ha lunghezza 0, quindi viene usata solo come ultima spiaggia.
2. **A parità di prefisso — Preference (Administrative Distance):** confronta l'affidabilità della *fonte* della rotta (**valore più basso vince**). Nella convenzione vista a lezione (Huawei):
   - **Direct** (reti direttamente connesse): **`0`**
   - **OSPF** (routing dinamico): **`10`**
   - **Static** (configurata a mano): **`60`**
3. **A parità di Preference — Cost (Metrica):** confronta più percorsi appresi dallo **stesso protocollo** (valore più basso vince).
4. **Due casi applicativi fondamentali:**
   - **ECMP (*Equal Cost Multi-Path*):** se due percorsi hanno **stessa Preference e stesso Cost**, il router li inserisce entrambi in tabella e fa **load balancing** del traffico.
   - **Backup Route (*Floating Static*):** se voglio una rotta secondaria di scorta senza usarla normalmente, la configuro con una **Preference peggiore** (es. **`70`** contro il default `60`). Resta dormiente e si attiva automaticamente solo se il link primario cade.

---

### D. Autonomous System (AS): IGP vs BGP
Internet non è un'unica rete gestita da un solo amministratore, ma l'interconnessione di migliaia di **Autonomous System (AS)**: ciascun AS è un insieme di reti e router sotto un'**unica autorità amministrativa** e politica di routing, identificato da un numero **ASN** (originariamente a **16 bit**, poi esteso a **32 bit**).
- **IGP (*Interior Gateway Protocol*):** lavora **dentro** un AS per trovare i percorsi più brevi/efficienti. Esempi: **RIP** (vecchio distance-vector), **OSPF** e **IS-IS** (link-state basati su Dijkstra).
- **EGP (*Exterior Gateway Protocol*):** lavora **tra AS diversi**. L'unico standard di Internet è **BGP** (path-vector), che non sceglie solo la strada più corta ma applica **policy commerciali e amministrative** tra ISP.

---

### E. Route Summarization e il trucco della rotta `Null0`
Per evitare che le tabelle di routing diventino enormi, un router può fare **Route Summarization**: aggrega più sottoreti contigue (es. `192.168.0.0/24`, `.1.0/24`, `.2.0/24`) in un unico prefisso più corto (es. `192.168.0.0/22`) e annuncia solo quello al vicino.
- **Il pericolo nascosto (Routing Loop):** cosa succede se una delle sottoreti comprese nel sommario (es. `.3.0/24`) **non esiste** o va *down*? Un pacchetto destinato a `.3.10` arriva al router che ha annunciato il sommario `/22`; il router cerca `.3.10` nella sua tabella, non trova la rotta specifica, quindi usa la propria **default route** e rispedisce il pacchetto al router precedente, che a sua volta lo rimanda indietro per via del sommario `/22`! Si crea un **ping-pong infinito (routing loop)** fino a TTL=0.
- **La soluzione elegante (`Null0`):** sul router che fa summarization si configura una rotta statica per il prefisso aggregato (`/22`) puntata all'interfaccia virtuale di scarto **`Null0`** (un "buco nero").
  - I pacchetti diretti alle sottoreti reali (`.0`, `.1`, `.2`) vincono per **LPM** (`/24` batte `/22`) e vengono inoltrati normalmente.
  - I pacchetti diretti al "buco" (`.3.10`) non trovano un `/24`, fanno match sul sommario `/22 -> Null0` e vengono **scartati subito senza mai innescare un loop**.

---

## 2. Numeri, sigle e regole da non dimenticare
- **ICMP:** header **8 byte**; `Type 8/0` (`ping`), `3` (Unreachable), `11` (`traceroute`), `5` (Redirect), `4` (Source Quench), `12` (Parameter Problem).
- **ARP:** `Op=1` Request (broadcast), `Op=2` Reply (unicast), cache **2–20 min**, **Gratuitous ARP** (IP duplicati + refresh cache).
- **Preference Huawei:** Direct `0`, OSPF `10`, Static `60`, Backup Static `70`.
- **ASN:** 16 bit → 32 bit | **IGP** (RIP, OSPF, IS-IS) vs **EGP** (BGP).
- **Summarization + `Null0`:** LPM salva le rotte valide (`/24`), `Null0` uccide i "buchi" (`/22`) impedendo il rimbalzo con la default route.

---

## 3. Possibili domande del professore & collegamenti
- ***"Perché configurare una rotta verso `Null0` non blocca anche il traffico verso le sottoreti valide?"*** → Grazie al **Longest Prefix Match (LPM)**: le rotte specifiche (`/24`) sono più lunghe del sommario (`/22`) e hanno sempre la precedenza.
- ***"A cosa serve davvero il Gratuitous ARP?"*** → Rilevamento IP duplicati + aggiornamento proattivo delle tabelle ARP/CAM altrui (es. failover router o migrazione di VM).
- **Collegamenti col resto del corso:**
  - L'esigenza di gestire i messaggi **ICMP quando il TTL scade dentro un tunnel** ricompare in **MPLS** (`09_MPLS_LDP_TTL_Security_QoS.md`).
  - L'importanza di **ARP** (Livello 2, `0x0806`) rispetto a IP (`0x0800`) è il cuore del paradosso del firewall nel laboratorio **SDN/Ryu** (`10_SDN_OpenFlow_NFV_SDWAN.md`).
