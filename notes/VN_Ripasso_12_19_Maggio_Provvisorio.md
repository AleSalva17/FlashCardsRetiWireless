# Ripasso Provvisorio — Note 12 Maggio (Erlang-B/C, PASTA) & 19 Maggio (Kubernetes)

> **Sezione**: 12 & 19 Maggio · In Attesa Revisione · **Riferimento**: Lezioni 22–23 (Invariate in attesa dei tuoi appunti)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. 12 Maggio — Code Multi-Servente (M/M/∞, Erlang-C, Erlang-B, PASTA)

**Parole chiave:** `M/M/1 s(t) = (μ-λ)e^(-(μ-λ)t)` · `M/M/∞ (Serverless)` · `M/M/m (Erlang-C)` · `M/M/m/m (Erlang-B Ricorsiva)` · `Insensibilità M/G/m/m` · `Economie di Scala (PABX/DHCP)` · `PASTA & LAA` · `Reti di Code / Jackson`

**Traccia per ripetere il discorso:**
- **$M/M/\infty$:** infiniti serventi → distribuzione **Poissoniana** $p_k = \frac{A^k}{k!}e^{-A}$, modella il **Serverless**.
- **$M/M/m$ (Erlang-C):** $m$ serventi, coda infinita → probabilità di ritardo.
- **$M/M/m/m$ (Erlang-B):** $m$ serventi, perdita pura ($L=0$) → formula diretta e ricorsiva; **Teorema di Insensibilità ($M/G/m/m$)** (dipende solo dalla media $1/\mu$, non dalla forma della distribuzione!) + **Economie di Scala** centralizzando le linee (es. PABX/DHCP).
- **PASTA:** *Poisson Arrivals See Time Averages* (richiede LAA; fallisce in $D/D/1$ e popolazioni finite).

> **Spunto d'esame:** Questa scheda è provvisoria: la aggiorneremo al 100% non appena completerai i tuoi appunti del 12 e 19 maggio!

## 2. 19 Maggio — Kubernetes & Lab HPA k3s

**Parole chiave:** `Control Plane (API, etcd, Scheduler, CM)` · `Worker (kubelet, kube-proxy, CRI)` · `Pod (pause container)` · `Deployment / DaemonSet / StatefulSet` · `Services (ClusterIP/NodePort/LB) & Ingress L7` · `No-NAT Networking` · `CNI Flannel (VXLAN) vs Calico (BGP/Policy)` · `PV / PVC` · `HPA & Metric Server su k3s`

**Traccia per ripetere il discorso:**
- **Architettura:** Control Plane (`kube-apiserver`, `etcd` critico per backup, `scheduler`, `controller-manager`) + Worker (`kubelet`, `kube-proxy`, runtime); unità atomica = **Pod** (effimero, container condividono IP tramite `pause`).
- **Servizi & Rete:** `ClusterIP`, `NodePort`, `LoadBalancer` + **Ingress** (L7); regola **No-NAT** tra Pod; CNI **Flannel** (VXLAN semplice) vs **Calico** (BGP L3 + NetworkPolicy Default Deny).
- **Storage & Scaling:** `PV/PVC` per persistenza; **HPA** + Metric Server (demo **k3s** su Raspberry Pi con stress test JMeter).

> **Spunto d'esame:** Ricorda le 3 porte YAML di un Service: `nodePort` (esterna 30000–32767), `port` (Service interno), `targetPort` (container nel Pod).
