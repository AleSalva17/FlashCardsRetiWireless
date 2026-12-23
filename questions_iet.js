// Database Domande d'Esame Orali Svolte - Information and Estimation Theory
// Lezioni 01 (20 febbraio) e 02 (21 febbraio)
window.IET_QUESTIONS = [
  {
    "id": "iet_prof_01",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 1,
    "title": "I due limiti fondamentali di Shannon (H e C) e i tre livelli della comunicazione",
    "question": "Quali sono i due limiti fondamentali introdotti da Claude Shannon, quando è possibile una comunicazione affidabile e come si collocano rispetto ai tre livelli di Shannon-Weaver?",
    "topic": "Lez. 01 — Origini, Source/Channel Coding ed Entropia Discreta",
    "topic_short": "Lez. 01 · Fondamenti",
    "note": "Lezione 01 — 20 febbraio",
    "answer": "La teoria matematica della comunicazione (Shannon, 1948) fissa due limiti fondamentali:\n- **Entropia della sorgente $H$:** limite minimo medio (in bit/simbolo) alla **compressione senza perdita (*lossless*)**.\n- **Capacità di canale $C$:** massimo tasso di informazione trasmissibile in modo affidabile su un canale rumoroso.\n\nLa comunicazione essenzialmente priva di errori è possibile se **$H < C$**.\n\n#### I 3 livelli di Shannon-Weaver\n1. **Livello A (Tecnico):** accuratezza nella trasmissione dei simboli/bit — è l'ambito proprio della teoria classica di Shannon.\n2. **Livello B (Semantico):** trasmissione del significato.\n3. **Livello C (Efficacia):** impatto sul comportamento del ricevente.",
    "oral_tips": [
      "1. Ricorda il collegamento con la complessità di Kolmogorov $K$ (programma minimo che genera i dati).",
      "2. Specifica che comprimere sotto $H$ o trasmettere sopra $C$ introduce errori o distorsione."
    ],
    "tags": ["shannon", "entropia", "capacita", "livelli"]
  },
  {
    "id": "iet_prof_02",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 2,
    "title": "Canale Simmetrico Binario (BSC) e limiti del codice a ripetizione R3",
    "question": "Descrivere il Canale Simmetrico Binario (BSC) e calcolare la probabilità di errore del codice a ripetizione R3 con decodifica a maggioranza. Perché non basta per raggiungere la capacità C?",
    "topic": "Lez. 01 — Origini, Source/Channel Coding ed Entropia Discreta",
    "topic_short": "Lez. 01 · Channel Coding",
    "note": "Lezione 01 — 20 febbraio",
    "answer": "Nel **BSC($p$)** ogni bit trasmesso viene invertito con probabilità $p$ e ricevuto correttamente con probabilità $1-p$.\n\nCon il **codice a ripetizione $R_3$** (`0 -> 000`, `1 -> 111`) e decisione a **maggioranza**, si commette errore se il canale inverte $2$ o $3$ bit:\n$$P_e = \\binom{3}{2}p^2(1-p) + p^3 = 3p^2(1-p) + p^3$$\nCon $p = 0{,}1$, l'errore scende a $P_e = 0{,}028$ ($2{,}8\\%$), ma il tasso (*rate*) crolla a $R = 1/3$.\n\n**Limite:** aumentando le ripetizioni $n \\to \\infty$ l'errore tende a $0$, ma anche il rate $R = 1/n \\to 0$. I codici ottimi di Shannon mantengono invece un **rate positivo** ($R < C$) con $P_e \\to 0$.",
    "oral_tips": [
      "1. Mostra chiaramente il calcolo numerico per $p=0{,}1$: $3(0{,}01)(0{,}9) + 0{,}001 = 0{,}028$.",
      "2. Evidenzia il contrasto tra rate $\\to 0$ della ripetizione e rate positivo garantito da Shannon."
    ],
    "tags": ["bsc", "ripetizione", "channel-coding"]
  },
  {
    "id": "iet_prof_03",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 3,
    "title": "Definizione di Entropia Discreta, assiomi, invarianza ed Entropia Binaria H(p)",
    "question": "Definire l'entropia di una variabile aleatoria discreta, spiegarne gli assiomi, l'invarianza rispetto ai valori dei simboli e l'andamento dell'entropia binaria H(p).",
    "topic": "Lez. 01 — Origini, Source/Channel Coding ed Entropia Discreta",
    "topic_short": "Lez. 01 · Entropia",
    "note": "Lezione 01–02 — 20/21 febbraio",
    "answer": "Data una V.A. discreta $X$ con PMF $p(x)$:\n$$H(X) = -\\sum_{x \\in \\mathcal{X}} p(x)\\log_2 p(x) = \\mathbb{E}\\!\\left[\\log_2 \\frac{1}{p(X)}\\right] \\ge 0$$\ncon $0\\log_2 0 = 0$. Dipende **unicamente dalle probabilità**, non dalle etichette/valori dei simboli.\n\n- **Assiomi:** normalizzazione $H_2(1/2,1/2)=1$, continuità e raggruppamento (additività).\n- **Entropia binaria:** $H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ è simmetrica attorno a $p=1/2$, concava, nulla in $p=0,1$ e massima in $p=1/2$ ($1\\text{ bit}$).",
    "oral_tips": [
      "1. Ricorda il cambio di base: $H_b(X) = (\\log_b a) H_a(X)$.",
      "2. Collega $\\log(1/p)$ al concetto di sorpresa dell'evento."
    ],
    "tags": ["entropia", "assiomi", "entropia-binaria"]
  },
  {
    "id": "iet_prof_04",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 4,
    "title": "Interpretazione operativa dell'Entropia tramite il gioco delle 20 Domande",
    "question": "Come si interpreta operativamente l'entropia tramite il gioco delle domande binarie sì/no ('20 Questions')? Illustrare l'esempio {A, B, C, D}.",
    "topic": "Lez. 02 — 20 Domande, Congiunta, Condizionata, KLD e Informazione Mutua",
    "topic_short": "Lez. 02 · 20 Questions",
    "note": "Lezione 02 — 21 febbraio",
    "answer": "L'entropia $H(X)$ misura il **numero medio minimo di domande binarie (sì/no)** necessarie per identificare il simbolo estratto da $X$.\n\nPer $\\mathcal{X} = \\{A, B, C, D\\}$ con probabilità $(1/2, 1/4, 1/8, 1/8)$:\n1. *«È A?»* $\\to$ Sì ($50\\%$) in $1$ domanda.\n2. *«È B?»* $\\to$ Sì ($25\\%$) in $2$ domande.\n3. *«È C?»* $\\to$ Sì/No ($25\\%$ per $C$ e $D$) in $3$ domande.\n\nMedia: $0{,}5\\cdot 1 + 0{,}25\\cdot 2 + 0{,}25\\cdot 3 = 1{,}75 = \\frac{7}{4} = H(X)$.",
    "oral_tips": [
      "1. Collega l'albero delle domande a un codice a prefisso a lunghezza variabile.",
      "2. Ribadisci che con probabilità diadiche ($2^{-k}$) la lunghezza media raggiunge esattamente $H(X)$."
    ],
    "tags": ["20-questions", "entropia", "albero-binario"]
  },
  {
    "id": "iet_prof_05",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 5,
    "title": "Entropia Congiunta, Condizionata e Regola della Catena (Chain Rule)",
    "question": "Definire entropia congiunta e condizionata, enunciare e dimostrare la Chain Rule per due variabili ed estenderla a n variabili.",
    "topic": "Lez. 02 — 20 Domande, Congiunta, Condizionata, KLD e Informazione Mutua",
    "topic_short": "Lez. 02 · Chain Rule",
    "note": "Lezione 02 — 21 febbraio",
    "answer": "- **Congiunta:** $H(X,Y) = -\\sum_{x,y} p(x,y)\\log_2 p(x,y)$.\n- **Condizionata:** $H(Y|X) = \\sum_x p(x)H(Y|X=x) = -\\sum_{x,y} p(x,y)\\log_2 p(y|x)$.\n- **Chain Rule:** $H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$.\n\n**Dimostrazione:** si sostituisce $p(x,y) = p(x)p(y|x)$ dentro $\\log_2 p(x,y) = \\log_2 p(x) + \\log_2 p(y|x)$; marginalizzando il primo termine su $y$ ($\\sum_y p(x,y) = p(x)$) si ottiene $H(X)$, mentre il secondo termine è $H(Y|X)$.\n\nPer $n$ variabili: $H(X_1, \\dots, X_n) = \\sum_{i=1}^n H(X_i \\mid X_1, \\dots, X_{i-1})$.",
    "oral_tips": [
      "1. Ricorda anche la forma condizionata: $H(X,Y|Z) = H(X|Z) + H(Y|X,Z)$.",
      "2. Sottolinea che nell'esempio $4\\times 4$ $H(X|Y)=11/8 \\neq H(Y|X)=13/8$."
    ],
    "tags": ["congiunta", "condizionata", "chain-rule"]
  },
  {
    "id": "iet_prof_06",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 6,
    "title": "Divergenza di Kullback-Leibler (KLD): definizione, significato e non-metricità",
    "question": "Definire la Divergenza di Kullback-Leibler D(p||q), spiegarne il significato in compressione/statistica e perché non è una vera distanza metrica.",
    "topic": "Lez. 02 — 20 Domande, Congiunta, Condizionata, KLD e Informazione Mutua",
    "topic_short": "Lez. 02 · KLD",
    "note": "Lezione 02 — 21 febbraio",
    "answer": "$$D(p \\| q) = \\sum_{x} p(x)\\log_2\\frac{p(x)}{q(x)} = \\mathbb{E}_p\\!\\left[\\log_2\\frac{p(X)}{q(X)}\\right] \\ge 0$$\n- **Significato:** bit extra sprecati in media per simbolo progettando un codice ottimo per la distribuzione stimata $q$ invece di quella vera $p$. Il termine $\\log(p/q)$ è il *Log-Likelihood Ratio*.\n- **Proprietà:** $D(p \\| q) = 0 \\iff p = q$.\n- **Non è una metrica:** è **asimmetrica** ($D(p \\| q) \\neq D(q \\| p)$) e **non soddisfa la disuguaglianza triangolare**.",
    "oral_tips": [
      "1. Cita le convenzioni: $0\\log(0/q)=0$, $p\\log(p/0)=+\\infty$ ($p>0$).",
      "2. Porta l'esempio binario $r=1/2, s=1/4$: $D(p\\|q) \\approx 0{,}2075$ vs $D(q\\|p) \\approx 0{,}1887\\text{ bit}$."
    ],
    "tags": ["kld", "entropia-relativa", "llr"]
  },
  {
    "id": "iet_prof_07",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 7,
    "title": "Informazione Mutua: definizione da KLD, relazione con le entropie e indipendenza",
    "question": "Definire l'Informazione Mutua I(X;Y) tramite la KLD, ricavarne l'espressione I(X;Y) = H(X) - H(X|Y) e interpretarla operativamente.",
    "topic": "Lez. 02 — 20 Domande, Congiunta, Condizionata, KLD e Informazione Mutua",
    "topic_short": "Lez. 02 · Informazione Mutua",
    "note": "Lezione 02 — 21 febbraio",
    "answer": "$$I(X;Y) = D\\big(p(x,y) \\,\\|\\, p(x)p(y)\\big) = \\sum_{x,y} p(x,y)\\log_2\\frac{p(x,y)}{p(x)p(y)} \\ge 0$$\nSostituendo $p(x,y)=p(y)p(x|y)$ e spezzando il logaritmo:\n$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X,Y)$$\n- **Significato:** quantifica la **riduzione di incertezza su $X$ ottenuta osservando $Y$** (e viceversa).\n- **Indipendenza:** $I(X;Y) = 0 \\iff p(x,y) = p(x)p(y)$.",
    "oral_tips": [
      "1. Visualizzala con il diagramma di Venn come intersezione tra $H(X)$ e $H(Y)$.",
      "2. Collegala all'esempio di Dante: i digrammi hanno $I > 0$, quindi ZIP comprime sotto i $4\\text{ bit/lettera}$."
    ],
    "tags": ["informazione-mutua", "indipendenza", "venn"]
  },
  {
    "id": "iet_prof_08",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 8,
    "title": "Entropia Differenziale h(X), segno negativo e AEP continuo (Insieme Tipico)",
    "question": "Definire l'entropia differenziale h(X), spiegare perché può essere negativa e illustrare l'AEP continuo tramite il volume dell'insieme tipico.",
    "topic": "Lez. 03–04 — Entropia Differenziale, AEP Continuo, Quantizzazione e Mutua",
    "topic_short": "Lez. 03 · Entropia Differenziale",
    "note": "Lezione 03 — 20 marzo",
    "answer": "Per una V.A. continua $X$ con PDF $f(x)$ e supporto $S$:\n$$h(X) = -\\int_S f(x)\\log_2 f(x)\\,dx$$\nPuò essere **negativa** perché $f(x)$ è una densità e può superare $1$ (es. $\\mathcal{U}(0,a)$ ha $h = \\log_2 a < 0$ se $a < 1$), mentre $2^{h(X)}$ misura il **volume effettivo del supporto** ($\\ge 0$).\n\nPer sequenze i.i.d., l'AEP continuo garantisce $-\\frac{1}{n}\\log_2 f(X_1^n) \\to h(X)$ in probabilità. L'insieme tipico $A_\\epsilon^{(n)}$ ha probabilità $> 1-\\epsilon$ e **volume minimo** $\\text{Vol}(A_\\epsilon^{(n)}) \\approx 2^{n h(X)}$: dunque $2^{h(X)}$ è il lato equivalente del cubo $n$-dimensionale in cui si concentra la probabilità.",
    "oral_tips": [
      "1. Ricorda anche l'entropia della Normale: $h(\\mathcal{N}(0,\\sigma^2)) = \\frac{1}{2}\\log_2(2\\pi e\\sigma^2)$ bit.",
      "2. Cita che l'entropia è legata al volume del typical set, mentre l'informazione di Fisher alla superficie."
    ],
    "tags": ["entropia-differenziale", "aep", "typical-set"]
  },
  {
    "id": "iet_prof_09",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 9,
    "title": "Quantizzazione a n bit di accuratezza: ponte tra H(X^Delta) e h(X)",
    "question": "Dimostrare e interpretare la relazione H(X^Delta) + log(Delta) -> h(X) per Delta -> 0 e il significato operativo di h(X) + n bit.",
    "topic": "Lez. 03–04 — Entropia Differenziale, AEP Continuo, Quantizzazione e Mutua",
    "topic_short": "Lez. 04 · Quantizzazione",
    "note": "Lezione 03–04 — 20/21 marzo",
    "answer": "Dividendo il supporto in bin di larghezza $\\Delta$ e applicando il teorema del valor medio ($p_i = f(x_i)\\Delta$):\n$$H(X^\\Delta) = -\\sum_i \\Delta f(x_i)\\log_2 f(x_i) - \\log_2\\Delta \\xrightarrow{\\Delta\\to 0} h(X) - \\log_2\\Delta$$\nCon passo binario $\\Delta = 2^{-n}$ ($n$ cifre binarie dopo la virgola), si ha $H(X^\\Delta) \\approx h(X) + n$ bit: è il **numero medio di bit necessari per descrivere $X$ con $n$ bit di accuratezza**.\n\nEsempi: $\\mathcal{U}(0,1) \\implies n$ bit; $\\mathcal{U}(0,1/8) \\implies n-3$ bit; V.A. discreta $\\implies h = -\\infty$.",
    "oral_tips": [
      "1. Ricorda di citare l'ipotesi di integrabilità secondo Riemann di $f(x)\\log f(x)$.",
      "2. Spiega perché in $\\mathcal{U}(0,1/8)$ i primi 3 bit dopo la virgola sono sempre 0."
    ],
    "tags": ["quantizzazione", "riemann", "accuratezza"]
  },
  {
    "id": "iet_prof_10",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 10,
    "title": "Entropia della Normale Multivariata N_n(mu, K) e dimostrazione",
    "question": "Enunciare e dimostrare la formula dell'entropia differenziale di una Normale Multivariata N_n(mu, K).",
    "topic": "Lez. 03–04 — Entropia Differenziale, AEP Continuo, Quantizzazione e Mutua",
    "topic_short": "Lez. 04 · Normale Multivariata",
    "note": "Lezione 04 — 21 marzo",
    "answer": "$$h(X_1, \\dots, X_n) = \\frac{1}{2}\\log_2\\!\\big((2\\pi e)^n |K|\\big)\\text{ bits}$$\n**Dimostrazione:** sostituendo $\\ln f(\\mathbf{x})$ in $-\\int f(\\mathbf{x})\\ln f(\\mathbf{x})\\,d\\mathbf{x}$ esce la costante $\\frac{1}{2}\\ln((2\\pi)^n |K|)$. Il termine quadratico vale $\\frac{1}{2}\\sum_{i,j} \\mathbb{E}[(X_j-\\mu_j)(X_i-\\mu_i)](K^{-1})_{ij} = \\frac{1}{2}\\sum_j (K K^{-1})_{jj} = \\frac{n}{2} = \\frac{1}{2}\\ln(e^n)$. Sommando i due logaritmi e passando in base $2$ si ottiene la formula.",
    "oral_tips": [
      "1. Evidenzia il passaggio chiave in cui $\\mathbb{E}[(X_j-\\mu_j)(X_i-\\mu_i)] = K_{ji}$ produce la traccia di $K K^{-1} = I_n$.",
      "2. Per $n=1$ e $|K|=\\sigma^2$ si ritrova esattamente il caso scalare $\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)$."
    ],
    "tags": ["normale-multivariata", "covarianza", "dimostrazione"]
  },
  {
    "id": "iet_prof_11",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 11,
    "title": "Informazione Mutua Continua: definizione tramite partizioni e caso Gaussiano correlato",
    "question": "Come si definisce universalmente l'Informazione Mutua I(X;Y) nel caso continuo (anche misto/singolare) e quanto vale per due Gaussiane correlate con coefficiente rho?",
    "topic": "Lez. 03–04 — Entropia Differenziale, AEP Continuo, Quantizzazione e Mutua",
    "topic_short": "Lez. 04 · Mutua Continua",
    "note": "Lezione 04 — 21 marzo",
    "answer": "Nel caso continuo, $I(X;Y) = D(f(x,y)\\|f(x)f(y)) = h(X) - h(X|Y)$ rimane ben definita perché nella quantizzazione i termini $-\\log\\Delta$ si elidono.\n\nLa definizione universale (valida anche con atomi o parti singolari tipo Cantor) è il supremum su tutte le partizioni finite $\\mathcal{P}, \\mathcal{Q}$:\n$$I(X;Y) = \\sup_{\\mathcal{P},\\mathcal{Q}} I\\big([X]_{\\mathcal{P}};\\, [Y]_{\\mathcal{Q}}\\big)$$\n\nPer $(X,Y) \\sim \\mathcal{N}_2(\\mathbf{0}, K)$ con varianza $\\sigma^2$ e correlazione $\\rho$, si ha $|K| = \\sigma^4(1-\\rho^2)$ e quindi:\n$$I(X;Y) = h(X)+h(Y)-h(X,Y) = -\\frac{1}{2}\\log_2(1-\\rho^2)$$\n($\\rho=0 \\implies 0$; $\\rho=\\pm 1 \\implies +\\infty$).",
    "oral_tips": [
      "1. Ricorda perché si usa $\\sup$ invece di $\\max$: il limite raffinando le partizioni può non appartenere all'insieme.",
      "2. Per la KLD continua $D(f\\|g)$, cita la condizione $\\text{supp}(f) \\subseteq \\text{supp}(g)$."
    ],
    "tags": ["informazione-mutua", "partizioni", "gaussiane-correlate"]
  },
  {
    "id": "iet_prof_12",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 12,
    "title": "Disuguaglianza dell'informazione D(f||g) >= 0, Hadamard e trasformazioni lineari",
    "question": "Dimostrare D(f||g) >= 0 tramite Jensen, ricavare la disuguaglianza di Hadamard e spiegare come varia h(X) sotto traslazioni e trasformazioni lineari.",
    "topic": "Lez. 05 — Disuguaglianze su h(X), Hadamard, Max Entropia e MSE",
    "topic_short": "Lez. 05 · Disuguaglianze & Scala",
    "note": "Lezione 05 — 24 marzo",
    "answer": "- **KLD $\\ge 0$:** $-D(f\\|g) = \\mathbb{E}_f[\\log(g/f)] \\le \\log\\mathbb{E}_f[g/f] = \\log\\int_S g \\le 0$ per concavità di $\\log$ (Jensen). Ne segue $h(X|Y) \\le h(X)$ e $h(X_1^n) \\le \\sum_i h(X_i)$.\n- **Hadamard:** applicando $h(X_1^n) \\le \\sum_i h(X_i)$ a $\\mathcal{N}_n(\\mathbf{0}, K)$ si semplifica $(2\\pi e)^n$ e si ottiene $|K| \\le \\prod_i K_{ii}$.\n- **Trasformazioni:** $h(X+c)=h(X)$, $h(aX)=h(X)+\\log|a|$ e $h(A\\mathbf{X})=h(\\mathbf{X})+\\log|\\det A|$.",
    "oral_tips": [
      "1. Specifica che D(f||g) = 0 vale sse f = g quasi ovunque (a.e.).",
      "2. Ricorda perché serve |a| in h(aX): la densità si allarga e si abbassa di |a|."
    ],
    "tags": ["jensen", "hadamard", "trasformazioni-lineari"]
  },
  {
    "id": "iet_prof_13",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 13,
    "title": "Teorema di Massima Entropia della Gaussiana e Bound MSE sull'Errore di Stima",
    "question": "Dimostrare che la Normale Multivariata massimizza l'entropia differenziale a parità di covarianza K e ricavare il limite inferiore sull'errore quadratico medio (MSE).",
    "topic": "Lez. 05 — Disuguaglianze su h(X), Hadamard, Max Entropia e MSE",
    "topic_short": "Lez. 05 · Max Entropia & MSE",
    "note": "Lezione 05 — 24 marzo",
    "answer": "**Massima Entropia:** presa $g$ con covarianza $K$ e $\\phi_K \\sim \\mathcal{N}_n(\\mathbf{0}, K)$, $0 \\le D(g\\|\\phi_K) = -h(g) - \\int g\\log\\phi_K$. Poiché $\\mathbb{E}_g[\\mathbf{X}^T K^{-1}\\mathbf{X}] = \\text{tr}(K^{-1}K) = n$ dipende solo da $K$, $\\int g\\log\\phi_K = -h(\\phi_K)$, quindi $h(g) \\le h(\\phi_K)$.\n\n**Bound MSE:** $\\mathbb{E}[(X-\\hat{X})^2] \\ge \\text{Var}(X) \\ge \\frac{1}{2\\pi e}e^{2h(X)}$ (invertendo $h(X) \\le \\frac{1}{2}\\ln(2\\pi e\\,\\text{Var}(X))$). Con osservazione $Y$: $\\mathbb{E}[(X-\\hat{X}(Y))^2] \\ge \\frac{1}{2\\pi e}e^{2h(X|Y)}$.",
    "oral_tips": [
      "1. Evidenzia che il lower bound MSE è invalicabile per qualsiasi stimatore.",
      "2. Nel caso condizionato l'ottimo è raggiunto dalla media condizionata E[X|Y] nel caso gaussiano."
    ],
    "tags": ["massima-entropia", "gaussiana", "mse", "stima"]
  },
  {
    "id": "iet_prof_14",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 14,
    "title": "Quantizzazione ottima di una Gaussiana a 1 bit e Algoritmo di Lloyd-Max",
    "question": "Ricavare i punti di riproduzione ottimali per quantizzare a 1 bit X ~ N(0, sigma^2) e spiegare l'algoritmo iterativo di Lloyd-Max per R >= 2 bit.",
    "topic": "Lez. 06 — Rate-Distortion, Gaussiana a 1 Bit e Algoritmo di Lloyd-Max",
    "topic_short": "Lez. 06 · Lloyd-Max & 1 Bit",
    "note": "Lezione 06 — 27 marzo",
    "answer": "**Caso $R=1$ bit:** per simmetria la soglia è $x=0$. I punti di riproduzione ottimali sono le medie condizionate $\\pm\\mathbb{E}[X \\mid X \\ge 0] = \\pm\\int_0^{+\\infty} 2x f_X(x)\\,dx = \\pm\\sqrt{\\frac{2}{\\pi}}\\,\\sigma \\approx \\pm 0{,}7979\\,\\sigma$.\n\n**Caso $R \\ge 2$ bit (Lloyd-Max):** partendo da un codebook iniziale di $2^R$ punti, alterna:\n1. **Regioni di Voronoi** (punti medi tra centri adiacenti in $1$D).\n2. **Centroidi** (medie condizionate sulla PDF in ciascuna regione).\nLa distorsione decresce monotonicamente fino a un minimo locale (arresto su $\\Delta D < \\text{tol}$).",
    "oral_tips": [
      "1. Ricorda il trucco dell'integrale: derivata di exp(-x^2/(2 sigma^2)).",
      "2. Evidenzia che Lloyd-Max converge a un minimo locale, quindi l'inizializzazione conta."
    ],
    "tags": ["rate-distortion", "lloyd-max", "voronoi", "quantizzazione"]
  },
  {
    "id": "iet_prof_15",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 15,
    "title": "Teorema Rate-Distortion, RD Binaria (BSC) e RD Gaussiana (6 dB/bit)",
    "question": "Enunciare il Teorema Rate-Distortion e dimostrare R(D) per una sorgente Bern(p) (distorsione di Hamming) e per una sorgente Gaussiana N(0, sigma^2) (MSE), spiegando la regola dei 6 dB/bit.",
    "topic": "Lez. 07–10 — Distorsione, Teorema RD, RD Binaria/Gaussiana, LBG e Water-Filling",
    "topic_short": "Lez. 08–09 · RD Binaria & Gaussiana",
    "note": "Lezioni 08–09 — 31 marzo / 3 aprile",
    "answer": "**Teorema RD:** $R(D) = \\min_{p(\\hat{x}|x):\\,\\mathbb{E}[d(X,\\hat{X})]\\le D} I(X;\\hat{X})$ (funzione convessa non crescente).\n\n- **Binaria ($p \\le 1/2$):** $R(D) = H(p) - H(D)$ per $0 \\le D \\le p$, $0$ per $D > p$. Lower bound via $H(X\\oplus\\hat{X}|\\hat{X}) \\le H(D)$; raggiungibilità tramite **BSC($D$)** con $\\Pr(\\hat{X}=1) = \\frac{p-D}{1-2D}$.\n- **Gaussiana $\\mathcal{N}(0,\\sigma^2)$:** $R(D) = \\frac{1}{2}\\log_2(\\sigma^2/D)$ per $0 \\le D \\le \\sigma^2$, $0$ per $D > \\sigma^2$. Lower bound via massima entropia della Gaussiana; raggiungibilità tramite canale additivo $X = \\hat{X} + Z$ ($\\hat{X}\\sim\\mathcal{N}(0,\\sigma^2-D), Z\\sim\\mathcal{N}(0,D)$).\n- **Regola dei $6\\text{ dB/bit}$:** $D(R) = \\sigma^2 2^{-2R}$; ogni bit aggiunto riduce l'MSE di un fattore $4$ ($-6\\text{ dB}$).",
    "oral_tips": [
      "1. Ricorda il confronto a 1 bit: 0,25 sigma^2 (limite RD) contro 0,3633 sigma^2 (scalare ottimo).",
      "2. Specifica sempre il ramo R(D) = 0 quando D supera p o sigma^2."
    ],
    "tags": ["rate-distortion", "bern", "gaussiana", "bsc", "6db"]
  },
  {
    "id": "iet_prof_16",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 16,
    "title": "Quantizzazione Vettoriale (Sphere Packing, LBG) e Reverse Water-Filling",
    "question": "Spiegare perché la Quantizzazione Vettoriale supera quella scalare anche per sorgenti indipendenti e descrivere il Reverse Water-Filling per sorgenti Gaussiane parallele.",
    "topic": "Lez. 07–10 — Distorsione, Teorema RD, RD Binaria/Gaussiana, LBG e Water-Filling",
    "topic_short": "Lez. 09–10 · VQ & Water-Filling",
    "note": "Lezioni 09–10 — 3–4 aprile",
    "answer": "**Quantizzazione Vettoriale (VQ):** oltre a sfruttare la correlazione (es. altezza/peso), anche per sorgenti indipendenti evita gli angoli rari di una griglia cartesiana (guadagno $0{,}3\\text{ dB}$ su Laplaciana 2D) e dispone i centroidi secondo l'**impacchettamento ottimale delle sfere** (griglia **esagonale** in 2D, algoritmo LBG su training set).\n\n**Reverse Water-Filling ($m$ Gaussiane parallele):**\n$$R(D) = \\sum_{i=1}^m \\frac{1}{2}\\log_2\\frac{\\sigma_i^2}{D_i}, \\qquad D_i = \\min(\\lambda, \\sigma_i^2), \\qquad \\sum_{i=1}^m D_i = D$$\nLe componenti con $\\sigma_i^2 \\le \\lambda$ ricevono **$0$ bit** (ricostruite con $0$), mentre alle altre si assegna distorsione residua comune $\\lambda$.",
    "oral_tips": [
      "1. Cita il miglioramento numerico visto in MATLAB su Gaussiana scorrelata: da 0,0344 (scalare) a 0,02936 (LBG 2D).",
      "2. Nel Reverse Water-Filling evidenzia il significato fisico del livello d'acqua lambda."
    ],
    "tags": ["vq", "lbg", "sphere-packing", "water-filling"]
  },
  {
    "id": "iet_prof_17",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 17,
    "title": "Codici Universali: Gallager-Ryabko, Laplace vs Krichevsky-Trofimov",
    "question": "Definire la ridondanza minimax, enunciare il Teorema di Gallager-Ryabko e confrontare gli stimatori sequenziali di Laplace e Krichevsky-Trofimov per sequenze binarie.",
    "topic": "Lez. 11–14 — Codici Universali, Laplace/KT, Codifica Aritmetica e Lempel-Ziv",
    "topic_short": "Lez. 11–12 · Universali & KT",
    "note": "Lezioni 11–12 — 14–17 aprile",
    "answer": "**Ridondanza Minimax:** $R^* = \\min_q \\max_\\theta D(p_\\theta \\| q)$.\n**Teorema di Gallager-Ryabko:** $R^*$ coincide con la capacità $C = \\max_{\\pi(\\theta)} I(\\theta; X)$ del canale fittizio $\\theta \\to X$ con righe $p_\\theta$, e $q^*(x) = \\sum_\\theta \\pi^*(\\theta) p_\\theta(x)$.\n\nPer sequenze binarie ($k_i$ uno nei primi $i$ bit):\n- **Laplace** (prior uniforme $\\mathcal{U}(0,1)$): $q(x_{i+1}=1\\mid x^i) = \\frac{k_i+1}{i+2}$; ai bordi $k=0, n$ il bound uniforme peggiora a $\\log_2 n$.\n- **Krichevsky-Trofimov** (prior $\\text{Beta}(1/2, 1/2)$): $q_{1/2}(x_{i+1}=1\\mid x^i) = \\frac{k_i+1/2}{i+1}$, garantendo un bound uniforme $\\le n H(k/n) + \\frac{1}{2}\\log_2 n + \\log_2\\frac{\\pi}{8}$ per ogni sequenza.",
    "oral_tips": [
      "1. Ricorda che l'approccio offline a 2 stadi (inviare k e l'indice) costa circa 1/2 log2(n) bit extra.",
      "2. Spiega che la Beta(1/2, 1/2) dà più massa vicino a 0 e 1 rispetto alla uniforme."
    ],
    "tags": ["universali", "gallager-ryabko", "laplace", "krichevsky-trofimov"]
  },
  {
    "id": "iet_prof_18",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 18,
    "title": "Codifica Aritmetica e Algoritmi di Lempel-Ziv (LZ77, LZ78, LZW)",
    "question": "Spiegare il funzionamento della Codifica Aritmetica (e perché supera Huffman) e confrontare gli algoritmi a dizionario LZ77, LZ78 e LZW.",
    "topic": "Lez. 11–14 — Codici Universali, Laplace/KT, Codifica Aritmetica e Lempel-Ziv",
    "topic_short": "Lez. 13–14 · Aritmetica & LZ",
    "note": "Lezioni 13–14 — 18–21 aprile",
    "answer": "**Codifica Aritmetica:** mappa la sequenza $x^n$ in un sottointervallo di $[0,1)$ di ampiezza $P(x^n)$ e codifica il punto medio con $\\lceil\\log_2(1/P(x^n))\\rceil+2$ bit (Shannon-Fano-Elias), evitando lunghezze intere per simbolo e lavorando con precisione finita tramite riscalamento.\n\n**Lempel-Ziv:**\n- **LZ77:** finestra scorrevole $W$, token `(0, C)` o `(1, P, L)` (`gzip`, `PNG`); asintoticamente ottimo via tempo di ricorrenza $R_n$.\n- **LZ78:** albero delle frasi più corte mai viste, emette `(prefisso, simbolo)`.\n- **LZW:** pre-popola il dizionario con l'alfabeto e trasmette solo indici in 1 passata (`compress`, `GIF`).",
    "oral_tips": [
      "1. Ricorda il lemma U = F(Y) ~ U[0,1] alla base della codifica aritmetica.",
      "2. Tutti raggiungono il tasso entropico H(X) su sorgenti stazionarie ergodiche senza conoscere la PMF."
    ],
    "tags": ["aritmetica", "lz77", "lz78", "lzw"]
  },
  {
    "id": "iet_prof_19",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 19,
    "title": "Blahut-Arimoto, Information Bottleneck e Deep Neural Networks",
    "question": "Illustrare l'algoritmo di Blahut-Arimoto, il principio dell'Information Bottleneck e la sua interpretazione delle Deep Neural Networks sul piano informativo.",
    "topic": "Lez. 15 — Blahut-Arimoto, Information Bottleneck e Deep Neural Networks",
    "topic_short": "Lez. 15 · Information Bottleneck",
    "note": "Lezione 15 — 28 aprile",
    "answer": "**Blahut-Arimoto:** calcola $R(D)$ tramite minimizzazione alternata a 2 passi per $\\lambda$ fissato (pendenza $-1/\\lambda$).\n\n**Information Bottleneck (IB):** per $Y \\to X \\to \\hat{X}$, minimizza $\\mathcal{L} = I(X;\\hat{X}) - \\beta I(\\hat{X}; Y)$ tramite 3 equazioni autoconsistenti iterative, facendo emergere naturalmente la distorsione $d_{IB}(x;\\hat{x}) = D_{KL}(p(y|x)\\|p(y|\\hat{x}))$ con media $I(X;Y|\\hat{X})$.\n\n**DNN:** gli strati nascosti formano una catena di Markov soggetta alla Data Processing Inequality $I(Y;X) \\ge I(Y;\\mathbf{h}_1) \\ge \\dots \\ge I(Y;\\hat{Y})$. Gli strati profondi comprimono le feature irrilevanti di $X$ riducendo *complexity gap* $\\Delta C$ e *generalization gap* $\\Delta G$.",
    "oral_tips": [
      "1. Evidenzia che nell'IB la distorsione non va scelta a priori come nella RD classica.",
      "2. Spiega il ruolo di beta > 0 nel bilanciare compressione e rilevanza su Y."
    ],
    "tags": ["blahut-arimoto", "information-bottleneck", "dnn", "dpi"]
  },
  {
    "id": "iet_prof_20",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 20,
    "title": "Data Processing Inequality, Statistiche Sufficienti e Disuguaglianza di Fano",
    "question": "Dimostrare la Data Processing Inequality (DPI), definire le statistiche sufficienti in termini informativi ed enunciare la disuguaglianza di Fano.",
    "topic": "Mod. 02B — Disuguaglianze, DPI e Fano (lec02)",
    "topic_short": "Mod. 02B · DPI & Fano",
    "note": "Modulo Integrativo 02B — lec02 pp. 40–55",
    "answer": "**DPI:** se $X \\to Y \\to Z$, espandiamo $I(X; Y, Z)$ in due modi: $I(X; Z) + I(X; Y\\mid Z) = I(X; Y) + I(X; Z\\mid Y)$. Poiché $I(X; Z\\mid Y) = 0$ (Markovianità) e $I(X; Y\\mid Z) \\ge 0$, segue $I(X; Y) \\ge I(X; Z)$. Nessun processamento $g(Y)$ crea informazione su $X$.\n\n**Statistiche sufficienti:** $T(X)$ è sufficiente per $\\theta$ se $I(\\theta; T(X)) = I(\\theta; X)$, ovvero $\\theta \\to T(X) \\to X$.\n\n**Disuguaglianza di Fano:** per $\\hat{X}=g(Y)$ e $P_e = \\Pr(\\hat{X}\\ne X)$, vale $H(P_e) + P_e \\log|\\mathcal{X}| \\ge H(X\\mid \\hat{X}) \\ge H(X\\mid Y)$, da cui $P_e \\ge \\frac{H(X\\mid Y)-1}{\\log|\\mathcal{X}|}$.",
    "oral_tips": [
      "1. Ricorda anche che H(X|Y) <= H(X) vale solo in media su Y, non per ogni singolo valore y.",
      "2. Cita gli esempi classici di statistica sufficiente: somma per Bernoulli, media per Normale, (min, max) per Uniforme."
    ],
    "tags": ["dpi", "statistiche-sufficienti", "fano", "markov"]
  },
  {
    "id": "iet_prof_21",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 21,
    "title": "AEP Discreto, Insieme Tipico e Teorema di Compressione",
    "question": "Enunciare e dimostrare il teorema AEP nel caso discreto, definire l'insieme tipico A_eps^(n) con le sue 3 proprietà e spiegare come fonda la compressione dei dati.",
    "topic": "Mod. 02C — AEP Discreto e Typical Set (lec03)",
    "topic_short": "Mod. 02C · AEP Discreto",
    "note": "Modulo Integrativo 02C — lec03 pp. 1–14",
    "answer": "**AEP:** per $X_1^n$ i.i.d. $\\sim p(x)$, $-\\frac{1}{n}\\log p(X_1^n) = \\frac{1}{n}\\sum (-\\log p(X_i)) \\xrightarrow{P} \\mathbb{E}[-\\log p(X)] = H(X)$ per la Legge Debole dei Grandi Numeri.\n\n**Insieme Tipico $A_\\epsilon^{(n)}$:** sequenze $x^n$ con $2^{-n(H+\\epsilon)} \\le p(x^n) \\le 2^{-n(H-\\epsilon)}$.\n1. Tutte le sequenze in $A_\\epsilon^{(n)}$ hanno probabilità $\\approx 2^{-nH}$ (equipartizione).\n2. $\\Pr(A_\\epsilon^{(n)}) > 1 - \\epsilon$ per $n$ grande.\n3. $(1-\\epsilon)2^{n(H-\\epsilon)} \\le |A_\\epsilon^{(n)}| \\le 2^{n(H+\\epsilon)}$.\n\n**Compressione:** premettendo `0` + indice in $A_\\epsilon^{(n)}$ ($\\approx nH$ bit) e `1` + indice in $\\mathcal{X}^n$ per le altre sequenze, la lunghezza attesa per simbolo tende a $H(X)$.",
    "oral_tips": [
      "1. Mostra la dimostrazione semplice dei due bound su |A_eps^(n)| usando sum p(x^n) <= 1 e Pr(A_eps^(n)) > 1 - eps.",
      "2. Collega questo risultato all'AEP continuo della Lezione 03 (dove i volumi sostituiscono le cardinalità)."
    ],
    "tags": ["aep", "typical-set", "wlln", "compressione"]
  },
  {
    "id": "iet_prof_22",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 22,
    "title": "Processi Stocastici, Catene di Markov ed Entropy Rate",
    "question": "Definire l'entropy rate H(X) e H'(X), dimostrare che coincidono per processi stazionari e calcolare l'entropy rate di una catena di Markov stazionaria.",
    "topic": "Mod. 02D — Markov & Entropy Rate (lec04)",
    "topic_short": "Mod. 02D · Markov & Entropy Rate",
    "note": "Modulo Integrativo 02D — lec04 pp. 1–21",
    "answer": "**Definizioni:** $H(\\mathcal{X}) = \\lim_{n\\to\\infty}\\frac{1}{n}H(X_1^n)$ e $H'(\\mathcal{X}) = \\lim_{n\\to\\infty}H(X_n\\mid X_1^{n-1})$.\n\n**Dimostrazione per processi stazionari:** per stazionarietà e condizionamento, $a_n = H(X_n \\mid X_1^{n-1})$ è non negativa e non crescente, quindi converge a $H'(\\mathcal{X})$. Per la chain rule, $\\frac{1}{n}H(X_1^n) = \\frac{1}{n}\\sum_{i=1}^n a_i$; per il **Lemma di Cesàro**, anche la media converge allo stesso limite $H'(\\mathcal{X})$.\n\n**Catena di Markov:** $H(X_n\\mid X_1^{n-1}) = H(X_2\\mid X_1) = -\\sum_{i,j} \\mu_i P_{ij} \\log P_{ij}$, dove $\\boldsymbol{\\mu} P = \\boldsymbol{\\mu}$.",
    "oral_tips": [
      "1. Ricorda i due passaggi chiave: decrescenza di a_n (stazionarietà + conditioning reduces entropy) e Lemma di Cesàro.",
      "2. Accenna alla 2a legge della termodinamica: D(mu_n || mu) è non crescente nel tempo."
    ],
    "tags": ["markov", "entropy-rate", "cesaro", "stazionarieta"]
  },
  {
    "id": "iet_prof_23",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 23,
    "title": "Disuguaglianza di Kraft-McMillan, Codici Ottimi e Ottimalità di Huffman",
    "question": "Enunciare la disuguaglianza di Kraft e il teorema di McMillan, ricavare i limiti H(X) <= L* < H(X)+1 e spiegare la costruzione e l'ottimalità del codice di Huffman.",
    "topic": "Mod. 02E — Kraft, Codici Ottimi e Huffman (lec05–06)",
    "topic_short": "Mod. 02E · Kraft & Huffman",
    "note": "Modulo Integrativo 02E — lec05–06",
    "answer": "**Kraft & McMillan:** un codice prefisso (e per McMillan qualsiasi codice UD) $D$-ario di lunghezze $l_i$ esiste sse $\\sum_i D^{-l_i} \\le 1$. Quindi i codici UD non battono quelli prefissi.\n\n**Limiti su $L^*$:** $L - H_D(X) = D(\\mathbf{p}\\|\\mathbf{r}) + \\log_D(1/c) \\ge 0$ (uguaglianza sse $p$ è $D$-adica). Scegliendo $l_i = \\lceil \\log_D(1/p_i) \\rceil$ (Shannon) si ottiene $H_D(X) \\le L^* < H_D(X) + 1$.\n\n**Huffman:** fonde ricorsivamente i $D$ simboli meno probabili (con simboli dummy a probabilità $0$ se necessario). È ottimo perché ogni codice ottimo si può ridurre a forma canonica dove le due codeword più lunghe differiscono solo nell'ultimo bit e corrispondono a $p_{m-1}, p_m$, procedendo poi per induzione sulla riduzione di Huffman.",
    "oral_tips": [
      "1. Ricorda l'interpretazione su albero D-ario di Kraft: ogni codeword di lunghezza l_i pota D^(l_max - l_i) foglie.",
      "2. Se chiedono il 'Wrong Code', rispondi subito che usare q al posto di p costa esattamente D(p || q) bit extra."
    ],
    "tags": ["kraft", "mcmillan", "huffman", "shannon"]
  }
];
