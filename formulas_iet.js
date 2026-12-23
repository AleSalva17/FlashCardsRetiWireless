// Formulario di Information and Estimation Theory
// Lezioni 01 (20 febbraio) e 02 (21 febbraio)
window.IET_FORMULAS = [
  {
    "id": "iet_f_1_1",
    "sec": 1,
    "code": "1.1",
    "title": "Errore del Codice a Ripetizione R3 su BSC(p)",
    "category": "1. Fondamenti & Canale BSC",
    "math": "P_e = \\binom{3}{2} p^2 (1-p) + p^3 = 3p^2(1-p) + p^3",
    "parameters": [
      "$p$: probabilità di crossover (inversione di singolo bit) nel Canale Simmetrico Binario (BSC).",
      "$P_e$: probabilità di errore dopo decodifica a maggioranza su blocco di $3$ bit."
    ],
    "purpose": "Mostrare come la ridondanza controllata riduca la probabilità d'errore ($2{,}8\\%$ per $p=0{,}1$) sacrificando il tasso ($R=1/3$).",
    "theory": "Lezione 01 — 20 febbraio",
    "exercises": "Esercizio 1: Canale BSC e codice a ripetizione R3."
  },
  {
    "id": "iet_f_1_2",
    "sec": 1,
    "code": "1.2",
    "title": "Entropia Discreta di Shannon",
    "category": "2. Entropia & Proprietà",
    "math": "H(X) = -\\sum_{x \\in \\mathcal{X}} p(x)\\log_2 p(x) = \\mathbb{E}\\!\\left[\\log_2\\frac{1}{p(X)}\\right] \\ge 0",
    "parameters": [
      "$p(x) = P(X=x)$: funzione di massa di probabilità (PMF) sull'alfabeto $\\mathcal{X}$.",
      "Convenzione di continuità: $0\\log_2 0 = 0$."
    ],
    "purpose": "Misura l'incertezza media della sorgente e il limite inferiore alla lunghezza media della descrizione binaria (in bit).",
    "theory": "Lezione 01–02 — 20/21 febbraio",
    "exercises": "Esercizio 2: Sorgente {A,B,C,D} e gioco delle 20 domande."
  },
  {
    "id": "iet_f_1_3",
    "sec": 1,
    "code": "1.3",
    "title": "Cambio di Base del Logaritmo nell'Entropia",
    "category": "2. Entropia & Proprietà",
    "math": "H_b(X) = (\\log_b a)\\, H_a(X)",
    "parameters": [
      "$a, b > 1$: basi dei logaritmi (es. $a=2$ per bit, $b=e$ per nat)."
    ],
    "purpose": "Mostra che cambiare base del logaritmo equivale a riscalare l'entropia per una costante positiva.",
    "theory": "Lezione 01 — 20 febbraio",
    "exercises": "Conversione tra bit e nat."
  },
  {
    "id": "iet_f_1_4",
    "sec": 1,
    "code": "1.4",
    "title": "Funzione di Entropia Binaria H(p)",
    "category": "2. Entropia & Proprietà",
    "math": "H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)",
    "parameters": [
      "$p \\in [0, 1]$: probabilità del simbolo $1$ in una sorgente Bernoulliana."
    ],
    "purpose": "Caratterizza l'incertezza di una variabile binaria: simmetrica, concava, nulla in $0$ e $1$, massima in $p=1/2$ ($1\\text{ bit}$).",
    "theory": "Lezione 01 — 20 febbraio",
    "exercises": "Calcolo entropia di sorgenti binarie."
  },
  {
    "id": "iet_f_2_1",
    "sec": 2,
    "code": "2.1",
    "title": "Entropia Congiunta H(X, Y)",
    "category": "3. Entropia Multivariata & Chain Rule",
    "math": "H(X, Y) = -\\sum_{x \\in \\mathcal{X}}\\sum_{y \\in \\mathcal{Y}} p(x, y)\\log_2 p(x, y) = -\\mathbb{E}_{p(x,y)}\\!\\left[\\log_2 p(X, Y)\\right]",
    "parameters": [
      "$p(x, y)$: PMF congiunta della coppia $(X, Y)$."
    ],
    "purpose": "Quantifica l'incertezza complessiva della coppia di variabili aleatorie.",
    "theory": "Lezione 02 — 21 febbraio",
    "exercises": "Esercizio 3: Tabella congiunta 4x4."
  },
  {
    "id": "iet_f_2_2",
    "sec": 2,
    "code": "2.2",
    "title": "Entropia Condizionata H(Y | X)",
    "category": "3. Entropia Multivariata & Chain Rule",
    "math": "H(Y \\mid X) = \\sum_{x} p(x)H(Y \\mid X=x) = -\\sum_{x,y} p(x,y)\\log_2 p(y \\mid x)",
    "parameters": [
      "$p(y \\mid x) = p(x,y)/p(x)$: distribuzione condizionata di $Y$ dato $X=x$."
    ],
    "purpose": "Misura l'incertezza media residua su $Y$ una volta noto il valore di $X$.",
    "theory": "Lezione 02 — 21 febbraio",
    "exercises": "Esercizio 3: Tabella congiunta 4x4."
  },
  {
    "id": "iet_f_2_3",
    "sec": 2,
    "code": "2.3",
    "title": "Regola della Catena (Chain Rule) per l'Entropia",
    "category": "3. Entropia Multivariata & Chain Rule",
    "math": "H(X, Y) = H(X) + H(Y \\mid X) = H(Y) + H(X \\mid Y), \\qquad H(X_1^n) = \\sum_{i=1}^n H(X_i \\mid X_1^{i-1})",
    "parameters": [
      "$X_1^n = (X_1, \\dots, X_n)$: tupla di $n$ variabili aleatorie."
    ],
    "purpose": "Scompone l'entropia congiunta in entropie marginali e condizionate successive.",
    "theory": "Lezione 02 — 21 febbraio",
    "exercises": "Esercizio 3: Verifica su tabella 4x4."
  },
  {
    "id": "iet_f_3_1",
    "sec": 3,
    "code": "3.1",
    "title": "Entropia Relativa / Divergenza di Kullback-Leibler (KLD)",
    "category": "4. KLD & Informazione Mutua",
    "math": "D(p \\| q) = \\sum_{x \\in \\mathcal{X}} p(x)\\log_2\\frac{p(x)}{q(x)} = \\mathbb{E}_p\\!\\left[\\log_2\\frac{p(X)}{q(X)}\\right] \\ge 0",
    "parameters": [
      "$p(x)$: distribuzione vera della sorgente.",
      "$q(x)$: distribuzione stimata o assunta nel codice/modello."
    ],
    "purpose": "Misura la penalità in bit extra sprecati usando $q$ al posto di $p$ (non simmetrica, nulla sse $p=q$).",
    "theory": "Lezione 02 — 21 febbraio",
    "exercises": "Esercizio 4: KLD su sorgente binaria."
  },
  {
    "id": "iet_f_3_2",
    "sec": 3,
    "code": "3.2",
    "title": "Informazione Mutua I(X; Y)",
    "category": "4. KLD & Informazione Mutua",
    "math": "I(X; Y) = D\\big(p(x,y) \\,\\|\\, p(x)p(y)\\big) = H(X) - H(X \\mid Y) = H(Y) - H(Y \\mid X) = H(X) + H(Y) - H(X,Y)",
    "parameters": [
      "$p(x,y)$: distribuzione congiunta; $p(x), p(y)$: marginali."
    ],
    "purpose": "Quantifica la riduzione di incertezza su una variabile ottenuta osservando l'altra ($0$ sse indipendenti).",
    "theory": "Lezione 02 — 21 febbraio",
    "exercises": "Riduzione di incertezza nella tabella 4x4."
  },
  {
    "id": "iet_f_4_1",
    "sec": 4,
    "code": "4.1",
    "title": "Entropia Differenziale h(X) e Casi Notevoli (Uniforme, Normale)",
    "category": "5. Entropia Differenziale & Quantizzazione",
    "math": "h(X) = -\\int_S f(x)\\log_2 f(x)\\,dx, \\qquad h(\\mathcal{U}(0,a)) = \\log_2 a, \\qquad h(\\mathcal{N}(0,\\sigma^2)) = \\frac{1}{2}\\log_2(2\\pi e\\sigma^2)",
    "parameters": [
      "$f(x)$: densità di probabilità (PDF) con supporto $S$.",
      "$\\sigma^2$: varianza della distribuzione normale."
    ],
    "purpose": "Estende l'entropia al caso continuo (può essere negativa; $2^{h(X)}$ misura il volume effettivo del supporto).",
    "theory": "Lezione 03 — 20 marzo",
    "exercises": "Esercizio 5: Entropia differenziale e quantizzazione a n bit."
  },
  {
    "id": "iet_f_4_2",
    "sec": 4,
    "code": "4.2",
    "title": "Quantizzazione a n Bit di Accuratezza",
    "category": "5. Entropia Differenziale & Quantizzazione",
    "math": "H(X^\\Delta) + \\log_2 \\Delta \\to h(X) \\; (\\Delta \\to 0), \\qquad H(X^\\Delta) \\approx h(X) + n \\;\\text{bits} \\;\\;(\\Delta = 2^{-n})",
    "parameters": [
      "$\\Delta = 2^{-n}$: ampiezza del bin corrispondente a $n$ cifre binarie dopo la virgola."
    ],
    "purpose": "Collega entropia discreta e differenziale: servono in media $h(X)+n$ bit per descrivere $X$ con $n$ bit di accuratezza.",
    "theory": "Lezione 03–04 — 20/21 marzo",
    "exercises": "Esercizio 5: Quantizzazione di U(0, 1/8) e N(0, 100)."
  },
  {
    "id": "iet_f_4_3",
    "sec": 4,
    "code": "4.3",
    "title": "Entropia della Normale Multivariata N_n(mu, K)",
    "category": "5. Entropia Differenziale & Quantizzazione",
    "math": "h(X_1, \\dots, X_n) = \\frac{1}{2}\\log_2\\!\\big((2\\pi e)^n |K|\\big)\\text{ bits}",
    "parameters": [
      "$K$: matrice di covarianza $n \\times n$ simmetrica ($|K| = \\det K$)."
    ],
    "purpose": "Calcola l'entropia differenziale congiunta di $n$ variabili congiuntamente gaussiane.",
    "theory": "Lezione 04 — 21 marzo",
    "exercises": "Esercizio 6: Informazione mutua tra due Gaussiane correlate."
  },
  {
    "id": "iet_f_4_4",
    "sec": 4,
    "code": "4.4",
    "title": "Informazione Mutua Continua e Gaussiane Correlate",
    "category": "5. Entropia Differenziale & Quantizzazione",
    "math": "I(X; Y) = \\sup_{\\mathcal{P},\\mathcal{Q}} I([X]_{\\mathcal{P}}; [Y]_{\\mathcal{Q}}), \\qquad I_{\\text{Gauss}}(X;Y) = -\\frac{1}{2}\\log_2(1 - \\rho^2)",
    "parameters": [
      "$\\mathcal{P}, \\mathcal{Q}$: partizioni finite dei supporti di $X$ e $Y$.",
      "$\\rho \\in [-1, 1]$: coefficiente di correlazione tra $(X, Y) \\sim \\mathcal{N}_2(\\mathbf{0}, K)$."
    ],
    "purpose": "Definisce universalmente $I(X;Y)$ anche per distribuzioni miste e fornisce la formula chiusa per due Gaussiane correlate.",
    "theory": "Lezione 04 — 21 marzo",
    "exercises": "Esercizio 6: Informazione mutua tra Gaussiane correlate."
  },
  {
    "id": "iet_f_5_1",
    "sec": 5,
    "code": "5.1",
    "title": "Disuguaglianza di Hadamard per Matrici di Covarianza",
    "category": "6. Proprietà di h(X), Max Entropia & Stima",
    "math": "|K| \\le \\prod_{i=1}^n K_{ii}",
    "parameters": [
      "$K$: matrice di covarianza simmetrica $n \\times n$ con varianze marginali $K_{ii}$ sulla diagonale."
    ],
    "purpose": "Limita il determinante della covarianza tramite il prodotto delle varianze marginali (uguaglianza sse scorrelate).",
    "theory": "Lezione 05 — 24 marzo",
    "exercises": "Applicazione a vettori gaussiani."
  },
  {
    "id": "iet_f_5_2",
    "sec": 5,
    "code": "5.2",
    "title": "Traslazione e Trasformazioni Lineari su h(X)",
    "category": "6. Proprietà di h(X), Max Entropia & Stima",
    "math": "h(X + c) = h(X), \\qquad h(aX) = h(X) + \\log_2|a|, \\qquad h(A\\mathbf{X}) = h(\\mathbf{X}) + \\log_2|\\det(A)|",
    "parameters": [
      "$c \\in \\mathbb{R}$, $a \\neq 0$, $A \\in \\mathbb{R}^{n \\times n}$ matrice invertibile."
    ],
    "purpose": "Calcola come varia l'entropia differenziale sotto spostamenti e riscalamenti lineari.",
    "theory": "Lezione 05 — 24 marzo",
    "exercises": "Esercizio 7: Trasformazione lineare di variabili."
  },
  {
    "id": "iet_f_5_3",
    "sec": 5,
    "code": "5.3",
    "title": "Teorema di Massima Entropia della Gaussiana",
    "category": "6. Proprietà di h(X), Max Entropia & Stima",
    "math": "h(\\mathbf{X}) \\le \\frac{1}{2}\\log_2\\!\\big((2\\pi e)^n |K|\\big), \\qquad \\text{uguaglianza sse } \\mathbf{X} \\sim \\mathcal{N}_n(\\mathbf{0}, K)",
    "parameters": [
      "$K = \\mathbb{E}[\\mathbf{X}\\mathbf{X}^T]$: matrice di covarianza fissata."
    ],
    "purpose": "A parità di covarianza, la distribuzione normale massimizza l'entropia differenziale.",
    "theory": "Lezione 05 — 24 marzo",
    "exercises": "Dimostrazione via KLD e traccia."
  },
  {
    "id": "iet_f_5_4",
    "sec": 5,
    "code": "5.4",
    "title": "Bound sull'Errore Quadratico Medio di Stima (MSE)",
    "category": "6. Proprietà di h(X), Max Entropia & Stima",
    "math": "\\mathbb{E}\\!\\left[(X - \\hat{X})^2\\right] \\ge \\frac{1}{2\\pi e}\\,e^{2h(X)}, \\qquad \\mathbb{E}\\!\\left[(X - \\hat{X}(Y))^2\\right] \\ge \\frac{1}{2\\pi e}\\,e^{2h(X \\mid Y)}",
    "parameters": [
      "$h(X), h(X \\mid Y)$: entropia differenziale espressa in nat.",
      "$\\hat{X}, \\hat{X}(Y)$: stimatori arbitrari di $X$."
    ],
    "purpose": "Fissa il limite teorico inferiore invalicabile per l'errore di stima MSE.",
    "theory": "Lezione 05 — 24 marzo",
    "exercises": "Esercizio 8: Lower bound MSE per stimatore."
  },
  {
    "id": "iet_f_6_1",
    "sec": 6,
    "code": "6.1",
    "title": "Quantizzazione Ottima a 1 Bit di N(0, sigma^2)",
    "category": "7. Rate-Distortion & Lloyd-Max",
    "math": "\\hat{X}(x) = \\begin{cases} +\\sqrt{\\frac{2}{\\pi}}\\,\\sigma \\approx +0{,}7979\\,\\sigma, & x \\ge 0 \\\\ -\\sqrt{\\frac{2}{\\pi}}\\,\\sigma \\approx -0{,}7979\\,\\sigma, & x < 0 \\end{cases}",
    "parameters": [
      "$\\sigma$: deviazione standard della sorgente Gaussiana a media nulla."
    ],
    "purpose": "Fornisce i due livelli ottimali (medie condizionate) che minimizzano l'errore quadratico medio con $R = 1$ bit.",
    "theory": "Lezione 06 — 27 marzo",
    "exercises": "Esercizio 8: Quantizzatore a 1 bit su N(0, sigma^2)."
  },
  {
    "id": "iet_f_7_1",
    "sec": 7,
    "code": "7.1",
    "title": "Teorema Fondamentale della Rate-Distortion",
    "category": "7. Rate-Distortion & Lloyd-Max",
    "math": "R(D) = R^{(I)}(D) = \\min_{p(\\hat{x} \\mid x):\\, \\mathbb{E}[d(X,\\hat{X})] \\le D} I(X; \\hat{X})",
    "parameters": [
      "$d(x,\\hat{x})$: misura di distorsione limitata (es. Hamming o MSE).",
      "$D$: distorsione media massima tollerata."
    ],
    "purpose": "Eguaglia il rate operativo minimo ottenibile (bit/campione) alla minima informazione mutua soggetta al vincolo di distorsione.",
    "theory": "Lezione 08 — 31 marzo",
    "exercises": "Derivazione di R(D) binaria e gaussiana."
  },
  {
    "id": "iet_f_7_2",
    "sec": 7,
    "code": "7.2",
    "title": "Rate-Distortion per Sorgente Binaria Bern(p)",
    "category": "7. Rate-Distortion & Lloyd-Max",
    "math": "R(D) = \\begin{cases} H(p) - H(D), & 0 \\le D \\le \\min\\{p, 1-p\\} \\\\ 0, & D > \\min\\{p, 1-p\\} \\end{cases}",
    "parameters": [
      "$p$: probabilità del simbolo $1$; $H(\\cdot)$: funzione di entropia binaria."
    ],
    "purpose": "Rate minimo per codificare una sorgente Bernoulliana con probabilità d'errore per simbolo $\\le D$.",
    "theory": "Lezioni 08–09 — 31 marzo / 3 aprile",
    "exercises": "Esercizio 9: Calcolo di R(D) e canale test BSC."
  },
  {
    "id": "iet_f_7_3",
    "sec": 7,
    "code": "7.3",
    "title": "Rate-Distortion e Distortion-Rate per Sorgente Gaussiana",
    "category": "7. Rate-Distortion & Lloyd-Max",
    "math": "R(D) = \\max\\!\\left(0,\\; \\frac{1}{2}\\log_2\\frac{\\sigma^2}{D}\\right), \\qquad D(R) = \\sigma^2\\,2^{-2R} \\;\\;(-6\\text{ dB/bit})",
    "parameters": [
      "$\\sigma^2$: varianza della sorgente $\\mathcal{N}(0,\\sigma^2)$.",
      "$D$: MSE massimo; $R$: rate in bit/campione."
    ],
    "purpose": "Esprime il trade-off ottimo per sorgenti gaussiane e la regola dei $6\\text{ dB}$ per ogni bit aggiunto.",
    "theory": "Lezione 09 — 3 aprile",
    "exercises": "Esercizio 10: Regola 6 dB/bit e Reverse Water-Filling."
  },
  {
    "id": "iet_f_7_4",
    "sec": 7,
    "code": "7.4",
    "title": "Reverse Water-Filling per m Sorgenti Gaussiane Parallele",
    "category": "7. Rate-Distortion & Lloyd-Max",
    "math": "R(D) = \\sum_{i=1}^m \\frac{1}{2}\\log_2\\frac{\\sigma_i^2}{D_i}, \\qquad D_i = \\min(\\lambda, \\sigma_i^2), \\qquad \\sum_{i=1}^m D_i = D",
    "parameters": [
      "$\\sigma_i^2$: varianza dell'$i$-esima componente gaussiana indipendente.",
      "$\\lambda$: livello d'acqua che determina le sorgenti attive ($\\sigma_i^2 > \\lambda$)."
    ],
    "purpose": "Alloca in modo ottimale i bit tra più sorgenti gaussiane parallele azzerando il rate per quelle sotto soglia $\\lambda$.",
    "theory": "Lezione 10 — 4 aprile",
    "exercises": "Esercizio 10: Reverse Water-Filling su 3 Gaussiane."
  },
  {
    "id": "iet_f_8_1",
    "sec": 8,
    "code": "8.1",
    "title": "Ridondanza Minimax e Teorema di Gallager-Ryabko",
    "category": "8. Codici Universali & Lempel-Ziv",
    "math": "R^* = \\min_q \\max_\\theta D(p_\\theta \\| q) = C = \\max_{\\pi(\\theta)} I(\\theta; X), \\qquad q^*(x) = \\sum_\\theta \\pi^*(\\theta)p_\\theta(x)",
    "parameters": [
      "$p_\\theta$: distribuzione nella classe nota; $q$: distribuzione di codifica implicita ($l(x) = -\\log_2 q(x)$)."
    ],
    "purpose": "Determina il codice universale ottimo nel caso peggiore trasformando il problema nella capacità di un canale $\\theta \\to X$.",
    "theory": "Lezione 11 — 14 aprile",
    "exercises": "Esercizio 11: Gallager-Ryabko su alfabeto ternario."
  },
  {
    "id": "iet_f_8_2",
    "sec": 8,
    "code": "8.2",
    "title": "Stimatori Sequenziali di Laplace e Krichevsky-Trofimov",
    "category": "8. Codici Universali & Lempel-Ziv",
    "math": "q_{\\text{Lap}}(1 \\mid x^i) = \\frac{k_i + 1}{i + 2}, \\qquad q_{\\text{KT}}(1 \\mid x^i) = \\frac{k_i + 1/2}{i + 1}",
    "parameters": [
      "$k_i$: numero di `1` osservati nei primi $i$ bit della sequenza binaria."
    ],
    "purpose": "Aggiornano online la probabilità del bit successivo (Laplace da prior uniforme; KT da Beta(1/2,1/2) con bound uniforme).",
    "theory": "Lezione 12 — 17 aprile",
    "exercises": "Codifica universale di sequenze binarie."
  },
  {
    "id": "iet_f_8_3",
    "sec": 8,
    "code": "8.3",
    "title": "Lunghezza di Codifica Aritmetica (Shannon-Fano-Elias)",
    "category": "8. Codici Universali & Lempel-Ziv",
    "math": "l(x^n) = \\lceil \\log_2(1 / P(x^n)) \\rceil + 2 \\text{ bits}",
    "parameters": [
      "$P(x^n)$: probabilità (ampiezza del sottointervallo in $[0,1)$) dell'intera sequenza di lunghezza $n$."
    ],
    "purpose": "Codifica l'intera sequenza entro $2$ bit dall'entropia del blocco evitando il vincolo intero simbolo per simbolo.",
    "theory": "Lezione 13 — 18 aprile",
    "exercises": "Esercizio 12: Codifica aritmetica di ACAA."
  },
  {
    "id": "iet_f_9_1",
    "sec": 9,
    "code": "9.1",
    "title": "Principio dell'Information Bottleneck (IB)",
    "category": "9. Blahut-Arimoto & Information Bottleneck",
    "math": "\\mathcal{L}[p(\\hat{x} \\mid x)] = I(X; \\hat{X}) - \\beta\\,I(\\hat{X}; Y), \\qquad d_{IB}(x;\\hat{x}) = D_{KL}\\big(p(y\\mid x) \\,\\|\\, p(y\\mid \\hat{x})\\big)",
    "parameters": [
      "$X$: input; $Y$: target rilevante; $\\hat{X}$: rappresentazione compressa; $\\beta > 0$: moltiplicatore di Lagrange."
    ],
    "purpose": "Trova la statistica sufficiente minima approssimata bilanciando compressione ($I(X;\\hat{X})$) e rilevanza su $Y$ ($I(\\hat{X};Y)$).",
    "theory": "Lezione 15 — 28 aprile",
    "exercises": "Analisi DNN sul piano informativo."
  },
  {
    "id": "iet_f_10_1",
    "sec": 10,
    "code": "10.1",
    "title": "Data Processing Inequality (DPI) e Disuguaglianza di Fano",
    "category": "10. Moduli Integrativi (lec02–lec06)",
    "math": "X \\to Y \\to Z \\implies I(X; Y) \\ge I(X; Z), \\qquad H(P_e) + P_e \\log|\\mathcal{X}| \\ge H(X\\mid Y)",
    "parameters": [
      "$X \\to Y \\to Z$: catena di Markov ($I(X;Z\\mid Y)=0$); $P_e = \\Pr(\\hat{X}\\ne X)$."
    ],
    "purpose": "Nessuna elaborazione di $Y$ crea informazione su $X$; lega l'errore minimo di stima all'entropia condizionata.",
    "theory": "Modulo 02B — lec02 pp. 40–55",
    "exercises": "Analisi stimatori e statistica sufficiente."
  },
  {
    "id": "iet_f_10_2",
    "sec": 10,
    "code": "10.2",
    "title": "Insieme Tipico Discreto e Cardinalità (AEP)",
    "category": "10. Moduli Integrativi (lec02–lec06)",
    "math": "(1-\\epsilon)\\,2^{n(H(X)-\\epsilon)} \\le \\left|A_\\epsilon^{(n)}\\right| \\le 2^{n(H(X)+\\epsilon)}, \\qquad \\Pr\\big(A_\\epsilon^{(n)}\\big) > 1 - \\epsilon",
    "parameters": [
      "$p(x^n) \\in [2^{-n(H+\\epsilon)},\\, 2^{-n(H-\\epsilon)}]$ per $x^n \\in A_\\epsilon^{(n)}$."
    ],
    "purpose": "Quantifica il numero di sequenze tipiche e fonda il teorema di compressione asintotica a $H(X)$ bit/simbolo.",
    "theory": "Modulo 02C — lec03 pp. 1–14",
    "exercises": "Dimensione asintotica dell'insieme tipico."
  },
  {
    "id": "iet_f_10_3",
    "sec": 10,
    "code": "10.3",
    "title": "Entropy Rate di un Processo Stazionario e Catena di Markov",
    "category": "10. Moduli Integrativi (lec02–lec06)",
    "math": "H(\\mathcal{X}) = H'(\\mathcal{X}) = -\\sum_{i,j} \\mu_i P_{ij} \\log P_{ij} \\quad (\\boldsymbol{\\mu} P = \\boldsymbol{\\mu})",
    "parameters": [
      "$P_{ij} = \\Pr(X_{n+1}=j \\mid X_n=i)$: matrice di transizione; $\\boldsymbol{\\mu}$: distribuzione stazionaria."
    ],
    "purpose": "Misura i bit medi per simbolo di una sorgente con memoria markoviana.",
    "theory": "Modulo 02D — lec04 pp. 1–21",
    "exercises": "Esercizio 15: Entropy Rate di Markov a 2 stati."
  },
  {
    "id": "iet_f_10_4",
    "sec": 10,
    "code": "10.4",
    "title": "Disuguaglianza di Kraft-McMillan",
    "category": "10. Moduli Integrativi (lec02–lec06)",
    "math": "\\sum_{i=1}^m D^{-l_i} \\le 1",
    "parameters": [
      "$D$: dimensione alfabeto di codice; $l_i$: lunghezza della $i$-esima codeword."
    ],
    "purpose": "Condizione necessaria e sufficiente per l'esistenza di un codice prefisso (e per McMillan, di qualsiasi codice UD).",
    "theory": "Modulo 02E — lec05 pp. 14–40",
    "exercises": "Esercizio 14: Verifica di Kraft-McMillan."
  },
  {
    "id": "iet_f_10_5",
    "sec": 10,
    "code": "10.5",
    "title": "Limiti sui Codici Ottimi e Penalità del Codice Sbagliato",
    "category": "10. Moduli Integrativi (lec02–lec06)",
    "math": "H_D(X) \\le L^* < H_D(X) + 1, \\qquad H(p)+D(p\\|q) \\le \\mathbb{E}_p[l(X)] < H(p)+D(p\\|q)+1",
    "parameters": [
      "$L^*$: lunghezza media attesa del codice ottimo; $p$: PMF vera; $q$: PMF assunta."
    ],
    "purpose": "Stabilisce l'entropia come limite di compressione e interpreta $D(p\\|q)$ come bit extra pagati per modello errato.",
    "theory": "Modulo 02E — lec05 pp. 20–33",
    "exercises": "Esercizio 13: Codice di Huffman binario e ternario."
  }
];
