window.ET_TOPICS = [
  {
    "id": "et_lec16_intro_mse_mvu",
    "title": "Lez. 16 — Stima Classica vs Bayesiana, Bias, Varianza, MSE & MVU",
    "subtitle": "Lezione 16 — 2 maggio (Prof. Ruggini, lec11 pp. 1–22)",
    "icon": "🎯",
    "cards": [
      {
        "id": "et_16_001",
        "front": "Qual è la differenza fondamentale tra approccio Classico e approccio Bayesiano nella teoria della stima?",
        "back": "- **Stima Classica:** il parametro incognito $\\theta$ è assunto **fisso e deterministico**; i dati $\\mathbf{x}$ seguono una PDF $f_x(\\mathbf{x};\\theta)$ e le prestazioni si misurano su bias, varianza e MSE di $\\hat{\\theta}=g(\\mathbf{x})$.\n- **Stima Bayesiana:** $\\theta$ è modellato come una **variabile aleatoria** con distribuzione a priori nota $f_\\theta(\\theta)$ e PDF congiunta $f_{x\\theta}(\\mathbf{x},\\theta)=f_{x\\mid\\theta}(\\mathbf{x}\\mid\\theta)f_\\theta(\\theta)$.",
        "node": "Classica vs Bayesiana",
        "note": "Lezione 16 — 2 maggio",
        "extra": "In entrambi i casi lo stimatore theta_hat = g(x) è una variabile aleatoria perché dipende dai dati rumorosi.",
        "difficolta": 1,
        "topic": "et_lec16_intro_mse_mvu"
      },
      {
        "id": "et_16_002",
        "front": "Come si definiscono Bias, stimatore Unbiased e decomposizione dell'MSE?",
        "back": "- **Bias:** $b(\\theta) = \\mathbb{E}\\{\\hat{\\theta}\\} - \\theta$. È **non distorto (unbiased)** se $b(\\theta)=0 \\iff \\mathbb{E}\\{\\hat{\\theta}\\}=\\theta$.\n- **Decomposizione MSE:**\n$$\\text{MSE}\\{\\hat{\\theta}\\} = \\mathbb{E}\\{(\\hat{\\theta}-\\theta)^2\\} = \\text{Var}\\{\\hat{\\theta}\\} + b^2(\\theta)$$\n*(si dimostra aggiungendo e togliendo $\\mu_{\\hat{\\theta}}=\\mathbb{E}\\{\\hat{\\theta}\\}$: il doppio prodotto si annulla!).*",
        "node": "Bias, Varianza & MSE",
        "note": "Lezione 16 — 2 maggio",
        "image": "images/et/et_p17_bias_variance.png",
        "image_side": "back",
        "extra": "Nell'esempio DC level x[n] = theta + w[n], sia x[0] che la media campionaria sono unbiased, ma la media riduce Var da sigma^2 a sigma^2/N.",
        "difficolta": 1,
        "topic": "et_lec16_intro_mse_mvu"
      },
      {
        "id": "et_16_003",
        "front": "Perché nella stima classica non si minimizza direttamente l'MSE ma si cerca lo stimatore MVU?",
        "back": "Perché in generale il bias $b(\\theta)$ (e quindi l'MSE) dipende dal parametro incognito $\\theta$: minimizzare l'MSE produrrebbe stimatori dipendenti da $\\theta$ stesso, irrealizzabili.\n**Soluzione:** si forza $b(\\theta)=0$ (unbiased) e si minimizza la varianza $\\implies$ stimatore **MVU (Minimum Variance Unbiased)**, cercato tramite **CRLB** oppure restringendosi agli stimatori lineari (**BLUE**).",
        "node": "MVU",
        "note": "Lezione 16 — 2 maggio",
        "extra": "Lo stimatore MVU può anche non esistere, e non esiste un algoritmo generale unico per trovarlo.",
        "difficolta": 2,
        "topic": "et_lec16_intro_mse_mvu"
      }
    ]
  },
  {
    "id": "et_lec17_crlb_fisher",
    "title": "Lez. 17 — Cramer-Rao Lower Bound (CRLB) & Informazione di Fisher",
    "subtitle": "Lezione 17 — 5 maggio (Dispense lec11 pp. 23–39)",
    "icon": "📉",
    "cards": [
      {
        "id": "et_17_001",
        "front": "Cosa afferma il Teorema del Cramer-Rao Lower Bound (CRLB) nel caso scalare?",
        "back": "Se vale la **condizione di regolarità** $\\mathbb{E}\\left\\{\\frac{\\partial \\ln f_x(\\mathbf{x};\\theta)}{\\partial \\theta}\\right\\}=0\\;\\forall\\theta$, allora per ogni stimatore non distorto $\\hat{\\theta}$:\n$$\\text{Var}\\{\\hat{\\theta}\\} \\ge \\frac{1}{I(\\theta)}, \\qquad I(\\theta) = -\\mathbb{E}\\left\\{\\frac{\\partial^2 \\ln f_x(\\mathbf{x};\\theta)}{\\partial \\theta^2}\\right\\} = \\mathbb{E}\\left\\{\\left(\\frac{\\partial \\ln f_x(\\mathbf{x};\\theta)}{\\partial \\theta}\\right)^2\\right\\}$$",
        "node": "CRLB Scalare",
        "note": "Lezione 17 — 5 maggio",
        "image": "images/et/et_p24_crlb_efficiency.png",
        "image_side": "back",
        "extra": "Uno stimatore unbiased che raggiunge 1/I(theta) si dice EFFICIENTE ed è automaticamente MVU.",
        "difficolta": 2,
        "topic": "et_lec17_crlb_fisher"
      },
      {
        "id": "et_17_002",
        "front": "Qual è la condizione necessaria e sufficiente affinché esista uno stimatore efficiente che raggiunga il CRLB?",
        "back": "Esiste uno stimatore unbiased efficiente **se e solo se** la derivata della log-verosimiglianza si fattorizza come:\n$$\\frac{\\partial \\ln f_x(\\mathbf{x};\\theta)}{\\partial \\theta} = I(\\theta)\\big[g(\\mathbf{x}) - \\theta\\big]$$\nIn tal caso $\\hat{\\theta}_{\\text{MVU}} = g(\\mathbf{x})$ con $\\text{Var}\\{\\hat{\\theta}_{\\text{MVU}}\\} = 1/I(\\theta)$.",
        "node": "Condizione di Efficienza",
        "note": "Lezione 17 — 5 maggio",
        "extra": "Per il livello DC in AWGN, si fattorizza esattamente con g(x) = media campionaria e I(theta) = N / sigma_w^2.",
        "difficolta": 2,
        "topic": "et_lec17_crlb_fisher"
      },
      {
        "id": "et_17_003",
        "front": "Come cambia il CRLB per una trasformazione di parametro $\\alpha = h(\\theta)$ e cosa succede all'efficienza?",
        "back": "$$\\text{Var}\\{\\hat{\\alpha}\\} \\ge \\frac{(\\partial h / \\partial \\theta)^2}{I(\\theta)}$$\n- Se $\\alpha = k\\theta + c$ (**affine**), l'efficienza **si conserva**.\n- Se $h(\\theta)$ è **non lineare** (es. $\\alpha = \\theta^2$), l'efficienza per $N$ finito in generale **si perde**, ma si conserva **asintoticamente** per $N \\to \\infty$.",
        "node": "Trasformazione Parametri",
        "note": "Lezione 17 — 5 maggio",
        "extra": "Nel caso vettoriale: C_theta_hat - I^(-1)(theta) >= 0 (semidefinita positiva), quindi Var(theta_i_hat) >= [I^(-1)(theta)]_{i,i}.",
        "difficolta": 2,
        "topic": "et_lec17_crlb_fisher"
      }
    ]
  },
  {
    "id": "et_lec18_blue",
    "title": "Lez. 18 — Best Linear Unbiased Estimator (BLUE) & Gauss-Markov",
    "subtitle": "Lezione 18 — 8 maggio (Prof. Ruggini, lec11 pp. 40–48)",
    "icon": "📏",
    "cards": [
      {
        "id": "et_18_001",
        "front": "Quando si usa il BLUE e quali informazioni statistiche richiede?",
        "back": "Si usa quando lo stimatore MVU non esiste/è troppo difficile, oppure **non si conosce l'intera PDF** dei dati. Il BLUE restringe la ricerca agli stimatori **lineari** $\\hat{\\theta} = \\mathbf{a}^T\\mathbf{x}$ (o $\\mathbf{A}\\mathbf{x}$) e richiede solo **media e matrice di covarianza** $\\mathbf{C}_{xx}$ dei dati (modello lineare $\\mathbf{x} = \\mathbf{H}\\boldsymbol{\\theta} + \\mathbf{w}$).",
        "node": "Principio BLUE",
        "note": "Lezione 18 — 8 maggio",
        "extra": "Vincolo unbiased scalare: a^T s = 1; vincolo vettoriale: A H = I_P.",
        "difficolta": 1,
        "topic": "et_lec18_blue"
      },
      {
        "id": "et_18_002",
        "front": "Qual è la formula dello stimatore BLUE nel caso scalare e vettoriale (Gauss-Markov)?",
        "back": "- **Scalare** ($\\mathbf{x}=\\theta\\mathbf{s}+\\mathbf{w}$): $\\hat{\\theta}_{\\text{BLUE}} = \\frac{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}$, con $\\text{Var} = \\frac{1}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}$.\n- **Vettoriale** ($\\mathbf{x}=\\mathbf{H}\\boldsymbol{\\theta}+\\mathbf{w}$): $\\hat{\\boldsymbol{\\theta}}_{\\text{BLUE}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}$, con $\\mathbf{C}_{\\hat{\\boldsymbol{\\theta}}\\hat{\\boldsymbol{\\theta}}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}$.",
        "node": "Formule BLUE",
        "note": "Lezione 18 — 8 maggio",
        "extra": "Con rumore Gaussiano il BLUE coincide con l'MVU; con rumore bianco C_ww = sigma^2 I coincide con l'LSE!",
        "difficolta": 3,
        "topic": "et_lec18_blue"
      }
    ]
  },
  {
    "id": "et_lec19_mle",
    "title": "Lez. 19 — Maximum Likelihood Estimator (MLE) & Invarianza",
    "subtitle": "Lezione 19 — 9 maggio (Prof. Ruggini, lec11 pp. 49–60)",
    "icon": "⛰️",
    "cards": [
      {
        "id": "et_19_001",
        "front": "Qual è il principio dell'MLE e come si calcola?",
        "back": "L'**MLE** sceglie il valore $\\hat{\\theta}$ che massimizza la funzione di verosimiglianza $f_x(\\mathbf{x};\\theta)$ (o equivalentemente la log-verosimiglianza $\\ln f_x(\\mathbf{x};\\theta)$):\n$$\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\ln f_x(\\mathbf{x};\\theta)$$\nSi calcola ponendo $\\frac{\\partial}{\\partial\\boldsymbol{\\theta}}\\ln f_x(\\mathbf{x};\\boldsymbol{\\theta}) = \\mathbf{0}$.",
        "node": "Principio MLE",
        "note": "Lezione 19 — 9 maggio",
        "image": "images/et/et_p51_mle_principle.png",
        "image_side": "back",
        "extra": "Applicabile sempre quando la PDF è nota, anche per modelli non lineari dove il BLUE non si applica.",
        "difficolta": 1,
        "topic": "et_lec19_mle"
      },
      {
        "id": "et_19_002",
        "front": "Quali sono le 4 proprietà fondamentali dell'MLE?",
        "back": "1. **Asintoticamente non distorto** ($N \\to \\infty$).\n2. **Asintoticamente efficiente** (raggiunge il CRLB $\\mathbf{I}^{-1}(\\boldsymbol{\\theta})$); se esiste uno stimatore efficiente finito, l'MLE lo trova.\n3. **Asintoticamente Gaussiano:** $\\hat{\\boldsymbol{\\theta}}_{\\text{MLE}} \\sim \\mathcal{N}(\\boldsymbol{\\theta},\\, \\mathbf{I}^{-1}(\\boldsymbol{\\theta}))$.\n4. **Invarianza:** per $\\alpha = h(\\theta)$, $\\hat{\\alpha}_{\\text{MLE}} = h(\\hat{\\theta}_{\\text{MLE}})$.",
        "node": "Proprietà MLE",
        "note": "Lezione 19 — 9 maggio",
        "extra": "Nel modello lineare Gaussiano x = H theta + w, l'MLE coincide esattamente con BLUE e MVU.",
        "difficolta": 2,
        "topic": "et_lec19_mle"
      }
    ]
  },
  {
    "id": "et_lec20_lse",
    "title": "Lez. 20 — Least Squares Estimator (LSE) & Ortogonalità",
    "subtitle": "Lezione 20 — 12 maggio (Prof. Ruggini, lec11 pp. 61–68)",
    "icon": "📐",
    "cards": [
      {
        "id": "et_20_001",
        "front": "Quando si usa l'LSE e qual è la sua soluzione nel caso lineare vettoriale?",
        "back": "Si usa quando il modello del segnale è noto ($\\mathbf{x} = \\mathbf{H}\\boldsymbol{\\theta} + \\mathbf{e}$), ma **non c'è alcun modello probabilistico** per l'errore $\\mathbf{e}$. Minimizzando $J(\\boldsymbol{\\theta}) = (\\mathbf{x}-\\mathbf{H}\\boldsymbol{\\theta})^T(\\mathbf{x}-\\mathbf{H}\\boldsymbol{\\theta})$:\n$$\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}} = (\\mathbf{H}^T\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{x}$$",
        "node": "LSE Lineare",
        "note": "Lezione 20 — 12 maggio",
        "image": "images/et/et_p68_lse_line_fitting.png",
        "image_side": "back",
        "extra": "Coincide con il BLUE quando il rumore è bianco (C_ww = sigma^2 I).",
        "difficolta": 2,
        "topic": "et_lec20_lse"
      },
      {
        "id": "et_20_002",
        "front": "Cosa afferma il Principio di Ortogonalità dell'LSE e qual è l'interpretazione geometrica?",
        "back": "Il vettore dei residui $\\hat{\\mathbf{e}} = \\mathbf{x} - \\mathbf{H}\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}}$ soddisfa:\n$$\\mathbf{H}^T\\hat{\\mathbf{e}} = \\mathbf{0}$$\n**Significato geometrico:** $\\hat{\\mathbf{s}} = \\mathbf{H}\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}}$ è la **proiezione ortogonale** di $\\mathbf{x}$ sul sottospazio generato dalle colonne di $\\mathbf{H}$, ed $\\hat{\\mathbf{e}}$ è ortogonale a tale sottospazio.",
        "node": "Ortogonalità LSE",
        "note": "Lezione 20 — 12 maggio",
        "image": "images/et/et_p67_lse_projection.png",
        "image_side": "back",
        "extra": "La matrice P_H = H (H^T H)^(-1) H^T è il proiettore ortogonale sullo spazio colonna di H.",
        "difficolta": 2,
        "topic": "et_lec20_lse"
      }
    ]
  },
  {
    "id": "et_lec21_23_bayes_mmse_lmmse",
    "title": "Lez. 21–23 — Stima Bayesiana: BMSE, MMSE & LMMSE",
    "subtitle": "Lezioni 21–23 — 15/19 maggio (Prof. Ruggini, lec11 pp. 69–104)",
    "icon": "🎲",
    "cards": [
      {
        "id": "et_21_001",
        "front": "Cos'è il Bayesian MSE (BMSE) e qual è lo stimatore MMSE che lo minimizza?",
        "back": "Il **BMSE** media l'MSE classico sul prior $f_\\theta(\\theta)$: $\\text{BMSE}\\{\\hat{\\theta}\\} = \\mathbb{E}_{x\\theta}\\{(\\theta-\\hat{\\theta})^2\\}$.\nLo stimatore che lo minimizza è sempre la **media a posteriori** (ed esiste sempre):\n$$\\hat{\\theta}_{\\text{MMSE}} = \\mathbb{E}_{\\theta\\mid x}\\{\\theta \\mid \\mathbf{x}\\} = \\int_\\theta \\theta\\, f_{\\theta\\mid x}(\\theta \\mid \\mathbf{x})\\,d\\theta$$",
        "node": "MMSE",
        "note": "Lezione 21 — 15 maggio",
        "extra": "L'MMSE è non distorto in senso bayesiano, ma in senso classico (condizionato a theta) è in generale distorto.",
        "difficolta": 2,
        "topic": "et_lec21_23_bayes_mmse_lmmse"
      },
      {
        "id": "et_22_001",
        "front": "Come funziona lo stimatore LMMSE e quali statistiche richiede?",
        "back": "L'**LMMSE** minimizza il BMSE tra gli stimatori affini $\\hat{\\theta} = a_N + \\mathbf{a}^T\\mathbf{x}$ e richiede **solo i primi due momenti** (medie e covarianze):\n$$\\hat{\\boldsymbol{\\theta}}_{\\text{LMMSE}} = \\boldsymbol{\\mu}_\\theta + \\mathbf{C}_{\\theta x}\\mathbf{C}_{xx}^{-1}(\\mathbf{x} - \\boldsymbol{\\mu}_x), \\qquad \\text{BMSE}_i = [\\mathbf{C}_{\\theta\\theta} - \\mathbf{C}_{\\theta x}\\mathbf{C}_{xx}^{-1}\\mathbf{C}_{x\\theta}]_{i,i}$$\nSe la PDF congiunta è **Gaussiana**, **LMMSE = MMSE**!",
        "node": "LMMSE",
        "note": "Lezioni 22–23 — 16/19 maggio",
        "extra": "Con prior uniforme [-A0, A0] l'MMSE non ha forma chiusa, mentre l'LMMSE si calcola subito via Sherman-Morrison.",
        "difficolta": 3,
        "topic": "et_lec21_23_bayes_mmse_lmmse"
      }
    ]
  },
  {
    "id": "et_lec24_25_dt_np_roc",
    "title": "Lez. 24–25 — Detection Theory: Test Binario, Neyman-Pearson & ROC",
    "subtitle": "Lezioni 24–25 — 22/23 maggio (Prof. Ruggini, lec12 pp. 1–33)",
    "icon": "📡",
    "cards": [
      {
        "id": "et_24_001",
        "front": "Quali sono i due tipi di errore nel test di ipotesi binario e qual è il compromesso tra loro?",
        "back": "- **Falso Allarme ($P_{FA}$, Tipo I):** decido $\\hat{H}_1$ quando è vera $H_0$ ($\\int_{R_1} f_x(\\mathbf{x};H_0)\\,d\\mathbf{x}$).\n- **Mancata Rivelazione ($P_M$, Tipo II):** decido $\\hat{H}_0$ quando è vera $H_1$; $P_D = 1 - P_M$.\nSpostando la soglia $\\gamma$ verso destra diminuisce $P_{FA}$, ma **aumenta inevitabilmente $P_M$**.",
        "node": "Errori Binari",
        "note": "Lezione 24 — 22 maggio",
        "image": "images/et/dt_p19_binary_errors.png",
        "image_side": "back",
        "extra": "Classificazione test: binario/multiplo, parametrico/non-parametrico, semplice/composto, deterministico/bayesiano.",
        "difficolta": 1,
        "topic": "et_lec24_25_dt_np_roc"
      },
      {
        "id": "et_25_001",
        "front": "Cosa afferma il Teorema di Neyman-Pearson e cosa rappresenta la curva ROC?",
        "back": "Il criterio di **Neyman-Pearson** massimizza $P_D$ fissato $P_{FA} = \\alpha$. Il rivelatore ottimo è il **Likelihood Ratio Test (LRT)**:\n$$L(\\mathbf{x}) = \\frac{f_x(\\mathbf{x};H_1)}{f_x(\\mathbf{x};H_0)} > \\gamma$$\nLa **ROC** traccia $P_D$ vs $P_{FA}$ al variare di $\\gamma$: per l'LRT è concava e la sua pendenza in ogni punto vale esattamente la soglia: $\\frac{\\partial P_D}{\\partial P_{FA}} = \\gamma$.",
        "node": "Neyman-Pearson & ROC",
        "note": "Lezione 25 — 23 maggio",
        "image": "images/et/dt_p30_roc_curve.png",
        "image_side": "back",
        "extra": "Per livello DC in AWGN: P_D = Q(Q^(-1)(P_FA) - sqrt(d^2)) con deflection coefficient d^2 = N A^2 / sigma_w^2.",
        "difficolta": 2,
        "topic": "et_lec24_25_dt_np_roc"
      }
    ]
  },
  {
    "id": "et_lec26_27_dt_bayes_glrt",
    "title": "Lez. 26–27 — Minima P_e, Bayes Risk, Ipotesi Multiple & GLRT",
    "subtitle": "Lezioni 26–27 — 25/26 maggio (Prof. Ruggini, lec12 pp. 34–60)",
    "icon": "⚖️",
    "cards": [
      {
        "id": "et_26_001",
        "front": "Come cambia la soglia dell'LRT nei criteri MAP/ML (minima P_e) e Bayes Risk?",
        "back": "- **Minima $P_e$ (MAP):** $L(\\mathbf{x}) > \\frac{\\Pr(H_0)}{\\Pr(H_1)}$ (se equiprobabili $\\gamma=1$, rivelatore **ML**).\n- **Bayes Risk** con costi $C_{ij}$:\n$$L(\\mathbf{x}) > \\frac{(C_{10}-C_{00})\\Pr(H_0)}{(C_{01}-C_{11})\\Pr(H_1)}$$\n*(con $C_{00}=C_{11}=0, C_{10}=C_{01}=1$ si ritrova il MAP).* ",
        "node": "MAP & Bayes Risk",
        "note": "Lezione 26 — 25 maggio",
        "extra": "Per DC level A equiprobabile in AWGN: soglia A/2 e P_e = Q((A/2)*sqrt(N/sigma_w^2)).",
        "difficolta": 2,
        "topic": "et_lec26_27_dt_bayes_glrt"
      },
      {
        "id": "et_27_001",
        "front": "Come si affrontano le ipotesi multiple (M > 2) e i test composti (GLRT)?",
        "back": "- **Ipotesi multiple:** il rivelatore MAP sceglie $H_k$ che massimizza $\\Pr(H_k\\mid\\mathbf{x})$.\n- **Test composti** (parametri incogniti $\\theta_0, \\theta_1$): il **GLRT** sostituisce i parametri incogniti con le loro **stime MLE** sotto ciascuna ipotesi:\n$$L_G(\\mathbf{x}) = \\frac{f_x(\\mathbf{x}; \\hat{\\theta}_{1,\\text{MLE};H_1}, H_1)}{f_x(\\mathbf{x}; \\hat{\\theta}_{0,\\text{MLE};H_0}, H_0)} > \\gamma$$",
        "node": "Multiple & GLRT",
        "note": "Lezione 27 — 26 maggio",
        "image": "images/et/dt_p49_multiple_dc_regions.png",
        "image_side": "back",
        "extra": "Per 3 livelli {-A, 0, A} in AWGN: P_e = (4/3)*Q((A/2)*sqrt(N/sigma_w^2)). Per GLRT con A != 0 incognito: A_MLE^2 > gamma'.",
        "difficolta": 2,
        "topic": "et_lec26_27_dt_bayes_glrt"
      }
    ]
  }
];