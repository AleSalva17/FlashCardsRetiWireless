# Ripasso Cap. 4 — Virtualizzazione, Hypervisor, Containers e Docker

> **Sezione**: Cap. 4 · Ripasso Orale · **Riferimento**: Riassunto Cap. 4
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Virtualizzazione Hardware: Hypervisor / VMM & 3 Generazioni

**Parole chiave:** `VMM / Hypervisor` · `ISA privilegiata` · `Dispatcher / Allocator / Interpreter` · `Tipo 1 (Bare-Metal) vs Tipo 2 (Hosted)` · `1ª Full (QEMU)` · `2ª Paravirt` · `3ª HW-Assisted`

**Traccia per ripetere il discorso:**
- **VMM:** virtualizza l'hardware mediando le istruzioni privilegiate dell'ISA tramite **Dispatcher**, **Allocator** e **Interpreter**.
- **Tipo 1 vs Tipo 2:** Tipo 1 gira direttamente sul ferro (DC/Cloud), Tipo 2 gira come app sopra un Host OS (test/desktop).
- **3 Generazioni:** 1ª *Full Virtualization* (QEMU, guest intatto ma traduzione software lenta) → 2ª *Paravirtualizzazione* (guest modificato più veloce) → 3ª *HW-Assisted* (supporto CPU nativo, guest intatto e veloce).

> **Spunto d'esame:** Chiudi dicendo che le VM duplicano un intero OS guest, introducendo pesantezza e latenza: ponte perfetto ai Container!

## 2. Containers, Benchmark Cyclictest, Docker & Compose

**Parole chiave:** `Kernel Condiviso` · `Namespaces & cgroups` · `libcontainer` · `Cyclictest <25µs vs 9000µs` · `Matrice Infernale / Shipping Container` · `Client-Server REST` · `Immagini / Container / Registry / Volumi` · `Dockerfile` · `Docker Compose YAML` · `Swarm vs Kubernetes`

**Traccia per ripetere il discorso:**
- **Container:** condividono il kernel Linux usando **Namespaces** (visibilità) e **cgroups** (limiti risorse) via `libcontainer` → in **`Cyclictest`** latenza **$<25\ \mu\text{s}$** contro **$9000\ \mu\text{s}$** di KVM.
- **Matrix from Hell & Shipping Container:** $M$ app × $N$ ambienti risolti impacchettando app+dipendenze in container portabili.
- **Docker:** architettura Client-Server REST (`dockerd`, Immagini R/O, Container R/W, Registry, Switch Virtuali di rete, Volumi persistenti). Build riproducibile con **`Dockerfile`**; multi-container con **`Docker Compose` YAML** (supera l'approccio naive).
- **Orchestrazione su cluster:** **Docker Swarm** (semplice) vs **Kubernetes** (standard industriale).

> **Spunto d'esame:** Ricorda il numero del benchmark **`Cyclictest`**: `<25 µs` vs `9000 µs` fa subito capire che conosci i dati reali del corso.
