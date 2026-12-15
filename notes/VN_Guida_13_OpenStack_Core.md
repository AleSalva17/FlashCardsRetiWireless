# 13 — OpenStack Core (Architettura, RabbitMQ, Keystone/Fernet, Glance, Nova, Neutron, Cinder e Swift)

> **In una frase — Che cos'è OpenStack e come funziona insieme?**  
> **OpenStack** è il middleware open source più diffuso al mondo per costruire **cloud private e ibride IaaS** (competitor diretto di Amazon EC2): un insieme modulare di servizi indipendenti che parlano con l'esterno via **REST** e tra loro via **AMQP (RabbitMQ)**, orchestrando calcolo (**Nova**), immagini (**Glance**), identità (**Keystone**), reti (**Neutron**) e storage (**Cinder/Swift**).

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Architettura Generale, REST vs AMQP (RabbitMQ), Nodi, Reti e Overcommit
Parti sempre dalla visione d'insieme dell'infrastruttura:
- **Modularità e Metadati:** OpenStack conta 30–40 moduli opzionali (oltre ai core: *Trove* per DB, *Ironic* per bare-metal "sul ferro", *Sahara* per big data, *Zun* per container). Ogni servizio ha un proprio **database relazionale** che contiene **ESCLUSIVAMENTE metadati** (mai i dati utente!).
- **Modalità di accesso:** Dashboard Web (**Horizon**), CLI unificata **`openstack`** (autenticata col file **`admin-openrc`**), API REST / `curl`, SDK Python/Java, orchestratori interni (**Heat**) ed esterni (**Kubernetes**, **Terraform**, **ETSI NFV VIM**).
- **Perché REST fuori ma AMQP (`RabbitMQ`) dentro?**
  - Le API **REST** sono perfette per i client esterni, ma **non vanno bene internamente** perché se il servizio B è occupato/addormentato o risponde `400`, la richiesta viene persa o il servizio A resta bloccato (*mortale in una cloud*).
  - Con il **Message Broker `RabbitMQ` (protocollo AMQP)** i servizi diventano **debolmente accoppiati**: A deposita il messaggio nella coda del broker con garanzia di consegna e prosegue subito.
- **I 2 Nodi Core e le 3 Reti:**
  - **Nodo Controller (cuore, ~12–13 GB RAM, almeno 2 NIC):** ospita DB metadati, Horizon, RabbitMQ, **NTP** (prerequisito essenziale: sincronizza il clock di tutta la cloud!), Keystone, Glance, Ceilometer e le parti di controllo di Nova/Neutron/Cinder.
  - **Nodo Compute (almeno 1):** ospita le VM tramite **hypervisor (default KVM)** e applica i **Security Group**. *(Nel lab su VirtualBox si crea doppia virtualizzazione).*
  - **3 Reti:** (1) **Rete Management** (es. `10.0.0.0/24`, invisibile alle VM); (2) **Rete Provider** (rete fisica dell'aula/DC: attaccarci direttamente le VM dei tenant è *"una follia"*); (3) **Rete Self-Service (Overlay)** isolata per i tenant, implementata tipicamente con **VXLAN**.
- **Dashboard & Overcommit:** **Istanza** (VM in esecuzione), **Immagine** (es. **CirrOS** leggero per test), **Keypair** (chiave SSH pubblica registrata + privata scaricata), **Flavor** (vCPU/RAM/disco, es. `m1.nano`).
  - **Overcommitting:** sulla **CPU** il default è **`16:1`** (si può spingere bene); sulla **RAM** il default è `1,5:1`, ma il prof raccomanda **`1:1` (no overbooking RAM)** perché lo *swapping* blocca il sistema!

---

### B. Keystone: i 6 Sotto-servizi e l'Evoluzione dei Token (UUID → PKI → Fernet → Chiaro)
**Keystone** è il servizio di identità centrale: autentica **sia gli utenti esterni sia i servizi interni** rilasciando token ("badge" a scadenza limitata, evitando di inviare username/password a ogni chiamata).
- **6 Sotto-servizi:**
  1. **Identity:** valida credenziali (Server RESTful + Driver verso SQL/**LDAP** + Moduli middleware negli altri servizi).
  2. **Resource:** gestisce **Domini** (namespace più grande, unico globalmente in Identity v3) e **Progetti** (ex *tenant*; nomi di utenti, gruppi, progetti e ruoli sono unici *solo dentro il proprio dominio*), oltre a Regioni, Availability Zone e **Host Aggregate** (es. nodi con SSD).
  3. **Assignment:** assegna ruoli come **tripla `(Ruolo, Risorsa, Identità)`**.
  4. **Token:** emette e valida i token.
  5. **Catalog:** mantiene i **3 endpoint REST** di ogni servizio (`admin` pieni diritti, `internal` intermedi, `public` accesso esterno limitato; comando `openstack catalog list`).
  6. **Policy:** file **`policy.json`** per ciascun servizio che applica **RBAC**.

**L'evoluzione dei Token (argomento d'esame tra i più chiesti!):**
1. **Token UUID (128 bit / 16 B, UUID v4):** Keystone genera il token e lo salva nel **proprio DB persistente**. Ogni servizio (Nova, Glance...) deve interpellare Keystone per validarlo → **doppio collo di bottiglia** (traffico continuo + ricerche su disco + necessità di **pruning** periodico del DB).
2. **Token PKI e PKIZ:** Keystone agisce da **Certification Authority (CA)**, inserisce nel token l'intero **Service Catalog** dell'utente, lo cifra e lo **firma digitalmente**. I servizi validano la firma in locale con la chiave pubblica di Keystone senza interrogarlo sempre. *Problema:* contenendo tutto il catalogo, il token supera **`1.600 byte`** anche compresso con gzip (**PKIZ**), intasando la rete su larga scala!
3. **Token Fernet (standard attuale):** torna la validazione leggera presso Keystone, ma i token sono **effimeri e NON salvati su DB** (contengono al loro interno versione, `current timestamp`, IV, ID utente ed **`expiry time`**).
   - **Leggeri (`< 250 byte`):** codifica binaria compatta **MessagePack** (es. **18 B** contro **27 B** in JSON).
   - **Sicuri e veloci:** cifratura simmetrica **AES** + firma **SHA-256** + **cache in RAM** per i token recenti.
   - **3 Tipologie di chiavi (in `/etc/keystone/fernet-keys`):** **Primary** (l'unica che cifra nuovi token), **Staged** (pronta "in scena" per sostituire la Primary), **Secondary** (ex-Primary conservata temporaneamente per decifrare i token non ancora scaduti). Al momento della validazione, Keystone guarda il `current timestamp` del token per scegliere subito la chiave giusta dal file system locale e controlla l'`expiry time`.
4. **Nuovi Token "in chiaro" firmati:** usati in cloud geograficamente molto distribuite per evitare il problema di distribuire chiavi simmetriche tra controller lontani; non sono cifrati (i diritti non sono segreti) ma sono **firmati digitalmente con chiave privata/pubblica e SHA-256**, quindi non taroccabili e leggeri.

---

### C. Glance (Immagini) e Nova (Compute)
- **Glance (equivalente delle AMI di Amazon):** fornisce le immagini delle VM.
  - **Architettura:** **Glance Domain Controller** (policy, quote, autorizzazioni) + **Location** (driver verso backend: file system locale, **Swift**, **Ceph**, **Sheepdog**) + **Database Access** tramite **DBAL (*Database Abstraction Layer*)**, che svincola il controller dallo specifico DBMS (es. MariaDB/MySQL/PostgreSQL).
  - **Formati:** disco `Raw`, `QCOW2`, `VMDK`, `AMI`; container **`Bare`** (solo immagine, senza involucro esterno) o `OVF`.
  - **Ciclo di vita & Visibilità:** un'immagine deve essere **`active`** per lanciare VM (`deactivated` → `delete`); 4 visibilità: **`public`** (tutti, in lista default), **`community`** (usabile da tutti, non in lista default), **`shared`** (gruppo scelto dal proprietario), **`private`** (solo proprietario).
- **Nova (Compute as a Service):** è il primo servizio **diviso tra Controller e Nodi Compute** (comunicano via RabbitMQ).
  - **Componenti nel Controller:** API REST, DB metadati, **Nova Conductor** (fa da schermo tra Compute e DB così i Compute non toccano mai il DB direttamente), **Nova Scheduler** (il cuore).
  - **Servizio partner `Placement`:** estratto da Nova per tracciare **tutte le risorse fisiche** (CPU, RAM, disco, IP) anche per altri servizi come **Zun** (container).
  - **Celle (*Cells* ad albero):** nelle grandi cloud partizionano i nodi Compute in celle indipendenti (livello alto API/orchestrazione → Compute Cells in basso; ogni nodo Compute sta in 1 sola cella). *Nota:* `Nova Network` è deprecato → oggi c'è **Neutron**.
  - **Come sceglie il Nova Scheduler (2 fasi):**
    1. **Filtering (idoneità binaria):** scarta gli host non adatti (*Compute Filter* attivi, *Core*, *RAM*, *Disk*, *Availability Zone*).
    2. **Weighting (classifica):** ordina i superstiti; di default vince il nodo con **più RAM libera** (`RAM weight` in `nova.conf`), ma si può cambiare criterio (es. per **risparmio energetico** concentrando le VM su meno host).
  - **Stati Istanza:** `Building` → **`Active`** (`Paused`, `Suspended`, `Stopped`, `Shelved`, `Resized`, errore).
  - *Scambio completo per lanciare una VM:* Utente → Nova (valida token con Keystone) → Glance (valida token con Keystone e manda immagine a Nova) → Compute avvia VM.

---

### D. Neutron (Networking & Floating IP) e Storage (Cinder & Swift)
- **Neutron (diviso tra Controller e Compute via RabbitMQ):**
  - **Plugin Core — `ML2` (*Modular Layer 2*):** **Type Driver** (tipo rete L2: **VXLAN**, GRE su IPv4) + **Mechanism Driver** (tecnologia sui nodi: **Open vSwitch**, Linux Bridge, Cisco, **OpenDaylight** via SDN REST, **Calico** per interoperabilità con Kubernetes).
  - **Service Plugin (L3+):** Load Balancing aaS, Firewall aaS, VPN aaS, DHCP (eseguiti dagli **Agenti** sui Compute).
  - **3 Oggetti fondamentali (CRUD via REST):** **Network** (contenitore L2 senza IP) → **Subnet** (blocco IPv4/IPv6) → **Port** (interfaccia della VM). *(Nel lab: `enp0s3` su management `10.0.0.11`; `enp0s8` su provider senza IPv4, solo link-local IPv6 `fe80::` come passthrough L2).*
  - **Router Virtuale & Floating IP:** le VM stanno su reti self-service private e escono su Internet tramite un **router virtuale** (NAT verso rete provider). Un **Floating IP** è un IP pubblico **allocato nel router virtuale e NON configurato dentro la VM** (la VM non lo sa!), associabile e riassegnabile dinamicamente a una VM alla volta come una risorsa esterna.
- **Le 3 tipologie di Storage:**
  1. **Effimero:** disco locale della VM, **si perde allo spegnimento**.
  2. **Cinder (Block Storage, equiv. EBS):** volumi persistenti montabili/staccabili come dischi esterni; Controller (API + **Scheduler**) + **nodi storage dedicati**.
  3. **Swift (Object Storage, equiv. S3):** dati + metadati accessibili via **HTTP/REST** (`http://swift.com/v1/<account>/<container>/<oggetto>`), non montabili su FS; multi-tenant su 3 livelli (**Account → Container → Oggetti**, dove Account e Container usano **SQLite** per il listing).
     - **Consistenza (Teorema CAP):** Partition Tolerance e Availability sono obbligatorie in cloud → la consistenza eventuale è curata da **3 demoni**: **Auditor** (controlla/ripara FS), **Updater** (riallinea listing), **Replicator** (di default **3 repliche** su zone diverse).
     - **Meccanismo del Ring:** anello di hashing (stile DHT) applicato a tutti e 3 i livelli (`partizioni/nodo = repliche × partizioni_totali / nodi`).

---

## 2. Numeri, sigle e regole da non dimenticare
- **RAM Controller:** ~12–13 GB · **Overcommit:** CPU `16:1`, RAM raccomandata **`1:1`** · **NTP** obbligatorio.
- **Token Keystone:** UUID (`128 b`, DB + pruning) · PKI/PKIZ (**`> 1.600 B`**) · **Fernet (`< 250 B`**, MessagePack `18 B` vs JSON `27 B`, AES + SHA-256, `/etc/keystone/fernet-keys`, `Staged → Primary → Secondary`).
- **Nova Scheduler:** prima **Filtering**, poi **Weighting** (default RAM libera).
- **Neutron:** `ML2 (Type + Mechanism)` · `Network → Subnet → Port` · **Floating IP** nel router (ignoto alla VM).
- **Swift:** `Account/Container/Oggetti` · CAP: **Auditor, Updater, Replicator** (3 repliche) + **Ring**.

---

## 3. Possibili domande del professore & collegamenti
- ***"Perché Keystone è passato da UUID a PKI/PKIZ e poi a Fernet?"*** → UUID sovraccaricava il DB (pruning + traffico); PKI/PKIZ eliminava il DB ma gonfiava i token oltre `1.600 B` col Service Catalog; **Fernet** unisce leggerezza (`< 250 B` via MessagePack) ed effimerità (`expiry_time` interno, zero DB).
- ***"Perché si dice che il Floating IP non è configurato sulla VM?"*** → Perché risiede nella tabella del **router virtuale** di Neutron che sostituisce dinamicamente IP privato ↔ pubblico; così puoi sganciarlo da una VM e spostarlo su un'altra istantaneamente.
- **Collegamenti col resto del corso:** continua direttamente nella telemetria e orchestrazione di `14_OpenStack_Telemetria_e_Heat_AutoScaling.md`, e si collega tramite **Calico** a `17_Kubernetes.md`.
