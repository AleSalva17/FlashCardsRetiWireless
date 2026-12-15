# 17 — Kubernetes (Architettura, Services, Ingress, Networking No-NAT, CNI Flannel/Calico, Volumi e HPA)

> **In una frase — Che cos'è Kubernetes e come si organizza una rete al suo interno?**  
> **Kubernetes (K8s)** è lo standard industriale (CNCF, nato da Google) per **orchestrare container su cluster di tanti nodi** con approccio **dichiarativo (YAML)** e *self-healing*. Per capire come si organizza la rete in Kubernetes basta ricordare una gerarchia chiarissima: **Pod effimeri (ognuno col proprio IP senza NAT)** → esposti stabilmente a **Livello 4 dai `Service`** → pubblicati verso Internet a **Livello 7 da un `Ingress`**, con i nodi interconnessi da un **plugin CNI (`Flannel` VXLAN o `Calico` BGP + Firewall Zero Trust)**.

---

## 1. Il filo logico del discorso — Parte I: Architettura del Cluster e Oggetti

### A. Filosofia Dichiarativa, Control Plane (Master) e Worker Nodes
*Chiarimento iniziale del prof:* Kubernetes **non** serve a scrivere codice né a costruire immagini container (quelle arrivano già pronte da Docker/registry); serve a **orchestrarle in produzione su molti server** garantendo **self-healing**, **scaling automatico** e **connettività**.  
Tu consegni file **YAML dichiarativi** (`apiVersion`, `kind`, `metadata` con `labels`, `spec` con lo *stato desiderato*) e i loop di controllo di Kubernetes lavorano in continuo finché la realtà non coincide con lo YAML.

Il cluster ha **due piani**:
1. **Control Plane (Nodo Master — il "cervello"):**
   - **`kube-apiserver`**: unico punto d'ingresso REST (parla con `kubectl`, dashboard e tutti i componenti; scalabile orizzontalmente).
   - **`etcd`**: database chiave-valore distribuito che conserva **l'intero stato del cluster** (nodi, Pod, Service, Secret). **È il componente più critico da sottoporre a backup periodico!**
   - **`kube-scheduler`**: decide su quale Worker Node piazzare ogni nuovo Pod (guardando CPU, RAM, *affinity/anti-affinity*, volumi).
   - **`kube-controller-manager`**: esegue i *control loops* (*Node Controller*, *Replication Controller*, *Endpoints Controller*, *Service Account & Token Controllers*).
   - **`cloud-controller-manager`**: integra Kubernetes con le API dei Cloud Provider (AWS/Azure/GCP); **è assente** nei cluster locali/on-premise (Docker Desktop, Minikube, `k3s`).
2. **Worker Nodes (le "braccia", dove girano le app):**
   - **`kubelet`**: agente che dialoga con l'API server e mantiene sani i container del nodo.
   - **`kube-proxy`**: traduce la logica dei `Service` in regole **`iptables` / `netfilter`** del kernel Linux.
   - **Container Runtime (via CRI):** esegue i container (storicamente Docker, oggi `containerd` / CRI-O).
   - **Add-on di sistema (`kube-system`):** **Cluster DNS (`KubeDNS`/`CoreDNS`)**, **Metric Server** (per HPA), **CNI plugin**.

---

### B. Pod, Label/Selector e Workload Resources
- **Pod:** è l'unità minima schedulabile (non si lanciano container nudi). Contiene 1 o più container strettamente accoppiati che condividono **un solo IP** e lo stesso *Network Namespace*. È **effimero per design**: se muore viene distrutto e sostituito da un **nuovo Pod con un nuovo IP**.
- **Label e Selector:** poiché gli IP dei Pod cambiano sempre, gli oggetti si agganciano tra loro tramite **Label** (es. `app: nginx`) e **Selector** (`matchLabels`).
- **Le Workload Resources principali** (controller che gestiscono i Pod):
  - **Deployment** (+ **ReplicaSet** sotto): per app **stateless** (~90% dei casi: web server, API REST); gestisce $N$ repliche, rolling update senza downtime e rollback.
  - **StatefulSet**: per app **stateful** (database, broker) che richiedono nomi stabili (`db-0`, `db-1`) e volumi persistenti dedicati.
  - **DaemonSet**: garantisce **esattamente 1 Pod su ogni nodo Worker** (perfetto per agenti di rete CNI, logging, monitoraggio).
  - **Job / CronJob**: esecuzioni batch che terminano al completamento (`TTL-after-finished`) o programmate a orari fissi.

---

## 2. Il filo logico del discorso — Parte II: Come si organizza la Rete in Kubernetes!

Questa è la parte più importante da **visualizzare mentalmente** per capire come viaggia un pacchetto da Internet fino al container e come organizzare una rete K8s reale:

### A. Le 3 Regole d'Oro (No-NAT) e i 4 Livelli di Connettività
Kubernetes adotta il modello **IP-per-Pod** imponendo **3 regole senza NAT**: (1) ogni Pod parla con ogni altro Pod su qualunque nodo **senza NAT**; (2) gli agenti del nodo parlano con tutti i Pod del nodo **senza NAT**; (3) i Pod sulla rete dell'host parlano con tutti i Pod **senza NAT**.

Sotto il cofano, la rete è organizzata in **4 livelli progressivi** (dal più piccolo al più grande):
1. **Livello 1 — Container-to-Container (dentro lo stesso Pod):**
   - Tutti i container dello stesso Pod condividono lo stesso **Linux Network Namespace** → si parlano direttamente via **`localhost` (`127.0.0.1`)** su porte diverse.
2. **Livello 2 — Pod-to-Pod sullo STESSO nodo Worker:**
   - Ogni Pod ha un container invisibile chiamato **`pause`** (`PID 1`): è lui che crea e tiene in vita il **Network Namespace** e l'interfaccia `eth0` del Pod anche se il container applicativo crasha e riparte!
   - Ogni Pod è collegato al namespace `root` dell'host tramite un cavo virtuale **`veth` pair**.
   - Per evitare $N(N-1)/2$ cavi diretti tra $N$ Pod, tutte le `veth` si collegano a un **bridge software (`docker0` / `cbr0`)** sul nodo Worker (switching L2 locale).
3. **Livello 3 — Pod-to-Pod tra NODI Worker DIVERSI (Plugin CNI):**
   - Il plugin base `kubenet` non basta in produzione; si installa un plugin standard **CNI (*Container Network Interface*)** che gestisce IPAM e connettività inter-nodo senza NAT (vedi confronto Flannel vs Calico sotto).
4. **Livello 4 — Pod-to-Service e Internet-to-Service:**
   - I client risolvono il nome del Service via **Cluster DNS (`CoreDNS`/`KubeDNS`)** ottenendo il `ClusterIP`; **`kube-proxy`** (via `iptables`/`netfilter`) bilancia e traduce verso uno dei Pod backend sani!

---

### B. I 5 `Service` (Layer 4), le 3 Porte YAML, `Ingress` (Layer 7) e `Secret`
Per organizzare l'accesso ai tuoi Pod (internamente e da Internet) combini **Service** e **Ingress**:

- **I 5 tipi di `Service` (Layer 4 — TCP/UDP):**
  1. **`ClusterIP` (default):** crea un **IP virtuale interno (VIP)** raggiungibile **solo dentro il cluster** (es. il frontend parla col backend o col database).
  2. **`NodePort`:** costruisce sopra un `ClusterIP` e apre una porta statica (range obbligatorio **`30000–32767`**) su **tutti i nodi** (`<NodeIP>:<nodePort>`).
  3. **`LoadBalancer`:** costruisce sopra `NodePort` + `ClusterIP` e richiede un **IP pubblico esterno con porta canonica** (`80`/`443`) al Cloud Provider (o `localhost` su Docker Desktop).
  4. **`ExternalName`:** nessun VIP né `kube-proxy`; restituisce un semplice record DNS **`CNAME`** verso un servizio esterno al cluster.
  5. **`Headless Service` (`clusterIP: None`):** disattiva VIP e `kube-proxy`, restituendo via DNS gli IP diretti dei singoli Pod (usato con `StatefulSet`).
- **Le 3 porte nel Service YAML (mai confonderle!):**
  - **`nodePort`** (`30000–32767`): porta esterna aperta sui nodi.
  - **`port`**: porta logica del Service (`ClusterIP`/`LoadBalancer`).
  - **`targetPort`**: porta interna su cui ascolta davvero il container nel Pod (consigliato usare un nome simbolico per evitare errori!).
- **`Ingress` (Layer 7 HTTP/HTTPS) + `Ingress Controller` + `Secret`:**
  - *Problema di avere tanti `LoadBalancer`:* costano un IP pubblico ciascuno e non guardano gli URL HTTP né fanno terminazione HTTPS.
  - **Soluzione `Ingress`:** si mette **sopra i `Service`** e funge da **unico router HTTP/HTTPS** dietro un solo IP pubblico, instradando per dominio e percorso URL (es. `/service1` → `service1:4200`, `/service2` → `service2:8080`) e terminando **TLS/HTTPS** usando i certificati salvati negli oggetti **`Secret`** (codificati in **Base64**).
  - **Regola fondamentale:** creare un file YAML `kind: Ingress` **da solo non fa nulla**! In un cluster K8s standard **non esiste nessun Ingress Controller preinstallato**: devi installarne esplicitamente uno (es. **NGINX Ingress Controller**, HAProxy, oppure **Traefik** che invece è già incluso in `k3s`).

---

### C. Confronto Plugin CNI: Flannel vs Calico (cuore della rete multi-nodo!)
| Aspetto | **Flannel** | **Calico** |
| :--- | :--- | :--- |
| **Filosofia** | Overlay L3 semplicissimo, zero complessità | Routing **L3 puro via BGP** (o IP-in-IP) + **Sicurezza Zero Trust** |
| **Trasporto inter-nodo** | Incapsulamento **VXLAN** con interfacce Linux **`TUN`** e `veth` | Router software **BIRD (BGP)** (lo stesso usato negli IXP italiani come **MIX Milano**, **Namex Roma** e Perugia!) |
| **Componenti** | Demone **`flanneld`** + **`etcd`** (nessun DB esterno) | Agente **`Felix`** (programma rotte/ACL kernel) + **`BIRD`** + **`confd`** + `etcd` |
| **Sicurezza / Policy** | Nessuna NetworkPolicy avanzata (spesso usato sotto Calico come *Canal*) | Modello **Default Deny** con `NetworkPolicy` e `GlobalNetworkPolicy` YAML (es. blocca tutto tranne DNS UDP `:53` verso `kube-dns`) |
| **Integrazione extra** | Container / K8s | Anche **OpenStack Neutron** (come *Mechanism Driver* ML2!) |

---

## 3. Il filo logico del discorso — Parte III: Volumi (PV/PVC), `kubeadm` e le 2 Demo Live

- **Storage — Effimero vs Persistente:**
  - **Volumi regolari:** legati al ciclo di vita del Pod (sopravvivono al riavvio di un container dentro il Pod, ma **spariscono** se il Pod viene eliminato).
  - **PersistentVolume (`PV`) e PersistentVolumeClaim (`PVC`):** il `PV` è lo storage durevole di cluster (NFS, Ceph, Cinder, EBS) indipendente dai Pod; il Pod lo richiede tramite un `PVC` (spesso con `StatefulSet`). *Dettaglio chiave:* i `PV` **si possono espandere dinamicamente, ma NON si possono ridurre**!
- **Bootstrapping — `kubeadm`:** crea rapidamente un cluster conforme (`kubeadm init` sul Master, `kubeadm join` sui Worker). **Non** crea le VM/macchine (si usano Vagrant o OpenStack Heat) e **non** installa da solo il plugin CNI o l'Ingress Controller.
- **Le 2 Demo della Lezione:**
  1. **Demo 1 (Prof. Reali su Docker Desktop + `kubectl`):** unico `deployment.yaml` multi-documento separato da **`---`** (Deployment Nginx + Service); switch dal vivo `LoadBalancer` → `NodePort` (`30007`) → `ExternalName` con `kubectl edit` e `kubectl get all/ingress`.
  2. **Demo 2 (Auto-Scaling HPA su cluster Edge `k3s` a 4 Raspberry Pi 4):** **`k3s`** è una distribuzione K8s leggera per Edge/IoT. L'**Horizontal Pod Autoscaler (HPA)** legge i consumi dal **Metric Server** (campiona ogni 15 s — diverso da **Prometheus** che fa monitoraggio storico completo) con soglia CPU al **30%** di `50m`. Sotto stress test **Apache JMeter** (**30.000 richieste**, **0 errori**), i Pod scalano automaticamente verso l'alto e, finito il picco, tornano giù dopo il **Cooldown** (5 min / 1 min) per evitare oscillazioni.

---

## 4. Schema mentale rapido: "Come organizzo una rete in Kubernetes?"
Se il prof ti chiede *"Come metteresti in piedi e collegheresti un'app multi-tier su Kubernetes?"*, rispondi in **5 passi puliti**:
1. **Cluster & CNI:** inizializzo Master+Worker (`kubeadm`) e installo **Calico** (se voglio BGP veloce + firewall Zero Trust *Default Deny*) oppure **Flannel** (se voglio un overlay VXLAN rapido).
2. **Workload:** metto frontend e API in **Deployment** (stateless) e il database in uno **StatefulSet** collegato a un **PVC/PV** persistente.
3. **Comunicazione interna:** espongo API e database con **`Service` di tipo `ClusterIP`** (invisibili da Internet, raggiungibili internamente via CoreDNS + `kube-proxy`).
4. **Accesso da Internet:** metto davanti un **`Ingress`** (+ **NGINX Ingress Controller**) con certificato TLS in un **`Secret`**, smistando `/web` e `/api` verso i rispettivi `ClusterIP` dietro un unico IP pubblico.
5. **Elasticità & Sicurezza:** aggiungo **HPA + Metric Server** sui Deployment per assorbire i picchi e **NetworkPolicy Calico** così solo il backend possa parlare col database!

---

## 5. Numeri, sigle e possibili domande del professore
- **Componenti critici:** `etcd` (obbligo backup) · `cloud-controller-manager` (assente on-premise) · `pause` container (`PID 1`, tiene vivo il Network Namespace).
- **Porte:** `NodePort` **`30000–32767`** · `nodePort` vs `port` vs `targetPort` · `Secret` in **Base64** · Calico DNS allow: **UDP `53`**.
- **Demo `k3s`:** 4 Raspberry Pi 4 · Metric Server `15 s` · HPA `30%` di `50m` · JMeter **`30.000 req / 0 errori`** · Cooldown.
- ***"Perché un file `Ingress` YAML da solo non funziona?"*** → Perché Kubernetes non installa di default nessun **Ingress Controller** (es. NGINX/Traefik).
- ***"Che differenza c'è tra Flannel e Calico?"*** → Flannel fa solo overlay **VXLAN** (`flanneld`/`TUN`); Calico fa routing **BGP** puro (`BIRD`, usato negli IXP come MIX/Namex) + `Felix` + firewall **Default Deny** con `GlobalNetworkPolicy` (e si integra anche con OpenStack Neutron!).
