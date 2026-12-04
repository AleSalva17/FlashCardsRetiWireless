# Riassunto Modulo 4: Data Center Spine-Leaf, VXLAN (MAC-in-UDP), BUM e BGP EVPN

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezione 09 (22 marzo) · **Modulo 4 · Data Center & VXLAN**
> **Panoramica**: Limite 4094 VLAN, Live Migration & consolidamento energetico, modello Underlay/Overlay, VTEP/NVE, incapsulamento MAC-in-UDP (VNI 24 bit, porta 4789, overhead 50 B, MTU ≥ 1550 B), 3 modalità BUM, Data-Plane Learning, BGP EVPN (ARP Suppression) e Gateway L3 VBDIF (Centralizzato vs Distribuito).

---

## 1. Perché nasce VXLAN

### Limite 802.1Q & Esplosione MAC
- VLAN VID = 12 bit -> max 4.094 VLAN
- VM/Container moltiplicano i MAC virtuali

### Consolidamento Energetico & Live Migration
- Condensare VM per spegnere server scarichi
- Migrazione seamless mantenendo IP e MAC
- Richiede stesso dominio L2 su larga scala

### Insufficienza CSS / iStack
- Unificano switch ma ingigantiscono
- un unico dominio di broadcast L2

## 2. Incapsulamento MAC-in-UDP & Traffico BUM

### Modello Underlay / Overlay & VTEP
- Underlay: rete fisica IP L3
- Overlay: LAN virtuali L2 su tunnel
- VTEP / NVE (HW su switch o SW in hypervisor)
- Bridge Domain (BD)

### Pacchetto VXLAN (Overhead 50/54 B)
- VXLAN Header (8 B): VNI 24 bit = 16.7M segmenti
- Outer UDP (8 B): Src random, Dst Port 4789
- Outer IP (20 B): IP VTEP Src/Dst
- Outer Eth (14/18 B): MAC hop-by-hop

### Traffico BUM vs Known Unicast
- 1. Ingress Replication (unicast multipli)
- 2. Multicast Replication (gruppo es. 225.0.0.1)
- 3. Centralized Replication (flood proxy)
- Data-Plane Learning: MAC -> (VNI, VTEP IP)

## 3. Controllo Dinamico & Routing Inter-VNI

### BGP EVPN (Ethernet VPN)
- Supera tunnel manuali & flooding BUM
- NLRI dedicate per scoperta automatica VTEP
- Distribuzione preventiva MAC/IP delle VM

### Gateway VXLAN L3 (VBDIF su Spine-Leaf)
- Centralizzato (Spine): semplice ma hairpin
- Distribuito (Leaf): East-West locale ottimale

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Live Migration & Consolidamento** | Spostamento a caldo di VM per risparmio energetico senza drop. | Richiede invarianza di IP e MAC $\implies$ estensione del dominio L2. | Lezione 09 22 marzo - 01 - Data Center Networking e VXLAN (Overlay, VTEP, BUM e BGP EVPN) |
| **Underlay vs Overlay & VTEP** | Rete fisica IP L3 sotto; LAN virtuali L2 sopra via tunnel. | VTEP/NVE incapsula/decapsula (HW switch o SW hypervisor); Bridge Domain. | Lezione 09 22 marzo - 01 - Data Center Networking e VXLAN (Overlay, VTEP, BUM e BGP EVPN) |
| **Incapsulamento MAC-in-UDP** | RFC 7348: trama L2 intera dentro VXLAN + UDP + IP + Eth. | **VNI 24 bit** ($2^{24} \approx 16{,}7\text{M}$), **UDP 4789**, overhead **50/54 Byte**. | Lezione 09 22 marzo - 01 - Data Center Networking e VXLAN (Overlay, VTEP, BUM e BGP EVPN) |
| **Traffico BUM (3 Modalità)** | Gestione Broadcast, Unknown Unicast e Multicast su L3. | *Ingress* (unicast multipli), *Multicast* (`225.0.0.1`), *Centralized* (proxy). | Lezione 09 22 marzo - 01 - Data Center Networking e VXLAN (Overlay, VTEP, BUM e BGP EVPN) |
| **BGP EVPN & Gateway `VBDIF`** | Piano di controllo dinamico e routing Inter-VNI su Spine-Leaf. | BGP NLRI per MAC/IP; Gateway **Centralizzato (Spine)** vs **Distribuito (Leaf)**. | Lezione 09 22 marzo - 01 - Data Center Networking e VXLAN (Overlay, VTEP, BUM e BGP EVPN) |
