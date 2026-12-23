# Riassunto Modulo 7: Cloud Computing, OpenStack Completo e Kubernetes (CNI & HPA k3s)

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 15–18, 23 (12–28 apr, 19 mag) · **Modulo 7 · Cloud, OS & K8s**
> **Panoramica**: Modelli NIST, Serverless, AWS/Azure, Edge/Fog/MEC; OpenStack completo (AMQP/RabbitMQ, Lab Horizon/CLI CirrOS, Keystone UUID→PKI→Fernet→JWS, Glance, Nova Scheduler, Neutron ML2/Floating IP, Cinder/Swift CAP AP, Ceilometer/Gnocchi/Aodh, Heat Auto-Scaling); Kubernetes (Control Plane/Worker, Services/Ingress/Secret, Networking 4 livelli, Flannel vs Calico, PV/PVC, HPA su k3s/JMeter).

---

## 1. Modelli di Servizio, Deployment & Serverless

### Data Center Hyper-Scale & Multi-Tenancy
- 6 Caratteristiche NIST + Measured Service (vettore multidim.)
- Pro: costi sub-lineari, Disaster Recovery, sicurezza fisica
- Contro: app monolitiche single-thread, uso costante, privacy

### Modelli di Servizio & SaaS Maturity (1-4)
- IaaS (EC2, OpenStack) | PaaS (Azure, App Engine) | SaaS (Teams, O365)
- SaaS L1-L4: da Single-Tenant a Scalable Multi-Tenant (K8s)
- Consolidamento server per efficienza energetica/raffreddamento

### Deployment, Serverless & Open Source IaaS
- Public | Private | Community | Hybrid (Cloud Bursting)
- Serverless (Lambda) + Micro-VM (~20 ms, no shell, limite real-time)
- OpenStack (Apache v2, Python) vs CloudStack, Eucalyptus (GPL), OpenNebula

## 2. Sicurezza Cloud, AWS/Azure & Edge Continuum

### Rischi Cloud, Shared Responsibility & Zero Trust
- Spectre/Meltdown, Snapshot Sprawl (risurrezione virus), CVE
- Liability: Dati e Credenziali SEMPRE responsabilità del Cliente
- Zero Trust (3 principi) + IdP (Keystone, Token, SSO, eduroam) + GDPR

### Servizi Industriali: Amazon AWS & Microsoft Azure
- EC2 (AMI, Auto-Scaling, Regions & Availability Zones), RDS
- 3 Storage: Instance Store (effimero) | EBS (Block) | S3 (Object REST)
- 3-Tier Security Groups (Web :443 -> App -> DB) + Azure PaaS

### Continuum Edge, Fog, MEC & Cloudlet
- Trade-off: Bassa Latenza & Data Locality vs Risorse Limitate
- Gerarchia: Fog (FCN) > Edge/MEC (5G RAN) & Cloudlet (WLAN 1-hop)
- Ricerca: Serverless sull'Edge + Kubernetes guidato da AI/RL

## 3. OpenStack Completo: Core Services, Telemetria & Orchestrazione Heat

### Architettura Modulare & Keystone (IdP)
- Controller (DB metadati, RabbitMQ AMQP, NTP) + Compute (KVM)
- Overcommit: CPU 16:1 | RAM raccomandata 1:1; Flavor & Keypair
- Keystone 6 servizi: Identity, Resource, Assignment, Catalog (3 EP), Policy (RBAC)
- Token: UUID -> PKI/PKIZ (>1600B) -> Fernet (<250B, MessagePack, AES, Memcached) -> JWS

### Glance (Immagini) & Nova (Compute)
- Glance: Domain Controller, DBAL, QCOW2/Raw/AMI, stato ACTIVE, 4 visibilità
- Nova: API, Placement (condiviso Zun), Conductor (scudo DB AMQP), Cells ad albero
- Nova Scheduler: Filtering (Compute/AZ/Core/RAM/Disk) -> Weighting (RAM default)

### Neutron (ML2), Cinder & Swift
- Neutron ML2: Type Drivers (VXLAN/VLAN/GRE) + Mechanism (OVS, ODL/Ryu, Calico)
- CRUD (Network->Subnet->Port); Provider (L2 passthrough) vs Self-Service + Floating IP
- Storage: Effimero | Cinder (Block, EBS) | Swift (Object, S3, CAP AP, Ring, 3 repliche)

### Telemetria (Ceilometer -> Gnocchi -> Aodh)
- Ceilometer: Compute Agent, Central Agent, Notification Agent (Collector deprecato), AMQP
- Gnocchi: Time-Series DB con pre-aggregazione prima dello storage (query rapidissime)
- Aodh: API, Evaluator, Listener, Notifier; stati ok/alarm/insufficient data; sliding window

### Orchestrazione Heat (HOT) & Lab Auto-Scaling
- HOT YAML: heat_template_version & resources obbligatorie; get_param/get_resource/get_attr
- Nested Stack 3 file: env.yaml + basic-server-template.yaml + autoscaling-template.yaml
- Isteresi CPU (gt 60% / lt 15%) + Cooldown 180s + min=1/max=3 + Keystone Trust (trust+http:)

### Lab Live Horizon/CLI & Keystone Parte 1 (21 Aprile)
- VirtualBox Dual-NIC (Management 10.0.0.0/24 NAT + Provider Bridged L2) + QEMU
- Horizon + CLI (source admin-openrc): CirrOS m1.nano (64MB), volume=No, IP .107/.108
- Keystone Parte 1: Namespace Domini/Progetti, Regioni/AZ/Host Aggregates, UUID vs PKI

## 4. Kubernetes Completo: Architettura, Services/Ingress, CNI & Auto-Scaling HPA

### Control Plane, Worker, Workload, Services & Ingress
- Master: kube-apiserver, etcd (backup!), kube-scheduler, controller-manager, cloud-ctrl
- Worker: kubelet, kube-proxy (iptables/netfilter), CRI (containerd/Docker/CRI-O), CoreDNS
- Workload: Pod (effimero), Deployment/ReplicaSet, StatefulSet, DaemonSet, Job/CronJob
- Services L4: ClusterIP | NodePort (30000-32767) | LoadBalancer | ExternalName | Headless
- Ingress L7 (richiede NGINX/Traefik Controller) + Secret Base64 (TLS/credenziali)

### Networking No-NAT (4 Livelli), CNI (Flannel/Calico), Volumi & kubeadm
- 3 Regole no-NAT; Pause container (PID 1) + Linux Net Namespace + veth pair + bridge
- Flannel (L3, flanneld, etcd, VXLAN, TUN) vs Calico (BGP/BIRD [MIX/Namex], Felix, confd, Default Deny)
- Storage: Volumi effimeri vs PersistentVolume/PVC (espandibili ma non riducibili)
- Bootstrapping: kubeadm init/join (+ Vagrant/Heat), Docker Desktop, Minikube

### Laboratorio Live: Docker Desktop (kubectl) & Auto-Scaling HPA su k3s
- Demo 1: deployment.yaml (---), porta simbolica http-web-svc, LoadBalancer/NodePort 30007
- Demo 2: k3s Edge (4 Raspberry Pi 4, Traefik) + Metric Server (15s) + HPA (30% su 50m)
- Stress Test Apache JMeter: 30 thread x 1000 = 30k reqs (ramp-up 30s) -> 1..10 Pod, 0 errori
- Cooldown (5 min default / 1 min demo), overhead Control Plane, confronto Prometheus

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Caratteristiche & Economia Cloud** | Data Center multi-tenant, costi sub-lineari e limiti economici. | 6 proprietà NIST; *Measured Service* multidimensionale; noleggio vs acquisto. | Cloud Computing Fondamenti |
| **Modelli IaaS, PaaS, SaaS & Maturity** | Ripartizione dei layer Cliente/Provider ed evoluzione scalabilità. | SaaS Maturity Levels 1–4; consolidamento energetico server; OpenStack nativo IaaS. | Cloud Computing Fondamenti |
| **Deployment, Serverless & Open Source** | Public/Private/Community/Hybrid, Micro-VM e middleware IaaS. | *Cloud Bursting*; Amazon Lambda (~20 ms); OpenStack (Apache v2) vs Eucalyptus (GPL v3). | Cloud Computing Fondamenti |
| **Sicurezza Cloud, Zero Trust & IdP** | Responsabilità condivisa, rischi VM/snapshot e identità federata. | Spectre/Meltdown, Snapshot virus, OWASP, backup *air-gapped*, Keystone/Token, eduroam, GDPR. | Sicurezza Cloud, AWS/Azure & Edge |
| **Amazon AWS & Microsoft Azure** | Architetture cloud reali: compute elastico, 3 storage e firewall SG. | EC2/AMI/AZ; **Instance Store vs EBS vs S3**; 3-Tier Security Groups; Azure PaaS/BLOB. | Sicurezza Cloud, AWS/Azure & Edge |
| **Edge, Fog, MEC & Cloudlet** | Elaborazione periferica a bassa latenza e Data Locality. | **Fog > Edge (MEC su 5G RAN)** + Cloudlet WLAN; Serverless Edge + K8s/RL. | Sicurezza Cloud, AWS/Azure & Edge |
| **OpenStack Nodi, AMQP & Reti (Parte 1)** | Modularità IaaS, broker asincrono e 3 piani di rete. | REST esterno vs **AMQP/RabbitMQ** (*loosely coupled*); Controller/Compute (**QEMU** in lab)/Block/Object; **Management/Provider/Self-Service VXLAN**. | OpenStack Nodi, AMQP & Reti |
| **Lab OpenStack Horizon/CLI & Keystone Pt. 1** | Avvio live CirrOS `m1.nano`, `openrc`, gerarchia e UUID/PKI. | `/etc/hosts` (`.11`/`.31`), `source admin-openrc`, volume=`No` (effimero), Domini/Regioni/AZ/Host Aggregates, limiti **UUID** vs **PKI (~1.700B)**. | Lab Horizon/CLI & Keystone Parte 1 |
| **OpenStack Architettura & Keystone** | Nodi Controller/Compute, AMQP RabbitMQ e Token Keystone. | 6 sotto-servizi Keystone; `UUID` $\to$ `PKI/PKIZ` $\to$ **`Fernet`** (`<250B`, MessagePack, AES, Key Rotation) $\to$ `JWS`. | OpenStack Architettura & Keystone |
| **Glance & Nova (Scheduler/Cells)** | Immagini VM e orchestrazione Compute scalabile. | Glance DBAL/`active`/4 visibilità; Nova Placement, Conductor, Cells, Filtering $\to$ Weighting (`ram_weight`). | Glance & Nova |
| **Neutron (ML2/Floating IP) & Storage** | Reti virtuali VXLAN, NAT trasparente e Block/Object Storage. | ML2 (OVS, ODL/Ryu, **Calico**); Provider vs Self-Service + **Floating IP**; **Cinder** vs **Swift** (CAP AP, Ring). | Neutron, Cinder & Swift |
| **Telemetria (Ceilometer, Gnocchi, Aodh)** | Raccolta distribuita metriche, TSDB pre-aggregato e allarmi. | Compute/Central/Notification Agent (AMQP); **Gnocchi pre-aggregazione**; Aodh (`ok`/`alarm`/`insufficient data`, *sliding window*). | Telemetria & Heat (HOT) |
| **Orchestrazione Heat & Template HOT** | *Infrastructure as Code* YAML su OpenStack vs Terraform/K8s. | `heat_template_version`, `resources`, `parameters` (`default`, `hidden`, `constraints`), `outputs`, `get_param`/`get_resource`/`get_attr`. | Telemetria & Heat (HOT) |
| **Lab Auto-Scaling (Nested Stack & Isteresi)** | Scaling elastico 1..3 VM CirrOS con doppia soglia CPU e CLI live. | 3 file (`env.yaml`, `basic-server-template.yaml`, `autoscaling-template.yaml`); isteresi `>60%`/`<15%`, `cooldown=180s`, `trust+http:`, `yes > /dev/null`. | Lab Auto-Scaling con Heat |
| **Kubernetes Architettura, Workload, Services & Ingress** | Control Plane/Worker, Pod/Deployment/StatefulSet, Service L4, Ingress L7 & Secret. | `kube-apiserver`, `etcd`, `kube-scheduler`, `kubelet`, `kube-proxy`, CRI; **ClusterIP/NodePort (`30000–32767`)/LoadBalancer/ExternalName/Headless**; `nodePort`/`port`/`targetPort`; **Ingress Controller** (NGINX) + **Secret Base64**. | K8s Architettura, Services & Ingress |
| **Kubernetes Networking, CNI (Flannel/Calico), Volumi & `kubeadm`** | Modello no-NAT a 4 livelli, plugin CNI, storage durevole e bootstrap cluster. | Linux Net Namespace, **Pause container**, `veth` pair + bridge (`docker0`/`cbr0`); **Flannel** (VXLAN/TUN) vs **Calico** (**BGP/BIRD** [MIX/Namex], **Felix**, `confd`, **Default Deny**); **PV/PVC** (espandibili, non riducibili); `kubeadm init/join`. | K8s Networking, CNI & Volumi |
| **Laboratorio K8s: Docker Desktop & Auto-Scaling HPA su `k3s`** | Demo `kubectl` single-node e HPA live su 4 Raspberry Pi 4 con Apache JMeter. | `deployment.yaml` (`---`), porta simbolica `http-web-svc`, `NodePort 30007`; **`k3s`** (`server`/`agent`, Traefik), **Metric Server** (15 s), **HPA** (`30%` su **`50m`** millicore, `min=1..max=10`), **JMeter** 30.000 reqs / 0 errori, **Cooldown** (5 min / 1 min), Prometheus. | Lab K8s Docker Desktop & HPA `k3s` |
