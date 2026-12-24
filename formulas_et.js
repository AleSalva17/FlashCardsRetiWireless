window.ET_FORMULAS = [
  {
    "id": "et_f_1_1",
    "sec": 1,
    "code": "1.1",
    "title": "Bias e Decomposizione dell'MSE",
    "category": "1. Introduzione, MSE & MVU",
    "math": "b(\\theta) = \\mathbb{E}\\{\\hat{\\theta}\\} - \\theta, \\qquad \\text{MSE}\\{\\hat{\\theta}\\} = \\mathbb{E}\\{(\\hat{\\theta}-\\theta)^2\\} = \\text{Var}\\{\\hat{\\theta}\\} + b^2(\\theta)",
    "parameters": [
      "$\\hat{\\theta} = g(\\mathbf{x})$: stimatore; $b(\\theta)=0$ per stimatori non distorti (*unbiased*)."
    ],
    "purpose": "Scompone l'errore quadratico medio in varianza (dispersione) e bias al quadrato (scostamento sistematico).",
    "theory": "Lezione 16 — 2 maggio",
    "exercises": "Esempio livello DC in AWGN."
  },
  {
    "id": "et_f_2_1",
    "sec": 2,
    "code": "2.1",
    "title": "Cramer-Rao Lower Bound (CRLB) Scalare e Condizione di Efficienza",
    "category": "2. CRLB & Informazione di Fisher",
    "math": "\\text{Var}\\{\\hat{\\theta}\\} \\ge \\frac{1}{I(\\theta)}, \\qquad \\frac{\\partial \\ln f_x(\\mathbf{x};\\theta)}{\\partial \\theta} = I(\\theta)\\big[g(\\mathbf{x}) - \\theta\\big]",
    "parameters": [
      "$I(\\theta) = -\\mathbb{E}\\left\\{\\frac{\\partial^2 \\ln f_x}{\\partial \\theta^2}\\right\\}$: Informazione di Fisher."
    ],
    "purpose": "Fissa la varianza minima raggiungibile da qualunque stimatore unbiased e fornisce il metodo costruttivo per trovare l'MVU.",
    "theory": "Lezione 17 — 5 maggio",
    "exercises": "Esercizio 1: CRLB livello DC in AWGN."
  },
  {
    "id": "et_f_2_2",
    "sec": 2,
    "code": "2.2",
    "title": "CRLB per Trasformazione di Parametri e Caso Vettoriale",
    "category": "2. CRLB & Informazione di Fisher",
    "math": "\\text{Var}\\{\\hat{\\alpha}\\} \\ge \\frac{(\\partial h/\\partial \\theta)^2}{I(\\theta)}, \\qquad \\mathbf{C}_{\\hat{\\boldsymbol{\\theta}}\\hat{\\boldsymbol{\\theta}}} - \\mathbf{I}^{-1}(\\boldsymbol{\\theta}) \\ge \\mathbf{0}",
    "parameters": [
      "$\\alpha = h(\\theta)$; $[\\mathbf{I}(\\boldsymbol{\\theta})]_{i,j} = -\\mathbb{E}\\{\\partial^2 \\ln f_x / (\\partial \\theta_i \\partial \\theta_j)\\}$: Fisher Information Matrix."
    ],
    "purpose": "Estende il CRLB a funzioni del parametro e a vettori di parametri (es. line fitting).",
    "theory": "Lezione 17 — 5 maggio",
    "exercises": "Line fitting: intercetta O(1/N) vs pendenza O(1/N^3)."
  },
  {
    "id": "et_f_3_1",
    "sec": 3,
    "code": "3.1",
    "title": "BLUE Scalare ($\\mathbf{x} = \\theta\\mathbf{s} + \\mathbf{w}$)",
    "category": "3. Best Linear Unbiased Estimator (BLUE)",
    "math": "\\hat{\\theta}_{\\text{BLUE}} = \\frac{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}, \\qquad \\text{Var}\\{\\hat{\\theta}_{\\text{BLUE}}\\} = \\frac{1}{\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s}}",
    "parameters": [
      "$\\mathbf{C}_{xx} = \\mathbf{C}_{ww}$: matrice di covarianza del rumore; vincolo $\\mathbf{a}^T\\mathbf{s}=1$."
    ],
    "purpose": "Trova il miglior stimatore lineare non distorto usando solo media e covarianza.",
    "theory": "Lezione 18 — 8 maggio",
    "exercises": "Esercizio 2: DC level con rumore colorato."
  },
  {
    "id": "et_f_3_2",
    "sec": 3,
    "code": "3.2",
    "title": "BLUE Vettoriale / Teorema di Gauss-Markov ($\\mathbf{x} = \\mathbf{H}\\boldsymbol{\\theta} + \\mathbf{w}$)",
    "category": "3. Best Linear Unbiased Estimator (BLUE)",
    "math": "\\hat{\\boldsymbol{\\theta}}_{\\text{BLUE}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x}, \\qquad \\mathbf{C}_{\\hat{\\boldsymbol{\\theta}}\\hat{\\boldsymbol{\\theta}}} = (\\mathbf{H}^T\\mathbf{C}_{xx}^{-1}\\mathbf{H})^{-1}",
    "parameters": [
      "$\\mathbf{H} \\in \\mathbb{R}^{N \\times P}$: matrice del modello lineare; vincolo $\\mathbf{A}\\mathbf{H}=\\mathbf{I}_P$."
    ],
    "purpose": "Estende il BLUE al caso multiparametro; coincide con MVU se il rumore è Gaussiano e con LSE se è bianco.",
    "theory": "Lezione 18 — 8 maggio",
    "exercises": "Confronto Gauss-Markov vs LSE."
  },
  {
    "id": "et_f_4_1",
    "sec": 4,
    "code": "4.1",
    "title": "Maximum Likelihood Estimator (MLE) & Proprietà di Invarianza",
    "category": "4. Maximum Likelihood Estimator (MLE)",
    "math": "\\hat{\\boldsymbol{\\theta}}_{\\text{MLE}} = \\arg\\max_{\\boldsymbol{\\theta}} \\ln f_x(\\mathbf{x};\\boldsymbol{\\theta}), \\qquad \\hat{\\alpha}_{\\text{MLE}} = h(\\hat{\\theta}_{\\text{MLE}})",
    "parameters": [
      "Asintoticamente ($N\\to\\infty$): $\\hat{\\boldsymbol{\\theta}}_{\\text{MLE}} \\sim \\mathcal{N}(\\boldsymbol{\\theta},\\, \\mathbf{I}^{-1}(\\boldsymbol{\\theta}))$."
    ],
    "purpose": "Stimatore universale quando la PDF è nota; asintoticamente efficiente e invariante per trasformazioni.",
    "theory": "Lezione 19 — 9 maggio",
    "exercises": "Esercizio 3: MLE per DC level = varianza rumore."
  },
  {
    "id": "et_f_5_1",
    "sec": 5,
    "code": "5.1",
    "title": "Least Squares Estimator (LSE) Lineare Vettoriale",
    "category": "5. Least Squares Estimator (LSE)",
    "math": "\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}} = (\\mathbf{H}^T\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{x}, \\qquad \\mathbf{H}^T\\hat{\\mathbf{e}} = \\mathbf{0}",
    "parameters": [
      "$\\hat{\\mathbf{e}} = \\mathbf{x} - \\mathbf{H}\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}}$: vettore dei residui ortogonale alle colonne di $\\mathbf{H}$."
    ],
    "purpose": "Minimizza l'errore quadratico deterministico senza ipotesi statistiche; proietta $\\mathbf{x}$ sullo spazio colonna di $\\mathbf{H}$.",
    "theory": "Lezione 20 — 12 maggio",
    "exercises": "Esercizio 4: Line fitting LSE."
  }
];