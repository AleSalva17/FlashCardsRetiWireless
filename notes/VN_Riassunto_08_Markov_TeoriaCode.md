# Riassunto Modulo 8: Processi di Markov (CTMC) e Teoria delle Code (Little, M/M/1, Erlang-B/C, PASTA)

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 19–22 (3–12 maggio) · **Modulo 8 · Markov & Code**
> **Panoramica**: Kendall A/B/m/L/n, Legge di Little, Utilizzazione ρ/Erlang, Catene di Markov & Chapman-Kolmogorov, Generatore Q, Laplace ed Equilibrio πQ=0, Nascita-Morte, Poisson & Erlang(k), M/M/1 (effetto asintoto, mismatch vs D/D/1, w(t), s(t), percentili), M/M/∞ (Serverless), Erlang-C, Erlang-B ricorsiva, Insensibilità M/G/m/m, DHCP/PABX, Reti di Code e PASTA.

---

## 1. Fondamenti & Leggi Indipendenti dalla Distribuzione

### Modello Generale & Kendall (A/B/m/L/n)
- C = m + L; Attesa vs Perdita con Attesa vs Perdita Pura (L=0)
- x_i = L_i/C, s_i = w_i+x_i, Indipendenza + WSS; M, D, E_i, H_i, G

### Legge di Little & Utilizzazione (Erlang)
- N̄ = λ·T = N_q + N_s (con perdite: λ' = λ(1-p))
- ρ = λ/(mμ) = 1 - p_0 < 1 (G/G/m); Intensità A = λ/μ = mρ [Erlang]

## 2. Teoria delle Catene di Markov Tempo-Continue (CTMC)

### Stato, Memoryless, C-K & Generatore Q
- H(s,t)=H(s,u)H(u,t); Q rate matrix (q_{ij}≥0, q_{ii}=-Σ q_{ij}<0, Σ riga=0)
- Forward ∂H/∂t=HQ | Backward ∂H/∂s=-QH | dπ^T/dt=π^T Q
- Omogeneità (⇒ WSS) | Ispezione visiva flussi | Irriducibilità & Ergodicità

### Transitorio (e^{At}, Laplace) & Equilibrio Statistico
- π^T(t) = π^T(0)e^{At}; e^{At} = L^{-1}[(sI-A)^{-1}] (e^{At}e^{Bt}=e^{(A+B)t} solo se AB=BA)
- Regime: π^T Q = 0 (rango N-1) + Σ π_j = 1 (es. catena 3 stati)

## 3. Nascita-Morte, Poisson & Sistema M/M/1 Completo

### Nascita-Morte, Poisson & Erlang(k)
- Equilibrio generale: p_k = p_0 Π (λ_i / μ_{i+1})
- Poisson: P_k(t)=(λt)^k/k!·e^{-λt}, E[k]=Var[k]=λt, Splitting uniforme
- Triade: λ costante <=> Poisson <=> Exp(λ) memoryless; Erlang(k) = somma k Exp

### Sistema M/M/1 Completo (ρ = λ/μ < 1)
- Geometrica p_k=(1-ρ)ρ^k; k̄=ρ/(1-ρ); T=1/(μ-λ); l̄=ρ²/(1-ρ); P_r=h̄=ρ
- Effetto Asintoto (ρ→1): Mismatch M/M/1 vs D/D/1
- Coda: w(t)=(1-ρ)δ(t)+λ(1-ρ)e^{-μ(1-ρ)t}, F_w(t)=1-ρe^{-μ(1-ρ)t}, percentili w_r
- Sistema: s(t)=μ(1-ρ)e^{-μ(1-ρ)t} (continua pura!), F_s(t)=1-e^{-μ(1-ρ)t}, s_r

## 4. Multi-Servente, Perdita Pura (Erlang-B), Reti & PASTA

### M/M/∞ (Serverless) & M/M/m (Erlang-C)
- M/M/∞: μ_k=kμ, p_k = Poisson(λ/μ), k̄=λ/μ (Amazon Lambda, micro-VM)
- M/M/m: μ_k=min(k,m)μ, ρ=λ/(mμ)<1, Erlang-C C(m,λ/μ)=P[coda] (Call Center)

### M/M/m/m & Formula di Erlang-B (Perdita Pura)
- B(m,A_0) = (A_0^m/m!)/Σ(A_0^j/j!); Ricorsiva senza overflow; Insensibilità M/G/m/m
- Rendimento η = A_0(1-B)/m => Economie di scala (DHCP: 117 vs 500 IP; Staz. Termini)
- Progetto & Monitoraggio PABX (16 Erl -> 28 linee mod 4; degrado 20.42 Erl -> 2.77%)

### Reti di Code & Teorema PASTA
- Reti OpenStack (Nova/RabbitMQ/Keystone) & NFV (flussi interni ≠ Poisson)
- PASTA (sotto LAA): a_n = p_n <=> arrivi Poisson (Controesempio D/D/1: p_1=0.9, a_1=0)

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Modello Code, WSS & Kendall** | Popolazione $n$, coda $L$, $m$ serventi, $C=m+L$, diagramma temporale, WSS e codifica Kendall. | $A/B/m/L/n$ (`M, D, E_i, H_i, G`); $x_i = L_i/C$; $s_i = w_i + x_i$; $\bar{t}=1/\lambda$, $\bar{x}=1/\mu$. | Modello Code & Kendall |
| **Legge di Little & Utilizzazione (Erlang)** | Relazione universale utenti/permanenza, intensità normalizzata e stabilità $G/G/m$. | $\bar{N} = \lambda T = N_q + N_s$; $\rho = \lambda/(m\mu) = 1 - p_0 < 1$; $A = \lambda/\mu$ [Erlang]. | Little, Erlang, Markov & C-K |
| **Catene di Markov & Generatore $\mathbf{Q}$** | Proprietà *memoryless*, C-K differenziale, omogeneità, ispezione visiva ed ergodicità. | $q_{ij} \ge 0$, $q_{ii} = -\sum_{j\ne i} q_{ij} < 0$; $\dot{\boldsymbol{\pi}}^T = \boldsymbol{\pi}^T\mathbf{Q}$; Omogeneità $\implies$ WSS. | Generatore Q, Omogeneità & Ergodicità |
| **Esponenziale, Laplace & Equilibrio** | Soluzioni transitorie matriciali e riduzione algebrica a regime (catena a 3 stati). | $e^{\mathbf{A}t} = \mathcal{L}^{-1}[(s\mathbf{I}-\mathbf{A})^{-1}]$; $\boldsymbol{\pi}^T\mathbf{Q}=\mathbf{0}$ + $\sum_j \pi_j = 1$. | Esponenziale, Laplace & Equilibrio |
| **Nascita-Morte, Poisson & Erlang($k$)** | Equilibrio generale $p_k$, Poisson ($E=\text{Var}=\lambda t$), *splitting* uniforme, Erlang($k$) e PASTA vs DHCP. | $p_k = p_0 \prod_{i=0}^{k-1}\frac{\lambda_i}{\mu_{i+1}}$; $P_k(t)=\frac{(\lambda t)^k}{k!}e^{-\lambda t}$; $\Pi(s)=[\lambda/(s+\lambda)]^k$. | Nascita-Morte, Poisson & PASTA |
| **Sistema $M/M/1$ & Effetto Asintoto** | Legge geometrica, esplosione $\rho \to 1$, *mismatch* $D/D/1$ vs $M/M/1$, densità mista $w(t)$. | $p_k=(1-\rho)\rho^k$; $\bar{k}=\frac{\rho}{1-\rho}$; $\bar{l}=\frac{\rho^2}{1-\rho}$; $w(t)=(1-\rho)\delta(t)+\lambda(1-\rho)e^{-\mu(1-\rho)t}$. | Sistema M/M/1 & Attesa w(t) |
| **Percentili $M/M/1$, $M/M/\infty$ & $M/M/m$** | CDF/percentili $w_r, s_r$, $s(t)$ esponenziale pura, **Serverless** $M/M/\infty$ e **Erlang-C** ($M/M/m$). | $F_w(t)=1-\rho e^{-\mu(1-\rho)t}$; $F_s(t)=1-e^{-\mu(1-\rho)t}$; $M/M/\infty$: Poisson($\lambda/\mu$); $C(m,\lambda/\mu)$. | Percentili, M/M/∞ & Erlang-C |
| **$M/M/m/m$ (Erlang-B), Reti & PASTA** | Perdita pura, Erlang-B ricorsiva, insensibilità $M/G/m/m$, DHCP/PABX, Reti di Code e PASTA ($D/D/1$). | $B(m,A_0)=\frac{A_0 B(m-1,A_0)}{m+A_0 B(m-1,A_0)}$; $\eta = A_0(1-B)/m$; $a_n=p_n \iff$ Poisson (sotto LAA). | Erlang-B, DHCP/PABX & PASTA |
