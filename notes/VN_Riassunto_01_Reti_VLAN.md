# Riassunto Modulo 1: Fondamenti Reti, NAT, OSPF, TCP e VLAN 802.1Q

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 01–04, 06–07 (22 feb – 15 mar) · **Modulo 1 · Reti & VLAN**
> **Panoramica**: Network Softwarization, Ethernet/CAM/LAG-LACP (5-tuple), IPv4/VLSM/CIDR, NAT/NAPT/Easy IP, ARP/ICMP, Route Summarization & Null0, OSPF (7 fasi, DR/BDR, Aree), TCP (rwnd vs cwnd) e VLAN 802.1Q (Access, Trunk, Hybrid VRP, Inter-VLAN).

---

## 1. Network Softwarization & Virtualizzazione a 360°

### Network Softwarization
- Superamento commutazione di circuito verso architetture software

### Macchine Virtuali (VM) & Hypervisor
- Desk sharing, consolidamento server e storage cloud

### Container Docker, Microservizi & Kubernetes
- Isolamento leggero a livello OS e orchestrazione multi-host

### Cloud Computing Ibrido
- OpenStack Enterprise & CERN, AWS/Azure, Edge

## 2. Livello 2: Ethernet, Switching, LAG & VLAN

### Domini di Rete
- Collisione: Hub (tutta la LAN) / Switch (per porta) / Full-Duplex (zero)
- Broadcast: Switch (estende tutta la LAN) / Router (blocca e delimita)

### Indirizzi MAC (48 bit / 6 B) & Criticità Virtuali
- Clonazione vNIC nei Data Center -> MAC Flapping
- Evoluzione IPv6: DUID (superamento del MAC nel DHCP)

### Switching, CAM Table & Link Aggregation
- CAM Table: Learning, Forwarding, Aging
- LAG / Eth-Trunk + LACP (IEEE 802.3ad)
- Hashing 5-Tuple: preserva sequenzialità TCP (no out-of-order)

### VLAN (IEEE 802.1Q) & Inter-VLAN Routing
- Tag 4 B (VID 12 bit -> max 4094 VLAN); Porte Access, Trunk, Hybrid
- Assegnazione per porta (PVID), MAC, Subnet; Router-on-a-Stick & Layer 3 Switch

## 3. Livello 3: IPv4, Subnetting, NAT, ARP/ICMP & OSPF

### Datagramma IPv4 & Subnetting
- Frammentazione (ID, DF/MF, Offset x 8), TTL (Traceroute), Checksum per hop
- Subnet Mask + AND bit-a-bit (Network ID & Broadcast), CIDR (/n), Wildcard

### Ecosistema NAT (Network Address Translation)
- NAT Statico (1:1) | NAT Dinamico (Pool + timeout)
- NAPT / PAT (multiplexing porte 16 bit) | Easy IP (IP WAN router)
- NAT Server / Port Forwarding (esposizione server privati, es. porta 80)

### Protocolli di Supporto: ARP & ICMP
- ARP: risoluzione IP -> MAC locale (Request broadcast, Reply unicast, Gratuitous)
- ICMP: Ping (Echo 8/0), Traceroute (Time Exceeded 11), Unreachable (3)

### Routing Dinamico, Summarization & OSPF
- Autonomous System (IGP vs EGP/BGP); Summarization + rotta Null0 (anti-loop)
- OSPF (Link-State): LSDB + Dijkstra (SPF), 7 fasi di adiacenza (Down -> Full)
- Elezione DR/BDR (da O(N^2) a O(N), 224.0.0.6/.5); Aree (Area 0, IR, ABR, ASBR)

## 4. Livello 4: Trasporto End-to-End & Meccanismi TCP

### Multiplexing Applicativo (Porte a 16 bit)
- Porte note: HTTP (80), Telnet (23), FTP (21), SMTP (25), TFTP (69)

### Controllo di Flusso End-to-End
- Imposto dal ricevitore tramite Window Advertisement (rwnd)

### Controllo di Congestione della Rete
- Imposto dalla rete tramite cwnd: Slow Start esponenziale fino a ssthresh,
- poi Congestion Avoidance lineare

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Modelli OSI/TCP-IP & Softwarization** | Architettura a strati, dispositivi L1–L3 e virtualizzazione di rete. | Incapsulamento PDU, Hub/Switch/Router, passaggio da HW chiuso a rete software. | Introduzione e Modelli di Rete |
| **Ethernet, CAM Table & LAG/LACP** | Commutazione L2, domini di collisione/broadcast e aggregazione link. | MAC 48b, MAC Flapping/DUID, LACP (`802.3ad`), **hashing 5-tuple** anti out-of-order. | Ethernet Avanzato e Switching |
| **IPv4, Subnetting & NAT Base** | Header IPv4, calcolo sottoreti CIDR e traduzione indirizzi. | Frammentazione (Offset $\times 8$), TTL, AND bit-a-bit, NAT Statico. | IPv4, Subnetting e Fondamenti NAT |
| **NAT Dinamico, NAPT, Easy IP & NAT Server** | Risparmio IPv4 pubblici via porte TCP/UDP ed esposizione servizi. | Pool NAT, **NAPT/PAT**, **Easy IP** (IP WAN), **Port Forwarding** (NAT Server). | NAT Avanzato, NAPT ed Easy IP |
| **ARP, ICMP & Routing Table** | Risoluzione IP$\to$MAC, diagnostica e inoltro Longest Prefix Match. | ARP Request/Reply/Gratuitous; ICMP Echo 8/0, Time Exceeded 11; Routing Table. | ARP, ICMP e Routing Table |
| **AS, Routing Dinamico & Null0** | Sistemi Autonomi, IGP vs EGP e aggregazione sicura delle rotte. | Route Summarization + **rotta di scarto `Null0`** per prevenire routing loop. | Routing Dinamico, AS & Null0 |
| **OSPF & Controllo TCP** | Routing Link-State gerarchico e controllo flusso/congestione L4. | LSDB/SPF, 7 stati, **DR/BDR** (`224.0.0.5`/`.6`), Area 0/ABR/ASBR; **`rwnd` vs `cwnd` (Slow Start)**. | OSPF & Controllo TCP |
| **VLAN IEEE 802.1Q & Porte Switch** | Segmentazione L2 dei domini di broadcast su rete fisica condivisa. | Tag 4 B (`0x8100`, VID 12b $\le 4094$), PVID, porte **Access** e **Trunk**. | VLAN & IEEE 802.1Q |
| **VLAN Avanzato & Inter-VLAN Routing** | Porte Hybrid, assegnazione MAC-based e routing tra VLAN. | Porte **Hybrid** (tagged/untagged selettivo), Router-on-a-Stick e **Layer 3 Switch (VLANIF)**. | VLAN Avanzato & Inter-VLAN |
