# 16 — Nascita-Morte, Processo di Poisson, $M/M/1$, Sistemi Multi-Servente (Erlang-B/C) e PASTA

> **In una frase — Che problema risolvono questi argomenti?**  
> Applicano le Catene di Markov ai **Processi di Nascita e Morte** per costruire i modelli quantitativi fondamentali delle telecomunicazioni e del Cloud: dagli **arrivi di Poisson** al sistema **$M/M/1$** (asintoto e SLA), fino ai sistemi multi-servente (**Serverless $M/M/\infty$**, **Erlang-C**, **Erlang-B** con economie di scala DHCP/PABX) e al **Teorema PASTA**.

---

## 1. Il filo logico del discorso — Parte I: Nascita-Morte, Poisson ed Erlang($k$)

### A. Processi di Nascita e Morte e Formula Generale di Equilibrio
Un **Processo di Nascita e Morte** è una CTMC in cui dallo stato $k$ si può saltare **solo negli stati adiacenti**: **$k+1$** (*nascita/arrivo*, tasso $\lambda_k$) o **$k-1$** (*morte/servizio*, tasso $\mu_k$), perché in tempo continuo la probabilità che arrivino due eventi esattamente nello stesso istante è zero.
- **Struttura di $\mathbf{Q}$:** è una **matrice tridiagonale** (solo diagonale principale $-(\lambda_k+\mu_k)$, sovradiagonale $\lambda_k$ e sottodiagonale $\mu_k$).
- **Equazione per ispezione visiva:**
  $$\frac{dp_k(t)}{dt} = -(\lambda_k + \mu_k)p_k(t) + \lambda_{k-1}p_{k-1}(t) + \mu_{k+1}p_{k+1}(t)$$
- **Soluzione chiusa a regime (equilibrio statistico, $dp_k/dt = 0$):** è la formula "madre" da cui derivano tutti i sistemi a coda del corso:
  $$p_k = p_0 \prod_{i=0}^{k-1}\frac{\lambda_i}{\mu_{i+1}}, \qquad p_0 = \frac{1}{1 + \sum_{k=1}^{\infty}\prod_{i=0}^{k-1}\frac{\lambda_i}{\mu_{i+1}}}$$

---

### B. Processo di Poisson (Sole Nascite), Triade Equivalente, Splitting ed Erlang($k$)
Prendi un processo di **sole nascite** ($\mu_k = 0$) con tasso costante $\lambda$: gli utenti entrano e non escono mai.
- **Domanda trappola del prof:** *"Qual è la probabilità di regime?"* → **NON esiste regime!** Gli utenti si accumulano all'infinito e per ogni $k$ finito $p_k(t) \to 0$. Si studia quindi il **transitorio** partendo da $p_0(0)=1$, ottenendo la **Distribuzione di Poisson**:
  $$p_k(t) = \frac{(\lambda t)^k}{k!}e^{-\lambda t}, \qquad t \ge 0$$
  (probabilità di esattamente $k$ arrivi in $[0,t]$; per $k=0$ è un esponenziale decrescente da 1, per $k\ge 1$ parte da 0, sale a un picco che si sposta a destra con $k$, poi scende a 0).
- **Media = Varianza = $\lambda t$:** Poisson è l'**unico processo nel continuo in cui valor medio e varianza coincidono**! *Uso pratico:* se osservi un traffico reale stazionario e stimando media e varianza trovi due valori quasi uguali, puoi modellarlo come Poisson (NON funziona invece su traffico a **burst**).
- **La Triade Equivalente di Poisson:**
  $$\text{Tasso costante } \lambda \;\iff\; \text{Processo di Poisson } p_k(t) \;\iff\; \text{Tempi di interarrivo esponenziali } A(t)=1-e^{-\lambda t}$$
  - L'esponenziale $a(t)=\lambda e^{-\lambda t}$ ha media $1/\lambda$, varianza $1/\lambda^2$, trasformata di Laplace **$\frac{\lambda}{s+\lambda}$**, ed è rigorosamente **senza memoria**: $P(\tilde{T} \le t_0+t \mid \tilde{T} > t_0) = 1 - e^{-\lambda t}$.
- **Proprietà di Splitting (distribuzione uniforme):** se sai che in $[0,t]$ sono arrivati $k$ eventi Poisson, quei $k$ arrivi sono distribuiti **uniformemente e casualmente** sull'intervallo.
  - *Quando funziona:* ottimo per **traffico telefonico nell'ora di punta** (utenti scorrelati, tasso costante; NON sulle 24h e NON con eventi correlati come il **televoto di Sanremo** o televendite). Per il **traffico dati** va usato con cautela (ragionevole a livello pacchetto a basso carico, non valido a livello bit o in saturazione/burst).
- **Distribuzione di Erlang($k$):** tempo totale per **$k$ arrivi consecutivi** (somma di $k$ esponenziali indipendenti) → in Laplace $\left(\frac{\lambda}{s+\lambda}\right)^k$, densità $f(x) = \lambda\frac{(\lambda x)^{k-1}}{(k-1)!}e^{-\lambda x}$.

---

### C. Probabilità di Blocco vs Rifiuto (e l'esempio del Server DHCP in aula)
- **Blocco ($P_B = p_{m+L}$):** probabilità che il sistema sia pieno (tutti $m$ serventi + $L$ posti coda occupati).
- **Rifiuto:** probabilità che il sistema sia bloccato **condizionata al fatto che arrivi una richiesta**. (Analogamente: **Servizio bloccato** $P(k \ge m)$ vs **Ritardo** di una richiesta accolta).
- **Con arrivi di Poisson** (tasso indipendente dallo stato): **$P_B = P_{\text{rifiuto}}$** e **$P(\text{servizio bloccato}) = P(\text{ritardo})$**.
- **Controesempio NON Poisson (popolazione finita — DHCP in aula):** hai un DHCP con 10 IP e solo **10 studenti in aula**. Quando tutti e 10 sono connessi il sistema è pieno (**$P_B > 0$**), ma non esiste un 11° studente che possa fare richiesta, quindi **$P_{\text{rifiuto}} = 0$**! In generale con popolazione finita $P_B > P_{\text{rifiuto}}$; con popolazione enorme (es. centralino della città di Perugia con 100–200k utenti) si assume $n=\infty$ e Poisson torna valido.

---

## 2. Il filo logico del discorso — Parte II: Il Sistema $M/M/1$ Completo

Con $\lambda_k = \lambda$, $\mu_k = \mu$, 1 servente, $L=\infty$, $n=\infty$, arrivi indipendenti dal servizio e **$\rho = \lambda/\mu < 1$**:
- **Distribuzione degli stati (Geometrica — discreta senza memoria!):**
  $$p_0 = 1 - \rho, \qquad p_k = (1 - \rho)\rho^k$$
- **Valori medi & consistenza:**
  - Utenti nel sistema: **$\bar{k} = \frac{\rho}{1-\rho}$** | Tempo di permanenza (Little): **$\bar{s} = \frac{\bar{k}}{\lambda} = \frac{1}{\mu - \lambda}$**.
  - Coda $l$: $P(l=0) = 1 - \rho^2$, $P(l=j) = (1-\rho)\rho^{j+1}$, **$\bar{l} = \frac{\rho^2}{1-\rho}$** | Serventi occupati: **$\bar{h} = \rho$** ($\bar{l}+\bar{h} = \bar{k}$).
  - Probabilità di ritardo: **$P(\text{servizio bloccato}) = P(\text{ritardo}) = \rho$**.
- **L'Effetto Asintoto ($\rho \to 1^-$) e il confronto con $D/D/1$ (*Mismatch*):**
  - Quando $\rho \to 1$, $\bar{k}$ e $\bar{s}$ **esplodono all'infinito** (es. il **GRA di Roma** quasi saturo: bastano poche gocce di pioggia per bloccare tutto).
  - *Perché?* Confrontalo con **$D/D/1$** (arrivi e servizi fissi entrambi a 2 s): lì c'è *matching* perfetto e nessuna coda anche a $\rho = 1$. In **$M/M/1$**, l'aleatorietà crea un **mismatch**: ogni volta che il sistema si svuota ($p_0 > 0$) il servente resta fermo sprecando capacità **irrecuperabile**, così $\lambda/\mu$ è il rapporto rispetto alla capacità *erogabile* (potenziale), non effettivamente erogata!
- **Distribuzioni di $w(t)$ e $s(t)$ + Percentili per gli SLA (completamento del 12 maggio):**
  - **Attesa in coda $w(t)$** (ottenuta via Laplace da $\left[\frac{\mu}{s+\mu}\right]^k$ pesata con $p_k$):
    $$w(t) = (1-\rho)\delta(t) + \rho\mu(1-\rho)e^{-\mu(1-\rho)t}, \qquad F_w(t) = 1 - \rho e^{-\mu(1-\rho)t}$$
    L'impulso $(1-\rho)\delta(t)$ è la probabilità discreta di trovare il sistema vuoto ($w = 0$).
  - **Tempo totale di sistema $s(t)$:** è una **pura esponenziale SENZA impulso nell'origine** (devi sempre attendere almeno il servizio!):
    $$s(t) = \mu(1-\rho)e^{-\mu(1-\rho)t} \implies \text{$r$-esimo percentile } s_r = \bar{T}\ln\!\left(\frac{100}{100-r}\right)$$
    I percentili servono nei contratti **SLA** (es. *"95% delle richieste servite entro $s_{95}$"*).

---

## 3. Il filo logico del discorso — Parte III: Multi-Servente ($M/M/\infty$, Erlang-C, Erlang-B) & PASTA *(Lezione 12 Maggio)*

1. **$M/M/\infty$ (Infiniti serventi — Cloud Serverless / Amazon Lambda):**
   - $\mu_k = k\mu$, sempre stabile, distribuzione di stato **Poissoniana** $p_k = \frac{(\lambda/\mu)^k}{k!}e^{-\lambda/\mu}$ con $\bar{k} = \lambda/\mu$. Modella il **Serverless** (micro-VM istanziate su richiesta).
2. **$M/M/m$ ($m$ serventi, coda infinita — Formula di Erlang-C):**
   - $\mu_k = \min(k, m)\mu$, stabilità $\rho = \frac{\lambda}{m\mu} < 1$. La **Formula di Erlang-C** $C(m, \lambda/\mu)$ calcola la **probabilità che una richiesta debba attendere in coda** (modello dei call center).
3. **$M/M/m/m$ ($m$ serventi, perdita pura $L=0$ — Formula di Erlang-B):**
   - Stati finiti $0 \dots m$ → **sempre stabile** per ogni traffico offerto $A_0 = \lambda/\mu$.
   - **Formula di Erlang-B** $B = E_{1,m}(A_0) = \frac{A_0^m / m!}{\sum_{k=0}^m A_0^k / k!}$.
   - **Forma ricorsiva (fondamentale al PC):** parte da $B_0 = 1$ e calcola $B_m = \frac{A_0 B_{m-1}}{m + A_0 B_{m-1}}$, evitando overflow di $m!$ e $A_0^m$.
   - **Teorema di Insensibilità ($M/G/m/m$):** la Formula di Erlang-B resta **esattamente la stessa** per **qualsiasi distribuzione generale $G$** del tempo di servizio — dipende solo dalla media $1/\mu$!
   - **Economie di scala della centralizzazione** ($\eta = \frac{A_0(1-B)}{m}$):
     - **DHCP (100 Erlang, $B \le 1\%$):** 100 subnet da 1 Erl = **500 IP** ($\eta = 19{,}9\%$) vs 1 sola LAN da 100 Erl = **117 IP** ($\eta = 84{,}6\%$)! (Stessa logica dell'analogia **Stazione Termini**).
     - **Centralino PABX/RTN:** $16\text{ Erl}$ → 25 linee teoriche → **28 linee** (moduli da 4) → $\lambda_{\max} = 373\text{ ch/h}$; se il traffico sale a $20{,}42\text{ Erl}$, il blocco degrada a $B = 2{,}77\%$.
4. **Reti di Code & Teorema PASTA:**
   - **Reti di Code:** interconnessione di più code (es. microservizi **OpenStack**, catene **VNF**).
   - **PASTA (*Poisson Arrivals See Time Averages*):** sotto l'ipotesi **LAA (*Lack of Anticipation Assumption*)**, gli arrivi di Poisson vedono le stesse probabilità di stato della media temporale. *Controesempio $D/D/1$:* arrivi ogni 2 s, servizio 1 s → occupazione media temporale **50%**, ma ogni arrivo vede sempre il sistema libero (**0%**)!

---

## 4. Numeri, sigle e formule da non dimenticare
- **Poisson:** $p_k(t) = \frac{(\lambda t)^k}{k!}e^{-\lambda t}$ · **$E[k] = \text{Var}[k] = \lambda t$** · **No regime!**
- **$M/M/1$:** $p_k=(1-\rho)\rho^k$ · $\bar{k}=\frac{\rho}{1-\rho}$ · $\bar{s}=\frac{1}{\mu-\lambda}$ · $\bar{l}=\frac{\rho^2}{1-\rho}$ · $P(\text{ritardo})=\rho$ · $s_r = \bar{T}\ln\frac{100}{100-r}$.
- **Erlang-B ricorsiva:** $B_0 = 1$, $B_m = \frac{A_0 B_{m-1}}{m + A_0 B_{m-1}}$ · **Insensibile a $G$ ($M/G/m/m$)**.
- **Esempi del prof:** DHCP **117 IP ($\eta=84{,}6\%$)** vs **500 IP ($\eta=19{,}9\%$)** · PABX **28 linee / $373\text{ ch/h}$ / $2{,}77\%$**.

---

## 5. Possibili domande del professore & collegamenti
- ***"Perché in $M/M/1$ la coda esplode per $\rho \to 1$ mentre in $D/D/1$ no?"*** → Per il **mismatch** causato dall'aleatorietà: i periodi in cui il servente resta inattivo ($p_0 > 0$) rappresentano capacità persa per sempre.
- ***"Cosa afferma il Teorema di Insensibilità di Erlang-B e perché è così utile in ingegneria?"*** → In $M/G/m/m$ la probabilità di blocco dipende solo dalla media del tempo di servizio $1/\mu$ e non dalla forma della distribuzione $G$, rendendo Erlang-B affidabile anche quando i servizi reali non sono esponenziali!
- ***"Enuncia PASTA e fai un controesempio in cui fallisce."*** → *Poisson Arrivals See Time Averages* (con LAA); fallisce sia in **$D/D/1$** (50% vs 0%) sia nel **DHCP con popolazione finita** ($P_B > 0$ ma $P_{\text{rifiuto}} = 0$).
