# Ripasso Cap. 3 — VLAN (802.1Q, Access/Trunk/Hybrid) e Inter-VLAN

> **Sezione**: Cap. 3 · Ripasso Orale · **Riferimento**: Riassunto Cap. 3
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. VLAN, Junk Traffic, Tag 802.1Q & Tipologie

**Parole chiave:** `Junk Traffic` · `Dominio Broadcast` · `IEEE 802.1Q (4 B)` · `VID 12 bit (4096 / 4094)` · `PVID` · `Interface-based vs Utenti Mobili`

**Traccia per ripetere il discorso:**
- **Problema:** in una LAN switchata unica il broadcast genera *junk traffic* e mancanza di isolamento.
- **Soluzione 802.1Q:** tag di 4 byte con **VID a 12 bit** ($2^{12}=4096$, 4094 usabili); ogni porta ha un **PVID** (VLAN di default per frame untagged in ingresso).
- **Assegnazione:** per porta (statica, semplice) vs per utenti mobili (MAC/subnet, la VLAN segue il dispositivo).

> **Spunto d'esame:** Ricorda il limite di 4094 VLAN: ti serve come ponte diretto verso **VXLAN** (Cap. 5).

## 2. Porte Access / Trunk / Hybrid & Inter-VLAN Routing

**Parole chiave:** `Access (1 VLAN, untagged)` · `Trunk (più VLAN tagged)` · `Trunk ≠ Eth-Trunk` · `Hybrid (tagged/untagged selettivo)` · `Router sub-interfacce (.10/.20)` · `Layer 3 Switch (stesso MAC)`

**Traccia per ripetere il discorso:**
- **Access:** verso PC/host (1 sola VLAN, toglie il tag in uscita). **Trunk:** tra switch (trasporta più VLAN taggate; **non confondere con `Eth-Trunk`** che è aggregazione di cavi fisici!). **Hybrid:** sceglie per ogni VLAN se uscire `tagged` o `untagged`.
- **Inter-VLAN Routing:** (1) **Router con sub-interfacce** (`0/0/1.10`, `.20`) su porta Trunk/Hybrid tagged; oppure (2) **Layer 3 Switch** con interfacce virtuali L3 (più veloce in hardware; le interfacce virtuali possono **condividere lo stesso MAC**).

> **Spunto d'esame:** Segnala sempre esplicitamente la differenza tra **Trunk** (VLAN) ed **Eth-Trunk** (LAG).
