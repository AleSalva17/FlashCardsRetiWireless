# Riassunto Modulo 5: MPLS Completo, LDP, QoS DiffServ e Segment Routing (SR-MPLS & SRv6)

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 09–10, 14 (22–24 mar, 7 apr) · **Modulo 5 · MPLS & SR**
> **Panoramica**: LER/LSR/LSP (PUSH/SWAP/POP), Shim Header 32 bit, spazio etichette & PHP (Label 3), FIB/ILM/NHLFE/Tunnel ID, TTL Uniform/Pipe, LDP (DU/Ordered/Liberal, Keychain/GTSM), QoS DiffServ (E-LSP/L-LSP, Tunnel Modes), SR-MPLS (Prefix/Node/Adj SID, SRGB, SR-BE/SR-TE, BGP-LS/PCEP) e SRv6 (SRH, no POP, End/End.X).

---

## 1. Piano Dati, Spazio Etichette, PHP & TTL

### Dominio MPLS & Architettura Nodo
- Ingress LER (PUSH) -> Transit LSR (SWAP)
- > Egress LER (POP) lungo l'LSP
- Control (RIB, OSPF/BGP, LDP) vs Data (FIB, LFIB)

### Shim Header 32-bit & Label Stacking
- Label (20b) | EXP (3b) | S (1b) | TTL (8b)
- EtherType: 0x8847 (Unicast), 0x8848 (Multicast)
- Tunnel annidati: S=0 (esterno) -> S=1 (interno)

### Spazio Etichette & PHP
- 0-15 Riservate (0/2 ExpNULL, 1 Alert, 3 ImpNULL, 14 OAM)
- 16-1023 Static LSP | >=1024 Dynamic (LDP/RSVP-TE/MP-BGP)
- PHP (Label 3): POP sul penultimo nodo (1 solo lookup Egress)

### Strutture Inoltro, TTL & Applicazioni
- FEC/FIB -> Tunnel ID -> NHLFE (Ingress)
- ILM -> Tunnel ID -> NHLFE (Transit); LSR-ID = Loopback
- TTL: Uniform vs Pipe | TTL=0 senza rotta -> ICMP in avanti
- Applicazioni: MPLS VPN, MPLS TE, MPLS 6PE

## 2. LDP, Sicurezza & MPLS QoS DiffServ

### Protocollo LDP (sopra IP)
- Discovery UDP (Multicast 224.0.0.2 / Remote Targeted)
- Sessione TCP 646 (Init, Keepalive, Adv, Notification)
- Distribuzione Upstream: DU/DoD, Ordered/Indep., Liberal/Cons.
- Default Huawei: DU + Ordered + Liberal

### Sicurezza LDP
- MD5 sconsigliato (algoritmo violato)
- LDP Keychain (chiavi simmetriche a scadenza/rotazione)
- GTSM (verifica TTL per adiacenze locali 1-hop)

### MPLS QoS (Modello DiffServ)
- Code multi-buffer (Gold/Silver/BE) vs IntServ/RSVP
- Mapping: DSCP/TC(8b) <-> EXP(3b) <-> 802.1p PRI(3b)
- E-LSP (EXP = coda+drop) vs L-LSP (Label = coda, EXP = drop)
- Tunnel Modes: Uniform | Pipe (no PHP) | Short Pipe (PHP)

## 3. Segment Routing su MPLS (SDN Incrementale)

### Superamento LDP & RSVP-TE
- Elimina LDP (11 pkt, no TE) e RSVP-TE (stati su nodi Core)
- Source Routing: percorso codificato solo su Ingress
- SDN Incrementale: IGP distribuito + PCE/SDN centralizzato

### 3 Tipologie SID & SRGB
- Prefix SID (globale, subnet) & Node SID (globale, Loopback)
- Adjacency SID (locale, visibilità globale, link d'uscita)
- SRGB configurato a mano: OutLabel = Start_SRGB(NextHop) + SID

### SR-BE vs SR-TE (Strict & Loose)
- SR-BE: IS-IS/OSPF SR + SPF + ECMP nativo (no SDN)
- SR-TE Strict: Stack Adj SID (POP hop-by-hop + PHP)
- SR-TE Loose: Mix Node SID (SPF) + Adj SID (vincoli)
- Southbound SDN: BGP-LS + PCEP (PCE/PCC) + NETCONF

## 4. Segment Routing su IPv6 (SRv6 Network Programming)

### Basic IPv6 Header (40B) & Extension Headers
- No IHL, no Frammentazione in rete, no Options -> Flow Label (20b)
- Catena Next Header: Hop-by-Hop -> Dest -> Routing -> Frag -> AH/ESP

### Segment Routing Header (SRH, Routing Type = 4)
- Segment List[0..n] inversa (List[n] = 1° hop -> List[0] = ultimo)
- Elaborazione Bottom-Up via Segments Left (SL: n -> 0)
- Nessun POP: design RFC 8200, IPsec AH/ESP, Path Backtracking

### Network Programming & My Local SID Table
- SID 128-bit = Locator : Function : Arguments (opz.)
- End (= Node SID, lookup FIB) vs End.X (= Adj SID, OIF L3)
- VPN/L2: End.DT4/6, End.DX4/6, End.DX2 + Interworking MPLS & P4

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Origine & Dominio MPLS** | Unisce Control Plane IP e Forwarding rapido a etichette. | LER (Ingress/Egress), LSR (Transit), LSP; RIB/FIB/LFIB; `PUSH`/`SWAP`/`POP`. | Lezione 09 22 marzo - 02 - MPLS Fondamenti, Architettura Nodo e Shim Header |
| **Shim Header & Label Stack** | Cuneo da 32 bit tra L2 e L3 (*Layer 2.5*) impilabile. | Label 20b, EXP 3b, **S 1b** (`1`=fondo stack), TTL 8b; `0x8847`/`0x8848`. | Lezione 09 22 marzo - 02 - MPLS Fondamenti, Architettura Nodo e Shim Header |
| **Spazio Etichette & PHP** | Partizionamento 20-bit e rimozione anticipata sul penultimo hop. | `0–15` riservate (**`3` Implicit NULL $\to$ PHP**), `16–1023` statiche, `>=1024` dinamiche. | Lezione 10 24 marzo - 01 - MPLS Spazio Etichette, PHP, FEC-NHLFE-ILM e Gestione TTL |
| **FEC, ILM, NHLFE & Tunnel ID** | Tabelle operative di inoltro collegate dal `Tunnel ID`. | Ingress: `FIB/FEC -> NHLFE`; Transit: `ILM -> NHLFE`; `LSR-ID` su **Loopback**. | Lezione 10 24 marzo - 01 - MPLS Spazio Etichette, PHP, FEC-NHLFE-ILM e Gestione TTL |
| **TTL MPLS & Applicazioni** | Sincronizzazione IP/MPLS TTL ed eccezione `TTL = 0`. | **Uniform** vs **Pipe**; `TTL=0` senza rotta $\to$ ICMP in avanti; VPN, TE, 6PE. | Lezione 10 24 marzo - 01 - MPLS Spazio Etichette, PHP, FEC-NHLFE-ILM e Gestione TTL |
| **Protocollo LDP & Modalità** | Distribuzione dinamica upstream delle label sopra IP. | UDP Hello (`224.0.0.2`), TCP `646`; **DU/DoD**, **Ordered/Indep.**, **Liberal/Cons.** | Lezione 10 24 marzo - 02 - Protocollo LDP, Sicurezza (Keychain-GTSM) e MPLS QoS DiffServ |
| **Sicurezza LDP** | Protezione da messaggi Hello/Advertisement fasulli. | **Keychain** (rotazione chiavi), **GTSM** (TTL locale 1-hop); MD5 sconsigliato. | Lezione 10 24 marzo - 02 - Protocollo LDP, Sicurezza (Keychain-GTSM) e MPLS QoS DiffServ |
| **MPLS QoS (DiffServ)** | Priorità differenziata scalabile e tunnel modes ai bordi. | Mapping `DSCP <-> EXP <-> 802.1p`; **E-LSP vs L-LSP**; **Uniform / Pipe / Short Pipe**. | Lezione 10 24 marzo - 02 - Protocollo LDP, Sicurezza (Keychain-GTSM) e MPLS QoS DiffServ |
| **SR-MPLS, SID & SRGB** | *Source Routing* su MPLS come SDN Incrementale senza LDP/RSVP. | **Prefix / Node SID** (globale, `Start_SRGB + SID`), **Adjacency SID** (locale/visibilità globale). | Lezione 14 7 aprile - 01 - Segment Routing su MPLS (SR-MPLS, Tipologie SID, SRGB, SR-BE e SR-TE con SDN) |
| **SR-BE & SR-TE (SDN)** | Inoltro SPF/ECMP vs percorsi vincolati Strict/Loose Explicit. | **SR-BE** (IS-IS/OSPF + ECMP); **SR-TE** via **BGP-LS**, **PCEP** (PCE/PCC), **NETCONF** su PE1. | Lezione 14 7 aprile - 01 - Segment Routing su MPLS (SR-MPLS, Tipologie SID, SRGB, SR-BE e SR-TE con SDN) |
| **SRv6 & Header SRH** | Segment Routing nativo su IPv6 tramite Extension Header. | **SRH (`Routing Type = 4`)**, `Segment List[n..0]` bottom-up (`SL`), **no POP** (IPsec/Backtracking). | Lezione 14 7 aprile - 02 - Segment Routing su IPv6 (SRv6, Header SRH, Segments Left, Network Programming e End-End.X) |
| **SRv6 Network Programming** | Programmabilità per-nodo tramite SID 128-bit e `My Local SID Table`. | `Locator : Function : Arguments`; **`End`** (Node) & **`End.X`** (Adj L3); `End.DT4/6`, `DX4/6/2`, P4. | Lezione 14 7 aprile - 02 - Segment Routing su IPv6 (SRv6, Header SRH, Segments Left, Network Programming e End-End.X) |
