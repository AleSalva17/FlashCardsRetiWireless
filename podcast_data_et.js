// Video-Riassunti Orali (Sulafat) - Estimation Theory (Ruggini)
window.ET_PODCAST_EPISODES = [
  {
    "id": "et_pod_01_intro_mse_mvu",
    "badge": "📈 ET 01 · Bias, MSE & MVU",
    "title": "ET 01 — Introduzione alla Stima, Bias, Varianza, MSE e MVU",
    "guides": "Riassunto ET 01 (Lez. 16)",
    "relatedGuideId": "sum_et_guida_01",
    "desc": "Lezione 16 (2 maggio, Prof. Ruggini): approccio classico vs bayesiano, errore di stima, bias, varianza, decomposizione dell'MSE e ricerca dello stimatore MVU.",
    "audio": "audio/et_podcast_01.mp3",
    "duration": "1:02",
    "totalSec": 61.76,
    "scenes": [
      "1. Bias, Varianza, MSE & MVU"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 61.76,
        "image": "images/slides_et/et_s01_intro_mse_mvu.png",
        "keywords": [
          "Classica vs Bayesiana",
          "b(theta) = E{theta_hat} - theta",
          "MSE = Var + b^2(theta)",
          "MVU (b=0, min Var)"
        ],
        "tip": "Nella stima classica non puoi minimizzare l'MSE perché b(theta) dipende dall'incognita theta: quindi imponi bias nullo e cerchi l'MVU!",
        "sub": "Stima classica vs bayesiana, bias, varianza, MSE e stimatore MVU."
      }
    ]
  },
  {
    "id": "et_pod_02_crlb_fisher",
    "badge": "📈 ET 02 · CRLB & Fisher",
    "title": "ET 02 — Cramer-Rao Lower Bound (CRLB) e Informazione di Fisher",
    "guides": "Riassunto ET 02 (Lez. 17)",
    "relatedGuideId": "sum_et_guida_02",
    "desc": "Lezione 17 (5 maggio, lec11 pp. 23–39): teorema CRLB, informazione di Fisher, condizione di efficienza per l'MVU, trasformazione di parametri e line fitting.",
    "audio": "audio/et_podcast_02.mp3",
    "duration": "1:05",
    "totalSec": 64.63,
    "scenes": [
      "1. CRLB & Fisher Information"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 64.63,
        "image": "images/slides_et/et_s02_crlb_fisher.png",
        "keywords": [
          "Var(theta_hat) >= 1 / I(theta)",
          "Fattorizzazione I(theta)[g(x)-theta]",
          "Trasformazioni affini vs non lineari",
          "FIM vettoriale & Line Fitting"
        ],
        "tip": "Se la derivata della log-likelihood si fattorizza come I(theta)[g(x)-theta], hai trovato subito lo stimatore MVU efficiente!",
        "sub": "Limite inferiore di Cramer-Rao, informazione di Fisher, efficienza e line fitting."
      }
    ]
  },
  {
    "id": "et_pod_03_blue_gauss_markov",
    "badge": "📈 ET 03 · BLUE & Gauss-Markov",
    "title": "ET 03 — Best Linear Unbiased Estimator (BLUE) e Gauss-Markov",
    "guides": "Riassunto ET 03 (Lez. 18)",
    "relatedGuideId": "sum_et_guida_03",
    "desc": "Lezione 18 (8 maggio, Prof. Ruggini): derivazione del BLUE con moltiplicatori di Lagrange, rumore colorato, teorema di Gauss-Markov e legami con MVU e LSE.",
    "audio": "audio/et_podcast_03.mp3",
    "duration": "1:04",
    "totalSec": 64.14,
    "scenes": [
      "1. BLUE & Gauss-Markov"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 64.14,
        "image": "images/slides_et/et_s03_blue_gauss_markov.png",
        "keywords": [
          "Solo media e covarianza",
          "Vincolo a^T s = 1",
          "Gauss-Markov (H^T C^-1 H)^-1",
          "Rumore bianco => BLUE = LSE"
        ],
        "tip": "Il BLUE non ha bisogno dell'intera PDF dei dati: gli bastano solo la media e la matrice di covarianza C_xx!",
        "sub": "Stimatore lineare ottimo non distorto, caso scalare e vettoriale."
      }
    ]
  },
  {
    "id": "et_pod_04_mle",
    "badge": "📈 ET 04 · Maximum Likelihood",
    "title": "ET 04 — Maximum Likelihood Estimator (MLE) e Invarianza",
    "guides": "Riassunto ET 04 (Lez. 19)",
    "relatedGuideId": "sum_et_guida_04",
    "desc": "Lezione 19 (9 maggio, Prof. Ruggini): principio di massima verosimiglianza, log-likelihood, proprietà asintotiche, invarianza e modello lineare Gaussiano.",
    "audio": "audio/et_podcast_04.mp3",
    "duration": "0:59",
    "totalSec": 58.67,
    "scenes": [
      "1. Maximum Likelihood Estimator"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 58.67,
        "image": "images/slides_et/et_s04_mle.png",
        "keywords": [
          "argmax ln f_x(x; theta)",
          "Asintoticamente efficiente",
          "Asintoticamente Gaussiano",
          "Invarianza h(theta_MLE)"
        ],
        "tip": "Grazie alla proprietà di invarianza, per stimare alpha = h(theta) con l'MLE ti basta calcolare h(theta_MLE)!",
        "sub": "Massima verosimiglianza, proprietà per grandi campioni e invarianza."
      }
    ]
  },
  {
    "id": "et_pod_05_lse_ortogonalita",
    "badge": "📈 ET 05 · LSE & Ortogonalità",
    "title": "ET 05 — Least Squares Estimator (LSE) e Principio di Ortogonalità",
    "guides": "Riassunto ET 05 (Lez. 20)",
    "relatedGuideId": "sum_et_guida_05",
    "desc": "Lezione 20 (12 maggio, Prof. Ruggini): approccio deterministico ai minimi quadrati, soluzione (H^T H)^-1 H^T x, principio di ortogonalità e interpretazione geometrica.",
    "audio": "audio/et_podcast_05.mp3",
    "duration": "0:59",
    "totalSec": 58.71,
    "scenes": [
      "1. LSE & Principio di Ortogonalità"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 58.71,
        "image": "images/slides_et/et_s05_lse_ortogonalita.png",
        "keywords": [
          "Nessun modello statistico",
          "theta_LSE = (H^T H)^-1 H^T x",
          "H^T e_hat = 0",
          "Proiezione ortogonale su H"
        ],
        "tip": "Geometricamente l'LSE proietta ortogonalmente il vettore dati x sullo spazio generato dalle colonne di H, rendendo i residui ortogonali ad H!",
        "sub": "Minimi quadrati deterministici, residui e interpretazione geometrica."
      }
    ]
  }
];
