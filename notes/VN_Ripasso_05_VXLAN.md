# Ripasso Cap. 5 — VXLAN (Data Center Networking & BGP EVPN)

> **Sezione**: Cap. 5 · Ripasso Orale · **Riferimento**: Riassunto Cap. 5
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Perché nasce VXLAN: i 3 Limiti DC, Energia e CSS/iStack

**Parole chiave:** `Limite 4096 VLAN` · `Esplosione MAC Table` · `Live Migration / vMotion` · `Low Latency` · `Consolidamento Energetico` · `CSS & iStack`

**Traccia per ripetere il discorso:**
- **I 3 limiti VLAN:** solo 4096 reti isolate (insufficienti per cloud multi-tenant), esplosione MAC con le VM, necessità di **migrare VM a caldo** tra rack/subnet L3 diverse mantenendo IP e sessioni.
- **Altre sfide DC:** bassa latenza East-West, risparmio energetico consolidando VM su pochi server fisici, switch clustering (**CSS / iStack**) per gestire più switch fisici come un solo switch logico.

> **Spunto d'esame:** Apri sempre il discorso VXLAN elencando esattamente questi **3 limiti delle VLAN**.

## 2. Architettura VXLAN: VTEP, Pacchetto (4789), BUM, BGP EVPN & Gateway

**Parole chiave:** `L2-over-L3 (MAC-in-UDP)` · `VNI 24 bit (~16M)` · `Overlay vs Underlay` · `VTEP (HW/SW)` · `UDP Porta 4789` · `Porta Sorgente Random (ECMP)` · `Overhead 50/54 B` · `BUM (Ingress / Multicast / Centralized)` · `BGP EVPN` · `Gateway Centralizzato (Spine) vs Distribuito (Leaf)`

**Traccia per ripetere il discorso:**
- **Modello:** tunnel L2 sopra rete fisica IP L3 (**Overlay su Underlay**); **VNI a 24 bit** (~16 milioni di reti); incapsulamento/decapsulamento eseguito dai **VTEP** (HW su switch Leaf o SW nell'hypervisor).
- **Pacchetto:** `Outer Eth + Outer IP + Outer UDP (dst 4789, src random per ECMP) + VXLAN (8 B) + Inner Eth` → overhead **50 B** (54 B con tag 802.1Q).
- **BUM vs Known Unicast:** Known Unicast va dritto al VTEP remoto; traffico BUM gestito via **Ingress Replication**, **Multicast Underlay** o **Centralized Replication**.
- **Evoluzione Control Plane & Routing:** **BGP EVPN** annuncia proattivamente MAC/IP↔VTEP riducendo il flooding; **Gateway Distribuito (Leaf)** supera il **Centralizzato (Spine)** eliminando colli di bottiglia e percorsi lunghi.

> **Spunto d'esame:** Cita sempre la **porta UDP 4789**, l'**overhead di 50 byte** e la **porta sorgente random per ECMP**.
