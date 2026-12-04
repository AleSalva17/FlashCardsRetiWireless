# Riassunto Modulo 6: SDN, OpenFlow, NFV MANO, SD-WAN e Laboratori Mininet/Ryu/Postman

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 11–13 (29–31 mar, 5 apr) · **Modulo 6 · SDN, NFV & Lab Ryu**
> **Panoramica**: Superamento Network Ossification, NBI/SBI, OpenFlow (Flow/Group/Meter Tables, Pipeline, Fast-Failover, SFC), NFV ETSI MANO (NFVO/VNFM/VIM OpenStack, FCAPS), SD-WAN, Dual-VM VirtualBox Mininet+Ryu, Postman REST (`add`/`delete_strict`), DataCenter Python (`dpid=16*loc+1`), `simple_switch_13` e caso studio `prova.py` (L3 vs ARP).

---

## 1. Architettura SDN, Astrazioni & Controllo

### Superamento Network Ossification
- Da scatole chiuse verticali a piattaforme aperte (parallelo IBM)
- Risolve congestione Shortest Path & tunnel sequenziali
- Risolve O&M manuale (>85% reattivo, 76 min, valanga allarmi)

### Architettura Orizzontale a 3 Strati
- Application Plane <-> NBI (REST API)
- Control Plane: NOS / Controller (Ryu, ODL, iMaster NCE)
- SBI (OpenFlow, NETCONF, OVSDB, BGP-LS) <-> Dumb Devices

### Astrazioni, Controllo Fisico & AI
- Network Map Abstraction & Network Virtualization (Slicing)
- Controller Fisico: Centralized vs Distributed (sync + deadline)
- AI Root Cause Analysis (Knowledge Graph + Closed-Loop)

## 2. Protocollo OpenFlow (Flow, Group & Meter Tables)

### Switch Ibrido & Secure Channel (SSL/TCP)
- OpenFlow Agent + Legacy Control Path -> Datapath (OVS)
- 3 Classi Messaggi: Controller-to-Switch, Async, Symmetric
- Packet-In, Packet-Out, Flow-Mod, Features Request/Reply

### Flow Table & Pipeline Multi-Tabella
- Match L1-L4 (*), Priority, Counters, Actions, Timeouts, Cookies
- Table 0 -> Goto-Table (solo avanti) -> Table-Miss
- 1 Switch = L2 Switch, Router, VLAN Switch o Firewall

### Group Tables (4 Tipi) & Meter Table (OF 1.3)
- All (Multicast), Select (Load Balancing), Indirect, Fast-Failover
- Meter Table: Rate Policing SLA (DSCP / MPLS EXP / Drop)

### Modalità Operative, Failover & SFC
- Proattiva (aggregata) vs Reattiva (flow-based, es. ping/ARP)
- Failover: Protection (Fast-Failover HW) vs Restoration (Controller)
- Service Function Chaining (Firewall VM -> AAA VM -> Web)

## 3. NFV ETSI MANO & SD-WAN

### Origini & Valore NFV (ETSI ISG 2012-2015, OPNFV)
- Funzioni di rete software (VM/Container) su server COTS
- 4 Driver: Rollout rapido, TCO/Scale-in-out, O&M, Open Ecosystem
- 4 Pilastri Virtualizzazione: Indipendenza HW, Partizione, Isolamento, Incapsulamento

### Architettura ETSI NFV (4 Macro-blocchi & 8 Interfacce)
- OSS/BSS (Ordini, CRM, Inventario) <-> Os-Ma
- VNF + EM (modello FCAPS) <-> Ve-Vnfm
- NFVI (COTS + Hypervisor/CloudOS) <-> Vn-Nf, Vi-Ha, Nf-Vi
- MANO: NFVO -> VNFM -> VIM (OpenStack/Neutron, Huawei FusionSphere)

### SD-WAN (Overlay + Underlay Transport-Agnostic)
- Risolve collo di bottiglia del Backhauling MPLS verso il Cloud
- Underlay multi-link (MPLS, Broadband, 4G/5G, Sat, Microonde)
- Controller SDN: Application-Aware Forwarding (L7) & Cost Savings
- Zero configurazione manuale VPN/chiavi/PBR/ACL + Insights

## 4. Laboratorio Pratico SDN (VirtualBox, Mininet & Ryu)

### Infrastruttura Dual-VM VirtualBox
- Disabilitazione conflitto Hyper-V (bcdedit / DISM)
- VM Ryu (Netplan 192.168.1.10) + VM Mininet (192.168.1.1)
- Doppia scheda: NAT (Internet) + Rete Interna (no GW) + ssh -X

### Mininet & Open vSwitch (OVS)
- Processi Linux condivisi (ps -a) + OVS reale di produzione
- Comandi CLI: nodes, net, dump, xterm, pingall, SimpleHTTPServer
- Pulizia obbligatoria stato residuo: exit + sudo mn -c

### Ryu Controller (Python) & Northbound REST (WSGI)
- topo single,3 --controller remote -> 100% drop senza Ryu
- ryu-manager --verbose simple_switch.py -> Features + Packet-In + Flow-Mod
- ofctl_rest.py (WSGI :8080) -> Postman GET /stats/switches, desc/1, flow/1

### Lab Parte 2: Postman REST, Mininet DC & Ryu Python
- Postman: GET /stats/flow/1 (filtro out_port), POST add (prio 45000 drop) & delete_strict
- Mininet Python: DataCenterBasic (1 root + 4 ToR, dpid=16*loc+1) & Configurable (2,8)
- Ryu Python (simple_switch_13): @set_ev_cls, CONFIG/MAIN, Table-Miss (prio 0), mac_to_port
- Caso studio prova.py: blocco IP 10.0.0.3 aggirato da ARP L2 + estensioni TCP/AI (TensorFlow)

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Network Ossification & SDN** | Rottura dell'integrazione verticale verso reti programmabili. | Parallelo apertura ISA IBM; risolve congestione Shortest Path e tunnel sequenziali. | Lezione 11 29 marzo - 01 - SDN Architettura, Disaccoppiamento Control-Data Plane e Automazione AI |
| **NBI, SBI & AI Closed-Loop** | Interfacce aperte e automazione proattiva dei guasti. | NBI: REST API; SBI: **OpenFlow**, NETCONF, OVSDB, BGP-LS; AI + Knowledge Graph. | Lezione 11 29 marzo - 01 - SDN Architettura, Disaccoppiamento Control-Data Plane e Automazione AI |
| **Centralized vs Distributed** | Centralizzazione logica vs implementazione fisica Controller. | Centralized (1 server / HA) vs Distributed (sottodomini sincronizzati + deadline). | Lezione 11 29 marzo - 01 - SDN Architettura, Disaccoppiamento Control-Data Plane e Automazione AI |
| **OpenFlow & Flow Table** | Standard Southbound su canale SSL/TCP e tabelle Match-Action. | `Packet-In`, `Packet-Out`, `Flow-Mod`; Match L1–L4 (`*`), `Goto-Table`, `Table-Miss`. | Lezione 11 29 marzo - 02 - Protocollo OpenFlow (Flow Table, Pipeline, Group-Meter Table e Failover) |
| **Group & Meter Tables** | Azioni multi-porta compatte e QoS rate policing (OF 1.3). | Group: `All`, `Select`, `Indirect`, **`Fast-Failover`**; Meter: soglia rate + DSCP/Drop. | Lezione 11 29 marzo - 02 - Protocollo OpenFlow (Flow Table, Pipeline, Group-Meter Table e Failover) |
| **Failover & SFC** | Ripristino guasti e concatenamento funzioni virtuali. | **Protection** (HW istantanea) vs **Restoration** (Controller); SFC (Firewall $\to$ AAA). | Lezione 11 29 marzo - 02 - Protocollo OpenFlow (Flow Table, Pipeline, Group-Meter Table e Failover) |
| **NFV & ETSI MANO** | Virtualizzazione funzioni di rete (VNF) su server COTS. | 4 blocchi (**OSS/BSS, NFVI, VNF+EM/FCAPS, MANO**: NFVO/VNFM/VIM OpenStack) + 8 interfacce. | Lezione 12 31 marzo - 01 - NFV (Network Function Virtualization), Standard ETSI MANO e SD-WAN |
| **SD-WAN (Overlay/Underlay)** | Applicazione SDN alle reti WAN aziendali per il Cloud. | Supera **Backhauling MPLS**; Underlay *transport-agnostic*; forwarding **Application-Aware** (L7). | Lezione 12 31 marzo - 01 - NFV (Network Function Virtualization), Standard ETSI MANO e SD-WAN |
| **Lab Dual-VM & Mininet OVS** | Emulazione realistica di reti SDN su VirtualBox. | Hyper-V off; Ryu (`.1.10`) + Mininet (`.1.1`) via `ssh -X`; `sudo mn`, `pingall`, `sudo mn -c`. | Lezione 12 31 marzo - 02 - Laboratorio SDN (Architettura VirtualBox, Mininet, Open vSwitch e Ryu Controller REST) |
| **Ryu OpenFlow & WSGI REST** | Controllo remoto Python e ispezione Northbound API. | `ryu-manager --verbose simple_switch_13.py ofctl_rest.py` (WSGI `:8080`, `GET /stats/flow/1`). | Lezione 12 31 marzo - 02 - Laboratorio SDN (Architettura VirtualBox, Mininet, Open vSwitch e Ryu Controller REST) |
| **Postman REST & Mininet Data Center (Python)** | Manipolazione live flow table e topologie Python parametriche. | `POST /stats/flowentry/add` (prio `45000`, `actions: []`) & `delete_strict`; `DataCenterBasic` (`dpid = 16*loc+1` → `17,33,49,65`), `Configurable (2,8)`. | Lab SDN 2 — Postman & Mininet Python |
| **Controller Ryu Python & Paradosso L3 vs ARP** | Programmazione event-driven OpenFlow 1.3 e firewall SDN. | `@set_ev_cls`, `CONFIG_DISPATCHER` (**Table-Miss** prio `0`), `MAIN_DISPATCHER` (`mac_to_port`), blocco IP `10.0.0.3` eluso da ARP L2, estensioni TCP/TensorFlow. | Lab SDN 2 — Ryu Python & Firewall L3 vs ARP |
