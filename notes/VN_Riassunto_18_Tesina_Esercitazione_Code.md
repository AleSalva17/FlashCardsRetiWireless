# 18 — Tesina / Esercitazione Orale: Simulatore DES & Teoria delle Code

> **In una frase — Cosa ho fatto nell'esercitazione e cosa dimostrano i risultati:**  
> Ho sviluppato in Python un **simulatore ad eventi discreti (DES)** basato su coda a priorità (`heapq`), *warm-up* iniziale e repliche Monte Carlo (con intervalli di confidenza al $95\%$) per validare sperimentalmente i modelli di Teoria delle Code del corso — **$M/M/1$ vs $D/D/1$**, **Legge di Little & SLA**, **Erlang-B ricorsiva & Insensibilità $M/G/m/m$**, **economie di scala DHCP**, **centralino PABX** e **Teorema PASTA**.

---

## 1. Apertura & Architettura del Simulatore (da dire in 1 minuto)

Se il professore chiede *"Cosa hai fatto?"* e *"Come hai costruito il simulatore?"*, segui questi 4 punti:

1. **Event-driven con `heapq` (nessun passo fisso):** invece di avanzare a scatti fissi di tempo (che sprecherebbe CPU e introdurrebbe errori di campionamento), l'orologio salta direttamente da un evento (`EVT_ARRIVAL` / `EVT_DEPARTURE`) al successivo. A ogni salto $\Delta t$ si accumulano esattamente le aree $N(t)\,\Delta t$ per calcolare le medie temporali senza approssimazioni.
2. **Eliminazione del transitorio (*warm-up*):** poiché a $t=0$ il sistema parte vuoto, scarto i primi `10.000`–`20.000` arrivi per misurare il vero **regime permanente**.
3. **Repliche Monte Carlo & IC al 95%:** ogni punto sperimentale nasce da `8` o `10` repliche indipendenti (con `seed` diversi di `numpy.random.default_rng`), calcolando media e intervallo di confidenza al $95\%$ con i quantili della $t$ di Student.
4. **Struttura pulita in 4 script (`codice/`):**
   - `analytical_models.py`: formule teoriche e **Erlang-B ricorsiva** $B_k = \frac{A_0 B_{k-1}}{k + A_0 B_{k-1}}$ (evita l'overflow di $m!$ e $A_0^m$ quando si dimensionano pool grandi come i 117 IP del DHCP).
   - `des_simulator.py`: motore DES per code $G/G/1$ e sistemi a perdita $M/G/m/m$.
   - `run_experiments.py`: esegue in *single-thread* tutta la campagna sperimentale salvando CSV/JSON in `dati/`.
   - `generate_plots.py`: genera le 6 figure in `grafici/`.

---

## 2. I 3 Esperimenti e i 6 Grafici da Raccontare

### Esperimento 1 — $M/M/1$ vs $D/D/1$, Legge di Little e Percentili SLA (Fig. 3.1 e 3.2)
- **Figura 3.1 (Effetto asintoto e *mismatch* aleatorio):** fissando $1/\mu = 1{,}0\text{ s}$, in $M/M/1$ al crescere di $\rho \to 0{,}95$ esplodono sia il tempo medio di permanenza ($\bar{s}_{\text{teo}} = 20{,}0\text{ s}$, simulato $21{,}6 \pm 3{,}25\text{ s}$) sia l'incertezza della stima. In $D/D/1$, tolta la variabilità, $\bar{s}$ resta piatto a **$1{,}000\text{ s}$** anche a $\rho = 1{,}00$: è la prova che la coda nasce dal *mismatch* aleatorio (il tempo perso quando il servente resta fermo non si recupera nei picchi).
- **Figura 3.2 (Little & SLA):** l'errore relativo sulla Legge di Little ($|\bar{k}-\lambda\bar{s}|/\bar{k}$) resta sotto lo **$0{,}03\%$** su tutto l'intervallo (controllo di contabilità interna). A $\rho = 0{,}70$ (200.000 clienti), l'istogramma segue $s(t) = 0{,}3\,e^{-0{,}3t}$: contro una media di **$3{,}3\text{ s}$**, il $90^\circ$ percentile supera i $7{,}5\text{ s}$ e il $95^\circ$ sfiora i **$10\text{ s}$** ($\approx 3\times$ la media) $\to$ **negli SLA la sola media non basta!**

### Esperimento 2 — Erlang-B Ricorsiva e Teorema di Insensibilità $M/G/m/m$ (Fig. 3.3 e 3.4)
- **Figura 3.3 (Erlang-B ricorsiva):** per $m \in \{2, 5, 10, 20\}$, le stime DES aderiscono perfettamente alle curve teoriche in scala semilogaritmica dal $0{,}1\%$ fino oltre il $50\%$ di blocco.
- **Figura 3.4 & Tabella 3.2 (Insensibilità $M/G/10/10$ a $A_0 = 10\text{ Erl}$):** cambiando la distribuzione dei tempi di servizio a parità di media $1/\mu = 1$ — **Deterministica** ($\text{CV}=0{,}00$), **Uniforme** ($\text{CV}=0{,}58$), **Esponenziale** ($\text{CV}=1{,}00$) e **Log-normale** a coda pesante ($\text{CV}=1{,}31$) — la probabilità di blocco resta sempre intorno al **$21{,}46\%$**. Conta solo la media, non la forma né la varianza!

### Esperimento 3 — Casi Studio DHCP, PABX/RTN e Teorema PASTA (Fig. 3.5 e 3.6)
- **Figura 3.5 (Economie di scala DHCP, $100\text{ Erl}$, $B \le 1\%$):** passare da `100` subnet isolate (`5` IP ciascuna = **`500` IP**, efficienza $\eta = 19{,}9\%$) a **1 LAN centralizzata** richiede solo **`117` IP** (**risparmio del `76,6%`**) con efficienza che sale all'**`84,5%`**. È la base matematica del *resource pooling* in OpenStack e Kubernetes.
- **Figura 3.6 sx (Centralino PABX/RTN da `28` linee):** per $16\text{ Erl}$ nominali ($320\text{ ch/h}$) e $B \le 1\%$ servirebbero $m_{\min}=25$ linee; con schede in moduli da `4` se ne installano `28` ($7$ moduli). Regge fino a $A_{\max} \approx 18{,}6\text{ Erl}$ ($373\text{ ch/h}$), ma appena un picco arriva a $20{,}4\text{ Erl}$ ($+9{,}5\%$ oltre il limite) il blocco raddoppia fuori SLA al **`2,2%`** fino al `13,5%` a $28\text{ Erl}$.
- **Figura 3.6 dx (Test PASTA a $\rho = 0{,}50$):** in $M/M/1$ l'occupazione vista da un osservatore esterno (`49,9%`) coincide con quella vista dai clienti in arrivo (`49,8%`). In $D/D/1$ (arrivi ogni $2\text{ s}$, servizio $1\text{ s}$) il servente lavora sempre il `50,0%` del tempo, ma gli arrivi trovano il sistema libero nel `100%` dei casi (**`0,0%` occupato**): senza arrivi Poissoniani PASTA cade.

---

## 3. Domande tipiche del Professore sull'Esercitazione

- ***"Perché nella Log-normale hai imposto $m_{\ln} = \ln(1/\mu) - \sigma^2/2$?"*** → Perché la media di una Log-normale è $e^{m_{\ln}+\sigma^2/2}$: sottraendo $\sigma^2/2$ mantengo la media esattamente uguale a $1/\mu = 1$ come nelle altre distribuzioni, isolando il solo effetto della varianza.
- ***"Il Teorema di Insensibilità vale anche per $M/G/1$?"*** → **No!** In $M/G/1$ (coda infinita) il tempo d'attesa dipende dalla varianza (formula di Pollaczek-Khinchine); l'insensibilità vale per sistemi a perdita pura **$M/G/m/m$** (e $M/G/\infty$).
- ***"Perché gestisci prima `EVT_DEPARTURE = 0` di `EVT_ARRIVAL = 1` a parità di timestamp?"*** → Così il servente che si libera all'istante $t$ è immediatamente disponibile per l'eventuale arrivo allo stesso istante $t$ (fondamentale in $D/D/1$ a $\rho=1$).
