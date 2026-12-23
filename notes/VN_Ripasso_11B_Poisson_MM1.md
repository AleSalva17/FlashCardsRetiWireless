# Ripasso Cap. 11B — Nascita-Morte, Poisson, Erlang(k), Blocco/Ritardo e M/M/1

> **Sezione**: Cap. 11B · Ripasso Orale · **Riferimento**: Riassunto Cap. 11 (Seconda Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Processi di Nascita-Morte, Processo di Poisson & Distribuzione di Erlang(k)

**Parole chiave:** `Transizioni solo k±1` · `Q Tridiagonale` · `Sole Nascite → No Regime` · `pₖ(t) = (λt)ᵏ/k! e^(-λt)` · `E[k] = Var[k] = λt` · `Triade: λ cost ↔ Poisson ↔ Exp` · `Splitting Uniforme` · `Voce (Ora Punta) vs Dati (Burst)` · `Erlang(k): [λ/(s+λ)]ᵏ`

**Traccia per ripetere il discorso:**
- **Nascita-Morte:** transizioni solo tra stati adiacenti (`k-1`, `k+1`), $\mathbf{Q}$ **tridiagonale**; equilibrio generale $p_k = p_0 \prod_{i=0}^{k-1} \frac{\lambda_i}{\mu_{i+1}}$.
- **Poisson (Sole nascite, $\lambda$ costante):** **NON ha regime** (diverge); $p_k(t) = \frac{(\lambda t)^k}{k!}e^{-\lambda t}$; **unico processo nel continuo con Media = Varianza = $\lambda t$** (test empirico pratico; fallisce su traffico a *burst* o eventi correlati come Sanremo).
- **Triade Equivalente & Splitting:** Tasso costante $\iff$ Poisson $\iff$ Interarrivi esponenziali $A(t)=1-e^{-\lambda t}$ (senza memoria, Laplace $\frac{\lambda}{s+\lambda}$); $k$ arrivi in $[0,t]$ si distribuiscono **uniformemente**.
- **Erlang($k$):** somma di $k$ esponenziali indipendenti → Laplace $\left(\frac{\lambda}{s+\lambda}\right)^k$, densità $\lambda\frac{(\lambda x)^{k-1}}{(k-1)!}e^{-\lambda x}$.

> **Spunto d'esame:** Se il prof chiede 'Qual è il regime di un processo di sole nascite?', rispondi secco: **Non esiste regime, il sistema diverge!**

## 2. Blocco vs Rifiuto (DHCP) & Sistema M/M/1 (Asintoto, Mismatch, Densità w(t))

**Parole chiave:** `P_B = P_rifiuto (solo Poisson)` · `DHCP 10 utenti: P_B>0, P_rif=0` · `pₖ = (1-ρ)ρᵏ (Geometrica)` · `k̄ = ρ/(1-ρ) · s̄ = 1/(μ-λ)` · `l̄ = ρ²/(1-ρ) · h̄ = ρ` · `P(ritardo) = ρ` · `Asintoto ρ→1 vs D/D/1 (Mismatch)` · `w(t) = (1-ρ)δ(t) + ρμ(1-ρ)e^(-μ(1-ρ)t)`

**Traccia per ripetere il discorso:**
- **Blocco vs Rifiuto / Ritardo:** coincidono **solo per arrivi Poisson** (tasso indipendente dallo stato); con popolazione finita (**DHCP 10 utenti, 10 IP**) si ha $P_B > 0$ ma $P_{\text{rifiuto}} = 0$.
- **Formule $M/M/1$ ($\rho = \lambda/\mu < 1$):** stato **geometrico** $p_k = (1-\rho)\rho^k$; $\bar{k} = \frac{\rho}{1-\rho}$; $\bar{s} = \frac{1}{\mu-\lambda}$ (Little); $\bar{l} = \frac{\rho^2}{1-\rho}$; $\bar{h} = \rho$; $P(\text{ritardo}) = \rho$.
- **Asintoto & Mismatch ($M/M/1$ vs $D/D/1$):** in $D/D/1$ anche con $\rho=1$ non c'è coda; in $M/M/1$ l'aleatorietà crea **mismatch** (capacità sprecata quando il servente è vuoto con prob. $p_0$) → per $\rho \to 1^-$ le code esplodono (es. GRA di Roma).
- **Densità attesa $w(t)$:** impulso discreto $(1-\rho)\delta(t)$ (attesa nulla quando sistema vuoto) + coda esponenziale continua $\rho\mu(1-\rho)e^{-\mu(1-\rho)t}$.

> **Spunto d'esame:** Il confronto **$M/M/1$ vs $D/D/1$ (mismatch)** e l'esempio del **DHCP in aula** sono i due ragionamenti che colpiscono di più il Prof. Reali.
