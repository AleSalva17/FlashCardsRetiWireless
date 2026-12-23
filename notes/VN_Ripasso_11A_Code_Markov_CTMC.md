# Ripasso Cap. 11A — Sistemi a Coda (Kendall, Little, Erlang) & Catene di Markov CTMC

> **Sezione**: Cap. 11A · Ripasso Orale · **Riferimento**: Riassunto Cap. 11 (Prima Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Modello Code, Notazione di Kendall, Legge di Little & Utilizzazione (Erlang)

**Parole chiave:** `n, L, m, C=m+L` · `Perdita Pura / Perdita con Attesa / Attesa Pura` · `x = L/C · s = w + x` · `WSS & Indipendenza` · `Kendall A/B/m/L/n (M, D, Ei, Hi, G)` · `Legge di Little N̄ = λT̄` · `ρ = λ/(mμ) = 1 - p₀ < 1` · `1 Erlang`

**Traccia per ripetere il discorso:**
- **Modello:** sorgenti ($n$ finita o infinita), coda ($L$), serventi ($m$), capacità $C=m+L$; distinzione tra perdita pura ($L=0$), perdita con attesa e attesa pura ($L=\infty$).
- **Ipotesi & Kendall:** arrivi e servizio indipendenti e **WSS** (media costante, autocorrelazione dipendente solo dal lag); notazione **`A/B/m/L/n`** (`M, D, E_i, H_i, G`, default FIFO).
- **Legge di Little:** **$\bar{N} = \lambda \bar{T}$** (vale anche per sola coda $\bar{L}=\lambda\bar{W}$ e serventi $\bar{H}=\lambda\bar{X}$; con perdite $\lambda'=\lambda(1-p)$); **indipendente da $A(t), B(t), m$**.
- **Utilizzazione & Erlang:** **$\rho = \frac{\lambda}{m\mu} < 1$** per stabilità; in $G/G/m$ coincide con la frazione di serventi occupati ($\rho = 1 - p_0$); **1 Erlang** = traffico che tiene occupato 1 servente.

> **Spunto d'esame:** Ricorda l'importanza universale della **Legge di Little**: NON richiede distribuzioni esponenziali!

## 2. Catene di Markov CTMC: Stato, Chapman-Kolmogorov, Matrice Q, Laplace & Equilibrio

**Parole chiave:** `Stato (Scaldabagno / N(t))` · `Proprietà di Markov` · `Esponenziale (CTMC) / Geometrica (DTMC)` · `H(s,t) = H(s,u)H(u,t)` · `Generatore Infinitesimale Q (somma righe = 0)` · `dπᵀ/dt = πᵀQ` · `Omogeneità > WSS` · `Irriducibile & Ergodica` · `Ispezione Visiva` · `e^(At) & Laplace (sI-A)⁻¹` · `πᵀQ=0 + Σπₖ=1`

**Traccia per ripetere il discorso:**
- **Markov & Assenza di Memoria:** lo stato attuale riassume il passato; il tempo di permanenza deve essere senza memoria (**Esponenziale** nel continuo, **Geometrica** nel discreto).
- **Chapman-Kolmogorov & Matrice $\mathbf{Q}$:** $\mathbf{H}(s,t)=\mathbf{H}(s,u)\mathbf{H}(u,t)$; fuori diagonale $q_{ij}\ge 0$ (frequenza di transizione, $1/q_{ij}$ = tempo medio nello stato), diagonale $q_{ii}=-\sum_{j\neq i}q_{ij}$ (**somma di ogni riga = 0**).
- **Evoluzione & Soluzione:** $\dot{\boldsymbol{\pi}}^T = \boldsymbol{\pi}^T\mathbf{Q}$ (scrivibile per **ispezione visiva**: flusso entrante − uscente); risolvibile nel transitorio con **esponenziale di matrice** $e^{\mathbf{A}t}$ ($e^{At}e^{Bt}=e^{(A+B)t}$ solo se commutano!) o **Laplace** $(s\mathbf{I}-\mathbf{A})^{-1}$.
- **Equilibrio Statistico (Regime):** in catene **omogenee** (più forte di WSS) ed **ergodiche** (stabili, indipendenti dallo stato iniziale), $\dot{\boldsymbol{\pi}}=0 \implies \boldsymbol{\pi}^T\mathbf{Q}=\mathbf{0}$ + **normalizzazione $\sum \pi_k = 1$** (perché una riga è linearmente dipendente).

> **Spunto d'esame:** Sottolinea sempre i due capisaldi algebrici di $\mathbf{Q}$: **righe che sommano a 0** → 1 equazione ridondante → serve **$\sum \pi_k = 1$**.
