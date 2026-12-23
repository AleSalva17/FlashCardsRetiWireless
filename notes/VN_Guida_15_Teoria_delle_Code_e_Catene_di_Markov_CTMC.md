# 15 — Teoria delle Code (Modello, Kendall, Little, Erlang) e Catene di Markov CTMC

> **In una frase — Che problema risolvono questi argomenti?**  
> Forniscono gli **strumenti matematici rigorosi per prevedere ritardi, perdite, occupazione e dimensionamento di qualunque sistema di rete o cloud** (router, server web, Keystone, OpenStack, centralini), prima modellandone il comportamento medio generale (**Kendall, Legge di Little, Erlang**) e poi descrivendone la dinamica degli stati nel tempo continuo (**Catene di Markov CTMC e Generatore Infinitesimale $\mathbf{Q}$**).

---

## 1. Il filo logico del discorso — Parte I: Il Modello Generale dei Sistemi a Coda

### A. Le 4 Grandezze Prestazionali e i Componenti del Modello
Quando progetti un sistema dinamico di servizio (un server web, Keystone che valida token, un router, un centralino), devi valutare **4 grandezze**: **efficienza (fattore di utilizzazione)**, **ritardo**, **perdite** e **tempi di inattività** (che costano denaro).

Il modello generale è composto da:
- **Popolazione / Sorgenti ($n$):** genera le richieste. Può essere modellata con **cardinalità finita** (es. poche decine di persone in aula con un server DHCP: quando alcuni ottengono l'IP, restano meno utenti a fare richieste) oppure **infinita** (es. un centralino cittadino con centomila utenti: pochi utenti in chiamata non cambiano il ritmo degli arrivi).
- **Coda ($L$):** numero di posti di attesa disponibili.
- **Serventi ($m$):** macchine/operatori che erogano il servizio.
- **Capacità del sistema:** $C = m + L$ (utenti in servizio + utenti in coda).

Da $n$, $L$ e $C$ nasce la **classificazione dei 3 tipi di sistemi**:
1. **Sistema ad attesa pura (*orientato al ritardo*, $n \le C,\ L > 0$ o $L = \infty$):** nessuna perdita (es. buffer molto lunghi nei router modellati con coda infinita); interessano **tempo di attesa**, **tempo di permanenza** e **numero di utenti in coda**.
2. **Sistema a perdita con attesa ($n > C,\ L > 0$):** coda piccola (es. centralino aziendale con 3–4 posti in attesa); oltre $C$ si rifiuta.
3. **Sistema a perdita pura ($n > C,\ L = 0$):** nessuna coda (es. telefonia classica: se le linee sono occupate senti il segnale di occupato); interessano **frequenza dei rifiuti**, **carico smaltito** e **durata della congestione**.
- **Politiche di gestione coda:** default **FIFO / FCFS**, alternativa a **Priorità** (es. DiffServ: Gold > Silver > Bronze > BE) oppure *Shortest Job First* (chi richiede meno lavoro).

---

### B. Tempo di Servizio, Diagramma Temporale, Ipotesi WSS e Regime
- **Tempo di servizio:** se la richiesta $i$ porta una quantità di lavoro $L_i$ (es. bit del pacchetto) e il servente ha capacità $C$ (es. bit/s), allora:
  $$x_i = \frac{L_i}{C}$$
  (es. $1000\text{ bit} / 10^6\text{ bit/s} = 1\text{ ms}$; deterministico per pacchetti a lunghezza fissa, aleatorio per pacchetti IP variabili).
- **Relazione fondamentale:** $\text{Tempo di sistema } s = \text{attesa } w + \text{servizio } x$.
- **Diagramma temporale:** gli istanti di arrivo sono $\tau_i$; si preferisce modellare i **tempi di interarrivo $T_i = \tau_i - \tau_{i-1}$** perché non dipendono da un origine temporale assoluta. Quando il servente resta libero c'è un aspetto positivo (indica **stabilità**) e uno negativo (**capacità e denaro sprecati**).
- **Ipotesi fondamentali di analisi:**
  1. Processo degli arrivi e processo di servizio **statisticamente indipendenti** (controesempi reali: TCP *silly window syndrome*, o telefonate accorciate quando c'è lunga coda).
  2. **Stazionarietà in senso lato (WSS):** la **media è costante** nel tempo e l'**autocorrelazione dipende solo dall'intervallo temporale**, non dall'istante assoluto (meno restrittiva della stazionarietà in senso stretto che richiede costanza di tutti i momenti).
- **Transitorio vs Regime:** all'accensione di un router o di una cloud (*transitorio*) il comportamento dipende dalle condizioni iniziali (sistema vuoto); dopo un tempo lungo (*regime permanente*, $t \to \infty$) le statistiche si stabilizzano: **$\lambda = 1/\bar{T}$** (frequenza media arrivi), **$\mu = 1/\bar{X}$** (frequenza media servizio), **$\bar{S} = \bar{W} + \bar{X}$**.

---

### C. Notazione di Kendall, Legge di Little e Fattore di Utilizzazione (Erlang)
1. **Notazione di Kendall `A / B / m / L / n`:**
   - `A` = distribuzione interarrivi · `B` = distribuzione tempi di servizio · `m` = serventi · `L` = coda · `n` = popolazione (se $L, n$ omessi si assumono $\infty$, disciplina FIFO).
   - Simboli: **`M`** (Esponenziale negativa / Markoviana), **`D`** (Deterministica), **`E_i`** (Erlang a $i$ stadi), **`H_i`** (Iper-esponenziale), **`G`** (Generale).
2. **Legge di Little ($\bar{N} = \lambda \cdot \bar{T}$) — potentissima perché NON fa ipotesi sulle distribuzioni!**
   - *Come si dimostra graficamente:* in $[0, t]$ conto gli arrivi $a(t)$ e le partenze $d(t)$; la distanza verticale è $N(t) = a(t)-d(t)$ e l'area compresa tra le due curve $g(t)$ è il tempo totale trascorso nel sistema da tutti gli utenti.
   - Definendo $\lambda_t = \frac{a(t)}{t}$, $T_t = \frac{g(t)}{a(t)}$ e $N_t = \frac{g(t)}{t}$, si vede subito che $N_t = \frac{g(t)}{a(t)}\cdot\frac{a(t)}{t} = T_t \cdot \lambda_t$. Passando a regime ($t \to \infty$):
     $$\bar{N} = \lambda \cdot \bar{T}$$
   - **Vale per qualunque sistema stabile senza perdita** (indipendente da $A(t)$, $B(t)$ e $m$!) e si applica anche ai sottosistemi: **sola coda** $\bar{L} = \lambda\bar{W}$, **soli serventi** $\bar{H} = \lambda\bar{X}$. In presenza di perdita $p$, si usa la frequenza effettiva accolta **$\lambda' = \lambda(1-p)$**.
3. **Fattore di Utilizzazione $\rho$ e Intensità di Traffico (Erlang):**
   - Con 1 servente: $\rho = \frac{\lambda}{\mu} = \lambda\bar{X}$; con $m$ serventi: **$\rho = \frac{\lambda}{m\mu} = \frac{\lambda\bar{X}}{m}$** (adimensionale).
   - **1 Erlang:** la quantità di traffico che **mantiene costantemente occupato 1 servente** (es. 1 Gbit/s su un link da 100 Mbit/s = **10 Erlang**).
   - **Condizione di stabilità:** serve strettamente **$\rho < 1$** (non basta $\rho = 1$ per colpa della variabilità!).
   - **Significato fisico ($G/G/m$):** su un intervallo $\tau$ molto grande, in stabilità gli arrivi ($\lambda\tau$) eguagliano i serviti ($m\cdot\tau(1-p_0)\cdot\mu$) $\implies$ **$\rho = \frac{\lambda}{m\mu} = 1 - p_0$**, ovvero $\rho$ è esattamente la **frazione media di serventi occupati**.

---

## 2. Il filo logico del discorso — Parte II: Catene di Markov Tempo-Continue (CTMC)

### A. Concetto di Stato, Proprietà di Markov e Distribuzioni Senza Memoria
- **Stato:** non è una proprietà intrinseca della natura, ma una **traccia del passato** che inseriamo nel modello perché basta (noto l'ingresso) per predire il futuro (es. i 3 range di temperatura in uno **scaldabagno**; il numero di utenti $N(t)$ in una coda). Per reti e cloud usiamo **tempo continuo** (eventi in qualunque istante) e **stati discreti** (numero intero di utenti).
- **Catena di Markov:** processo a stati discreti che gode della **Proprietà di Markov**:
  $$P[X(t_{n+1})=j \mid X(t_n)=i_n, \dots, X(t_1)=i_1] = P[X(t_{n+1})=j \mid X(t_n)=i_n]$$
  Tutto ciò che conta del passato è già riassunto nello **stato corrente**.
- **Conseguenza fondamentale (Assenza di memoria):** sapere da quanto tempo il sistema è in uno stato non dice nulla su quanto ci resterà ancora! Le **uniche due distribuzioni senza memoria** sono:
  - **Esponenziale negativa** nel tempo **continuo (CTMC)**;
  - **Geometrica** $p_N(n) = (1-p)^{n-1}p$ nel tempo **discreto (DTMC)** (es. lancio del dado).

---

### B. Equazioni di Chapman-Kolmogorov e Generatore Infinitesimale $\mathbf{Q}$
- **Probabilità di transizione:** $p_{ij}(s,t) = P[X(t)=j \mid X(s)=i]$ (con matrice $\mathbf{H}(s,t)$ e $\mathbf{H}(t,t)=\mathbf{I}$).
- **Chapman-Kolmogorov:** per andare da $i$ (al tempo $s$) a $j$ (al tempo $t$) si passa per un qualunque stato intermedio $k$ al tempo $u \in (s,t)$:
  $$p_{ij}(s,t) = \sum_k p_{ik}(s,u)\,p_{kj}(u,t) \iff \mathbf{H}(s,t) = \mathbf{H}(s,u)\,\mathbf{H}(u,t)$$
- **Generatore Infinitesimale (Rate Matrix $\mathbf{Q}$):** passando al limite per $\Delta t \to 0$ si ottiene la matrice delle frequenze di transizione $\mathbf{Q}$:
  - Fuori diagonale ($i \neq j$): **$q_{ij} \ge 0$** rappresenta la **frequenza media di transizione** da $i$ a $j$.
  - Sulla diagonale principale: **$q_{ii} = -\sum_{j \neq i} q_{ij} \le 0$** → **la somma di ogni riga di $\mathbf{Q}$ fa SEMPRE `0`**!
  - *Dimostrazione del significato fisico:* $p_{00}(t+\Delta t) = p_{00}(t)(1 - q_{ij}\Delta t) \implies \frac{dp_{00}}{dt} = -q_{ij}p_{00}(t) \implies p_{00}(t) = e^{-q_{ij}t}$, che è un'esponenziale con tempo medio di permanenza $1/q_{ij}$ → dunque $q_{ij}$ è proprio una frequenza!
- **Equazioni differenziali per le probabilità di stato $\boldsymbol{\pi}(t)$:** da $\boldsymbol{\pi}^T(t) = \boldsymbol{\pi}^T(s)\mathbf{H}(s,t)$ derivando rispetto a $t$ si ottiene l'equazione chiave:
  $$\frac{d\boldsymbol{\pi}^T(t)}{dt} = \boldsymbol{\pi}^T(t)\,\mathbf{Q}(t)$$

---

### C. Omogeneità, Ergodicità, Esponenziale di Matrice, Laplace ed Equilibrio Statistico
- **Omogeneità:** se $p_{ij}(s,t)$ dipende solo dalla durata $\tau = t - s$, i $q_{ij}$ diventano **costanti** (matrice $\mathbf{Q}$ costante). *Nota:* l'omogeneità è **più forte della WSS** (implica WSS, ma non viceversa).
- **Irriducibilità & Ergodicità:** irriducibile se da ogni stato si può raggiungere qualsiasi altro stato con probabilità non nulla ($\pi_j > 0$); **ergodica** se le probabilità a regime **non dipendono dallo stato iniziale** (medie d'insieme = medie temporali → **condizione di stabilità**).
- **Soluzione nel transitorio (due metodi):**
  1. **Esponenziale di matrice:** $\boldsymbol{\pi}^T(t) = \boldsymbol{\pi}^T(0)\,e^{\mathbf{A}t}$ con $e^{\mathbf{A}t} = \mathbf{I} + \mathbf{A}t + \frac{\mathbf{A}^2t^2}{2!} + \dots$ (convergenza lenta; **attenzione alla proprietà *tricky*:** $e^{\mathbf{A}t}e^{\mathbf{B}t} = e^{(\mathbf{A}+\mathbf{B})t}$ vale **SOLO se $\mathbf{A}\mathbf{B}=\mathbf{B}\mathbf{A}$**!).
  2. **Trasformata di Laplace:** $s\boldsymbol{\pi}(s) - \boldsymbol{\pi}(0) = \boldsymbol{\pi}(s)\mathbf{A} \implies \boldsymbol{\pi}(s) = \boldsymbol{\pi}(0)(s\mathbf{I}-\mathbf{A})^{-1}$, quindi **$e^{\mathbf{A}t} = \mathcal{L}^{-1}\{(s\mathbf{I}-\mathbf{A})^{-1}\}$** (verificato nell'esempio 2×2 con $\mathbf{A}=\text{diag}(1,2)$, che è didattica e *non* un generatore $\mathbf{Q}$ perché le righe non sommano a 0).
- **Ispezione visiva & Equilibrio Statistico (Regime):**
  - Dal diagramma degli stati puoi scrivere subito ogni equazione senza passaggi matriciali:
    $$\frac{d\pi_k}{dt} = (\text{flusso entrante in } k) - (\text{flusso uscente da } k)$$
  - **A regime (equilibrio statistico):** le probabilità non variano più nel tempo ($\frac{d\pi_k}{dt} = 0$), quindi le equazioni differenziali diventano un semplice **sistema algebrico $\boldsymbol{\pi}^T\mathbf{Q} = \mathbf{0}$**.
  - Poiché ogni riga di $\mathbf{Q}$ somma a 0, **una equazione è sempre linearmente dipendente** dalle altre (es. in una catena a 3 stati — campo da tennis / centralino / 0–2 VM OpenStack — ottieni solo 2 equazioni indipendenti): si sostituisce quindi un'equazione con la **condizione di normalizzazione $\sum_k \pi_k = 1$** per risolvere il sistema!

---

## 3. Numeri, sigle e formule da non dimenticare
- **Capacità:** $C = m + L$ · **Tempo di servizio:** $x_i = L_i/C$ · **Tempo di sistema:** $s = w + x$.
- **Legge di Little:** $\bar{N} = \lambda\bar{T}$ · $\bar{L} = \lambda\bar{W}$ · $\bar{H} = \lambda\bar{X}$ (con perdita: $\lambda' = \lambda(1-p)$).
- **Utilizzazione:** $\rho = \frac{\lambda}{m\mu} = 1 - p_0 < 1$.
- **CTMC:** $\mathbf{H}(s,t)=\mathbf{H}(s,u)\mathbf{H}(u,t)$ · $\sum_j q_{ij} = 0$ · $\dot{\boldsymbol{\pi}}^T = \boldsymbol{\pi}^T\mathbf{Q}$ · Laplace: $(s\mathbf{I}-\mathbf{A})^{-1}$ · Regime: **$\boldsymbol{\pi}^T\mathbf{Q} = \mathbf{0}$ + $\sum_k \pi_k = 1$**.

---

## 4. Possibili domande del professore & collegamenti
- ***"Quali ipotesi richiede la Legge di Little?"*** → Solo che il sistema sia stabile e senza perdita (altrimenti si usa $\lambda' = \lambda(1-p)$): è completamente indipendente dalle distribuzioni $A(t)$, $B(t)$ e dal numero di serventi $m$!
- ***"Perché nella soluzione a regime $\boldsymbol{\pi}^T\mathbf{Q} = \mathbf{0}$ serve sempre aggiungere $\sum \pi_k = 1$?"*** → Perché le righe di $\mathbf{Q}$ sommano a zero, rendendo il sistema omogeneo con rango inferiore al numero di incognite (1 equazione ridondante).
- **Collegamento diretto:** nel file successivo (`16_NascitaMorte_Poisson_MM1_e_MultiServente.md`) applichiamo esattamente questo macchinario CTMC ai processi di **Nascita e Morte** per ricavare **Poisson, $M/M/1$, $M/M/\infty$, Erlang-C ed Erlang-B**!
