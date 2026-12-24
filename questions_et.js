window.ET_QUESTIONS = [
  {
    "id": "et_prof_01",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 1,
    "title": "Stima Classica vs Bayesiana, Decomposizione MSE e Stimatore MVU",
    "question": "Spiegare la differenza tra stima classica e bayesiana, dimostrare la decomposizione MSE = Var + Bias^2 e spiegare perché nella stima classica si cerca lo stimatore MVU.",
    "topic": "Lez. 16 — Introduzione, MSE & MVU",
    "topic_short": "Lez. 16 · MSE & MVU",
    "note": "Lezione 16 — 2 maggio (Prof. Ruggini)",
    "answer": "**Classica vs Bayesiana:** nella stima classica $\\theta$ è fisso e deterministico (PDF $f_x(\\mathbf{x};\\theta)$); in quella bayesiana $\\theta$ è una V.A. con prior nota $f_\\theta(\\theta)$.\n\n**Dimostrazione MSE:** posta $\\mu_{\\hat{\\theta}}=\\mathbb{E}\\{\\hat{\\theta}\\}$,\n$$\\text{MSE}\\{\\hat{\\theta}\\} = \\mathbb{E}\\{((\\hat{\\theta}-\\mu_{\\hat{\\theta}})+(\\mu_{\\hat{\\theta}}-\\theta))^2\\} = \\text{Var}\\{\\hat{\\theta}\\} + 2(\\mu_{\\hat{\\theta}}-\\theta)\\mathbb{E}\\{\\hat{\\theta}-\\mu_{\\hat{\\theta}}\\} + b^2(\\theta) = \\text{Var}\\{\\hat{\\theta}\\} + b^2(\\theta).$$\n\n**Perché MVU:** minimizzare l'MSE direttamente è impossibile perché $b(\\theta)$ dipende dal parametro incognito $\\theta$; si impone quindi $b(\\theta)=0$ (*unbiased*) e si minimizza la varianza.",
    "oral_tips": [
      "1. Fai l'esempio del livello DC in AWGN: singolo campione x[0] vs media campionaria.",
      "2. Ricorda le due vie per trovare l'MVU: CRLB oppure BLUE."
    ],
    "tags": ["stima-classica", "mse", "bias", "mvu"]
  },
  {
    "id": "et_prof_02",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 2,
    "title": "Cramer-Rao Lower Bound (CRLB), Informazione di Fisher e Trasformazione di Parametri",
    "question": "Enunciare il teorema del CRLB (scalare e vettoriale), la condizione di efficienza per trovare l'MVU, e spiegare l'effetto di una trasformazione di parametro alpha = h(theta).",
    "topic": "Lez. 17 — CRLB & Fisher Information",
    "topic_short": "Lez. 17 · CRLB & Fisher",
    "note": "Lezione 17 — 5 maggio (lec11 pp. 23–39)",
    "answer": "**CRLB scalare:** sotto regolarità $\\mathbb{E}\\{\\partial \\ln f_x / \\partial \\theta\\}=0$, $\\text{Var}\\{\\hat{\\theta}\\} \\ge 1/I(\\theta)$ dove $I(\\theta) = -\\mathbb{E}\\{\\partial^2 \\ln f_x / \\partial \\theta^2\\}$.\n\n**Condizione di efficienza:** l'uguaglianza (MVU) vale sse $\\frac{\\partial \\ln f_x}{\\partial \\theta} = I(\\theta)[g(\\mathbf{x})-\\theta]$, con $\\hat{\\theta}_{\\text{MVU}} = g(\\mathbf{x})$.\n\n**Trasformazione $\\alpha = h(\\theta)$:** $\\text{Var}\\{\\hat{\\alpha}\\} \\ge (\\partial h/\\partial \\theta)^2 / I(\\theta)$. Le trasformazioni affini conservano l'efficienza; quelle non lineari la conservano solo asintoticamente ($N\\to\\infty$).\n\n**Caso vettoriale:** $\\mathbf{C}_{\\hat{\\boldsymbol{\\theta}}\\hat{\\boldsymbol{\\theta}}} - \\mathbf{I}^{-1}(\\boldsymbol{\\theta}) \\ge \\mathbf{0}$.",
    "oral_tips": [
      "1. Ricorda i 7 passi dell'esempio DC level in AWGN e il risultato del line fitting (1/N per intercetta vs 1/N^3 per pendenza)."
    ],
    "tags": ["crlb", "fisher", "efficienza", "line-fitting"]
  },
  {
    "id": "et_prof_03",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 3,
    "title": "Best Linear Unbiased Estimator (BLUE) e Teorema di Gauss-Markov",
    "question": "Quando si usa il BLUE, come si deriva nel caso scalare tramite moltiplicatori di Lagrange, qual è l'espressione vettoriale e quando coincide con MVU e LSE?",
    "topic": "Lez. 18 — BLUE & Gauss-Markov",
    "topic_short": "Lez. 18 · BLUE",
    "note": "Lezione 18 — 8 maggio (Prof. Ruggini)",
    "answer": "**Quando si usa:** quando la PDF completa è ignota (servono solo media e covarianza $\\mathbf{C}_{xx}$) oppure l'MVU non si trova, su modello lineare $\\mathbf{x}=\\mathbf{H}\\boldsymbol{\\theta}+\\mathbf{w}$.\n\n**Derivazione scalare ($\\mathbf{x}=\\theta\\mathbf{s}+\\mathbf{w}$):** minimizzare $\\mathbf{a}^T\\mathbf{C}_{xx}\\mathbf{a}$ con vincolo $\\mathbf{a}^T\\mathbf{s}=1$ dà $\\hat{\\theta}_{\\text{BLUE}} = \\frac{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}$ e $\\text{Var}=\\frac{1}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}$.\n\n**Vettoriale:** $\\hat{\\boldsymbol{\\theta}}_{\\text{BLUE}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}$.\n\n**Confronti:** con rumore Gaussiano coincide con **MVU** (e raggiunge il CRLB); con rumore bianco $\\mathbf{C}_{ww}=\\sigma_w^2\\mathbf{I}$ coincide con **LSE**.",
    "oral_tips": [
      "1. Nell'esempio con rumore colorato, evidenzia che i campioni con varianza minore ricevono peso 1/sigma_w^2[n] maggiore."
    ],
    "tags": ["blue", "gauss-markov", "lagrange"]
  },
  {
    "id": "et_prof_04",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 4,
    "title": "Maximum Likelihood Estimator (MLE): Principio, Proprietà Asintotiche e Invarianza",
    "question": "Definire lo stimatore MLE, elencare le sue proprietà asintotiche e la proprietà di invarianza, e mostrare cosa succede nel modello lineare Gaussiano.",
    "topic": "Lez. 19 — Maximum Likelihood (MLE)",
    "topic_short": "Lez. 19 · MLE",
    "note": "Lezione 19 — 9 maggio (Prof. Ruggini)",
    "answer": "**Principio:** $\\hat{\\boldsymbol{\\theta}}_{\\text{MLE}} = \\arg\\max_{\\boldsymbol{\\theta}} \\ln f_x(\\mathbf{x};\\boldsymbol{\\theta})$, ottenuto imponendo $\\frac{\\partial \\ln f_x}{\\partial \\boldsymbol{\\theta}} = \\mathbf{0}$.\n\n**Proprietà ($N\\to\\infty$):** asintoticamente non distorto, asintoticamente efficiente (varianza $\\to \\mathbf{I}^{-1}(\\boldsymbol{\\theta})$), asintoticamente Gaussiano $\\mathcal{N}(\\boldsymbol{\\theta}, \\mathbf{I}^{-1}(\\boldsymbol{\\theta}))$. Inoltre gode dell'**invarianza**: $\\hat{\\alpha}_{\\text{MLE}} = h(\\hat{\\theta}_{\\text{MLE}})$.\n\n**Modello lineare Gaussiano:** $\\hat{\\boldsymbol{\\theta}}_{\\text{MLE}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}$, identico a BLUE e MVU.",
    "oral_tips": [
      "1. Ricorda che se esiste uno stimatore efficiente per N finito, l'MLE lo produce sempre."
    ],
    "tags": ["mle", "invarianza", "asintotico"]
  },
  {
    "id": "et_prof_05",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 5,
    "title": "Least Squares Estimator (LSE), Principio di Ortogonalità e Interpretazione Geometrica",
    "question": "Ricavare l'LSE nel caso lineare vettoriale, enunciare il principio di ortogonalità e spiegare l'interpretazione geometrica della proiezione.",
    "topic": "Lez. 20 — Least Squares (LSE)",
    "topic_short": "Lez. 20 · LSE",
    "note": "Lezione 20 — 12 maggio (Prof. Ruggini)",
    "answer": "**Ipotesi:** modello deterministico $\\mathbf{x} = \\mathbf{H}\\boldsymbol{\\theta} + \\mathbf{e}$ senza modello statistico su $\\mathbf{e}$.\n\n**Minimizzazione:** derivando $J(\\boldsymbol{\\theta}) = (\\mathbf{x}-\\mathbf{H}\\boldsymbol{\\theta})^T(\\mathbf{x}-\\mathbf{H}\\boldsymbol{\\theta})$ rispetto a $\\boldsymbol{\\theta}$ si ha $-2\\mathbf{H}^T\\mathbf{x} + 2\\mathbf{H}^T\\mathbf{H}\\boldsymbol{\\theta}=\\mathbf{0} \\implies \\hat{\\boldsymbol{\theta}}_{\\text{LSE}} = (\\mathbf{H}^T\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{x}$.\n\n**Principio di Ortogonalità:** definito il residuo $\\hat{\\mathbf{e}} = \\mathbf{x} - \\mathbf{H}\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}}$, vale $\\mathbf{H}^T\\hat{\\mathbf{e}} = \\mathbf{0}$.\n\n**Geometria:** $\\hat{\\mathbf{s}} = \\mathbf{H}\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}}$ è la proiezione ortogonale di $\\mathbf{x}$ sullo spazio colonna di $\\mathbf{H}$, e $\\hat{\\mathbf{e}}$ è ortogonale a tale sottospazio.",
    "oral_tips": [
      "1. Confronta LSE e BLUE/CRLB nel line fitting: LSE non richiede ipotesi statistiche; coincide con BLUE se l'errore è rumore bianco."
    ],
    "tags": ["lse", "ortogonalita", "proiezione"]
  },
  {
    "id": "et_prof_06",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 6,
    "title": "Stima Bayesiana: BMSE, Derivazione dell'MMSE e Stimatore LMMSE",
    "question": "Definire il BMSE, dimostrare che lo stimatore MMSE è la media a posteriori, spiegare quando l'MMSE è distorto e ricavare lo stimatore LMMSE.",
    "topic": "Lez. 21–23 — MMSE & LMMSE",
    "topic_short": "Lez. 21–23 · MMSE & LMMSE",
    "note": "Lezioni 21–23 — 15/19 maggio (Prof. Ruggini)",
    "answer": "**MMSE:** minimizzando $\\text{BMSE} = \\int_{\\mathbf{x}} [\\int_\\theta (\\theta-\\hat{\\theta})^2 f_{\\theta\\mid x}(\\theta\\mid\\mathbf{x})d\\theta] f_x(\\mathbf{x})d\\mathbf{x}$ rispetto a $\\hat{\\theta}$ si ottiene $\\hat{\\theta}_{\\text{MMSE}} = \\mathbb{E}\\{\\theta\\mid\\mathbf{x}\\}$. È non distorto in senso bayesiano, ma distorto in senso classico.\n\n**LMMSE:** restringendosi a $\\hat{\\theta} = a_N + \\mathbf{a}^T\\mathbf{x}$ e minimizzando il BMSE si ottiene $\\hat{\\boldsymbol{\\theta}}_{\\text{LMMSE}} = \\boldsymbol{\\mu}_\\theta + \\mathbf{C}_{\\theta x}\\mathbf{C}_{xx}^{-1}(\\mathbf{x}-\\boldsymbol{\\mu}_x)$, che usa solo i primi due momenti e coincide con l'MMSE nel caso congiuntamente Gaussiano.",
    "oral_tips": [
      "1. Cita l'esempio con prior uniforme [-A0, A0]: MMSE non chiuso, LMMSE risolto con Sherman-Morrison.",
      "2. Tieni pronto lo schema finale di tutti i 6 stimatori (MVU, BLUE, MLE, LSE, MMSE, LMMSE)."
    ],
    "tags": ["bmse", "mmse", "lmmse", "bayesiana"]
  },
  {
    "id": "et_prof_07",
    "category": "prof",
    "category_label": "Domande Chiave d'Esame (Orale)",
    "number": 7,
    "title": "Detection Theory: Neyman-Pearson, LRT, Curve ROC, Bayes Risk e GLRT",
    "question": "Dimostrare il criterio di Neyman-Pearson con Lagrange, spiegare le proprietà della curva ROC (inclusa la pendenza), confrontare MAP/Bayes Risk e spiegare il GLRT.",
    "topic": "Lez. 24–27 — Detection Theory",
    "topic_short": "Lez. 24–27 · Detection Theory",
    "note": "Lezioni 24–27 — 22/26 maggio (Prof. Ruggini)",
    "answer": "**Neyman-Pearson:** massimizzare $P_D + \\lambda(P_{FA}-\\alpha)$ porta a scegliere $R_1$ dove $f_x(\\mathbf{x};H_1)+\\lambda f_x(\\mathbf{x};H_0)>0$, cioè l'**LRT** $L(\\mathbf{x}) = f_x(\\mathbf{x};H_1)/f_x(\\mathbf{x};H_0) > \\gamma$.\n\n**ROC:** curva concava $P_D(P_{FA})$ dell'LRT, con pendenza $\\partial P_D / \\partial P_{FA} = \\gamma$.\n\n**MAP & Bayes Risk:** cambiano solo la soglia $\\gamma$ dell'LRT: $\\gamma = \\Pr(H_0)/\\Pr(H_1)$ per minima $P_e$, oppure $\\gamma = \\frac{(C_{10}-C_{00})\\Pr(H_0)}{(C_{01}-C_{11})\\Pr(H_1)}$ per il Bayes Risk.\n\n**GLRT:** per ipotesi composte con parametri incogniti, si sostituiscono $\\theta_0, \\theta_1$ con le loro stime MLE in $L_G(\\mathbf{x})$.",
    "oral_tips": [
      "1. Ricorda che NP, MAP, ML e Bayes Risk producono TUTTI lo stesso test LRT: cambia solo la soglia gamma!",
      "2. Tieni a mente le formule con Q(x) per DC level binario e ternario {-A, 0, A}."
    ],
    "tags": ["neyman-pearson", "lrt", "roc", "bayes-risk", "glrt"]
  }
];