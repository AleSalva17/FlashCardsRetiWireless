# Ripasso Cap. 1A — NAT, IPv4/IPv6, Subnetting, ICMP e ARP

> **Sezione**: Cap. 1A · Ripasso Orale · **Riferimento**: Riassunto Cap. 1 (Prima Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. NAT (Network Address Translation)

**Parole chiave:** `Esaurimento IPv4` · `NAT Statico (1:1)` · `NAT Dinamico (Pool)` · `NAPT / PAT (Porte 16 bit)` · `Easy IP (IP WAN)` · `NAT Server (Port Forwarding)`

**Traccia per ripetere il discorso:**
- **Problema:** esaurimento degli indirizzi IPv4 pubblici; le reti private interne non sono instradabili su Internet.
- **NAT Statico:** mappatura fissa `1:1` tra IP privato e pubblico → bidirezionale ma **non risparmia IPv4**.
- **NAT Dinamico:** assegna temporaneamente IP pubblici da un *pool* (con timeout) → ancora `1:1` per sessione attiva; se il pool finisce i nuovi host si bloccano.
- **NAPT / PAT:** traduce **sia IP sia porta L4 (TCP/UDP)** in tabella → multiplexing `N:1`, è quello che risparmia davvero indirizzi IPv4.
- **Easy IP:** variante di NAPT senza pool separato, usa direttamente l'IP pubblico dinamico dell'interfaccia WAN del router.
- **NAT Server:** espone verso Internet un singolo server interno mappando `(IP pubblico, porta) -> (IP privato, porta)` (es. Web :80).

> **Spunto d'esame:** Sottolinea sempre la differenza tra NAT Dinamico (1:1 su pool) e NAPT/Easy IP (N:1 grazie alle porte).

## 2. IPv4 Speciali, IPv6 & Anycast, Subnetting / VLSM / CIDR / Wildcard

**Parole chiave:** `0.0.0.0/0` · `127.0.0.0/8` · `169.254.0.0/16` · `IPv6 128 bit` · `Anycast` · `VLSM` · `CIDR /n` · `Wildcard (0=match, 1=ignora)` · `Rete Piatta`

**Traccia per ripetere il discorso:**
- **IPv4 speciali:** `0.0.0.0/0` (default route), `127.0.0.0/8` (loopback locale), `169.254.0.0/16` (APIPA se il DHCP non risponde).
- **IPv4 vs IPv6:** IPv6 passa a **128 bit**, elimina il broadcast e introduce nativamente **Anycast** (stesso IP su più nodi → instradato al più vicino).
- **Subnetting & VLSM:** suddivide la rete per ridurre i domini di broadcast (evitando la **rete piatta**); `Network ID` via AND bit-a-bit, host $= 2^h - 2$; **VLSM** usa maschere di lunghezza variabile senza sprechi; **CIDR** supera le classi fisse con `/n`.
- **Wildcard Mask:** maschera inversa usata in ACL e OSPF (`0` confronta, `1` ignora; può avere bit non contigui).

> **Spunto d'esame:** Se ti chiedono perché si segmenta, parti sempre dai limiti della **rete piatta** (broadcast ovunque, poca sicurezza).

## 3. ICMP (Header, Tipi e Rischi di Sicurezza)

**Parole chiave:** `Livello 3 (in IP)` · `Header 8 Byte` · `Type 8/0 (Ping)` · `Type 3 (Unreachable)` · `Type 11 (Traceroute)` · `Type 5 (Redirect)` · `ICMP Flood` · `Ping of Death` · `Covert Tunnel`

**Traccia per ripetere il discorso:**
- **Cos'è:** protocollo L3 di diagnostica e segnalazione errori (non porta dati applicativi); header fisso di **8 byte** (`Type`, `Code`, `Checksum`, 4 B dati).
- **Tipi da citare:** `8/0` Echo Request/Reply (**ping**), `3` Destination Unreachable, `11` Time Exceeded (**traceroute**, TTL=0), `5` Redirect, `4` Source Quench (deprecato), `12` Parameter Problem.
- **Rischi se non filtrato:** **ICMP Flood** (DoS), **Ping of Death** (pacchetti malformati), **ICMP Tunneling / Covert Channel** (esfiltrazione dati nei payload Echo), spoofing di Redirect.

> **Spunto d'esame:** Collegalo subito a `ping` (8/0), `traceroute` (11) e ai 3 rischi di sicurezza: fai subito un'ottima impressione.

## 4. ARP (Address Resolution Protocol)

**Parole chiave:** `IPv4 → MAC` · `ARP Request Op=1 (Broadcast)` · `ARP Reply Op=2 (Unicast)` · `ARP Cache (2–20 min)` · `Gratuitous ARP`

**Traccia per ripetere il discorso:**
- **Scopo:** tradurre un IPv4 noto nell'indirizzo MAC corrispondente **dentro la stessa LAN** (non attraversa i router).
- **Scambio:** `ARP Request` (`Op=1`) in **broadcast L2** (`FF:FF:FF:FF:FF:FF`) → `ARP Reply` (`Op=2`) **unicast** dal destinatario.
- **ARP Cache:** memorizza dinamicamente le coppie `IP -> MAC` per **2–20 minuti** per evitare continui broadcast.
- **Gratuitous ARP:** ARP spontaneo sul proprio IP usato per **rilevare IP duplicati** e aggiornare le cache ARP/CAM altrui dopo cambi o failover.

> **Spunto d'esame:** Per host in un'altra rete, ARP non cerca il MAC dell'host remoto ma il MAC del **Default Gateway**.
