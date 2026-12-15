# Metodo di Studio Senza Fogli — Active Recall, 3 Mini-Film Kubernetes e Scala a 5 Gradini Code

> **In una frase — Come studiare i 17 riassunti senza fogli con la stessa efficacia dello scrivere a matita:**  
> Attiva il pulsante **"🗣️ Ripetizione Orale (Copri Testo)"** qui sopra nella Web-App: leggi solo il titolo di una sezione, racconta il discorso ad alta voce seguendo la scaletta **Problema → Soluzione → Come funziona → Limite**, poi clicca sulla sezione per rivelare il testo e correggere solo i dettagli mancanti.

---

## 1. Il Metodo "Senza Fogli" in 4 Passi (Active Recall Orale)

Scrivere a matita funziona perché ti obbliga a **tirare fuori le informazioni dalla testa** invece di rileggerle passivamente. Ecco come ottenere lo stesso identico effetto leggendo e ripetendo sui 17 riassunti:

1. **Guarda solo la cornice (30 secondi):** leggi il riquadro *"In una frase"* e scorri i titoli delle sezioni.
2. **Copri il testo e parla ad alta voce (3–4 minuti):** attiva **"🗣️ Copri Testo"** (o stacca gli occhi dallo schermo) e spiega l'argomento come se lo raccontassi a un collega, seguendo sempre 4 domande fisse:
   - *Qual è il problema?*
   - *Come lo risolve questa tecnologia/modello?*
   - *Quali sono i pezzi interni o i passaggi chiave?*
   - *Qual è il limite, il numero chiave o la trappola d'esame?*
3. **Svela e correggi solo i buchi (1 minuto):** clicca sulla sezione per rivelare il testo, controlla solo ciò che avevi saltato (una sigla, una porta, una formula), poi guarda altrove e **ripeti subito ad alta voce solo quel pezzetto**, agganciandolo alla frase precedente.
4. **Test finale (1 minuto):** vai sull'ultima sezione (*"Numeri, sigle e possibili domande del professore"*), rispondi a voce prima di svelare.

### Ritmo consigliato a 3 giri
- **Giro 1 (comprensione):** 3–4 guide al giorno con i 4 passi sopra.
- **Giro 2 (giorno dopo):** apri solo il titolo della guida del giorno prima, ripeti per 2 minuti a testo coperto, poi fai **10–15 Flashcards** nella Web-App su quel modulo.
- **Giro 3 (ultimi 2 giorni):** solo titoli, domande finali e collegamenti tra moduli (es. VLAN → VXLAN → Neutron → Kubernetes CNI).

---

## 2. Come Memorizzare Kubernetes (Guida 17) — I "3 Mini-Film"

Non imparare una lista piatta di 30 sigle: aggancia tutto a **3 brevi sequenze visive**:

### Film 1 — "Cosa succede quando lanci `kubectl apply`?" (Architettura)
- Tu lanci `kubectl apply -f deployment.yaml` → la richiesta arriva a **`kube-apiserver`** (unico ingresso REST del Master) → salva lo stato desiderato in **`etcd`** (database chiave-valore: **obbligo backup!**).
- **`kube-controller-manager`** legge `etcd` e dice: *"Serve 1 ReplicaSet con 1 Pod"*.
- **`kube-scheduler`** sceglie il Worker Node migliore (CPU, RAM, affinity).
- Sul Worker, **`kubelet`** avvia il container via CRI (`containerd`) dentro il Network Namespace creato dal container invisibile **`pause` (`PID 1`)**; **`kube-proxy`** aggiorna **`iptables`/`netfilter`** per il `Service`.
- *(Nota: **`cloud-controller-manager`** parla coi cloud AWS/Azure/GCP ed è **assente** su cluster locali/on-premise come Docker Desktop o `k3s`.)*

### Film 2 — "Il viaggio di una richiesta HTTP dal browser al container" (Rete No-NAT)
1. **Layer 7 (`Ingress`):** entra da Internet su `https://foo.bar.com/bar` → serve obbligatoriamente un **Ingress Controller** (NGINX / Traefik; non è preinstallato in K8s standard!) che termina TLS usando i certificati in un **`Secret` (Base64)** e smista per host/path.
2. **Layer 4 (`Service`):** dietro l'Ingress ci sono i `Service` (`ClusterIP` interno, `NodePort` **`30000–32767`**, `LoadBalancer`, `ExternalName` CNAME, `Headless` `clusterIP: None` per `StatefulSet`), con le 3 porte **`nodePort → port → targetPort`**.
3. **Tra nodi diversi (`CNI`):** **Flannel** = overlay **VXLAN** semplice (`flanneld`/`TUN`, niente firewall) vs **Calico** = routing L3 nativo **BGP (`BIRD`)** + agente **`Felix`** + firewall **Zero Trust / Default Deny** (`NetworkPolicy`, es. consenti solo DNS **UDP 53** verso `kube-dns`).
4. **Dentro il nodo:** bridge (`cbr0`) → cavo **`veth`** → container **`pause`** → container applicativo (due container nello stesso Pod si parlano su **`localhost`**).

### Film 3 — "L'elastico" (Demo `k3s` / HPA su 4 Raspberry Pi 4)
- **Metric Server** (polling ogni **15 s**, ≠ Prometheus) legge i **millicore (`m`)** dai `kubelet` → l'**HPA** confronta la media con **`resources.requests.cpu`** (nella demo: `50m`, soglia `30%` = **`15m`**, NON 30% della CPU del nodo!).
- Sotto stress test **JMeter** (**30.000 richieste**, **0 errori**) la CPU sale a `147m` → scale-out automatico da **1 → 10 repliche**.
- A fine picco aspetta il **Cooldown** (default **5 min**, **1 min** in demo) per evitare *flapping*, tenendo presente il trade-off tra reattività e overhead nascosto del Control Plane.

---

## 3. Come Memorizzare Teoria delle Code (Guide 15 & 16) — La "Scala a 5 Gradini"

Aggancia ogni formula a una **figura della tua tesina**: così non impari nulla a memoria!

1. **Gradino 1 — Le 2 basi universali:** Notazione di **Kendall** (`A/B/m/L/n`) e **Legge di Little** ($\bar{k} = \lambda \bar{s}$, valida per qualsiasi coda stabile; nella tua tesina verificata con errore $< 0{,}03\%$).
2. **Gradino 2 — Il motore (CTMC → Nascita e Morte):**
   - Esponenziale (senza memoria) → Generatore infinitesimale **$\mathbf{Q}$** (righe a somma 0) → Equilibrio **$\boldsymbol{\pi}\mathbf{Q} = \mathbf{0}$**.
   - Caso speciale **Nascita e Morte** (solo stati adiacenti): una sola regola fisica — **flusso che sale = flusso che scende**:
     $$\lambda_{k-1} p_{k-1} = \mu_k p_k$$
   - Da questa **unica equazione** escono tutti i sistemi del corso cambiando solo $\mu_k$!
3. **Gradino 3 — 1 server (`M/M/1`):** $\mu_k = \mu$ costante → distribuzione geometrica $p_k = (1-\rho)\rho^k$ e $\bar{k} = \frac{\rho}{1-\rho}$, $\bar{s} = \frac{1}{\mu-\lambda}$.
   - *Aggancio alla tesina:* **Figura 1** (asintoto $\rho \to 1^-$ dovuto al *mismatch* aleatorio vs $D/D/1$ piatto anche a $\rho = 1$) e **Figura 2** ($s(t) = \mu(1-\rho)e^{-\mu(1-\rho)t}$ esponenziale pura → **percentili SLA** $s_r = \bar{s}\ln\frac{100}{100-r}$: il 95° percentile è quasi $3\times$ la media!).
4. **Gradino 4 — Più server (cambia solo $\mu_k$!):**
   - **$M/M/\infty$** ($\mu_k = k\mu$, zero coda/zero perdite) → **Poisson** → *Cloud Serverless (AWS Lambda)*.
   - **$M/M/m$** ($m$ server con coda) → **Erlang-C** (probabilità di attesa).
   - **$M/M/m/m$** ($m$ server, ZERO coda = perdita pura) → **Erlang-B** (probabilità di blocco) + **forma ricorsiva** $B_k = \frac{A_0 B_{k-1}}{k + A_0 B_{k-1}}$ (evita overflow di $m!$).
   - *Aggancio alla tesina:* **Figura 4** (**Teorema di Insensibilità $M/G/m/m$**: conta solo la media $1/\mu$, anche con Log-normale!), **Figura 5** (economie di scala DHCP: `500 → 117 IP`, efficienza `19,9% → 84,5%`), **Figura 6 sx** (PABX `28` linee = 7 moduli da 4).
5. **Gradino 5 — La chiusura (`PASTA`):** gli arrivi di Poisson vedono la media temporale (sotto LAA).
   - *Aggancio alla tesina:* **Figura 6 dx** — in $M/M/1$ `49,9%` vs `49,8%`; in $D/D/1$ `50,0%` nel tempo ma **`0,0%`** visto dagli arrivi!
