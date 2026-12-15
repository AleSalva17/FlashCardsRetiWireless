# Ripasso Cap. 8 — Segment Routing (SR-MPLS e SRv6)

> **Sezione**: Cap. 8 · Ripasso Orale · **Riferimento**: Riassunto Cap. 8
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. SR-MPLS: Source Routing, SID, SRGB, SR-BE & SR-TE (SDN)

**Parole chiave:** `Source Routing` · `Limiti LDP (11 msg, no TE) & RSVP-TE (stati)` · `SDN Incrementale` · `SID / Segment List / SRGB (manuale, esclusivo)` · `Adj-SID (Loc/Glob)` · `Prefix-SID (Glob)` · `Node-SID (Loopback)` · `Label = SRGB_base + SID` · `Strict (POP) vs Loose` · `BGP-LS / PCEP / NETCONF`

**Traccia per ripetere il discorso:**
- **Perché nasce:** LDP non fa TE (~11 pacchetti); RSVP-TE mantiene stati pesanti su tutti i nodi intermedi; SDN puro è duro da introdurre sulle reti territoriali → SR è **SDN Incrementale** basato su **Source Routing**.
- **3 Segmenti:** **Adjacency** (interfaccia uscita, significato *locale*, conoscenza *globale*), **Prefix** (subnet, *globale*), **Node** (indirizzo di *Loopback*, *globale*).
- **SR-BE vs SR-TE:** in Best Effort (IS-IS/OSPF + ECMP) ogni nodo calcola `SRGB_base + SID` e fa **SWAP**; in **SR-TE Strict** l'ingresso impila Adj-SID e ogni nodo fa **POP** (+ PHP finale); in **Loose** si combinano Node+Adj+Prefix.
- **Controller SDN in SR-TE:** **BGP-LS** (topologia al Controller), **PCEP** (calcolo percorso PCE↔PCC), **NETCONF** (consegna Segment List **solo al nodo di ingresso**).

> **Spunto d'esame:** Evidenzia che nell'SR-TE il Controller istruisce **solo il nodo sorgente**, non tutti gli switch intermedi come in OpenFlow puro!

## 2. SRv6: Header IPv6, SRH, Segments Left & Network Programming (End / End.X)

**Parole chiave:** `IPv6 Header Fisso` · `No IHL / No Frammentazione` · `Flow Label (20 bit)` · `Extension Header` · `SRH (Routing Type=4)` · `Segments Left (dal fondo n→0)` · `NO POP in transito (3 motivi)` · `128 bit = Locator : Function : Arguments` · `My Local SID Table` · `End vs End.X`

**Traccia per ripetere il discorso:**
- **IPv4 → IPv6:** spariscono IHL e frammentazione in rete; `ToS→Traffic Class`, `TTL→Hop Limit`, `Protocol→Next Header`, indirizzi **128 bit**, novità **`Flow Label` (20 bit)** + **Extension Header** modulari.
- **SRH (`Routing Type = 4`):** `Segment List[n]` è il **PRIMO** salto e `Segment List[0]` l'**ULTIMO**; ogni nodo decrementa **`Segments Left`**, copia il prossimo segmento nel Destination Address IPv6 e inoltra.
- **Perché SRv6 NON fa POP a ogni hop (3 motivi):** (1) design IPv6; (2) compatibilità con **IPsec** (non invalidare cifratura/autenticazione); (3) tracciamento completo del percorso per l'eventuale ritorno.
- **Programmabilità (128 bit):** `Locator` (identifica il nodo) : `Function` (istruzione da eseguire) : `Arguments` → `My Local SID Table`. **`End`** (= Node SID, lookup FIB) vs **`End.X`** (= Adj SID, cross-connect su interfaccia L3 specifica per TE).

> **Spunto d'esame:** I **3 motivi per cui SRv6 mantiene tutti i segmenti** + la struttura **`Locator:Function:Arguments`** sono il cuore del voto massimo su SRv6.
