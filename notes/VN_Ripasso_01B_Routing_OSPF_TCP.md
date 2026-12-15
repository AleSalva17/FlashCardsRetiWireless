# Ripasso Cap. 1B — Routing, Summarization & Null0, OSPF e TCP

> **Sezione**: Cap. 1B · Ripasso Orale · **Riferimento**: Riassunto Cap. 1 (Seconda Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Tabella di Routing, Preference/Cost, ECMP, AS & BGP

**Parole chiave:** `Longest Prefix Match (LPM)` · `Default Route 0.0.0.0/0` · `Preference (0/10/60/70)` · `Cost (Metrica)` · `ECMP` · `Backup Route` · `AS & ASN (16/32 bit)` · `IGP vs BGP`

**Traccia per ripetere il discorso:**
- **Consultazione:** vince sempre il **Longest Prefix Match** (prefisso più lungo/specifico); `0.0.0.0/0` è l'ultima spiaggia.
- **Scelta tra rotte:** prima **Preference** (affidabilità protocollo: Direct `0`, OSPF `10`, Static `60`, più basso vince), poi **Cost** (stesso protocollo). Pari Preference e Cost → **ECMP** (load balancing); Preference peggiore (es. `70`) → **Backup Route**.
- **Autonomous System (AS):** reti sotto unica gestione identificate da **ASN** (16 o 32 bit); dentro l'AS operano gli **IGP** (RIP, OSPF, IS-IS), tra AS diversi opera **BGP** (EGP).

> **Spunto d'esame:** Tieni sempre distinto il criterio di specificità (**LPM**) dalla gerarchia **Preference → Cost**.

## 2. Route Summarization & Rotta Null0

**Parole chiave:** `Aggregazione Prefissi` · `Buco nel Sommario` · `Default Route` · `Routing Loop` · `Interfaccia Null0`

**Traccia per ripetere il discorso:**
- **Cos'è:** unire più sottoreti contigue in un solo prefisso aggregato per snellire tabelle di routing e aggiornamenti.
- **Rischio Loop:** se una sottorete del blocco aggregato manca o cade, il traffico verso quel 'buco' viene rispedito indietro dalla **default route** creando un ping-pong infinito fino a TTL=0.
- **Soluzione `Null0`:** si configura una rotta per il prefisso aggregato verso `Null0` → per LPM le sottoreti attive usano la propria rotta specifica, mentre il traffico verso i 'buchi' matcha `Null0` e viene scartato immediatamente.

> **Spunto d'esame:** Disegna mentalmente i due router A e B che si rimpallano il pacchetto finché non aggiungi `Null0`: spiegazione imbattibile.

## 3. OSPF (Link-State, 5 Pacchetti, 7 Stati, DR/BDR, Aree)

**Parole chiave:** `OSPFv2/v3` · `LSDB & Dijkstra (SPF)` · `Hello/DBD/LSR/LSU/LSAck` · `Down→Init→2-Way→ExStart→Exchange→Loading→Full` · `Bit I/M/MS` · `DR/BDR 2(N-2)+1` · `IR / BR / ABR / ASBR`

**Traccia per ripetere il discorso:**
- **Meccanismo Link-State:** ogni router diffonde LSA per costruire un **LSDB identico** nell'area e calcola i cammini minimi con **Dijkstra**.
- **5 Pacchetti:** `Hello`, `DBD` (sommario LSDB), `LSR` (richiesta), `LSU` (invio LSA), `LSAck` (conferma).
- **7 Stati:** `Down → Init → 2-Way` (elezione DR/BDR) `→ ExStart` (Master/Slave con bit `I=1, M=1, MS=1`) `→ Exchange` (DBD) `→ Loading` (LSR/LSU/LSAck) `→ Full`.
- **DR/BDR su LAN:** riducono le adiacenze da $O(N^2)$ a **$2(N-2)+1$** ($O(N)$).
- **4 Tipi di Router:** **IR** (interno), **BR** (in Area 0), **ABR** (collega aree ad Area 0), **ASBR** (importa rotte esterne).

> **Spunto d'esame:** Ricorda che tra due router **DROther** l'adiacenza resta volontariamente in stato **`2-Way`**.

## 4. Trasporto TCP vs UDP, Handshake, MSS/MTU & Congestione (Reno)

**Parole chiave:** `Seq / ACK / Window / URG` · `6→8 Control Bits` · `3-Way Handshake (SYN/SYN-ACK/ACK)` · `MSS vs MTU` · `Slow Start 2^N` · `Congestion Avoidance` · `TCP Reno (Dente di Sega)` · `FIN vs RST`

**Traccia per ripetere il discorso:**
- **TCP vs UDP:** UDP leggero senza connessione; TCP affidabile con numerazione byte (`Seq`/`ACK`), **controllo di flusso** (`Window` del ricevitore) e **controllo di congestione** (rete).
- **Apertura & Dimensionamento:** **3-Way Handshake** (`SYN → SYN-ACK → ACK`), in cui si negozia l'**MSS** (payload TCP massimo) in base all'**MTU** (es. 1500 B → MSS 1460 B) per evitare frammentazione.
- **Congestione TCP Reno:** **Slow Start** esponenziale ($2^N$) fino a `ssthresh`, poi **Congestion Avoidance** lineare; alla congestione taglia la finestra generando il profilo a **dente di sega**.
- **Chiusura:** **`FIN`** (ordinata) vs **`RST`** (immediata/brusca).

> **Spunto d'esame:** Mai confondere **Controllo di Flusso** (buffer ricevitore) con **Controllo di Congestione** (capacità della rete).
