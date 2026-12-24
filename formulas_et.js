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
  },
  {
    "id": "et_f_6_1",
    "sec": 6,
    "code": "6.1",
    "title": "Stimatore MMSE (Media a Posteriori) & BMSE",
    "category": "6. Stima Bayesiana (MMSE & LMMSE)",
    "math": "\\hat{\\boldsymbol{\\theta}}_{\\text{MMSE}} = \\mathbb{E}\\{\\boldsymbol{\\theta} \\mid \\mathbf{x}\\}, \\qquad \\text{BMSE}\\{\\hat{\\theta}_i\\} = \\int_{\\mathbf{x}} [\\mathbf{C}_{\\boldsymbol{\\theta}\\mid x}]_{i,i}\\,f_x(\\mathbf{x})\\,d\\mathbf{x}",
    "parameters": [
      "Minimizza il Bayesian MSE $\\mathbb{E}_{x\\theta}\\{(\\theta-\\hat{\\theta})^2\\}$ sfruttando il prior $f_\\theta(\\theta)$."
    ],
    "purpose": "Ottimo assoluto nella stima bayesiana; esiste sempre ma richiede un integrale (chiuso nel caso Gaussiano).",
    "theory": "Lezioni 21–22 — 15/16 maggio",
    "exercises": "Esercizio 5: MMSE con prior Gaussiano."
  },
  {
    "id": "et_f_6_2",
    "sec": 6,
    "code": "6.2",
    "title": "Stimatore LMMSE (Linear MMSE) & Sherman-Morrison",
    "category": "6. Stima Bayesiana (MMSE & LMMSE)",
    "math": "\\hat{\\boldsymbol{\\theta}}_{\\text{LMMSE}} = \\boldsymbol{\\mu}_\\theta + \\mathbf{C}_{\\theta x}\\mathbf{C}_{xx}^{-1}(\\mathbf{x}-\\boldsymbol{\\mu}_x), \\qquad \\text{BMSE}_i = [\\mathbf{C}_{\\theta\\theta} - \\mathbf{C}_{\\theta x}\\mathbf{C}_{xx}^{-1}\\mathbf{C}_{x\\theta}]_{i,i}",
    "parameters": [
      "Dipende solo da medie e covarianze; coincide con MMSE se congiuntamente Gaussiana."
    ],
    "purpose": "Alternativa lineare a bassa complessità quando l'MMSE non è calcolabile in forma chiusa.",
    "theory": "Lezioni 22–23 — 16/19 maggio",
    "exercises": "DC level con prior uniforme via Sherman-Morrison."
  },
  {
    "id": "et_f_7_1",
    "sec": 7,
    "code": "7.1",
    "title": "Likelihood Ratio Test (LRT), Neyman-Pearson & Pendenza ROC",
    "category": "7. Detection Theory",
    "math": "L(\\mathbf{x}) = \\frac{f_x(\\mathbf{x}; H_1)}{f_x(\\mathbf{x}; H_0)} > \\gamma, \\qquad \\frac{\\partial P_D}{\\partial P_{FA}} = \\gamma, \\qquad P_D = Q\\big(Q^{-1}(P_{FA}) - \\sqrt{d^2}\\big)",
    "parameters": [
      "$d^2 = NA^2/\\sigma_w^2$: deflection coefficient (SNR) per DC level $A$ in AWGN."
    ],
    "purpose": "Rivelatore ottimo di Neyman-Pearson (max $P_D$ a $P_{FA}=\\alpha$ fissata); la soglia è la pendenza della ROC.",
    "theory": "Lezioni 24–25 — 22/23 maggio",
    "exercises": "Esercizio 6: Rivelatore NP per DC level in AWGN."
  },
  {
    "id": "et_f_7_2",
    "sec": 7,
    "code": "7.2",
    "title": "Soglia MAP, Bayes Risk e GLRT (Test Composti)",
    "category": "7. Detection Theory",
    "math": "\\gamma_{\\text{Bayes}} = \\frac{(C_{10}-C_{00})\\Pr(H_0)}{(C_{01}-C_{11})\\Pr(H_1)}, \\qquad L_G(\\mathbf{x}) = \\frac{f_x(\\mathbf{x}; \\hat{\\theta}_{1,\\text{MLE}}, H_1)}{f_x(\\mathbf{x}; \\hat{\\theta}_{0,\\text{MLE}}, H_0)} > \\gamma",
    "parameters": [
      "$C_{ij}$: costo di decidere $H_i$ quando è vera $H_j$; se $C_{10}=C_{01}=1, C_{00}=C_{11}=0$ si ottiene MAP."
    ],
    "purpose": "Generalizza l'LRT a costi asimmetrici (Bayes Risk) e a parametri incogniti (GLRT).",
    "theory": "Lezioni 26–27 — 25/26 maggio",
    "exercises": "Ipotesi multiple 3 livelli {-A, 0, A} e GLRT."
  }
];