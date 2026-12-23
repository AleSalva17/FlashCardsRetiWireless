# 03 — Routing Dinamico OSPF e Livello di Trasporto TCP/UDP

> **In una frase — Che problema risolvono questi argomenti?**  
> **OSPF** permette ai router di un Autonomous System di **costruire automaticamente una mappa completa della rete** e calcolare i percorsi ottimali adattandosi ai guasti; **TCP** garantisce sopra una rete IP inaffidabile un **trasporto affidabile, ordinato, che non soffoca né il ricevitore né la rete**.

---

## 1. Il filo logico del discorso — Parte I: OSPF

### A. Cos'è OSPF e i suoi 5 pacchetti
**OSPF (*Open Shortest Path First*)** è lo standard IGP di tipo **Link-State** (**OSPFv2** per IPv4, **OSPFv3** per IPv6). A differenza dei vecchi protocolli distance-vector (che si scambiano solo "voci di corridoio" sulle distanze), in OSPF ogni router descrive lo stato dei propri collegamenti tramite **LSA (*Link-State Advertisement*)**, li diffonde nell'area così che tutti abbiano un **LSDB (*Link-State Database*) identico**, e su questa mappa esegue autonomamente l'algoritmo di **Dijkstra (SPF)** per calcolare l'albero dei cammini minimi.

Per dialogare tra loro, i router OSPF usano **5 tipi di pacchetti**:
1. **`Hello`**: scopre i vicini, mantiene viva la relazione e gestisce l'elezione di DR e BDR.
2. **`DBD` (o `DD`, *Database Description*)**: invia un *sommario* (solo le intestazioni) degli LSA posseduti nel proprio LSDB.
3. **`LSR` (*Link-State Request*)**: chiede al vicino gli LSA completi che mancano o sono più recenti.
4. **`LSU` (*Link-State Update*)**: trasporta gli LSA completi richiesti (o nuovi aggiornamenti di topologia).
5. **`LSAck` (*Link-State Acknowledgment*)**: conferma esplicita di ricezione degli LSU (OSPF non usa TCP, ma implementa la propria affidabilità applicativa).

---

### B. Le 7 fasi di adiacenza e i bit `I`, `M`, `MS`
Per spiegare bene OSPF all'orale, racconta la "storia" di come due router diventano pienamente sincronizzati (**7 stati, 6 transizioni**):
1. **`Down`**: stato iniziale, nessun pacchetto Hello ricevuto.
2. **`Init`**: ricevo un Hello dal vicino, ma non vedo ancora il mio Router ID nella sua lista di vicini.
3. **`2-Way`**: ricevo un Hello in cui compare anche il mio Router ID → la comunicazione bidirezionale è confermata. **Qui avviene l'elezione di DR e BDR** sulle reti multi-accesso.
4. **`ExStart`**: i due router decidono chi fa da **Master** (vince il **Router ID più alto**) e chi da **Slave**, scambiandosi pacchetti DBD vuoti con i 3 bit di controllo accesi: **`I = 1`** (*Init*, primo DBD), **`M = 1`** (*More*, ce ne saranno altri), **`MS = 1`** (*Master*).
5. **`Exchange`**: si scambiano i veri sommari **DBD** (`I = 0`; il bit `M` resta `1` finché ci sono altri DBD e scende a `0` sull'ultimo; il Master detta il numero di sequenza).
6. **`Loading`**: confrontati i sommari, ciascuno chiede gli LSA mancanti tramite la sequenza **`LSR → LSU → LSAck`**.
7. **`Full`**: gli LSDB sono identici al 100%, l'adiacenza è completa e si esegue Dijkstra.

---

### C. Elezione DR/BDR e Gerarchia ad Aree (IR, BR, ABR, ASBR)
- **Perché servono DR e BDR su una LAN broadcast:** con $N$ router su uno stesso switch, se tutti instaurassero adiacenza `Full` con tutti avremmo $\frac{N(N-1)}{2}$ adiacenze (**$O(N^2)$**), inondando la LAN di LSA duplicati. Eleggendo un **DR (*Designated Router*)** e un **BDR (*Backup DR*)**, tutti gli altri router (**DROther**) formano adiacenza `Full` **solo con DR e BDR** (e restano in **`2-Way`** tra loro!): le adiacenze crollano a **$2(N-2)+1$** (**$O(N)$**). Se il DR cade, il BDR subentra all'istante.
- **Perché servono le Aree OSPF:** in reti molto grandi, un unico LSDB diventerebbe pesante da ricalcolare a ogni minimo guasto. Si divide il dominio in aree collegate tutte all'**Area 0 (Backbone)**, definendo **4 tipi di router**:
  - **IR (*Internal Router*)**: tutte le interfacce stanno in una sola area.
  - **BR (*Backbone Router*)**: ha almeno un'interfaccia nell'Area 0.
  - **ABR (*Area Border Router*)**: fa da ponte tra una o più aree periferiche e l'Area 0 (tiene un LSDB per area e riassume le rotte).
  - **ASBR (*AS Boundary Router*)**: importa in OSPF rotte provenienti da altri protocolli o AS esterni (es. BGP o rotte statiche).

---

## 2. Il filo logico del discorso — Parte II: Trasporto TCP vs UDP

### A. UDP vs TCP e struttura dell'header TCP
- **UDP:** senza connessione, leggerissimo (8 B di header), nessuna garanzia di consegna, ordine o congestione (ottimo per DNS, VoIP, tunnel VXLAN dove la latenza o il protocollo interno gestiscono tutto).
- **TCP:** orientato alla connessione, affidabile, con consegna ordinata dei byte, controllo di flusso e controllo di congestione.
- **Campi chiave dell'header TCP:**
  - **Porte sorgente e destinazione (16 bit):** consentono il multiplexing di più applicazioni sullo stesso host.
  - **Sequence Number (`Seq`):** identifica il primo byte del segmento per riordinarlo a destinazione.
  - **Acknowledgment Number (`ACK`):** indica il prossimo byte atteso (conferma cumulativa di tutti i precedenti).
  - **Window:** spazio libero nel buffer del ricevitore (cuore del **controllo di flusso**).
  - **Urgent Pointer (`URG`):** segnala dati urgenti.
  - **Control Bits:** originariamente **6 bit** (`URG, ACK, PSH, RST, SYN, FIN`), estesi poi a **8 bit** aggiungendo **`CWR`** ed **`ECE`** per la notifica esplicita di congestione (ECN).

---

### B. Apertura (3-Way Handshake), MSS vs MTU e Chiusura (`FIN` vs `RST`)
- **3-Way Handshake (apertura affidabile):**
  1. Client → Server: **`SYN`** (propone `Seq = x`).
  2. Server → Client: **`SYN + ACK`** (`Seq = y`, `Ack = x + 1`).
  3. Client → Server: **`ACK`** (`Ack = y + 1`).
- **MSS vs MTU:** l'**MTU** è la dimensione massima del pacchetto L3 trasportabile nel frame L2 (es. `1500 B` su Ethernet); l'**MSS (*Maximum Segment Size*)** è la dimensione massima del solo **payload TCP** (es. `1460 B`, sottraendo 20 B di IP + 20 B di TCP), negoziata nei pacchetti `SYN` proprio per evitare la frammentazione IP lungo il percorso.
- **Chiusura (`FIN` vs `RST`):** **`FIN`** chiude la connessione in modo **ordinato** (4-way handshake) finendo di consegnare i dati in volo; **`RST`** la tronca **bruscamente** in caso di errore, crash o porta chiusa.

---

### C. Controllo di Flusso vs Controllo di Congestione (TCP Reno a "dente di sega")
Questo è il punto che devi sempre separare con estrema chiarezza all'orale:
- **Controllo di Flusso (protegge il RICEVITORE):** guidato dal campo `Window` (e dal meccanismo RAD / finestra annunciata) con cui il ricevitore dice *"ho solo X byte liberi nel buffer, non mandarne di più"*.
- **Controllo di Congestione (protegge la RETE):** il mittente mantiene una finestra di congestione (`cwnd`) e sonda gradualmente la banda disponibile:
  1. **Slow Start:** all'inizio `cwnd` cresce **esponenzialmente ($2^N$)**, raddoppiando a ogni RTT, fino a raggiungere la soglia `ssthresh`.
  2. **Congestion Avoidance:** superata `ssthresh`, `cwnd` cresce in modo **lineare** (+1 MSS per RTT) per non saturare di colpo i router.
  3. **Reazione alla perdita — TCP Reno ("dente di sega"):** quando rileva congestione tramite 3 ACK duplicati, TCP Reno **dimezza** la finestra (Fast Retransmit / Fast Recovery) e riprende a salire linearmente (mentre su timeout crolla a 1 MSS e riparte da Slow Start), generando il tipico grafico a **dente di sega**.

---

## 3. Numeri, sigle e formule da non dimenticare
- **OSPF:** 5 pacchetti (`Hello, DBD, LSR, LSU, LSAck`) · 7 stati (`Down → Init → 2-Way → ExStart → Exchange → Loading → Full`) · Bit DBD `I, M, MS` · Adiacenze DR/BDR: da $\frac{N(N-1)}{2}$ a **$2(N-2)+1$** · Router: `IR, BR, ABR, ASBR`.
- **TCP:** Control Bits **6 → 8** (`+ CWR, ECE`) · MTU Ethernet `1500 B` → MSS `1460 B` · Slow Start **$2^N$** vs Congestion Avoidance **lineare** · **TCP Reno** = dente di sega · **`FIN`** (ordinato) vs **`RST`** (brusco).

---

## 4. Possibili domande del professore & collegamenti
- ***"Perché OSPF usa il DR/BDR? In che stato restano due DROther?"*** → Per abbattere le adiacenze da $O(N^2)$ a $O(N)$; due DROther restano in **`2-Way`**.
- ***"Che limite ha OSPF che porta poi a MPLS-TE e SDN?"*** → OSPF calcola sempre lo **shortest path** ignorando il carico reale e la banda disponibile dei link (link saturo da 5G con 6G di traffico mentre una strada alternativa C–A–D è vuota → vedi `09_MPLS...` e `10_SDN...`).
- ***"Qual è la differenza tra controllo di flusso e controllo di congestione in TCP?"*** → Il primo protegge il buffer del ricevitore (`Window`), il secondo protegge i link e i router della rete (`cwnd`).
