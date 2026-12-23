# Ripasso Cap. 6 — MPLS (Shim, Label, LDP, FEC/NHLFE, TTL, Security & QoS)

> **Sezione**: Cap. 6 · Ripasso Orale · **Riferimento**: Riassunto Cap. 6
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Origine MPLS, Control/Data Plane, Shim Header 32 bit & Spazio Label

**Parole chiave:** `IP Longest Match vs ATM` · `ASIC → VPN/TE/QoS` · `Control Plane (IGP+LDP)` · `Data Plane (PUSH/SWAP/POP)` · `Shim Header (L2.5)` · `20b Label + 3b EXP + 1b S + 8b TTL` · `Label 0/1/2/3(PHP)/14` · `16–1023 Static / ≥1024 Dynamic`

**Traccia per ripetere il discorso:**
- **Perché nasce:** negli anni '90 univa bassi costi IP ed efficienza etichette ATM (analisi IP solo ai bordi); oggi gli ASIC rendono IP veloce, quindi MPLS si usa soprattutto per **VPN, TE e QoS**.
- **2 Piani:** Control Plane (OSPF/BGP + LDP) costruisce gli **LSP**; Data Plane esegue **PUSH** (Ingress), **SWAP** (Transit), **POP** (Egress).
- **Shim Header (32 bit / 4 B tra L2 e L3):** `Label` (20 b), `EXP` (3 b QoS), `S` (1 b Bottom of Stack), `TTL` (8 b).
- **Etichette:** `0–15` speciali (`0` IPv4 Explicit NULL, `1` Router Alert, `2` IPv6 Explicit NULL, **`3` Implicit NULL → PHP**, `14` OAM); `16–1023` statiche; `≥1024` dinamiche.

> **Spunto d'esame:** Spiega chiaramente la differenza tra **Label `3` (PHP)** che rimuove l'etichetta al penultimo salto e **Label `0`** che la lascia fino all'Egress per preservare EXP.

## 2. LSP Setup, LDP (Adiacenze, Sessione, Modalità) & FEC / ILM / NHLFE

**Parole chiave:** `Static LSP (out=in)` · `LDP / RSVP-TE / MP-BGP` · `Downstream → Upstream` · `Discovery UDP (224.0.0.2)` · `Sessione TCP (Keepalive/Adv)` · `DU/DoD · Ordered/Indep · Liberal/Cons` · `FEC / ILM / NHLFE` · `Tunnel ID = Loopback`

**Traccia per ripetere il discorso:**
- **Static vs Dynamic:** Static (`out-label == in-label`, niente failover) vs Dynamic (**LDP** hop-by-hop, **RSVP-TE** con vincoli banda, **MP-BGP** per VPN).
- **LDP:** distribuisce etichette **da valle (downstream) a monte (upstream)** (opposto ai dati). **Discovery UDP** (`Hello` su `224.0.0.2` locale o IP manuale remoto) → **Sessione TCP** (`Session/Keepalive`, `Advertisement`, `Notification`).
- **3 Coppie di Modalità:** *DU vs DoD*, *Ordered vs Independent*, *Liberal vs Conservative*.
- **Strutture dati:** **FEC** (solo Ingress) → `Tunnel ID` → **NHLFE** (PUSH/next-hop); nei Transit si usa **ILM** → `Tunnel ID` → **NHLFE** (SWAP). Il Tunnel ID va sulla **Loopback**.

> **Spunto d'esame:** Ricorda sempre: **Adiacenza = UDP**, **Sessione = TCP**, **Distribuzione etichette = opposta ai dati**.

## 3. TTL MPLS, Applicazioni (VPN/TE/6PE), Sicurezza LDP & QoS DiffServ

**Parole chiave:** `TTL Uniform vs Pipe` · `TTL=0 → ICMP in avanti` · `MPLS VPN / TE / 6PE` · `MD5 (violato) / Keychain / GTSM` · `DiffServ vs IntServ` · `EXP → 8 PHB (BE/AF/EF)` · `E-LSP vs L-LSP` · `Uniform / Pipe / Short Pipe`

**Traccia per ripetere il discorso:**
- **TTL:** **Uniform** (copia TTL IP↔MPLS, nodi visibili) vs **Pipe** (tubo opaco, 1 hop). Se **TTL=0** su un Transit LSR senza rotta di ritorno, inoltra l'ICMP **in avanti lungo l'LSP** fino all'Egress.
- **Applicazioni:** **MPLS VPN** (PE/CE con QoS), **MPLS TE** (aggira link congestionati), **MPLS 6PE** (IPv6 su core IPv4 con Outer+Inner Label).
- **Sicurezza LDP:** MD5 sconsigliata ('più violata al mondo'), **Keychain** (rotazione chiavi), **GTSM** (controllo TTL per adiacenze locali).
- **QoS DiffServ:** scalabile (vs IntServ/RSVP); 3 bit EXP = 8 classi; **E-LSP** (solo EXP, ≤8 classi) vs **L-LSP** (Label+EXP, >8 classi); ai bordi **Uniform** (ricopia EXP→DSCP), **Pipe** (coda su EXP, DSCP intatto), **Short Pipe** (PHP → coda su DSCP cliente).

> **Spunto d'esame:** Attenzione a non confondere le 2 modalità del **TTL** (Uniform/Pipe) con le 3 della **QoS** (Uniform/Pipe/Short Pipe).
