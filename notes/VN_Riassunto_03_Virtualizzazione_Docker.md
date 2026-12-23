# Riassunto Modulo 3: Virtualizzazione Hardware, Container Linux e Docker/Compose

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 07–08 (15–17 marzo) · **Modulo 3 · VM & Docker**
> **Panoramica**: VMM (Popek-Goldberg), Hypervisor Tipo 1/2 e KVM, 3 Generazioni x86 (Binary Translation, Paravirt, VT-x/AMD-V), Spectre/Meltdown, Matrix from Hell, Linux Namespaces & cgroups, Benchmark IBM (<25µs vs 9000µs), Docker Engine, Dockerfile (CMD/ENTRYPOINT), Compose, Storage e Networking.

---

## 1. Architettura VMM & Hypervisor

### Virtual Machine Monitor (VMM)
- ISA (Istruzioni Privilegiate) & ABI
- Dispatcher, Allocator, Interpreter
- Requisiti: Equivalenza, Efficienza, Controllo

### Hypervisor Tipo 1 vs Tipo 2
- Tipo 1 (Bare-Metal): ESXi, Xen
- Tipo 2 (Hosted): VirtualBox, VMware WS
- KVM (modulo kernel Linux) & Vincolo RAM

### Evoluzione in 3 Generazioni
- 1a Gen: Full Virt / Binary Translation (QEMU)
- 2a Gen: Paravirtualization (Guest modificato)
- 3a Gen: HW-Assisted (VT-x/AMD-V, 'Ring -1')

### Sicurezza Isolamento Hardware
- Vulnerabilità Spectre & Meltdown
- Esecuzione speculativa + Cache timing

## 2. Paradigma Container, Kernel & Benchmark

### The Matrix from Hell & Shipping Container
- M stack applicativi x N hardware eterogenei
- Separation of Concerns: Dev (dentro) vs Ops (fuori)

### Primitive Kernel Linux
- Namespaces (PID, NET, USER, MNT)
- cgroups (limiti CPU, RAM, I/O, Rete)
- libcontainer, LXC, Netfilter / iptables

### Benchmark IBM (Host vs Docker vs KVM)
- Latenza Cyclictest: Docker <25µs vs KVM 9000µs
- I/O & Math GFLOPS: Docker ~Nativo

## 3. Docker Engine, Compose, Storage & Networking

### Architettura Client-Server REST
- Client (CLI/Compose) <-> dockerd <-> Hub
- Oggetti: Images (layer R/O), Containers (R/W)

### Dockerfile & Build
- FROM, RUN (exec/shell), COPY, EXPOSE
- CMD (sovrascrivibile) vs ENTRYPOINT (accoda)

### Docker Compose, Storage & Rete
- YAML multi-container (depends_on, up/down)
- Storage: tmpfs vs Bind Mount vs Volumes
- Driver: bridge (-p Host:Cont), host, overlay, macvlan

### Orchestrazione & Caso Studio
- Docker Swarm vs Kubernetes (Pod, self-healing)
- Caso Studio: Flask :5000 + Neo4j :7474/:7687 + Jupyter :8888

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Virtual Machine Monitor (VMM)** | Strato software che media l'accesso tra ISA hardware e VM. | Composto da *Dispatcher*, *Allocator* e *Interpreter* (Popek-Goldberg). | Lezione 07 15 marzo - 02 - Virtualizzazione Sistemi, Hypervisor e Introduzione ai Container |
| **Hypervisor Tipo 1 vs Tipo 2** | Bare-Metal (su ferro) vs Hosted (app su Host OS). | Tipo 1: ESXi, Xen; Tipo 2: VirtualBox, VMware WS; KVM su Linux. | Lezione 07 15 marzo - 02 - Virtualizzazione Sistemi, Hypervisor e Introduzione ai Container |
| **3 Generazioni & Spectre/Meltdown** | Da Binary Translation a HW-Assisted (Ring -1) e sicurezza cache. | 1ª Full (QEMU), 2ª Paravirt, 3ª Intel VT-x/AMD-V; side-channel speculativo. | Lezione 07 15 marzo - 02 - Virtualizzazione Sistemi, Hypervisor e Introduzione ai Container |
| **Matrix from Hell & Container** | Soluzione portabile per $M$ stack su $N$ ambienti a kernel condiviso. | Analogia *Shipping Container*, *Separation of Concerns* Dev vs Ops. | Lezione 07 15 marzo - 02 - Virtualizzazione Sistemi, Hypervisor e Introduzione ai Container |
| **Namespaces & cgroups** | Primitive del kernel Linux per isolamento container. | Namespaces (visibilità PID/NET/MNT/USER), cgroups (limiti CPU/RAM/I/O). | Lezione 08 17 marzo - 01 - Architettura Docker, Tecnologie Kernel e Benchmark Prestazionali |
| **Architettura Docker & Objects** | Modello Client-Server via REST API con daemon `dockerd` e Hub. | Images (read-only layers), Containers (layer R/W), Networks, Volumes. | Lezione 08 17 marzo - 01 - Architettura Docker, Tecnologie Kernel e Benchmark Prestazionali |
| **Benchmark IBM (Docker vs KVM)** | Valutazione prestazioni I/O, latenza real-time e calcolo math. | `Cyclictest`: Docker/Host $<25\ \mu\text{s}$ vs KVM fino a $9000\ \mu\text{s}$. | Lezione 08 17 marzo - 01 - Architettura Docker, Tecnologie Kernel e Benchmark Prestazionali |
| **`Dockerfile` (`CMD` vs `ENTRYPOINT`)** | Automazione build immagini a layer con forme *exec* e *shell*. | Argomenti CLI sovrascrivono `CMD`, ma vengono accodati a `ENTRYPOINT`. | Lezione 08 17 marzo - 02 - Dockerfile, Docker Compose, Storage, Networking e Caso Studio Microservizi |
| **`Docker Compose` & Storage** | Orchestrazione YAML su singolo host e persistenza dati. | `tmpfs` (RAM) vs Bind Mount (host path) vs **Docker Volumes** (persistenti). | Lezione 08 17 marzo - 02 - Dockerfile, Docker Compose, Storage, Networking e Caso Studio Microservizi |
| **Docker Networking & Orchestrazione** | Driver pluggable, Port Mapping (`-p Host:Cont`) e cluster. | `bridge`, `host`, `overlay`, `ipvlan`, `macvlan`; **Swarm vs Kubernetes**. | Lezione 08 17 marzo - 02 - Dockerfile, Docker Compose, Storage, Networking e Caso Studio Microservizi |
| **Caso Studio GraphApp** | App multi-container su `graph-network` via Compose. | Flask/WSGI (`:5000`) + Neo4j (`:7474` HTTP, `:7687` Bolt + Volume) + Jupyter (`:8888`). | Lezione 08 17 marzo - 02 - Dockerfile, Docker Compose, Storage, Networking e Caso Studio Microservizi |
