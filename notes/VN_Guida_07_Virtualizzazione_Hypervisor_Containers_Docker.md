# 07 — Virtualizzazione delle Risorse Interne, Hypervisor, Containers e Docker

> **In una frase — Che problema risolvono questi argomenti?**  
> Spiegano **come trasformare un singolo server fisico in tante macchine isolate** — prima con le **Macchine Virtuali (Hypervisor/VMM)** e poi in modo molto più leggero, portabile e veloce con i **Container Linux e Docker**, superando la *Matrice Infernale* del deploy software.

---

## 1. Il filo logico del discorso — Parte I: Virtualizzazione Hardware (VM e Hypervisor)

### A. Cos'è un Hypervisor (VMM) e come media l'ISA
Un computer fisico esegue istruzioni macchina definite dalla sua **ISA (*Instruction Set Architecture*)**, divise in istruzioni normali e **istruzioni privilegiate** (che toccano hardware, memoria, I/O e normalmente spettano solo al Sistema Operativo).  
Quando vogliamo far girare più Sistemi Operativi indipendenti (**VM**) sullo stesso server fisico, introduciamo uno strato software chiamato **Hypervisor** o **VMM (*Virtual Machine Monitor*)**, formato internamente da **3 moduli**:
1. **Dispatcher:** punto d'ingresso che intercetta le *trap* delle istruzioni privilegiate tentate dalle VM e decide a chi passarle.
2. **Allocator:** gestisce e ripartisce le risorse fisiche reali (CPU, RAM, disco, I/O) tra le varie VM.
3. **Interpreter:** emula/traduce in sicurezza le istruzioni privilegiate così che una VM creda di avere l'hardware tutto per sé senza mai danneggiare le altre.

---

### B. Hypervisor di Tipo 1 vs Tipo 2 e le 3 Generazioni
- **Tipo 1 (*Bare-Metal*):** gira **direttamente sull'hardware fisico** senza un SO host intermedio → prestazioni, isolamento ed efficienza massimi (standard nei Data Center e Cloud; es. ESXi, Xen, e KVM come modulo nel kernel Linux).
- **Tipo 2 (*Hosted*):** gira come normale applicazione **sopra un Sistema Operativo Host** (es. VirtualBox su Windows/Linux) → comodissimo per laboratori e desktop, ma più lento per il doppio strato di gestione.

L'evoluzione tecnica della virtualizzazione hardware ha attraversato **3 generazioni**:
1. **1ª Gen — Full Virtualization (*Binary Translation*, es. QEMU):** il SO guest resta **intatto** (non modificato), ma il VMM deve tradurre via software a runtime le istruzioni sensibili → massima compatibilità, ma alto overhead.
2. **2ª Gen — Paravirtualizzazione:** il kernel del SO guest viene **modificato** per "sapere" di essere virtualizzato e collaborare direttamente con l'hypervisor tramite chiamate esplicite (*hypercall*) → prestazioni molto migliori, ma richiede la modifica del guest.
3. **3ª Gen — Hardware-Assisted:** i produttori di CPU (Intel VT-x / AMD-V) aggiungono istruzioni hardware dedicate alla virtualizzazione → il SO guest **non va modificato** e l'overhead crolla vicino al nativo.

---

## 2. Il filo logico del discorso — Parte II: Containers e Docker

### A. Perché nascono i Container: la "Matrice Infernale" e il Kernel Condiviso
Le VM hanno un grosso peso strutturale: per eseguire una piccola applicazione web devi comunque caricare un **intero Sistema Operativo guest** (GB di disco, GB di RAM, minuti di avvio).  
Inoltre gli sviluppatori affrontano la cosiddetta **Matrice Infernale (*Matrix from Hell*)**: far funzionare $M$ applicazioni diverse (ognuna con le proprie librerie/versioni di Python, DB, ecc.) su $N$ ambienti eterogenei (PC del programmatore, server di test, cloud in produzione) genera $M \times N$ combinazioni fragili.
- **Analogia dello *Shipping Container*:** come i container marittimi standard hanno separato la gestione del *contenuto* (sviluppatori) dalla gestione del *trasporto* (sistemisti), i **Container software** impacchettano l'app con tutte le sue dipendenze in un'unità standard portabile.
- **Come funzionano davvero (zero hypervisor, kernel condiviso):** tutti i container su un server **condividono lo stesso kernel Linux dell'host**, ma sono isolati grazie a due primitive del kernel (gestite dalla libreria **`libcontainer`**):
  1. **`namespaces`:** isolano la **visibilità** (ogni container vede solo i propri processi PID, le proprie interfacce di rete NET, il proprio file system MNT, i propri utenti USER).
  2. **`cgroups` (*Control Groups*):** limitano e contabilizzano il **consumo reale di risorse** (quanta CPU, RAM e I/O disco può usare ogni container).
- **La prova numerica del corso — Benchmark `Cyclictest`:** nei test di latenza real-time, i **Container** ottengono latenze **$< 25\ \mu\text{s}$** (praticamente identiche al server fisico nativo), mentre le VM su **KVM** raggiungono picchi fino a **$9000\ \mu\text{s}$**!
- *Nota architetturale:* nel Cloud si usano spesso container dentro VM (per unire forte isolamento multi-tenant delle VM e agilità dei container), ma esistono anche casi particolari di VM incapsulate dentro container.

---

### B. Architettura Docker, `Dockerfile`, `Docker Compose`, Rete e Orchestrazione
**Docker** è l'ecosistema che ha reso i container semplici e universali, basato su un'architettura **Client-Server via API REST**:
- Il **Docker Client** (CLI) invia richieste al **Docker Daemon (`dockerd`)**, che gestisce gli oggetti principali:
  - **Immagini:** template immutabili a layer (sola lettura).
  - **Container:** istanze in esecuzione di un'immagine (con un sottile layer scrivibile effimero in cima).
  - **Registry** (es. Docker Hub): deposito da cui scaricare (`pull`) o pubblicare (`push`) immagini.
  - **Volumi / Memorie:** i dati scritti dentro il container spariscono quando il container viene eliminato; per la **persistenza** si usano volumi esterni montati.
  - **Rete:** Docker crea **switch virtuali software (bridge)** sull'host e collega i network namespace isolati dei container a tali switch virtuali.
- **`Dockerfile`:** file di testo con istruzioni sequenziali che automatizza la costruzione di un'immagine riproducibile a layer.
- **`Docker Compose` (superare l'approccio *naive*):** lanciare a mano dieci container separati da riga di comando collegando reti e volumi (*approccio naive*) è scomodo e soggetto a errori. **Docker Compose** descrive l'intera applicazione multi-container in un unico file dichiarativo **YAML**, avviabile con un solo comando.
- **Orchestrazione su molti server:** Docker Compose lavora su un singolo host; quando servono decine o centinaia di server in cluster entra in gioco un orchestratore come **Docker Swarm** (nativo, più semplice) oppure **Kubernetes** (lo standard di fatto industriale).

---

## 3. Numeri, sigle e regole da non dimenticare
- **VMM 3 moduli:** `Dispatcher`, `Allocator`, `Interpreter`.
- **Hypervisor:** Tipo 1 (*Bare-Metal*) vs Tipo 2 (*Hosted*) · **3 Generazioni:** Full (`QEMU`) → Paravirt → HW-Assisted.
- **Container Linux (`libcontainer`):** `namespaces` (visibilità) + `cgroups` (limiti risorse) · **Kernel condiviso**.
- **Benchmark `Cyclictest`:** Container **$< 25\ \mu\text{s}$** vs KVM **$9000\ \mu\text{s}$**.
- **Docker:** Client-Server REST · Immagini, Container, Registry, Volumi, Switch Virtuali · `Dockerfile` → `Docker Compose` (YAML) → `Swarm` / `Kubernetes`.

---

## 4. Possibili domande del professore & collegamenti
- ***"Qual è la differenza sostanziale tra una Macchina Virtuale e un Container, e cosa cambia nelle prestazioni?"*** → La VM virtualizza l'hardware ed esegue un intero SO guest (isolamento fortissimo ma pesante, fino a `9000 µs` su Cyclictest); il Container condivide il kernel host usando `namespaces` e `cgroups` (avvio rapidissimo, peso minimo, `<25 µs`).
- ***"Che differenza c'è tra `namespaces` e `cgroups`?"*** → `namespaces` decide *cosa il container può vedere*, `cgroups` decide *quante risorse fisiche può consumare*.
- **Collegamenti col resto del corso:**
  - I container sono la base del **Livello 3–4 di maturità SaaS** (`12_Cloud_Computing...`) e di tutta la lezione conclusiva su **Kubernetes** (`17_Kubernetes.md`), dove rivedrai Linux Network Namespaces, `veth` pair e bridge.
  - Il problema di isolamento hardware delle VM torna nella sicurezza Cloud con **Spectre e Meltdown** (`12_Cloud_Computing...`).
