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
    "duration": "1:55",
    "totalSec": 115.48,
    "scenes": [
      "1. Bias, Varianza, MSE & MVU",
      "2. Dimostrazione MSE & Esempio DC AWGN"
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
      },
      {
        "scene": 1,
        "start": 62.76,
        "duration": 52.72,
        "image": "images/slides_et/et_s01_02_mse_esempio.png",
        "keywords": [
          "Doppio prodotto nullo",
          "x[0]: Var = sigma_w^2",
          "Media: Var = sigma_w^2 / N",
          "MVU via CRLB o BLUE"
        ],
        "tip": "Sappi scrivere i 4 passaggi della dimostrazione MSE = Var + b^2(theta) all'orale e confrontare x[0] con la media campionaria!",
        "sub": "Dimostrazione passo-passo di MSE = Var + b^2 ed esempio DC in AWGN."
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
    "duration": "2:12",
    "totalSec": 131.79,
    "scenes": [
      "1. CRLB & Fisher Information",
      "2. 7 Passi DC, Trasformazioni & Line Fitting"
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
      },
      {
        "scene": 1,
        "start": 65.63,
        "duration": 66.16,
        "image": "images/slides_et/et_s02_02_crlb_dettagli.png",
        "keywords": [
          "I(theta) = N / sigma_w^2",
          "alpha = theta^2 (bias sigma_w^2/N)",
          "Var(intercetta) ~ 4 sigma_w^2/N",
          "Var(pendenza) ~ 12 sigma_w^2/N^3"
        ],
        "tip": "Ricorda che può esistere uno stimatore MVU NON efficiente (con varianza > CRLB)! E nel line fitting la pendenza scala come 1/N^3!",
        "sub": "Esempio DC in 7 passi, guadagno quadratico non lineare e Fisher Matrix nel line fitting."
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
    "duration": "2:03",
    "totalSec": 122.86,
    "scenes": [
      "1. BLUE & Gauss-Markov",
      "2. Derivazione Lagrange & Rumore Colorato"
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
      },
      {
        "scene": 1,
        "start": 65.14,
        "duration": 57.72,
        "image": "images/slides_et/et_s03_02_blue_dettagli.png",
        "keywords": [
          "J = a^T C a + lambda(a^T s - 1)",
          "2 C a + lambda s = 0",
          "Pesi 1 / sigma_w^2[n]",
          "A H = I_P (vettoriale)"
        ],
        "tip": "Sappi fare la derivazione con Lagrange del BLUE scalare: derivata 2 C a + lambda s = 0 e sostituzione nel vincolo a^T s = 1!",
        "sub": "Passaggi con i moltiplicatori di Lagrange ed esempio con rumore colorato."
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
    "duration": "2:01",
    "totalSec": 121.31,
    "scenes": [
      "1. Maximum Likelihood Estimator",
      "2. Esempi MLE & Caso Vettoriale"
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
      },
      {
        "scene": 1,
        "start": 59.67,
        "duration": 61.64,
        "image": "images/slides_et/et_s04_02_mle_esempi.png",
        "keywords": [
          "theta^2 + theta - (1/N)sum x^2 = 0",
          "Bias varianza: (N-1)/N",
          "Lineare Gaussiano: MLE=BLUE=MVU",
          "C_theta -> I^-1(theta)"
        ],
        "tip": "Ricorda che la stima MLE della varianza campionaria divide per N (bias (N-1)/N per N finito), ma diventa unbiased ed efficiente per N -> inf!",
        "sub": "Svolgimento degli esempi MLE (sigma_w^2 = theta, media/varianza incognite, lineare Gaussiano)."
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
    "duration": "1:48",
    "totalSec": 107.52,
    "scenes": [
      "1. LSE & Principio di Ortogonalità",
      "2. Derivazione LSE & Line Fitting"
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
      },
      {
        "scene": 1,
        "start": 59.71,
        "duration": 47.81,
        "image": "images/slides_et/et_s05_02_lse_dettagli.png",
        "keywords": [
          "Equazioni normali: H^T H theta = H^T x",
          "Proiettore P_H = H(H^T H)^-1 H^T",
          "Residui line fitting: sum e=0, sum n*e=0",
          "LSE vs BLUE vs MVU"
        ],
        "tip": "Nel line fitting con LSE i residui hanno sempre somma nulla e momento primo nullo (ortogonali alle due colonne [1..1] e [0..N-1])!",
        "sub": "Equazioni normali, proiettore ortogonale e confronto con BLUE nel line fitting."
      }
    ]
  },
  {
    "id": "et_pod_06_bayes_mmse",
    "badge": "📈 ET 06 · Bayes, BMSE & MMSE",
    "title": "ET 06 — Stima Bayesiana, BMSE e Stimatore MMSE",
    "guides": "Riassunto ET 06 (Lez. 21–22)",
    "relatedGuideId": "sum_et_guida_06",
    "desc": "Lezioni 21–22 (15/16 maggio, Prof. Ruggini): approccio bayesiano, BMSE, derivazione dell'MMSE come media a posteriori, prior Gaussiano e confronto sul bias.",
    "audio": "audio/et_podcast_06.mp3",
    "duration": "2:04",
    "totalSec": 123.69,
    "scenes": [
      "1. BMSE & Stimatore MMSE",
      "2. Derivazione MMSE & Prior Gaussiano"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 66.84,
        "image": "images/slides_et/et_s06_bayes_mmse.png",
        "keywords": [
          "Prior f_theta(theta)",
          "MMSE = E{theta | x}",
          "Media pesata dati + mu_theta",
          "Bias classico vs bayesiano"
        ],
        "tip": "L'MMSE è sempre la media a posteriori E{theta | x}, esiste sempre, ed è non distorto in senso bayesiano ma distorto in senso classico!",
        "sub": "Stima bayesiana, BMSE, media a posteriori MMSE e prior Gaussiano."
      },
      {
        "scene": 1,
        "start": 67.84,
        "duration": 55.85,
        "image": "images/slides_et/et_s06_02_mmse_dettagli.png",
        "keywords": [
          "4 passi: congiunta -> posterior -> media",
          "Precisioni 1/sigma^2 si sommano",
          "BMSE = int Var(theta|x) f(x)dx",
          "Lineare Gaussiano vettoriale"
        ],
        "tip": "Nel modello DC con prior Gaussiano le precisioni (inversi delle varianze) si sommano: 1/BMSE = 1/sigma_theta^2 + N/sigma_w^2!",
        "sub": "Dimostrazione della media a posteriori, formule con prior Gaussiano e caso vettoriale."
      }
    ]
  },
  {
    "id": "et_pod_07_lmmse_riepilogo",
    "badge": "📈 ET 07 · LMMSE & Riepilogo",
    "title": "ET 07 — Stimatore LMMSE, Sherman-Morrison e Riepilogo Stimatori",
    "guides": "Riassunto ET 07 (Lez. 22–23)",
    "relatedGuideId": "sum_et_guida_07",
    "desc": "Lezioni 22–23 (16/19 maggio, Prof. Ruggini): LMMSE scalare e vettoriale, esempio con prior uniforme tramite Sherman-Morrison e schema finale dei 6 stimatori.",
    "audio": "audio/et_podcast_07.mp3",
    "duration": "2:08",
    "totalSec": 127.61,
    "scenes": [
      "1. LMMSE & Riepilogo Finale",
      "2. Derivazione LMMSE & Forme Equivalenti"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 70.6,
        "image": "images/slides_et/et_s07_lmmse_riepilogo.png",
        "keywords": [
          "Stimatore affine a_N + a^T x",
          "Solo primi due momenti",
          "Gaussiana => LMMSE = MMSE",
          "6 stimatori a confronto"
        ],
        "tip": "Se il prior è uniforme [-A0, A0], l'MMSE non ha forma chiusa ma l'LMMSE si calcola subito con Sherman-Morrison!",
        "sub": "Linear MMSE, esempio uniforme con Sherman-Morrison e mappa finale degli stimatori."
      },
      {
        "scene": 1,
        "start": 71.6,
        "duration": 56.01,
        "image": "images/slides_et/et_s07_02_lmmse_dettagli.png",
        "keywords": [
          "a_N = mu_theta - a^T mu_x",
          "a = C_xx^-1 c_xtheta",
          "Sherman-Morrison: (I + u v^T)^-1",
          "Forme N x N vs P x P"
        ],
        "tip": "Nell'LMMSE lineare scegli tra le due forme equivalenti invertendo la matrice più piccola (N x N dei dati oppure P x P dei parametri)!",
        "sub": "Derivazione completa dell'LMMSE, calcolo uniforme con Sherman-Morrison e forme vettoriali."
      }
    ]
  },
  {
    "id": "et_pod_08_dt_np_roc",
    "badge": "📡 ET 08 · Neyman-Pearson & ROC",
    "title": "ET 08 — Detection Theory: Test Binario, Neyman-Pearson e ROC",
    "guides": "Riassunto ET 08 (Lez. 24–25)",
    "relatedGuideId": "sum_et_guida_08",
    "desc": "Lezioni 24–25 (22/23 maggio, Prof. Ruggini): test di ipotesi binario, P_FA e P_M, teorema di Neyman-Pearson (LRT), deflection coefficient d^2 e curve ROC.",
    "audio": "audio/et_podcast_08.mp3",
    "duration": "2:08",
    "totalSec": 128.46,
    "scenes": [
      "1. Neyman-Pearson & Curve ROC",
      "2. Dimostrazione NP, AWGN & Pendenza ROC"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 64.45,
        "image": "images/slides_et/et_s08_dt_np_roc.png",
        "keywords": [
          "P_FA vs P_M (P_D = 1-P_M)",
          "LRT: f(x;H_1)/f(x;H_0) > gamma",
          "ROC concava, pendenza = gamma",
          "d^2 = N A^2 / sigma_w^2"
        ],
        "tip": "La pendenza della curva ROC di un Likelihood Ratio Test in ogni punto è esattamente uguale alla soglia gamma!",
        "sub": "Test di ipotesi binario, criterio di Neyman-Pearson e proprietà della ROC."
      },
      {
        "scene": 1,
        "start": 65.45,
        "duration": 63.01,
        "image": "images/slides_et/et_s08_02_np_roc_dimostrazione.png",
        "keywords": [
          "Lagrange: f(x;H1)+lambda f(x;H0) > 0",
          "gamma' = sqrt(sigma_w^2/N) Q^-1(alpha)",
          "f_l(l;H1) = l f_l(l;H0)",
          "dP_D / dP_FA = gamma"
        ],
        "tip": "Sappi dimostrare sia Neyman-Pearson con Lagrange sia perché la pendenza della ROC vale gamma usando E{l^n; H1} = E{l^(n+1); H0}!",
        "sub": "Dimostrazione di Neyman-Pearson, calcolo della soglia in AWGN e dimostrazione della pendenza ROC."
      }
    ]
  },
  {
    "id": "et_pod_09_dt_bayes_glrt",
    "badge": "⚖️ ET 09 · MAP, Bayes Risk & GLRT",
    "title": "ET 09 — Minima P_e, Bayes Risk, Ipotesi Multiple e GLRT",
    "guides": "Riassunto ET 09 (Lez. 25–27)",
    "relatedGuideId": "sum_et_guida_09",
    "desc": "Lezioni 25–27 (23/26 maggio, Prof. Ruggini): rivelatori MAP e ML per minima P_e, Bayes Risk con costi asimmetrici, test a M ipotesi e GLRT per test composti.",
    "audio": "audio/et_podcast_09.mp3",
    "duration": "2:05",
    "totalSec": 125.13,
    "scenes": [
      "1. MAP, Bayes Risk, Multiple & GLRT",
      "2. Calcoli Bayes Risk, 3 Livelli & GLRT"
    ],
    "turns": [
      {
        "scene": 0,
        "start": 0.0,
        "duration": 58.76,
        "image": "images/slides_et/et_s09_dt_bayes_glrt.png",
        "keywords": [
          "MAP: gamma = Pr(H0)/Pr(H1)",
          "Bayes Risk con costi C_ij",
          "M > 2 ipotesi: {-A, 0, A}",
          "GLRT: MLE dentro l'LRT"
        ],
        "tip": "NP, MAP, ML e Bayes Risk portano TUTTI allo stesso Likelihood Ratio Test: cambia solo il valore della soglia gamma!",
        "sub": "Approccio bayesiano nella detection, ipotesi multiple e test composti GLRT."
      },
      {
        "scene": 1,
        "start": 59.76,
        "duration": 65.37,
        "image": "images/slides_et/et_s09_02_dt_bayes_dettagli.png",
        "keywords": [
          "Soglia Bayes: (C10-C00)Pr(H0)/(C01-C11)Pr(H1)",
          "3 livelli: soglie +-A/2, 4/3 Q",
          "GLRT: A_MLE^2 > gamma'",
          "LRT Bayesiano (integrale)"
        ],
        "tip": "Nell'esempio a 3 livelli {-A, 0, A} l'ipotesi centrale 0 contribuisce 2*Q(...) perché può sbagliare sia a sinistra (< -A/2) che a destra (> +A/2)!",
        "sub": "Dettagli di Bayes Risk, calcolo P_e a 3 livelli e GLRT bilatero per ampiezza ignota."
      }
    ]
  }
];
