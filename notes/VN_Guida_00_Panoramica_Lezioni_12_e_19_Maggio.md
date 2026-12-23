# Panoramica Discorsiva — Lezioni del 12 e 19 Maggio

> **Corso:** Virtual Networks and Cloud Computing (Prof. Gianluca Reali — UniPG)  
> **Scopo di questa nota:** capire subito il filo logico delle ultime due lezioni del corso (Teoria delle Code multi-servente + Kubernetes) prima di consolidare gli appunti e preparare l'esposizione orale.

---

# 1. Lezione del 12 maggio — Teoria delle Code (Parte Finale)

### Il filo conduttore della lezione
Nella lezione precedente (10 maggio) era stato costruito il modello base **$M/M/1$** (1 solo server, coda infinita), fermandosi alla densità del tempo di attesa $w(t)$.  
Il **12 maggio** il professore fa due cose:
1. **Chiude $M/M/1$** spiegando come si usa davvero per stipulare contratti di qualità (**SLA**).
2. **Passa dai casi base ai sistemi reali multi-servente** (Cloud Serverless, Call Center, DHCP, centralini telefonici), dimostrando perché **accorpare le risorse crea enormi economie di scala**.

---

### Parte A — Completamento di $M/M/1$: perché la media non basta (Percentili e $s(t)$)
- **Il problema pratico:** se vendi un servizio cloud o di rete, dire al cliente *"in media aspetti 2 secondi"* non basta (potrebbe aspettare 0 s metà delle volte e 20 s l'altra metà). Nei contratti (**SLA**) si fissano gli **$r$-esimi percentili** (es. *"il 95% delle richieste viene servito entro $t$ secondi"*).
- Per calcolarli servono le **funzioni di distribuzione cumulate**:
  - **Attesa in coda:** $F_w(t) = 1 - \rho e^{-\mu(1-\rho)t}$ (ha un salto iniziale $1-\rho$ in $t=0$ perché puoi trovare il server libero e aspettare 0).
  - **Tempo totale nel sistema:** $s(t) = \mu(1-\rho)e^{-\mu(1-\rho)t}$. È una **pura esponenziale senza impulso nell'origine**, perché anche se non fai coda devi comunque attendere il tempo di servizio! Da qui si ricava l'$r$-esimo percentile:
    $$s_r = \bar{T}\ln\!\left(\frac{100}{100-r}\right)$$
- **Curva $T(\rho)$:** al crescere di $\rho \to 1$, il tempo medio di permanenza esplode verso l'infinito (asintoto verticale).

---

### Parte B — I 3 Sistemi Multi-Servente ($M/M/\infty$, $M/M/m$, $M/M/m/m$)
Si applica la **formula generale di Nascita e Morte** (del 10 maggio) cambiando semplicemente come scala il tasso di servizio $\mu_k$ al crescere degli utenti $k$:

1. **$M/M/\infty$ (Infiniti serventi — niente coda, niente perdite)**
   - Ogni richiesta che arriva trova immediatamente un servente dedicato ($\mu_k = k\mu$).
   - **Risultato:** gli utenti nel sistema seguono una **distribuzione di Poisson** $p_k = \frac{(\lambda/\mu)^k}{k!}e^{-\lambda/\mu}$ con media $\bar{k} = \lambda/\mu$; il sistema è **sempre stabile**.
   - **Applicazione nel corso:** modella il **Cloud Serverless (es. Amazon Lambda)**, dove il provider istanzia automaticamente micro-VM/funzioni su richiesta come se avesse infiniti serventi.

2. **$M/M/m$ ($m$ serventi, coda infinita → Formula di Erlang-C)**
   - Per $k \le m$ lavorano $k$ serventi ($\mu_k = k\mu$); per $k > m$ lavorano tutti gli $m$ serventi ($\mu_k = m\mu$) e gli altri attendono in coda. Condizione di stabilità: $\rho = \frac{\lambda}{m\mu} < 1$.
   - **Formula di Erlang-C $C(m, \lambda/\mu)$:** calcola la **probabilità che una richiesta debba attendere in coda** (modello classico di call center e centralini ad attesa).

3. **$M/M/m/m$ ($m$ serventi, ZERO coda = perdita pura → Formula di Erlang-B)**
   - Se tutti gli $m$ serventi sono occupati, la richiesta viene **rifiutata** (es. telefono occupato, pool IP DHCP esaurito). Avendo un numero finito di stati ($0 \dots m$), il sistema è **sempre stabile** anche se il traffico offerto $A_0 = \lambda/\mu$ supera $m$.
   - **Formula di Erlang-B $E_{1,m}(A_0)$:** fornisce la **probabilità di blocco/rifiuto $B$**.
   - **Formula ricorsiva:** calcolare direttamente $m!$ e $A_0^m$ manda in overflow i calcolatori per $m$ grandi; con la ricorsione (partendo da $B_0 = 1$ fino a $B_m$) il calcolo è rapido e numericamente stabile.
   - **Teorema di Insensibilità ($M/G/m/m$):** la Formula di Erlang-B vale **identica** anche se il tempo di servizio **non è esponenziale** (qualsiasi distribuzione $G$ — deterministica, uniforme, ecc.): conta **solo il valor medio $1/\mu$**.

---

### Parte C — Economie di Scala: i 3 casi studio del Professore
L'efficienza di utilizzo dei serventi è $\eta = \frac{A_0(1-B)}{m}$. Accorpare le risorse in un unico pool grande aumenta drasticamente $\eta$:
- **Esempio 1 — Server DHCP (100 Erlang totali, obiettivo $B \le 1\%$):**
  - **100 sottoreti separate** da 1 Erlang ciascuna → servono 5 IP per subnet = **500 IP totali** ($\eta = 19{,}9\%$).
  - **1 sola LAN centralizzata** da 100 Erlang → bastano **117 IP totali** ($\eta = 84{,}6\%$).
- **Analogia Stazione Termini:** una singola fila/pool condiviso verso tutti gli sportelli spreca molta meno capacità rispetto a tante code piccole e isolate.
- **Esempi 2–3 — Centralino PABX/RTN:**
  - Con traffico $16\text{ Erl}$ e $B \le 1\%$ servono 25 linee → poiché i moduli hardware vanno **a multipli di 4**, si acquistano **28 linee**.
  - Frequenza massima sostenibile: $\lambda_{\max} = 373\text{ chiamate/ora}$.
  - Analisi di degrado: se il traffico cresce improvvisamente a $A_s^* = 20{,}42\text{ Erl}$, la probabilità di blocco sale a $B = 2{,}77\%$.

---

### Parte D — Reti di Code e Teorema PASTA
- **Reti di Code:** sistemi complessi come i microservizi di **OpenStack** o catene di **VNF** sono composti da più code collegate; l'analisi esatta richiede attenzione perché all'uscita di una coda il traffico può perdere la proprietà di Poisson (salvo ipotesi tipo Jackson).
- **Teorema PASTA (*Poisson Arrivals See Time Averages*):** un arrivo di Poisson osserva esattamente le stesse probabilità di stato medie temporali di un osservatore esterno casuale (sotto l'ipotesi **LAA — *Lack of Anticipation Assumption***).
  - **Controesempio $D/D/1$:** arrivi deterministici ogni 2 s e servizio di 1 s → media temporale di occupazione = **50%**, ma ogni utente che arriva trova **sempre il servente libero (0%)**. Senza arrivi Poissoniani, PASTA non vale.

---

# 2. Lezione del 19 maggio — Kubernetes (Lezione Conclusiva)

### Il filo conduttore della lezione
Dopo **Docker** (container su singolo host) e **OpenStack + Heat** (orchestrazione di VM), **Kubernetes (K8s)** è lo standard industriale (CNCF) per **orchestrare container su cluster di tanti nodi** con approccio **dichiarativo**: descrivi in YAML lo *stato desiderato* (es. 3 repliche di Nginx) e il cluster lavora in continuo per mantenerlo tale (self-healing e auto-scaling).

---

### Parte A — Architettura del Cluster e Oggetti Workload
1. **Control Plane (Master — il cervello):**
   - **`kube-apiserver`**: unica interfaccia REST centrale (parla con `kubectl`, dashboard e nodi).
   - **`etcd`**: database chiave-valore distribuito che conserva l'intero stato del cluster (il componente più critico da salvare con backup!).
   - **`kube-scheduler`**: sceglie su quale Worker Node piazzare ogni nuovo Pod.
   - **`kube-controller-manager`**: esegue i loop di controllo per mantenere lo stato desiderato.
   - **`cloud-controller-manager`**: integra Kubernetes con le API dei cloud provider esterni.

2. **Worker Nodes (dove girano i container):**
   - **`kubelet`**: agente che dialoga con il Master e gestisce i Pod locali.
   - **`kube-proxy`**: gestisce le regole di rete (`iptables`/`netfilter`) per i Service.
   - **Container Runtime (CRI)**: es. containerd / Docker.

3. **Workload Resources:**
   - **Pod**: unità minima schedulabile (1 o più container che condividono IP e rete). È **effimero**: se si guasta viene eliminato e sostituito con un nuovo Pod e nuovo IP.
   - **Deployment / ReplicaSet**: gestisce copie identiche (*stateless*), rolling update e self-healing.
   - **StatefulSet**: per app con stato (es. DB) con identità di rete e volumi stabili.
   - **DaemonSet**: garantisce 1 copia del Pod su ogni nodo del cluster (es. log, monitoraggio, CNI).
   - **Job / CronJob**: esecuzioni una-tantum o schedulate.

---

### Parte B — Esporre le Applicazioni: Services (L4), Ingress (L7) e Secret
Poiché gli IP dei Pod cambiano continuamente, si espongono tramite **Service** (IP stabile + load balancing basato su *label*):
- **5 tipi di Service:**
  1. **`ClusterIP`** (default): visibile solo dentro il cluster.
  2. **`NodePort`**: apre una porta statica (range **`30000–32767`**) su tutti i nodi.
  3. **`LoadBalancer`**: crea un bilanciatore esterno tramite il cloud provider.
  4. **`ExternalName`**: alias DNS (CNAME) verso un servizio esterno.
  5. **`Headless`** (`clusterIP: None`): restituisce via DNS gli IP dei singoli Pod (usato con StatefulSet).
- **Le 3 porte YAML di un Service:** `nodePort` (porta esterna sul nodo `30000–32767`), `port` (porta interna del Service), `targetPort` (porta su cui ascolta il container nel Pod).
- **Ingress (Layer 7 HTTP/HTTPS):** singolo punto di ingresso che smista il traffico per host/percorso URL tramite un **Ingress Controller** (es. NGINX) e gestisce TLS/credenziali memorizzate nei **Secret** (codificati in **Base64**).

---

### Parte C — Networking Kubernetes (No-NAT), CNI (Flannel vs Calico), Volumi & `kubeadm`
- **3 Regole del Networking Kubernetes (No-NAT):** tutti i Pod comunicano tra loro senza NAT; tutti i nodi comunicano con tutti i Pod senza NAT; l'IP che un Pod vede di sé stesso coincide con quello visto dagli altri.
- **Sotto il cofano:** ogni Pod ha un container invisibile **`pause`** che crea il Linux Network Namespace e mantiene l'IP del Pod, collegato al nodo via **`veth` pair** e bridge (`cbr0`/`docker0`).
- **Confronto Plugin CNI:**
  - **Flannel**: semplice overlay **VXLAN** tra i nodi (solo connettività base, no NetworkPolicy).
  - **Calico**: routing L3 nativo con **BGP (BIRD)** + **Felix/confd** + **NetworkPolicy / GlobalNetworkPolicy** con approccio **Default Deny** (Zero Trust tra Pod).
- **Storage:** volumi normali legati al ciclo di vita del Pod vs **PersistentVolume (PV)** (risorsa predisposta dall'admin) e **PersistentVolumeClaim (PVC)** (richiesta del Pod per dati persistenti).
- **`kubeadm`:** bootstrapping ufficiale del cluster (`kubeadm init` sul Master, `kubeadm join` sui Worker; spesso automatizzato in lab con Vagrant).

---

### Parte D — Le Due Demo dal Vivo
1. **Demo 1 (Prof. Reali — Docker Desktop + `kubectl`):**
   - File `deployment.yaml` multi-documento separato da `---` (Deployment Nginx + Service nello stesso file).
   - Modifiche live da `LoadBalancer` → `NodePort` (`30007`) → `ExternalName` tramite `kubectl edit` e verifica con `kubectl get all` / `kubectl get ingress`.
2. **Demo 2 (Priscilla Benedetti — Auto-Scaling HPA su Edge `k3s`):**
   - Mini-cluster fisico di **4 Raspberry Pi 4** con **`k3s`** (Kubernetes leggero per Edge/IoT).
   - **Horizontal Pod Autoscaler (HPA)** guidato dal **Metric Server** (campionamento ogni 15 s, distinto da **Prometheus** usato per storico/grafici completi), soglia CPU al **30%** di `50m`.
   - Stress test **Apache JMeter**: **30.000 richieste**, **0 errori** → scale-up automatico sotto carico e scale-down ordinato dopo la finestra di **Cooldown** (5 min / 1 min) per evitare oscillazioni.
