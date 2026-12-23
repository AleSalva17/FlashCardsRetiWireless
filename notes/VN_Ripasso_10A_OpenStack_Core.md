# Ripasso Cap. 10A — OpenStack Core (Architettura, Keystone/Fernet, Glance, Nova, Neutron, Storage)

> **Sezione**: Cap. 10A · Ripasso Orale · **Riferimento**: Riassunto Cap. 10 (Prima Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Architettura OpenStack, RabbitMQ, Nodi, Reti & Overcommit

**Parole chiave:** `IaaS Modulare` · `DB solo Metadati` · `REST (Esterno) vs AMQP/RabbitMQ (Interno)` · `Controller (12–13 GB, NTP)` · `Compute (KVM)` · `Rete Management / Provider / Self-Service (VXLAN)` · `CirrOS / Flavor / Keypair` · `Overcommit CPU 16:1 vs RAM 1:1`

**Traccia per ripetere il discorso:**
- **Architettura:** 30–40 servizi modulari con DB di soli metadati; **REST** verso utenti, **AMQP (`RabbitMQ`)** internamente per disaccoppiamento e affidabilità.
- **Nodi & Reti:** **Controller** (DB, Horizon, RabbitMQ, **NTP**, servizi controllo) + **Compute** (KVM, Security Group); 3 reti: **Management** (admin), **Provider** (fisica), **Self-Service** (overlay **VXLAN** per VM).
- **Overcommit:** CPU **`16:1`** ok, RAM default `1,5:1` ma raccomandato **`1:1`** per evitare blocco da swapping.

> **Spunto d'esame:** Spiega *perché* serve RabbitMQ: se B dorme, con REST A si blocca o perde il 400; con il broker la coda garantisce la consegna.

## 2. Keystone & Evoluzione dei Token (UUID → PKI/PKIZ → Fernet → Chiaro)

**Parole chiave:** `6 Sotto-servizi` · `Endpoint admin/internal/public` · `Dominio unico globale` · `UUID 128b (DB + Pruning)` · `PKI/PKIZ (>1600 B, Service Catalog)` · `Fernet (<250 B, MessagePack, AES, SHA-256, Effimeri)` · `Chiavi Primary/Secondary/Staged (/etc/keystone/fernet-keys)` · `Token in Chiaro Firmati`

**Traccia per ripetere il discorso:**
- **Keystone:** 6 servizi (*Identity, Resource, Assignment, Token, Catalog, Policy* `policy.json` RBAC); 3 endpoint REST (`admin/internal/public`).
- **UUID (128 b):** salvati in DB persistente → collo di bottiglia su Keystone + *pruning*.
- **PKI / PKIZ:** Keystone = CA, mette tutto il Service Catalog nel token → niente DB ma token enormi (**>1.600 B** anche zippati).
- **Fernet (standard):** effimeri (`expiry_time` nel token, no DB!), codifica **MessagePack** (18 B vs 27 B JSON → **<250 B**), cifrati **AES** + **SHA-256**, cache RAM; chiavi in `/etc/keystone/fernet-keys` con rotazione **`Staged → Primary → Secondary`**.
- **Cloud molto distribuite:** nuovi **token in chiaro firmati digitalmente** (evitano distribuzione di chiavi simmetriche).

> **Spunto d'esame:** Confronto numerico d'effetto: **PKIZ > 1.600 B** vs **Fernet < 250 B** (MessagePack 18 B vs JSON 27 B).

## 3. Glance, Nova (Placement/Cells/Scheduler), Neutron (ML2/Floating IP) & Storage (Cinder/Swift)

**Parole chiave:** `Glance Domain Controller & DBAL` · `Bare / QCOW2 / active` · `4 Visibilità` · `Nova Conductor & Placement` · `Cells ad Albero` · `Scheduler: Filtering → Weighting (RAM)` · `Neutron ML2 (Type/Mechanism, Calico)` · `Network / Subnet / Port` · `Floating IP nel Router` · `Cinder (Block) vs Swift (Object, CAP: Auditor/Updater/Replicator, Ring)`

**Traccia per ripetere il discorso:**
- **Glance:** immagini (`active` per uso, formati `QCOW2/Raw/Bare`, 4 visibilità `public/community/shared/private`), accesso DB via **DBAL**.
- **Nova:** Controller (`Conductor` scherma il DB + **`Scheduler`** = *Filtering* poi *Weighting* su RAM) + Compute (KVM) + **`Placement`** (traccia risorse anche per Zun) + **Cells** per grandi cloud.
- **Neutron:** **ML2** (Type Driver: VXLAN/GRE; Mechanism Driver: OVS/Linux Bridge/OpenDaylight/**Calico**); oggetti **Network → Subnet → Port**; **Floating IP** allocati nel **router virtuale** (la VM non lo sa).
- **Storage:** Effimero (si perde) vs **Cinder** (Block persistente, scheduler su nodi storage) vs **Swift** (Object REST `Account/Container/Oggetti`, CAP curato da **Auditor, Updater, Replicator** con 3 repliche su **Ring**).

> **Spunto d'esame:** Sul **Floating IP** sottolinea che la VM ignora l'IP pubblico: è una risorsa mobile gestita dal router virtuale.
