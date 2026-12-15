# Guida Pratica & Visuale a Kubernetes — Video Animato, Schemi, YAML Commentati e Demo d'Esame

> **In una frase — Come usare questa guida per ricordare Kubernetes senza sforzo:**  
> Prima guarda la **Video-Lezione Animata** (96 secondi, 4 scene con sottotitoli e voce italiana opzionale), poi scorri i **4 schemi visivi** affiancati dai **file YAML reali commentati** della lezione del 19 maggio, e infine attiva **"🗣️ Ripetizione Senza Fogli"** per metterti alla prova sulle 8 domande d'esame.

---

## 1. Video-Lezione Animata Interattiva (4 Scene · 96 secondi)

[VIDEO:video_kubernetes.html]

---

## 2. Architettura del Cluster & Manifesto `deployment.yaml` (Demo 1 — Prof. Reali)

Guarda lo schema qui sotto e segui mentalmente cosa accade quando esegui `kubectl apply -f deployment.yaml`:
- **`kube-apiserver`** riceve lo YAML via REST e lo salva in **`etcd`** (database chiave-valore di tutto il cluster: **obbligo backup!**).
- **`kube-controller-manager`** crea il `ReplicaSet` e il `Pod` richiesto; **`kube-scheduler`** sceglie il Worker Node migliore.
- Sul Worker, **`kubelet`** avvia il container invisibile **`pause` (`PID 1`)** (che crea il Network Namespace e l'IP del Pod) e il container `nginx`, mentre **`kube-proxy`** aggiorna `iptables` per il `Service`.
- *(Ricorda: **`cloud-controller-manager`** esiste solo su AWS/Azure/GCP ed è **assente** su Docker Desktop / `k3s`.)*

![Schema 1 — Architettura Kubernetes: Control Plane (Master), Worker Nodes e Workload Resources](images/k8s/k8s_architecture_control_plane_worker.png)

### Esempio pratico commentato — `deployment.yaml` (Demo 1 Docker Desktop)
Tre oggetti YAML concatenati con `---`: **Deployment** (`nginx:latest`), **Service** (`LoadBalancer`), **Ingress** (`/bar`). Osserva il legame **`labels: { app: proxy }`** ↔ **`selector: { app: proxy }`** e la porta nominata **`http-web-svc`**:

```yaml
apiVersion: apps/v1
kind: Deployment                  # App stateless: gestisce repliche e self-healing
metadata:
  name: nginx
  labels:
    app: proxy
spec:
  # Omettendo `replicas`, Kubernetes crea di default 1 sola replica nel ReplicaSet
  selector:
    matchLabels:
      app: proxy                  # Deve coincidere con template.metadata.labels!
  template:
    metadata:
      labels:
        app: proxy                # Etichetta agganciata sia dal Deployment sia dal Service
    spec:
      containers:
      - name: nginx
        image: nginx:latest
        ports:
        - containerPort: 80       # Porta reale su cui ascolta Nginx nel container
          name: http-web-svc      # Best practice: nome simbolico riusato dal Service!
---
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: LoadBalancer              # Poi variato live: NodePort (30007) e ExternalName
  selector:
    app: proxy                    # Bilancia verso tutti i Pod sani con label app: proxy
  ports:
  - protocol: TCP
    port: 8080                    # Porta logica del Service (http://localhost:8080)
    targetPort: http-web-svc      # Risolve automaticamente alla containerPort 80!
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: nginx-ingress
spec:
  rules:
  - host: foo.bar.com
    http:
      paths:
      - path: /bar
        pathType: Prefix
        backend:
          service:
            name: nginx
            port:
              number: 80          # NON instrada senza un Ingress Controller (es. NGINX/Traefik)!
```

```bash
# Comandi eseguiti dal vivo nella Demo 1:
kubectl apply -f deployment.yaml      # Dichiarativo e idempotente (unchanged / configured)
kubectl get all                       # Mostra Pod, Service, Deployment, ReplicaSet (NON Ingress!)
kubectl get ingress                   # Comando dedicato per vedere l'Ingress
kubectl edit svc nginx-service        # Modifica live da LoadBalancer -> NodePort -> ExternalName
```

---

## 3. Esporre i Servizi: `Ingress` (L7), `Secret` (Base64) e le 3 Porte del `Service` (L4)

Poiché i Pod sono **effimeri** (se muoiono e rinascono cambiano IP), si espongono sempre tramite un **`Service`** (IP stabile + DNS interno in CoreDNS). Per pubblicare tanti servizi su Internet dietro un solo IP pubblico con HTTPS si mette sopra un **`Ingress`** (+ **Ingress Controller** + certificato TLS salvato in un **`Secret` Base64**).

![Schema 2 — Gerarchia dei Service L4, Ingress L7, Secret TLS e Disambiguazione delle 3 Porte YAML](images/k8s/k8s_services_ingress_secret_flow.png)

### Esempio pratico commentato — Le 3 Porte YAML (`service_nodeport_esempio.yaml`)
Impara a colpo d'occhio la catena **`nodePort (30007)` → `port (8080)` → `targetPort (http-web-svc = 80)`**:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: NodePort                  # Costruisce NodePort sopra un ClusterIP automatico
  selector:
    app: proxy
  ports:
  - protocol: TCP
    nodePort: 30007               # 1) Porta esterna su TUTTI i nodi (range OBBLIGATORIO 30000-32767)
    port: 8080                    # 2) Porta interna del Service (ClusterIP)
    targetPort: http-web-svc      # 3) Porta reale del container nel Pod (80)
```

---

## 4. Rete No-NAT a 4 Livelli, CNI (Flannel vs Calico), Policy Zero Trust e Volumi

Kubernetes impone il modello **IP-per-Pod senza NAT** organizzato su 4 livelli:
1. **Stesso Pod:** via `localhost` (condividono il Network Namespace tenuto in vita dal container **`pause`**).
2. **Stesso Worker:** ogni Pod ha una **`veth` pair** collegata al bridge software (`cbr0`/`docker0`).
3. **Nodi diversi (CNI):** **Flannel** (overlay **VXLAN** semplice, `flanneld` + `TUN`, nessuna NetworkPolicy) vs **Calico** (routing L3 puro **BGP** con router **`BIRD`** + agente **`Felix`** + firewall **Default Deny** Zero Trust, integrabile anche con **OpenStack Neutron**!).
4. **Pod-to-Service:** `CoreDNS` → `ClusterIP` → `kube-proxy` (`iptables`).

![Schema 3 — Networking Kubernetes No-NAT a 4 Livelli, Confronto CNI Flannel vs Calico, Volumi PV/PVC e kubeadm](images/k8s/k8s_networking_cni_flannel_calico.png)

### Esempio pratico commentato — Firewall Zero Trust con Calico (`calico_networkpolicy_esempio.yaml`)
Prima chiudi tutto (`podSelector: {}` senza regole = **Default Deny**), poi apri solo HTTP `:80` in ingresso e DNS **UDP `:53`** verso `kube-dns`:

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: default
spec:
  podSelector: {}                 # Selettore vuoto = TUTTI i Pod del namespace
  policyTypes: [Ingress, Egress]  # Nega tutto in entrata e uscita di default!
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns-and-proxy
  namespace: default
spec:
  podSelector:
    matchLabels:
      app: proxy                  # Eccezioni valide solo per i Pod app: proxy
  policyTypes: [Ingress, Egress]
  ingress:
  - ports:
    - protocol: TCP
      port: 80                    # Consenti solo HTTP :80 in ingresso
  egress:
  - to:
    - namespaceSelector:
        matchLabels:
          kubernetes.io/metadata.name: kube-system
      podSelector:
        matchLabels:
          k8s-app: kube-dns
    ports:
    - protocol: UDP
      port: 53                    # Consenti solo query DNS UDP 53 (esempio del Prof!)
```

---

## 5. Auto-Scaling HPA su Edge `k3s` (4 Raspberry Pi 4) + Stress Test JMeter (Demo 2)

Nella Demo 2 (**Priscilla Benedetti**), un mini-cluster fisico di **4 Raspberry Pi 4** con **`k3s`** (Kubernetes leggero per Edge/IoT: nomenclatura `server`/`agent` e **Traefik** preinstallato) viene stressato con **Apache JMeter** (**30 thread × 1.000 richieste = 30.000 richieste HTTP, 0 errori**):

![Schema 4 — Demo Live Docker Desktop e Auto-Scaling HPA su Cluster Edge k3s con Metric Server e Apache JMeter](images/k8s/k8s_hpa_k3s_autoscaling_lab.png)

### Esempio pratico commentato — `hpa_hello_go_esempio.yaml` (Millicore, Soglia 30% e Cooldown)
**Regola trappola d'esame:** `--cpu-percent=30` **NON** è il 30% della CPU del Raspberry Pi, ma il **30% di `resources.requests.cpu` (`50m`) = `15m`**! Quando la CPU del Pod sale a **`147m`**, l'HPA calcola $\lceil 1 \times 147 / 15 \rceil = 10$ repliche!

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hello-go
  namespace: openfaas-fn          # Namespace dedicato: serve sempre `-n openfaas-fn` nei comandi!
spec:
  replicas: 1                     # A riposo consumava solo 3m di CPU
  selector:
    matchLabels: { faas_function: hello-go }
  template:
    metadata:
      labels: { faas_function: hello-go }
    spec:
      containers:
      - name: hello-go
        image: ghcr.io/openfaas/classic-watchdog:latest
        resources:
          requests:
            cpu: 50m              # BASE DI CALCOLO HPA! 1000m = 1 core; 30% di 50m = 15m
            memory: 64Mi
          limits:
            cpu: 200m
            memory: 128Mi
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: hello-go
  namespace: openfaas-fn
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: hello-go
  minReplicas: 1
  maxReplicas: 10
  metrics:
  - type: Resource                # Letta dal Metric Server ogni 15s (NON Prometheus di default!)
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 30    # Scatta sopra 15m per Pod -> scala 1 -> 10 repliche!
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 60  # Cooldown: 300s (5 min) default, 60s in demo anti-flapping
```

```bash
# Comandi CLI usati nella Demo 2 su k3s:
kubectl get nodes -o wide
kubectl autoscale deployment hello-go -n openfaas-fn --cpu-percent=30 --min=1 --max=10
kubectl get hpa -n openfaas-fn
kubectl top pods -n openfaas-fn       # Legge i millicore live dal Metric Server
```

---

## 6. Mini-Simulazione Orale: 8 Domande Secche del Prof (con Risposta Pronta)

1. **Perché esiste il `Service` se ogni Pod ha già un proprio IP?**  
   *Perché i Pod sono effimeri (se muoiono cambiano IP). Il `Service` fornisce un VIP stabile (`ClusterIP`) + record CoreDNS e bilancia via `kube-proxy` (`iptables`) verso i Pod che matchano le `label`.*
2. **A cosa serve il container `pause` dentro ogni Pod?**  
   *Container invisibile (`PID 1`) che crea e tiene in vita il Linux Network Namespace e l'IP del Pod anche se il container applicativo crasha e riparte.*
3. **Perché un file `Ingress` YAML da solo non instrada traffico?**  
   *Perché in Kubernetes standard non c'è nessun **Ingress Controller** preinstallato: occorre installarne uno (es. NGINX o HAProxy; `k3s` include già Traefik).*
4. **Che differenza c'è tra `kubectl get all` e `kubectl get ingress`?**  
   *`kubectl get all` elenca Pod, Service, Deployment e ReplicaSet ma **omette** gli `Ingress`, che vanno ispezionati con `kubectl get ingress`.*
5. **Che differenza c'è tra Flannel e Calico?**  
   *Flannel fa solo overlay L3 **VXLAN** (`flanneld`/`TUN`) senza firewall; Calico fa routing L3 **BGP (`BIRD`)** + `Felix` + firewall **Default Deny** (`NetworkPolicy`/`GlobalNetworkPolicy`) e si integra anche con OpenStack Neutron.*
6. **A cosa fa riferimento `--cpu-percent=30` nell'HPA?**  
   *Al campo **`resources.requests.cpu`** del Pod (`50m` → soglia `15m`), letto ogni 15 s dal **Metric Server** (non alla CPU fisica totale del nodo e non via Prometheus di default).*
7. **A cosa serve il Cooldown dell'HPA e qual è il trade-off nel ridurlo troppo?**  
   *Evita il *flapping* (default 5 min, 1 min in demo); ridurlo troppo aumenta l'overhead nascosto di CPU/RAM del Control Plane non visibile nelle metriche dei Pod.*
8. **Che differenza c'è tra `kubeadm` e `k3s`, e tra Volume regolare e `PV/PVC`?**  
   *`kubeadm` inizializza un K8s standard (`init`/`join`, senza CNI/Ingress); `k3s` è leggero per Edge/IoT (`server`/`agent` + Traefik). I volumi regolari muoiono col Pod; i **`PV/PVC`** sopravvivono al Pod e **si possono espandere ma NON ridurre**.*
