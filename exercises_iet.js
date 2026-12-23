// Esercizi Svolti Passo-Passo - Information and Estimation Theory
// Lezioni 01 (20 febbraio) e 02 (21 febbraio)
window.IET_EXERCISES = [
  {
    "id": "iet-ex-01-bsc-r3",
    "title": "Esercizio 1: Codice a ripetizione R3 su canale BSC",
    "lesson": "Lezione 01 (20 febbraio)",
    "tags": ["bsc", "channel-coding", "ripetizione"],
    "difficulty": 1,
    "problem_statement": "Un canale binario simmetrico (BSC) inverte ciascun bit trasmesso con probabilità di crossover p = 0,1. Per proteggere i dati si applica il codice a ripetizione R3 (0 -> 000, 1 -> 111) con decodifica a maggioranza. Calcolare la probabilità d'errore per bit decodificato P_e e il tasso di codice R.",
    "known_data": {
      "Canale": "BSC con p = 0,1",
      "Codifica": "Ripetizione R3 (n = 3, k = 1)",
      "Decodifica": "A maggioranza"
    },
    "unknowns": [
      "Probabilità d'errore P_e",
      "Tasso di trasmissione R"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Condizione di errore a maggioranza",
        "front": "Quando sbaglia la decodifica a maggioranza su 3 bit?",
        "back": "Quando il canale inverte **almeno 2 bit su 3** (cioè esattamente 2 bit oppure tutti e 3 i bit).",
        "formula": "$$P_e = \\binom{3}{2}p^2(1-p) + \\binom{3}{3}p^3 = 3p^2(1-p) + p^3$$",
        "tip": "Con 0 o 1 errore il bit maggioritario resta corretto."
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo numerico per p = 0,1 e Rate",
        "front": "Quanto valgono P_e e R sostituendo p = 0,1?",
        "back": "$$P_e = 3(0{,}1)^2(0{,}9) + (0{,}1)^3 = 0{,}027 + 0{,}001 = 0{,}028 \\; (2{,}8\\%)$$\nIl tasso di codice è **$R = k/n = 1/3$**.",
        "formula": "$$P_e = 0{,}028, \\qquad R = \\frac{1}{3}$$",
        "tip": "L'errore scende dal 10% al 2,8% ma si trasmette il triplo dei bit."
      }
    ]
  },
  {
    "id": "iet-ex-02-20questions",
    "title": "Esercizio 2: Entropia e Gioco delle 20 Domande su {A, B, C, D}",
    "lesson": "Lezione 02 (21 febbraio)",
    "tags": ["entropia", "20-questions", "sorgente"],
    "difficulty": 1,
    "problem_statement": "Una sorgente discreta emette simboli da {A, B, C, D} con probabilità P(A)=1/2, P(B)=1/4, P(C)=1/8, P(D)=1/8. Calcolare H(X) e verificare che l'albero ottimale di domande sì/no raggiunge esattamente H(X) domande medie per simbolo.",
    "known_data": {
      "Alfabeto": "{A, B, C, D}",
      "PMF": "(1/2, 1/4, 1/8, 1/8)"
    },
    "unknowns": [
      "Entropia H(X)",
      "Numero medio di domande sì/no"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo di H(X)",
        "front": "Quanto vale l'entropia H(X)?",
        "back": "Poiché $-\\log_2(1/2)=1$, $-\\log_2(1/4)=2$, $-\\log_2(1/8)=3$:\n$$H(X) = \\frac{1}{2}(1) + \\frac{1}{4}(2) + \\frac{1}{8}(3) + \\frac{1}{8}(3) = \\frac{7}{4} = 1{,}75\\text{ bit/simbolo}$$",
        "formula": "$$H(X) = 1{,}75\\text{ bit/simbolo}$$",
        "tip": "Con probabilità potenze di 1/2, i termini sono frazioni esatte."
      },
      {
        "step_num": 2,
        "phase": "2. Albero ottimale di domande binarie",
        "front": "In che ordine conviene porre le domande sì/no?",
        "back": "Chiedendo prima i simboli più probabili: 1) *È A?* ($1$ domanda, prob. $1/2$); 2) *È B?* ($2$ domande, prob. $1/4$); 3) *È C?* ($3$ domande per $C$ e $D$, prob. $1/4$).\nMedia: $1\\cdot\\frac{1}{2} + 2\\cdot\\frac{1}{4} + 3\\cdot\\frac{1}{4} = 1{,}75 = H(X)$.",
        "formula": "$$L_{\\text{medio}} = 1{,}75 = H(X)$$",
        "tip": "Chiedere prima i simboli rari aumenterebbe inutilmente il numero medio di domande."
      }
    ]
  },
  {
    "id": "iet-ex-03-tabella-4x4",
    "title": "Esercizio 3: Entropia Congiunta, Condizionata e Mutua su Tabella 4x4",
    "lesson": "Lezione 02 (21 febbraio)",
    "tags": ["congiunta", "condizionata", "chain-rule", "informazione-mutua"],
    "difficulty": 2,
    "problem_statement": "Data la distribuzione congiunta 4x4 vista a lezione con marginali p_X = (1/2, 1/4, 1/8, 1/8) e p_Y = (1/4, 1/4, 1/4, 1/4), e sapendo che H(X,Y) = 27/8 bit, H(X|Y) = 11/8 bit e H(Y|X) = 13/8 bit, verificare la Chain Rule e calcolare l'informazione mutua I(X;Y).",
    "known_data": {
      "p_X": "(1/2, 1/4, 1/8, 1/8)",
      "p_Y": "(1/4, 1/4, 1/4, 1/4)",
      "H(X,Y)": "27/8 bit",
      "H(X|Y)": "11/8 bit",
      "H(Y|X)": "13/8 bit"
    },
    "unknowns": [
      "H(X) e H(Y)",
      "Verifica della Chain Rule",
      "Informazione mutua I(X;Y)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Marginali H(X) e H(Y)",
        "front": "Quanto valgono le entropie marginali?",
        "back": "$H(X) = 7/4 = 14/8\\text{ bit}$ e $H(Y) = \\log_2 4 = 2 = 16/8\\text{ bit}$.",
        "formula": "$$H(X) = \\frac{14}{8}, \\qquad H(Y) = \\frac{16}{8}$$",
        "tip": "Esprimere tutto in ottavi rende immediate tutte le somme."
      },
      {
        "step_num": 2,
        "phase": "2. Chain Rule e Informazione Mutua",
        "front": "Come si verificano Chain Rule e I(X;Y)?",
        "back": "- **Chain Rule:** $H(X)+H(Y|X) = \\frac{14}{8}+\\frac{13}{8} = \\frac{27}{8} = H(Y)+H(X|Y) = \\frac{16}{8}+\\frac{11}{8} = H(X,Y)$.\n- **Informazione Mutua:** $I(X;Y) = H(X)-H(X|Y) = \\frac{14}{8}-\\frac{11}{8} = \\frac{3}{8}\\text{ bit} = H(Y)-H(Y|X)$.",
        "formula": "$$I(X;Y) = \\frac{3}{8}\\text{ bit}$$",
        "tip": "Anche se H(X|Y) != H(Y|X), la riduzione di incertezza I(X;Y) è sempre identica."
      }
    ]
  },
  {
    "id": "iet-ex-04-kld-binaria",
    "title": "Esercizio 4: Asimmetria della Divergenza KL su sorgente binaria",
    "lesson": "Lezione 02 (21 febbraio)",
    "tags": ["kld", "asimmetria", "binaria"],
    "difficulty": 2,
    "problem_statement": "Considerare due distribuzioni Bernoulliane p = (1-r, r) con r = 1/2 e q = (1-s, s) con s = 1/4. Calcolare D(p||q) e D(q||p) verificando che non sono uguali.",
    "known_data": {
      "p": "(1/2, 1/2)",
      "q": "(3/4, 1/4)"
    },
    "unknowns": [
      "D(p || q)",
      "D(q || p)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo di D(p || q)",
        "front": "Quanto vale D(p || q)?",
        "back": "$$D(p \\| q) = \\frac{1}{2}\\log_2\\frac{1/2}{3/4} + \\frac{1}{2}\\log_2\\frac{1/2}{1/4} = \\frac{1}{2}\\log_2\\frac{2}{3} + \\frac{1}{2}\\log_2 2 = 1 - \\frac{1}{2}\\log_2 3 \\approx 0{,}2075\\text{ bit}$$",
        "formula": "$$D(p \\| q) \\approx 0{,}2075\\text{ bit}$$",
        "tip": "log2(2/3) = 1 - log2(3)."
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo di D(q || p) e confronto",
        "front": "Quanto vale D(q || p)?",
        "back": "$$D(q \\| p) = \\frac{3}{4}\\log_2\\frac{3/4}{1/2} + \\frac{1}{4}\\log_2\\frac{1/4}{1/2} = \\frac{3}{4}\\log_2\\frac{3}{2} + \\frac{1}{4}(-1) = \\frac{3}{4}\\log_2 3 - 1 \\approx 0{,}1887\\text{ bit}$$\nSi verifica che $D(p \\| q) \\neq D(q \\| p)$.",
        "formula": "$$D(q \\| p) \\approx 0{,}1887\\text{ bit} \\neq D(p \\| q)$$",
        "tip": "La KLD è una divergenza, non una distanza metrica."
      }
    ]
  },
  {
    "id": "iet-ex-05-quantizzazione",
    "title": "Esercizio 5: Entropia Differenziale e Quantizzazione a n bit",
    "lesson": "Lezione 03–04 (20/21 marzo)",
    "tags": ["entropia-differenziale", "quantizzazione", "uniforme", "gaussiana"],
    "difficulty": 2,
    "problem_statement": "Calcolare quanti bit sono richiesti in media per rappresentare con accuratezza di n = 8 bit dopo la virgola: (a) X ~ U(0, 1/8) e (b) Y ~ N(0, 100).",
    "known_data": {
      "Accuratezza": "n = 8 bit (Delta = 2^-8)",
      "X": "U(0, 1/8)",
      "Y": "N(0, sigma^2 = 100)"
    },
    "unknowns": [
      "Bit medi per X^Delta",
      "Bit medi per Y^Delta"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Caso Uniforme U(0, 1/8)",
        "front": "Quanto valgono h(X) e H(X^Delta) per X ~ U(0, 1/8)?",
        "back": "$h(X) = \\log_2(1/8) = -3\\text{ bit}$. Quindi con $n = 8$ bit dopo la virgola servono in media $h(X) + n = -3 + 8 = 5\\text{ bit}$ (i primi $3$ bit sono sempre `0`).",
        "formula": "$$H(X^\\Delta) \\approx -3 + 8 = 5\\text{ bit}$$",
        "tip": "Anche se h(X) < 0, H(X^Delta) resta positivo."
      },
      {
        "step_num": 2,
        "phase": "2. Caso Gaussiano N(0, 100)",
        "front": "Quanto valgono h(Y) e H(Y^Delta) per Y ~ N(0, 100)?",
        "back": "$h(Y) = \\frac{1}{2}\\log_2(2\\pi e \\cdot 100) \\approx 5{,}37\\text{ bit}$. Con $n = 8$ bit di accuratezza servono in media $5{,}37 + 8 = 13{,}37\\text{ bit}$.",
        "formula": "$$H(Y^\\Delta) \\approx 5{,}37 + 8 = 13{,}37\\text{ bit}$$",
        "tip": "h(Y) è sempre maggiore o uguale a 0 per varianze grandi."
      }
    ]
  },
  {
    "id": "iet-ex-06-gaussiane-correlate",
    "title": "Esercizio 6: Informazione Mutua tra Gaussiane Correlate",
    "lesson": "Lezione 04 (21 marzo)",
    "tags": ["normale-multivariata", "informazione-mutua", "correlazione"],
    "difficulty": 2,
    "problem_statement": "Due variabili aleatorie (X, Y) ~ N2(0, K) hanno varianza sigma^2 = 4 e coefficiente di correlazione rho = sqrt(3)/2. Calcolare h(X), h(X,Y) e I(X;Y).",
    "known_data": {
      "Varianza": "sigma^2 = 4",
      "Correlazione": "rho = sqrt(3)/2 (rho^2 = 3/4)"
    },
    "unknowns": [
      "Determinante |K| e h(X, Y)",
      "Informazione mutua I(X; Y)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Determinante |K| ed entropie",
        "front": "Come si calcolano |K| e h(X, Y)?",
        "back": "$|K| = \\sigma^4(1-\\rho^2) = 16(1 - 3/4) = 4$.\nQuindi $h(X)=h(Y)=\\frac{1}{2}\\log_2(8\\pi e)$ e $h(X,Y)=\\frac{1}{2}\\log_2((2\\pi e)^2 \\cdot 4)$.",
        "formula": "$$|K| = \\sigma^4(1-\\rho^2) = 4$$",
        "tip": "I fattori (2 pi e) e sigma^2 si elidono nella differenza."
      },
      {
        "step_num": 2,
        "phase": "2. Informazione mutua I(X; Y)",
        "front": "Quanto vale I(X; Y)?",
        "back": "$$I(X;Y) = -\\frac{1}{2}\\log_2(1 - \\rho^2) = -\\frac{1}{2}\\log_2\\left(\\frac{1}{4}\\right) = \\frac{1}{2}(2) = 1\\text{ bit}$$",
        "formula": "$$I(X; Y) = 1\\text{ bit}$$",
        "tip": "Per rho = 0 si annulla; per rho -> +-1 diverge a +infinito."
      }
    ]
  },
  {
    "id": "iet-ex-07-trasformazione-mse",
    "title": "Esercizio 7: Trasformazione Lineare e Lower Bound sull'MSE",
    "lesson": "Lezione 05 (24 marzo)",
    "tags": ["scala", "traslazione", "mse", "max-entropia"],
    "difficulty": 2,
    "problem_statement": "Data una V.A. X con h(X) = 1 nat, calcolare l'entropia differenziale di Y = 2X + 5 (in nat) e determinare il limite inferiore sull'errore quadratico medio E[(Y - Y_hat)^2] per qualsiasi stimatore costante Y_hat.",
    "known_data": {
      "h(X)": "1 nat",
      "Trasformazione": "Y = 2X + 5"
    },
    "unknowns": [
      "Entropia differenziale h(Y)",
      "Lower bound su E[(Y - Y_hat)^2]"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo di h(Y) per traslazione e scala",
        "front": "Come influiscono +5 e il fattore 2 su h(X)?",
        "back": "La traslazione $+5$ non cambia l'entropia; la moltiplicazione per $a=2$ aggiunge $\\ln|2| = \\ln 2$:\n$$h(Y) = h(2X + 5) = h(2X) = h(X) + \\ln 2 = 1 + \\ln 2\\text{ nats}$$",
        "formula": "$$h(Y) = 1 + \\ln 2\\text{ nats}$$",
        "tip": "L'entropia differenziale è invariante per traslazione."
      },
      {
        "step_num": 2,
        "phase": "2. Lower bound MSE su Y",
        "front": "Qual è l'errore quadratico medio minimo possibile per Y?",
        "back": "$$\\mathbb{E}[(Y - \\hat{Y})^2] \\ge \\frac{1}{2\\pi e}e^{2h(Y)} = \\frac{1}{2\\pi e}e^{2(1 + \\ln 2)} = \\frac{4e^2}{2\\pi e} = \\frac{2e}{\\pi} \\approx 1{,}73$$",
        "formula": "$$\\text{MSE}_{\\min} = \\frac{2e}{\\pi} \\approx 1{,}73$$",
        "tip": "Ricorda che nella formula con e^{2h}, h deve essere in nat!"
      }
    ]
  },
  {
    "id": "iet-ex-08-quantizzazione-1bit",
    "title": "Esercizio 8: Quantizzatore Ottimo a 1 Bit per N(0, sigma^2)",
    "lesson": "Lezione 06 (27 marzo)",
    "tags": ["quantizzazione", "gaussiana", "rate-distortion"],
    "difficulty": 2,
    "problem_statement": "Una sorgente Gaussiana X ~ N(0, 4) (sigma = 2) viene quantizzata con R = 1 bit minimizzando l'errore quadratico medio. Determinare la soglia di decisione e i due punti di riproduzione ottimali.",
    "known_data": {
      "Sorgente": "X ~ N(0, sigma^2 = 4) -> sigma = 2",
      "Budget": "R = 1 bit (2 livelli)"
    },
    "unknowns": [
      "Soglia di decisione",
      "Punti di riproduzione ottimali x_hat"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Soglia di decisione",
        "front": "Dove si colloca la soglia tra i due livelli?",
        "back": "Per simmetria della Gaussiana a media nulla, la soglia ottimale è **$x = 0$** (il bit codifica il segno di $X$).",
        "formula": "$$\\text{Soglia: } x = 0$$",
        "tip": "Regione 1: [0, +inf), Regione 2: (-inf, 0)."
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo delle medie condizionate",
        "front": "Quanto valgono i due punti di riproduzione per sigma = 2?",
        "back": "$$\\hat{X} = \\pm\\sqrt{\\frac{2}{\\pi}}\\,\\sigma = \\pm 2\\sqrt{\\frac{2}{\\pi}} \\approx \\pm 1{,}5958$$",
        "formula": "$$\\hat{X}(x) \\approx \\pm 1{,}5958$$",
        "tip": "Circa 0,7979 * sigma."
      }
    ]
  },
  {
    "id": "iet-ex-09-rd-binaria-bsc",
    "title": "Esercizio 9: Rate-Distortion Binaria e Canale Test BSC",
    "lesson": "Lezione 09 (3 aprile)",
    "tags": ["rate-distortion", "bern", "bsc"],
    "difficulty": 2,
    "problem_statement": "Una sorgente binaria X ~ Bern(p) con p = 1/4 viene compressa con distorsione di Hamming media D <= 1/8. Calcolare il rate minimo R(D) e il parametro r = Pr(X_hat = 1) del canale test BSC(D) che raggiunge il limite.",
    "known_data": {
      "Sorgente": "Bern(p = 1/4)",
      "Distorsione target": "D = 1/8"
    },
    "unknowns": [
      "Rate minimo R(D)",
      "Parametro r = Pr(X_hat = 1)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo di R(D)",
        "front": "Quanto vale R(1/8) per p = 1/4?",
        "back": "Poiché $D = 1/8 \\le p = 1/4$:\n$$R(D) = H(1/4) - H(1/8) \\approx 0{,}8113 - 0{,}5436 = 0{,}2677\\text{ bit/simbolo}$$",
        "formula": "$$R(1/8) = H(1/4) - H(1/8) \\approx 0{,}2677\\text{ bit}$$",
        "tip": "Se D fosse >= 1/4, basterebbe X_hat = 0 sempre con R(D) = 0."
      },
      {
        "step_num": 2,
        "phase": "2. Parametro r del canale test BSC(D)",
        "front": "Quanto vale r = Pr(X_hat = 1)?",
        "back": "$$r = \\frac{p - D}{1 - 2D} = \\frac{1/4 - 1/8}{1 - 1/4} = \\frac{1/8}{3/4} = \\frac{1}{6}$$",
        "formula": "$$r = \\frac{1}{6}$$",
        "tip": "Verifica: (1/6)(7/8) + (5/6)(1/8) = 12/48 = 1/4 = p."
      }
    ]
  },
  {
    "id": "iet-ex-10-reverse-water-filling",
    "title": "Esercizio 10: Reverse Water-Filling su 3 Sorgenti Gaussiane Parallele",
    "lesson": "Lezione 10 (4 aprile)",
    "tags": ["reverse-water-filling", "gaussiane-parallele", "rate-distortion"],
    "difficulty": 3,
    "problem_statement": "Tre sorgenti Gaussiane indipendenti hanno varianze sigma_1^2 = 8, sigma_2^2 = 4, sigma_3^2 = 1. Trovare le distorsioni allocate D_i e il rate totale R(D) per una distorsione totale target D = 5.",
    "known_data": {
      "Varianze": "(8, 4, 1)",
      "Budget distorsione": "D = 5"
    },
    "unknowns": [
      "Livello d'acqua lambda e D_1, D_2, D_3",
      "Rate totale R(D)"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Determinazione del livello d'acqua lambda",
        "front": "Come si trova lambda tale che sum min(lambda, sigma_i^2) = 5?",
        "back": "La somma delle varianze è $8+4+1=13 > 5$. Provando $\\lambda = 2 > \\sigma_3^2 = 1$:\n$D_1 = 2$, $D_2 = 2$, $D_3 = \\sigma_3^2 = 1 \\implies D_1+D_2+D_3 = 2+2+1 = 5 = D$!",
        "formula": "$$\\lambda = 2 \\implies (D_1, D_2, D_3) = (2, 2, 1)$$",
        "tip": "La terza sorgente ha varianza 1 < lambda = 2, quindi riceve 0 bit!"
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo del rate totale R(D)",
        "front": "Quanto vale R(5)?",
        "back": "$$R(5) = \\frac{1}{2}\\log_2\\frac{8}{2} + \\frac{1}{2}\\log_2\\frac{4}{2} + 0 = \\frac{1}{2}(2) + \\frac{1}{2}(1) = 1{,}5\\text{ bit}$$",
        "formula": "$$R(5) = 1{,}5\\text{ bit}$$",
        "tip": "La sorgente più debole (varianza 1) si ricostruisce a 0 senza spendere bit."
      }
    ]
  },
  {
    "id": "iet-ex-11-gallager-ryabko",
    "title": "Esercizio 11: Codice Universale Minimax su Alfabeto Ternario",
    "lesson": "Lezione 11 (14 aprile)",
    "tags": ["codici-universali", "gallager-ryabko", "kld"],
    "difficulty": 2,
    "problem_statement": "Una sorgente su {1, 2, 3} ha PMF incognita tra p_1 = (1-alpha, alpha, 0) e p_2 = (0, alpha, 1-alpha) con alpha in (0, 1). Trovare la distribuzione di codifica minimax q* e la ridondanza minimax R*.",
    "known_data": {
      "p_1": "(1-alpha, alpha, 0)",
      "p_2": "(0, alpha, 1-alpha)"
    },
    "unknowns": [
      "Distribuzione minimax q*",
      "Ridondanza minimax R*"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Distribuzione equidistante q*",
        "front": "Qual è la PMF q* al centro tra p_1 e p_2?",
        "back": "Per simmetria ($\\pi^*(1)=\\pi^*(2)=1/2$): $q^* = \\frac{1}{2}p_1 + \\frac{1}{2}p_2 = \\left(\\frac{1-\\alpha}{2},\\, \\alpha,\\, \\frac{1-\\alpha}{2}\\right)$.",
        "formula": "$$q^* = \\left(\\frac{1-\\alpha}{2},\\, \\alpha,\\, \\frac{1-\\alpha}{2}\\right)$$",
        "tip": "È la media delle due distribuzioni sul simplesso."
      },
      {
        "step_num": 2,
        "phase": "2. Ridondanza minimax R*",
        "front": "Quanto vale D(p_1 || q*) = D(p_2 || q*)?",
        "back": "$$D(p_1 \\| q^*) = (1-\\alpha)\\log_2\\frac{1-\\alpha}{(1-\\alpha)/2} + \\alpha\\log_2\\frac{\\alpha}{\\alpha} + 0 = 1 - \\alpha\\text{ bit}$$",
        "formula": "$$R^* = 1 - \\alpha\\text{ bit/simbolo}$$",
        "tip": "Costo extra massimo rispetto al codice ottimo noto."
      }
    ]
  },
  {
    "id": "iet-ex-12-aritmetica-acaa",
    "title": "Esercizio 12: Codifica Aritmetica della sequenza 'ACAA'",
    "lesson": "Lezione 13 (18 aprile)",
    "tags": ["codifica-aritmetica", "shannon-fano-elias"],
    "difficulty": 2,
    "problem_statement": "Dato l'alfabeto {A, B, C} con PMF (0,4; 0,4; 0,2), determinare l'intervallo finale della Codifica Aritmetica per la stringa 'ACAA' e la lunghezza di codifica Shannon-Fano-Elias.",
    "known_data": {
      "Alfabeto": "{A, B, C}",
      "PMF": "(0,4; 0,4; 0,2)",
      "Stringa": "ACAA"
    },
    "unknowns": [
      "Intervallo finale e punto medio",
      "Numero di bit richiesti"
    ],
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Restringimento progressivo dell'intervallo",
        "front": "Come evolve l'intervallo da [0, 1) leggendo A, C, A, A?",
        "back": "- `A` (primo 40%): $[0,\\, 0{,}4)$\n- `C` (ultimo 20% di $[0, 0{,}4)$): $[0{,}32,\\, 0{,}4)$\n- `A` (primo 40% di $[0{,}32, 0{,}4)$): $[0{,}32,\\, 0{,}352)$\n- `A` (primo 40% di $[0{,}32, 0{,}352)$): $[0{,}32,\\, 0{,}3328)$",
        "formula": "$$\\text{Intervallo: } [0{,}32,\\; 0{,}3328), \\quad \\text{punto medio } = 0{,}3264$$",
        "tip": "Ampiezza = 0,0128 = 0,4^3 * 0,2 = P(ACAA)."
      },
      {
        "step_num": 2,
        "phase": "2. Numero di bit",
        "front": "Quanti bit servono in Shannon-Fano-Elias?",
        "back": "$\\lceil\\log_2(1/0{,}0128)\\rceil + 2 = \\lceil 6{,}2877 \\rceil + 2 = 9$ bit (in binario $0{,}3264 \\approx 0.010100111_2$).",
        "formula": "$$l(\\text{ACAA}) = 9\\text{ bit}$$",
        "tip": "Sayood usa +1 bit (8 bit), Cover +2 bit (9 bit)."
      }
    ]
  },
  {
    "id": "iet_ex_13",
    "number": 13,
    "title": "Codice di Huffman Binario e Ternario (con Simbolo Dummy)",
    "subtitle": "Mod. 02E — Costruzione ottima e confronto con l'entropia",
    "topic": "Mod. 02E — Kraft & Huffman",
    "difficulty": "Base",
    "text": "Data una sorgente $X \\in \\{1,2,3,4,5\\}$ con PMF $p = (0{,}25,\\, 0{,}25,\\, 0{,}20,\\, 0{,}15,\\, 0{,}15)$:\n1. Costruire un codice di Huffman **binario** ($D=2$) e calcolarne la lunghezza media $L_2$.\n2. Costruire un codice di Huffman **ternario** ($D=3$) per la sorgente estesa a $6$ simboli $p' = (0{,}25,\\, 0{,}25,\\, 0{,}20,\\, 0{,}10,\\, 0{,}10,\\, 0{,}10)$ aggiungendo il simbolo dummy se necessario.",
    "image": "images/iet/lec06_p03_huffman_binary_example.png",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Huffman Binario (D=2)",
        "front": "Quali simboli si fondono ad ogni passo e quali codeword si ottengono?",
        "back": "- Fusione 1: $(4, 5) \\to 0{,}15+0{,}15 = 0{,}30$\n- Fusione 2: $(2, 3)$ o $(0{,}25, 0{,}20) \\to 0{,}45$\n- Fusione 3: $(0{,}25, 0{,}30) \\to 0{,}55$\n- Fusione 4: $(0{,}55, 0{,}45) \\to 1{,}00$\nCodeword risultanti: $1 \\to 01$, $2 \\to 10$, $3 \\to 11$, $4 \\to 000$, $5 \\to 001$.",
        "formula": "$$L_2 = 0{,}25(2) + 0{,}25(2) + 0{,}20(2) + 0{,}15(3) + 0{,}15(3) = 2{,}30\\text{ bit}$$",
        "tip": "Le lunghezze sono (2, 2, 2, 3, 3): verificano Kraft 3*2^-2 + 2*2^-3 = 0.75 + 0.25 = 1."
      },
      {
        "step_num": 2,
        "phase": "2. Huffman Ternario (D=3) su 6 simboli",
        "front": "Quanti simboli dummy servono per m=6 e D=3?",
        "back": "Serve $m_{\\text{tot}} = 1 + k(D-1) = 1 + 2k$. Con $m=6$ (pari!) non è della forma $1+2k$: aggiungiamo **$1$ simbolo dummy** con probabilità $0$ ($m_{\\text{tot}}=7 = 1 + 3\\cdot 2$).\n- Passo 1: fondiamo i 3 meno probabili $(0{,}10, 0{,}10, 0{,}00) \\to 0{,}20$.\n- Passo 2: fondiamo $(0{,}20, 0{,}10, 0{,}20)$? No, i 3 minimi di $(0{,}25, 0{,}25, 0{,}20, 0{,}10, 0{,}20)$ sono $(0{,}20, 0{,}10, 0{,}20) \\to 0{,}50$.\n- Passo 3: fondiamo $(0{,}50, 0{,}25, 0{,}25) \\to 1{,}00$.",
        "formula": "$$L_3 = 0{,}25(1)+0{,}25(1)+0{,}20(2)+0{,}10(2)+0{,}10(3)+0{,}10(3) = 1{,}70\\text{ trit}$$",
        "tip": "Senza il dummy, all'ultima fusione resterebbero solo 2 simboli sprecando capacità dell'albero!"
      }
    ]
  },
  {
    "id": "iet_ex_14",
    "number": 14,
    "title": "Verifica della Disuguaglianza di Kraft-McMillan",
    "subtitle": "Mod. 02E — Esistenza di codici prefissi e univocamente decifrabili",
    "topic": "Mod. 02E — Kraft & Huffman",
    "difficulty": "Base",
    "text": "Verificare se esistono codici binari ($D=2$) istantanei o univocamente decifrabili con i seguenti vettori di lunghezze:\n1. $\\mathbf{l}_a = (1, 2, 3, 3)$\n2. $\\mathbf{l}_b = (1, 2, 2, 3)$\n3. $\\mathbf{l}_c = (2, 2, 2, 3, 3)$",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Calcolo della somma di Kraft",
        "front": "Quali vettori soddisfano sum(2^-l_i) <= 1?",
        "back": "- Caso (a): $2^{-1} + 2^{-2} + 2^{-3} + 2^{-3} = 0{,}5 + 0{,}25 + 0{,}125 + 0{,}125 = 1{,}00 \\le 1$ (**Valido!** Es. `0, 10, 110, 111`).\n- Caso (b): $2^{-1} + 2^{-2} + 2^{-2} + 2^{-3} = 0{,}5 + 0{,}25 + 0{,}25 + 0{,}125 = 1{,}125 > 1$ (**Impossibile!** Né prefisso né UD per McMillan).\n- Caso (c): $3\\cdot 2^{-2} + 2\\cdot 2^{-3} = 0{,}75 + 0{,}25 = 1{,}00 \\le 1$ (**Valido!** Albero completo).",
        "formula": "$$\\sum_i 2^{-l_i} \\le 1$$",
        "tip": "Se la somma è esattamente 1, il codice prefisso riempie tutte le foglie dell'albero."
      }
    ]
  },
  {
    "id": "iet_ex_15",
    "number": 15,
    "title": "Distribuzione Stazionaria ed Entropy Rate di Catena di Markov a 2 Stati",
    "subtitle": "Mod. 02D — Calcolo analitico di mu e H(X)",
    "topic": "Mod. 02D — Markov & Entropy Rate",
    "difficulty": "Intermedio",
    "text": "Sia $X_1, X_2, \\dots$ una catena di Markov a 2 stati $\\{1, 2\\}$ con matrice di transizione:\n$$P = \\begin{bmatrix} 1 - \\alpha & \\alpha \\\\ \\beta & 1 - \\beta \\end{bmatrix}, \\qquad \\alpha = 0{,}2,\\; \\beta = 0{,}4$$\nCalcolare la distribuzione stazionaria $\\boldsymbol{\\mu} = (\\mu_1, \\mu_2)$ e l'entropy rate $H(\\mathcal{X})$.",
    "image": "images/iet/lec04_p07_markov_chain_2state.png",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Distribuzione stazionaria",
        "front": "Come si trova mu da mu*P = mu?",
        "back": "Dal bilancio dettagliato $\\mu_1 \\alpha = \\mu_2 \\beta$ e $\\mu_1 + \\mu_2 = 1$:\n$$\\mu_1 = \\frac{\\beta}{\\alpha + \\beta} = \\frac{0{,}4}{0{,}6} = \\frac{2}{3}, \\qquad \\mu_2 = \\frac{\\alpha}{\\alpha + \\beta} = \\frac{0{,}2}{0{,}6} = \\frac{1}{3}.$$",
        "formula": "$$\\boldsymbol{\\mu} = \\left(\\frac{2}{3},\\; \\frac{1}{3}\\right)$$",
        "tip": "Controllo: (2/3)*0.8 + (1/3)*0.4 = 2.0/3 = 2/3!"
      },
      {
        "step_num": 2,
        "phase": "2. Entropy Rate H(X)",
        "front": "Quanto vale H(X) = H(X_2 | X_1)?",
        "back": "Usando $H_2(0{,}2) \\approx 0{,}7219$ bit e $H_2(0{,}4) \\approx 0{,}9710$ bit:\n$$H(\\mathcal{X}) = \\mu_1 H_2(\\alpha) + \\mu_2 H_2(\\beta) = \\frac{2}{3}(0{,}7219) + \\frac{1}{3}(0{,}9710) \\approx 0{,}805\\text{ bit/simbolo}.$$",
        "formula": "$$H(\\mathcal{X}) \\approx 0{,}805\\text{ bit/simbolo}$$",
        "tip": "Nota che H(X_1) = H_2(2/3) = 0,918 bit > H(X) = 0,805 bit: la memoria riduce l'incertezza media!"
      }
    ]
  }
];
