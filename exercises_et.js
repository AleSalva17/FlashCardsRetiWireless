window.ET_EXERCISES = [
  {
    "id": "et_ex_01",
    "number": 1,
    "title": "CRLB ed Efficienza per Livello DC in Rumore AWGN",
    "subtitle": "Lez. 17 — I 7 passi per verificare la regolarità, calcolare I(theta) e trovare l'MVU",
    "topic": "Lez. 17 — CRLB & Fisher",
    "difficulty": "Base",
    "text": "Sia $x[n] = \\theta + w[n]$ per $n = 0, \\dots, N-1$, con $w[n] \\sim \\mathcal{N}(0, \\sigma_w^2)$ i.i.d. Calcolare l'Informazione di Fisher $I(\\theta)$, il CRLB e verificare se esiste uno stimatore MVU efficiente.",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Log-verosimiglianza e derivata prima",
        "front": "Quanto vale d ln f_x(x; theta) / d theta?",
        "back": "$\\ln f_x(\\mathbf{x};\\theta) = -\\frac{N}{2}\\ln(2\\pi\\sigma_w^2) - \\frac{1}{2\\sigma_w^2}\\sum_{n=0}^{N-1}(x[n]-\\theta)^2$.\nDerivando: $\\frac{\\partial \\ln f_x}{\\partial \\theta} = \\frac{1}{\\sigma_w^2}\\sum_{n=0}^{N-1}(x[n]-\\theta)$.",
        "formula": "$$\\frac{\\partial \\ln f_x}{\\partial \\theta} = \\frac{N}{\\sigma_w^2}\\left[\\left(\\frac{1}{N}\\sum_{n=0}^{N-1}x[n]\\right) - \\theta\\right]$$",
        "tip": "La condizione di regolarità vale subito perché E{x[n]} = theta."
      },
      {
        "step_num": 2,
        "phase": "2. Fisher Information, CRLB e MVU",
        "front": "Quanto vale I(theta) e qual è lo stimatore MVU?",
        "back": "$\\frac{\\partial^2 \\ln f_x}{\\partial \\theta^2} = -\\frac{N}{\\sigma_w^2} \\implies I(\\theta) = \\frac{N}{\\sigma_w^2}$.\nLa derivata prima è già nella forma $I(\\theta)[g(\\mathbf{x})-\\theta]$ con $g(\\mathbf{x}) = \\frac{1}{N}\\sum x[n]$: la **media campionaria** è efficiente e MVU!",
        "formula": "$$\\hat{\\theta}_{\\text{MVU}} = \\frac{1}{N}\\sum_{n=0}^{N-1} x[n], \\qquad \\text{Var}\\{\\hat{\\theta}_{\\text{MVU}}\\} = \\frac{\\sigma_w^2}{N}$$",
        "tip": "Questo conferma che la media campionaria è ottima tra tutti gli stimatori unbiased."
      }
    ]
  },
  {
    "id": "et_ex_02",
    "number": 2,
    "title": "BLUE per Livello DC con Rumore Colorato (Varianze Diverse)",
    "subtitle": "Lez. 18 — Applicazione della formula BLUE scalare",
    "topic": "Lez. 18 — BLUE",
    "difficulty": "Base",
    "text": "Sia $x[n] = \\theta + w[n]$ per $n = 0, \\dots, N-1$, dove i campioni di rumore $w[n]$ sono incorrelati a media nulla ma con varianza variabile $\\sigma_w^2[n]$ nota. Determinare $\\hat{\\theta}_{\\text{BLUE}}$ e la sua varianza.",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Identificazione di s e C_xx",
        "front": "Come si scrivono s e C_xx^(-1)?",
        "back": "$\\mathbf{s} = \\mathbf{1}_N = [1, \\dots, 1]^T$ e $\\mathbf{C}_{xx} = \\text{diag}(\\sigma_w^2[0], \\dots, \\sigma_w^2[N-1])$, quindi $\\mathbf{C}_{xx}^{-1} = \\text{diag}(1/\\sigma_w^2[0], \\dots, 1/\\sigma_w^2[N-1])$.",
        "formula": "$$\\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{x} = \\sum_{n=0}^{N-1}\\frac{x[n]}{\\sigma_w^2[n]}, \\qquad \\mathbf{s}^T\\mathbf{C}_{xx}^{-1}\\mathbf{s} = \\sum_{n=0}^{N-1}\\frac{1}{\\sigma_w^2[n]}$$",
        "tip": "Non serve conoscere la PDF di w[n], basta la matrice di covarianza!"
      },
      {
        "step_num": 2,
        "phase": "2. Stimatore BLUE e Varianza",
        "front": "Qual è l'espressione finale di theta_BLUE?",
        "back": "Sostituendo nella formula BLUE: i campioni con varianza minore pesano di più nella media pesata.",
        "formula": "$$\\hat{\\theta}_{\\text{BLUE}} = \\frac{\\sum_{n=0}^{N-1} x[n]/\\sigma_w^2[n]}{\\sum_{n=0}^{N-1} 1/\\sigma_w^2[n]}, \\qquad \\text{Var}\\{\\hat{\\theta}_{\\text{BLUE}}\\} = \\frac{1}{\\sum_{n=0}^{N-1} 1/\\sigma_w^2[n]}$$",
        "tip": "Se tutte le varianze sono uguali a sigma_w^2, ritrovi la media campionaria."
      }
    ]
  },
  {
    "id": "et_ex_03",
    "number": 3,
    "title": "MLE per Livello DC uguale alla Varianza del Rumore",
    "subtitle": "Lez. 19 — Modello non lineare in theta",
    "topic": "Lez. 19 — MLE",
    "difficulty": "Intermedio",
    "text": "Sia $x[n] = \\theta + w[n]$ per $n = 0, \\dots, N-1$, con $w[n] \\sim \\mathcal{N}(0, \\theta)$ ($\\sigma_w^2 = \\theta > 0$). Calcolare lo stimatore $\\hat{\\theta}_{\\text{MLE}}$.",
    "image": "images/et/et_p51_mle_principle.png",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Log-verosimiglianza e derivata",
        "front": "Come si calcola d ln f_x(x; theta) / d theta = 0?",
        "back": "$\\ln f_x(\\mathbf{x};\\theta) = -\\frac{N}{2}\\ln(2\\pi\\theta) - \\frac{1}{2\\theta}\\sum_{n=0}^{N-1}(x[n]-\\theta)^2$.\nDerivando: $-\\frac{N}{2\\theta} - \\frac{1}{4\\theta^2}\\big[-2\\theta\\cdot 2\\sum(x[n]-\\theta) - 2\\sum(x[n]-\\theta)^2\\big] = \\frac{1}{2\\theta^2}\\big[-N\\theta^2 - N\\theta + \\sum x^2[n]\\big] = 0$.",
        "formula": "$$\\theta^2 + \\theta - \\frac{1}{N}\\sum_{n=0}^{N-1} x^2[n] = 0$$",
        "tip": "Nota che i termini lineari in x[n] si cancellano!"
      },
      {
        "step_num": 2,
        "phase": "2. Soluzione positiva",
        "front": "Quale radice dell'equazione di 2° grado si sceglie?",
        "back": "Poiché $\\theta = \\sigma_w^2 > 0$, si sceglie la radice positiva:",
        "formula": "$$\\hat{\\theta}_{\\text{MLE}} = -\\frac{1}{2} + \\sqrt{\\frac{1}{4} + \\frac{1}{N}\\sum_{n=0}^{N-1} x^2[n]}$$",
        "tip": "È asintoticamente unbiased ed efficiente con CRLB 2 theta^2 / ((2 theta + 1) N)."
      }
    ]
  },
  {
    "id": "et_ex_04",
    "number": 4,
    "title": "Line Fitting con LSE e Principio di Ortogonalità",
    "subtitle": "Lez. 20 — Stima di intercetta e pendenza da modello lineare deterministico",
    "topic": "Lez. 20 — LSE",
    "difficulty": "Intermedio",
    "text": "Dati $N$ campioni $x[n] = \\theta_1 + \\theta_2 n + e[n]$ ($n=0,\\dots,N-1$) senza modello probabilistico per $e[n]$, scrivere la matrice $\\mathbf{H}$, la soluzione LSE e verificare l'ortogonalità dei residui.",
    "image": "images/et/et_p68_lse_line_fitting.png",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Matrice H e soluzione LSE",
        "front": "Com'è fatta la matrice H e qual è theta_LSE?",
        "back": "$\\mathbf{H} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ \\vdots & \\vdots \\\\ 1 & N-1 \\end{bmatrix}$, $\\boldsymbol{\\theta} = [\\theta_1, \\theta_2]^T$.\nLa soluzione LSE minimizza $\\|\\mathbf{x} - \\mathbf{H}\\boldsymbol{\\theta}\\|^2$:",
        "formula": "$$\\hat{\\boldsymbol{\\theta}}_{\\text{LSE}} = (\\mathbf{H}^T\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{x}$$",
        "tip": "H^T H è identica (a meno di 1/sigma_w^2) alla Fisher Information Matrix vista nel CRLB!"
      },
      {
        "step_num": 2,
        "phase": "2. Ortogonalità dei residui",
        "front": "Cosa soddisfano i residui e_hat = x - H theta_LSE?",
        "back": "$\\mathbf{H}^T\\hat{\\mathbf{e}} = \\mathbf{H}^T(\\mathbf{x} - \\mathbf{H}(\\mathbf{H}^T\\mathbf{H})^{-1}\\mathbf{H}^T\\mathbf{x}) = \\mathbf{H}^T\\mathbf{x} - \\mathbf{H}^T\\mathbf{x} = \\mathbf{0}$.",
        "formula": "$$\\sum_{n=0}^{N-1} \\hat{e}[n] = 0, \\qquad \\sum_{n=0}^{N-1} n\\,\\hat{e}[n] = 0$$",
        "tip": "I residui hanno somma nulla e momento primo nullo!"
      }
    ]
  },
  {
    "id": "et_ex_05",
    "number": 5,
    "title": "MMSE per Livello DC con Prior Gaussiano",
    "subtitle": "Lez. 21 — Media pesata tra dati e prior e riduzione del BMSE",
    "topic": "Lez. 21 — Stima Bayesiana",
    "difficulty": "Base",
    "text": "Sia $x[n] = \\theta + w[n]$ ($n=0,\\dots,N-1$) con $w[n] \\sim \\mathcal{N}(0, \\sigma_w^2)$ i.i.d. e prior $\\theta \\sim \\mathcal{N}(\\mu_\\theta, \\sigma_\\theta^2)$. Scrivere lo stimatore $\\hat{\\theta}_{\\text{MMSE}}$ e il relativo BMSE.",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Stimatore MMSE (media a posteriori)",
        "front": "Come si combinano la media campionaria e la media a priori mu_theta?",
        "back": "La PDF a posteriori $f_{\\theta\\mid x}(\\theta\\mid\\mathbf{x})$ è Gaussiana con media:\n$$\\hat{\\theta}_{\\text{MMSE}} = \\frac{\\sigma_\\theta^2}{\\sigma_\\theta^2 + \\sigma_w^2/N}\\left(\\frac{1}{N}\\sum_{n=0}^{N-1}x[n]\\right) + \\frac{\\sigma_w^2/N}{\\sigma_\\theta^2 + \\sigma_w^2/N}\\mu_\\theta$$",
        "formula": "$$\\hat{\\theta}_{\\text{MMSE}} \\xrightarrow{N\\to\\infty} \\frac{1}{N}\\sum_{n=0}^{N-1}x[n]$$",
        "tip": "Per N -> inf i dati dominano sul prior; per N piccolo o rumore alto ci si fida di più del prior."
      },
      {
        "step_num": 2,
        "phase": "2. Calcolo del BMSE",
        "front": "Quanto vale il BMSE dell'MMSE?",
        "back": "$\\text{BMSE}\\{\\hat{\\theta}_{\\text{MMSE}}\\} = \\sigma_{\\theta\\mid x}^2 = \\frac{\\sigma_\\theta^2 (\\sigma_w^2/N)}{\\sigma_\\theta^2 + \\sigma_w^2/N}$, sempre minore sia di $\\sigma_w^2/N$ (MVU) sia di $\\sigma_\\theta^2$ (prior).",
        "formula": "$$\\text{BMSE} = \\left(\\frac{1}{\\sigma_\\theta^2} + \\frac{N}{\\sigma_w^2}\\right)^{-1}$$",
        "tip": "Le precisioni (inversi delle varianze) si sommano!"
      }
    ]
  },
  {
    "id": "et_ex_06",
    "number": 6,
    "title": "Rivelatore di Neyman-Pearson e Minima P_e per Livello DC in AWGN",
    "subtitle": "Lez. 25–26 — Calcolo di soglia gamma', P_FA, P_D e P_e",
    "topic": "Lez. 25–26 — Detection Theory",
    "difficulty": "Intermedio",
    "text": "Sotto $H_0: x[n]=w[n]$ e $H_1: x[n]=A+w[n]$ ($n=0,\\dots,N-1$, $A>0$, $w[n]\\sim\\mathcal{N}(0,\\sigma_w^2)$ i.i.d.):\n1. Scrivere il test NP per $P_{FA}=\\alpha$ e l'espressione di $P_D$.\n2. Con $\\Pr(H_0)=\\Pr(H_1)=1/2$, trovare la soglia ottima per minima $P_e$ e il valore di $P_e$.",
    "image": "images/et/dt_p30_roc_curve.png",
    "steps": [
      {
        "step_num": 1,
        "phase": "1. Test LRT e criterio di Neyman-Pearson",
        "front": "Qual è la statistica di test e la soglia gamma' per P_FA = alpha?",
        "back": "Prendendo $\\ln L(\\mathbf{x}) > \\ln\\gamma$, ci si riduce a $t = \\frac{1}{N}\\sum x[n] > \\gamma'$. Sotto $H_0$, $t \\sim \\mathcal{N}(0, \\sigma_w^2/N)$:\n$$P_{FA} = Q\\left(\\frac{\\gamma'}{\\sqrt{\\sigma_w^2/N}}\\right) = \\alpha \\implies \\gamma' = \\sqrt{\\frac{\\sigma_w^2}{N}}\\,Q^{-1}(\\alpha)$$\nSotto $H_1$, $t \\sim \\mathcal{N}(A, \\sigma_w^2/N)$, da cui:",
        "formula": "$$P_D = Q\\left(Q^{-1}(\\alpha) - \\sqrt{\\frac{N A^2}{\\sigma_w^2}}\\right)$$",
        "tip": "d^2 = N A^2 / sigma_w^2 è il coefficiente di deflessione (SNR)."
      },
      {
        "step_num": 2,
        "phase": "2. Minima P_e (ipotesi equiprobabili)",
        "front": "Quanto valgono soglia e P_e con Pr(H0) = Pr(H1) = 1/2?",
        "back": "La soglia LRT è $\\gamma = 1$, ovvero $\\gamma' = \\frac{\\sigma_w^2}{NA}\\ln(1) + \\frac{A}{2} = \\frac{A}{2}$. Per simmetria $P_M = P_{FA}$, quindi:",
        "formula": "$$P_e = P_{FA} = Q\\left(\\frac{A}{2}\\sqrt{\\frac{N}{\\sigma_w^2}}\\right)$$",
        "tip": "Nel caso a 3 livelli {-A, 0, A} equiprobabili, la P_e diventa (4/3)*Q((A/2)*sqrt(N/sigma_w^2))."
      }
    ]
  }
];