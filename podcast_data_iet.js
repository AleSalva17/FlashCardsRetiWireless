// Video-Lezioni Orali HD (Sulafat · Gemini TTS) - Information and Estimation Theory
window.IET_PODCAST_EPISODES = [
  {
    "id": "iet_pod_01_origini_coding",
    "badge": "🎓 01 · Origini, Source & Channel Coding",
    "title": "01 — Limiti di Shannon (H e C), Source Coding e Canale BSC (R3)",
    "guides": "Riassunto 01",
    "relatedGuideId": "sum_iet_guida_01",
    "desc": "Lezione orale sul primo riassunto: entropia H e capacità C, complessità di Kolmogorov, tre livelli di Shannon-Weaver, compressione fino ai digrammi e codice a ripetizione R3 sul BSC.",
    "audio": "audio/iet_podcast_01.mp3",
    "duration": 177.82,
    "durationLabel": "2:58",
    "scenes": [
      "1. Limiti H, C & 3 Livelli",
      "2. Source Coding (5 -> 2,5 bit)",
      "3. Canale BSC & Codice R3"
    ],
    "sceneStarts": [
      0.0,
      68.51,
      118.86
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s01_01_limiti_livelli.png",
        "keywords": [
          "Shannon 1948",
          "Entropia H",
          "Capacità C",
          "H < C"
        ],
        "tip": "All'orale ricorda subito la condizione H < C per avere trasmissione affidabile e il collegamento con Kolmogorov.",
        "sub": "Shannon fissa i due limiti H (compressione lossless) e C (trasmissione affidabile) e i 3 livelli della comunicazione.",
        "tStart": 0.0,
        "tEnd": 67.96
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s01_02_source_coding.png",
        "keywords": [
          "27 simboli -> 5 bit",
          "Lunghezza variabile",
          "Digrammi / n-grammi",
          "~2,5 bit/carattere"
        ],
        "tip": "Comprimere significa togliere ridondanza statistica senza perdere informazione.",
        "sub": "Dalla codifica fissa a 5 bit alla lunghezza variabile e ai digrammi (~2,5 bit/carattere).",
        "tStart": 68.51,
        "tEnd": 118.31
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides_iet/iet_s01_03_bsc_r3.png",
        "keywords": [
          "BSC(p)",
          "Codice R3 (maggioranza)",
          "Pe = 3p²(1-p) + p³",
          "Rate R = 1/3"
        ],
        "tip": "La ripetizione abbatte il rate a zero per Pe -> 0; i codici di Shannon mantengono rate positivo.",
        "sub": "Nel BSC(p), il codice a ripetizione R3 riduce l'errore a 2,8% (con p=0,1) ma sacrifica il rate a 1/3.",
        "tStart": 118.86,
        "tEnd": 177.82
      }
    ]
  },
  {
    "id": "iet_pod_02_entropia_20q",
    "badge": "🎓 02 · Entropia Discreta & 20 Domande",
    "title": "02 — Entropia H(X), Assiomi, Entropia Binaria H(p) e 20 Domande",
    "guides": "Riassunto 02",
    "relatedGuideId": "sum_iet_guida_02",
    "desc": "Lezione orale sul secondo riassunto: formula di Shannon, invarianza dai simboli, i tre assiomi, andamento di H(p) e interpretazione con l'albero delle domande sì/no.",
    "audio": "audio/iet_podcast_02.mp3",
    "duration": 175.58,
    "durationLabel": "2:56",
    "scenes": [
      "1. Definizione & Invarianza",
      "2. Assiomi & Entropia Binaria",
      "3. Gioco delle 20 Domande"
    ],
    "sceneStarts": [
      0.0,
      65.79,
      117.74
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s02_01_entropia_def.png",
        "keywords": [
          "H(X) = -sum p log2 p",
          "0 log 0 = 0",
          "Invarianza dai simboli",
          "1,75 bit/simbolo"
        ],
        "tip": "Ricorda sempre all'orale: H(X) dipende SOLO dalle probabilità, mai dai valori dei simboli.",
        "sub": "Definizione di entropia discreta in bit e invarianza rispetto alle etichette dei simboli.",
        "tStart": 0.0,
        "tEnd": 65.24
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s02_02_assiomi_binaria.png",
        "keywords": [
          "Normalizzazione",
          "Continuità",
          "Raggruppamento",
          "H(1/2) = 1 bit"
        ],
        "tip": "H(p) è simmetrica rispetto a 1/2, concava e vale 0 agli estremi (certezza assoluta).",
        "sub": "I tre assiomi che giustificano -sum p log p e la funzione di entropia binaria H(p).",
        "tStart": 65.79,
        "tEnd": 117.19
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides_iet/iet_s02_03_20_questions.png",
        "keywords": [
          "Domande Sì/No",
          "Albero ottimale",
          "175 / 100 = 1,75",
          "Codici a prefisso"
        ],
        "tip": "Chiedi sempre prima i simboli più probabili per minimizzare il numero medio di domande.",
        "sub": "Interpretazione operativa: H(X) è il numero medio minimo di domande binarie per identificare un simbolo.",
        "tStart": 117.74,
        "tEnd": 175.58
      }
    ]
  },
  {
    "id": "iet_pod_03_congiunta_chain",
    "badge": "🎓 03 · Congiunta, Condizionata & Chain Rule",
    "title": "03 — H(X,Y), H(Y|X), Chain Rule, Esempio 4x4 ed Entropia di Dante",
    "guides": "Riassunto 03",
    "relatedGuideId": "sum_iet_guida_03",
    "desc": "Lezione orale sul terzo riassunto: entropia congiunta e condizionata, regola della catena, verifica completa sulla tabella 4x4 ed esperimento sulla Divina Commedia.",
    "audio": "audio/iet_podcast_03.mp3",
    "duration": 160.46,
    "durationLabel": "2:40",
    "scenes": [
      "1. Congiunta & Condizionata",
      "2. Chain Rule (2 e n var.)",
      "3. Esempio 4x4 & Dante"
    ],
    "sceneStarts": [
      0.0,
      54.43,
      99.18
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s03_01_congiunta_condizionata.png",
        "keywords": [
          "H(X,Y)",
          "H(Y|X)",
          "Media sulla congiunta p(x,y)",
          "p(x,y)=p(x)p(y|x)"
        ],
        "tip": "Ricorda che nella forma compatta -E[log p(Y|X)] la media è fatta rispetto alla congiunta p(x,y)!",
        "sub": "Estensione a due variabili: entropia congiunta H(X,Y) ed entropia condizionata H(Y|X).",
        "tStart": 0.0,
        "tEnd": 53.88
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s03_02_chain_rule.png",
        "keywords": [
          "H(X,Y) = H(X) + H(Y|X)",
          "Marginalizzazione",
          "H(X,Y|Z)",
          "Caso n variabili"
        ],
        "tip": "La dimostrazione in 2 righe usa p(x,y)=p(x)p(y|x) dentro il logaritmo e la somma su y.",
        "sub": "Regola della catena (Chain Rule): scomporre l'entropia congiunta in termini marginali e condizionati.",
        "tStart": 54.43,
        "tEnd": 98.63
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 2,
        "image": "images/slides_iet/iet_s03_03_esempio_4x4_dante.png",
        "keywords": [
          "H(X)=14/8, H(Y)=16/8",
          "H(X,Y)=27/8 < 30/8",
          "H(X|Y) != H(Y|X)",
          "Dante: ZIP < 4 bit"
        ],
        "tip": "Anche se H(X|Y) e H(Y|X) sono diverse (11/8 vs 13/8), la riduzione H(X)-H(X|Y) = H(Y)-H(Y|X) = 3/8 è uguale!",
        "sub": "Verifica su tabella 4x4 ed esperimento sulla Divina Commedia (digrammi e ZIP sotto i 4 bit).",
        "tStart": 99.18,
        "tEnd": 160.46
      }
    ]
  },
  {
    "id": "iet_pod_04_kld_mutua",
    "badge": "🎓 04 · Divergenza KL & Informazione Mutua",
    "title": "04 — Entropia Relativa D(p||q), Asimmetria e Informazione Mutua I(X;Y)",
    "guides": "Riassunto 04",
    "relatedGuideId": "sum_iet_guida_04",
    "desc": "Lezione orale sul quarto riassunto: divergenza di Kullback-Leibler, LLR e bit sprecati, non-metricità con esempio binario, e informazione mutua come riduzione di incertezza.",
    "audio": "audio/iet_podcast_04.mp3",
    "duration": 121.56,
    "durationLabel": "2:02",
    "scenes": [
      "1. Divergenza KL D(p || q)",
      "2. Informazione Mutua I(X; Y)"
    ],
    "sceneStarts": [
      0.0,
      66.31
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s04_01_kld.png",
        "keywords": [
          "D(p || q) >= 0",
          "LLR = log(p/q)",
          "Non simmetrica",
          "0,2075 vs 0,1887 bit"
        ],
        "tip": "La KLD NON è una distanza metrica: viola sia la simmetria che la disuguaglianza triangolare!",
        "sub": "Divergenza KL: penalità in bit extra usando q al posto della vera p, LLR e asimmetria numerica.",
        "tStart": 0.0,
        "tEnd": 65.76
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s04_02_informazione_mutua.png",
        "keywords": [
          "I(X;Y) = D(p(x,y)||p(x)p(y))",
          "H(X) - H(X|Y)",
          "Indipendenza -> 0",
          "Diagramma di Venn"
        ],
        "tip": "I(X;Y) è simmetrica e corrisponde all'intersezione tra X e Y nel diagramma di Venn.",
        "sub": "Informazione Mutua I(X;Y) come KLD dall'indipendenza e come riduzione di incertezza H(X) - H(X|Y).",
        "tStart": 66.31,
        "tEnd": 121.56
      }
    ]
  },
  {
    "id": "iet_pod_05_entropia_diff_quant",
    "badge": "🎓 05 · Entropia Differenziale & Quantizzazione",
    "title": "05 — Entropia Differenziale h(X), AEP Continuo e Quantizzazione a n bit",
    "guides": "Riassunto 05",
    "relatedGuideId": "sum_iet_guida_05",
    "desc": "Lezione orale sul quinto riassunto: entropia differenziale per Uniforme e Normale, perché h(X) può essere negativa, insieme tipico continuo di volume 2^{nh} e quantizzazione H(X^Delta) ~ h(X) + n.",
    "audio": "audio/iet_podcast_05.mp3",
    "duration": 108.89,
    "durationLabel": "1:49",
    "scenes": [
      "1. h(X), Uniforme & Normale",
      "2. AEP & Quantizzazione n bit"
    ],
    "sceneStarts": [
      0.0,
      60.96
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s05_01_entropia_diff_aep.png",
        "keywords": [
          "h(X) = -int f log f",
          "h può essere < 0",
          "Normale: 1/2 log(2πeσ²)",
          "Vol(A_ε^n) ≈ 2^{nh}"
        ],
        "tip": "Ricorda: h(X) può essere negativa, ma 2^{h(X)} è il lato equivalente del volume minimo ed è sempre >= 0.",
        "sub": "Entropia differenziale per Uniforme e Normale, e AEP continuo con volume dell'insieme tipico.",
        "tStart": 0.0,
        "tEnd": 60.41
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s05_02_quantizzazione.png",
        "keywords": [
          "Delta = 2^{-n}",
          "H(X^Delta) ≈ h(X) + n",
          "U(0,1/8) -> n-3 bit",
          "Discreta -> h = -∞"
        ],
        "tip": "h(X) + n è il numero medio di bit per rappresentare X con accuratezza di n bit dopo la virgola.",
        "sub": "Ponte tra discreto e continuo: quantizzazione in bin di larghezza Delta = 2^{-n}.",
        "tStart": 60.96,
        "tEnd": 108.89
      }
    ]
  },
  {
    "id": "iet_pod_06_multivariata_mutua",
    "badge": "🎓 06 · Normale Multivariata & Mutua Continua",
    "title": "06 — Normale Multivariata N_n(mu, K), KLD e Gaussiane Correlate",
    "guides": "Riassunto 06",
    "relatedGuideId": "sum_iet_guida_06",
    "desc": "Lezione orale sul sesto riassunto: dimostrazione di h(N_n(mu,K)) via traccia di K K^{-1}, KLD continua, definizione universale sup_{P,Q} di I(X;Y) ed esempio delle Gaussiane correlate.",
    "audio": "audio/iet_podcast_06.mp3",
    "duration": 115.37,
    "durationLabel": "1:55",
    "scenes": [
      "1. Normale Multivariata",
      "2. KLD, Partizioni & Rho"
    ],
    "sceneStarts": [
      0.0,
      57.12
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s06_01_normale_multivariata.png",
        "keywords": [
          "N_n(mu, K)",
          "1/2 log((2πe)^n |K|)",
          "Traccia K K^{-1} = n",
          "Determinante |K|"
        ],
        "tip": "Il cuore della dimostrazione è che la forma quadratica produce la traccia della matrice identità, cioè n/2 = 1/2 ln(e^n).",
        "sub": "Entropia differenziale della Normale Multivariata e passaggi chiave della dimostrazione.",
        "tStart": 0.0,
        "tEnd": 56.57
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s06_02_kld_mutua_continua.png",
        "keywords": [
          "supp(f) <= supp(g)",
          "sup_{P,Q} I([X]_P;[Y]_Q)",
          "-1/2 log(1 - rho^2)",
          "rho = +-1 -> +∞"
        ],
        "tip": "Nell'informazione mutua continua i termini -log(Delta) si cancellano e resta sempre finita (a meno di rho=+-1).",
        "sub": "KLD continua, definizione universale tramite partizioni e Gaussiane correlate.",
        "tStart": 57.12,
        "tEnd": 115.37
      }
    ]
  },
  {
    "id": "iet_pod_07_jensen_hadamard_scala",
    "badge": "🎓 07 · Jensen, Hadamard & Trasformazioni",
    "title": "07 — Non Negatività KLD, Hadamard e Trasformazioni Lineari su h(X)",
    "guides": "Riassunto 07",
    "relatedGuideId": "sum_iet_guida_07",
    "desc": "Lezione orale sul settimo riassunto: dimostrazione di D(f||g) >= 0 via Jensen, h(X|Y) <= h(X), disuguaglianza di Hadamard su |K| e regole h(X+c), h(aX), h(AX).",
    "audio": "audio/iet_podcast_07.mp3",
    "duration": 113.81,
    "durationLabel": "1:54",
    "scenes": [
      "1. Jensen & Hadamard",
      "2. Traslazione & Scala"
    ],
    "sceneStarts": [
      0.0,
      61.72
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s07_01_jensen_hadamard.png",
        "keywords": [
          "Jensen: D(f||g) >= 0 a.e.",
          "h(X|Y) <= h(X)",
          "Chain Rule h(X_1^n)",
          "Hadamard: |K| <= prod K_ii"
        ],
        "tip": "Hadamard si dimostra in 2 righe applicando l'indipendenza h(X_1^n) <= sum h(X_i) alla Normale Multivariata.",
        "sub": "Disuguaglianza dell'informazione continua via Jensen, condizionamento e disuguaglianza di Hadamard.",
        "tStart": 0.0,
        "tEnd": 61.17
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s07_02_trasformazioni.png",
        "keywords": [
          "h(X+c) = h(X)",
          "h(aX) = h(X) + log|a|",
          "h(AX) = h(X) + log|det A|",
          "K_Y = A K_X A^T"
        ],
        "tip": "Ricorda il modulo |a|: serve perché la PDF trasformata resta non negativa e di area unitaria anche se a < 0.",
        "sub": "Invarianza per traslazione e trasformazioni lineari scalari e multivariate su h(X).",
        "tStart": 61.72,
        "tEnd": 113.81
      }
    ]
  },
  {
    "id": "iet_pod_08_max_entropia_mse",
    "badge": "🎓 08 · Massima Entropia & Bound MSE",
    "title": "08 — Teorema di Massima Entropia della Gaussiana e Limite sull'MSE",
    "guides": "Riassunto 08",
    "relatedGuideId": "sum_iet_guida_08",
    "desc": "Lezione orale sull'ottavo riassunto: perché la Normale Multivariata massimizza h(X) a parità di covarianza K (dimostrazione via traccia) e bound MSE >= (1/2πe) e^{2h(X|Y)}.",
    "audio": "audio/iet_podcast_08.mp3",
    "duration": 115.69,
    "durationLabel": "1:56",
    "scenes": [
      "1. Massima Entropia Gaussiana",
      "2. Lower Bound su MSE"
    ],
    "sceneStarts": [
      0.0,
      62.6
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s08_01_max_entropia.png",
        "keywords": [
          "h(g) <= h(phi_K)",
          "D(g || phi_K) >= 0",
          "Traccia K^{-1}K = n",
          "Massima incertezza"
        ],
        "tip": "Il trucco della dimostrazione è che E_g[log phi_K] dipende solo dalla matrice di covarianza K, identica per g e phi_K.",
        "sub": "La Normale Multivariata massimizza l'entropia differenziale tra tutte le PDF con uguale covarianza K.",
        "tStart": 0.0,
        "tEnd": 62.05
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s08_02_mse_bound.png",
        "keywords": [
          "MSE >= (1/2πe) e^{2h(X)}",
          "Con Y: e^{2h(X|Y)}",
          "Media condizionata E[X|Y]",
          "Soglia invalicabile"
        ],
        "tip": "Nella formula con e^{2h}, ricorda che h(X) deve essere espressa in nat!",
        "sub": "Limite inferiore invalicabile sull'errore quadratico medio (MSE) di qualunque stimatore.",
        "tStart": 62.6,
        "tEnd": 115.69
      }
    ]
  },
  {
    "id": "iet_pod_09_rd_lloyd_max",
    "badge": "🎓 09 · Rate-Distortion & Lloyd-Max",
    "title": "09 — Rate-Distortion, Gaussiana a 1 Bit e Algoritmo di Lloyd-Max",
    "guides": "Riassunto 09",
    "relatedGuideId": "sum_iet_guida_09",
    "desc": "Lezione orale sul nono riassunto: dualità R(D)/D(R), perché la codifica congiunta vince, quantizzazione ottima di N(0, sigma^2) a 1 bit (+-0,798 sigma) e algoritmo iterativo di Lloyd-Max.",
    "audio": "audio/iet_podcast_09.mp3",
    "duration": 125.25,
    "durationLabel": "2:05",
    "scenes": [
      "1. Rate-Distortion & 1 Bit",
      "2. Algoritmo di Lloyd-Max"
    ],
    "sceneStarts": [
      0.0,
      69.12
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s09_01_rd_1bit.png",
        "keywords": [
          "Rate R -> 2^R livelli",
          "D(R) / R(D)",
          "Soglia x = 0",
          "±√(2/π) σ ≈ ±0,7979 σ"
        ],
        "tip": "I punti ottimali di una regione sono sempre le medie condizionate su quella regione!",
        "sub": "Introduzione alla Rate-Distortion Theory e quantizzazione ottima a 1 bit di una Gaussiana.",
        "tStart": 0.0,
        "tEnd": 68.57
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s09_02_lloyd_max.png",
        "keywords": [
          "Partizioni di Voronoi",
          "Centroidi",
          "Arresto su ΔD",
          "Minimo locale"
        ],
        "tip": "Il criterio di arresto va messo su |D_k - D_{k-1}|, mai su D assoluto!",
        "sub": "Algoritmo iterativo di Lloyd-Max: alternanza tra regioni di Voronoi e centroidi.",
        "tStart": 69.12,
        "tEnd": 125.25
      }
    ]
  },
  {
    "id": "iet_pod_10_distorsione_teorema_rd",
    "badge": "🎓 10 · Distorsione & Teorema RD",
    "title": "10 — Distorsione (Hamming, MSE, SSIM), Regione RD e Teorema RD",
    "guides": "Riassunto 10",
    "relatedGuideId": "sum_iet_guida_10",
    "desc": "Lezione orale sul decimo riassunto: Hamming vs MSE vs SSIM/PSNR/PEAQ, norme di Minkowski, codice (2^{nR}, n), regione RD raggiungibile e Teorema R(D) = min I(X; X_hat).",
    "audio": "audio/iet_podcast_10.mp3",
    "duration": 107.5,
    "durationLabel": "1:48",
    "scenes": [
      "1. Hamming, MSE vs SSIM",
      "2. Regione & Teorema RD"
    ],
    "sceneStarts": [
      0.0,
      58.84
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s10_01_distorsione_ssim.png",
        "keywords": [
          "Hamming = Pr(X != X_hat)",
          "MSE vs SSIM",
          "PSNR & PEAQ",
          "SAD, MSE, MAD"
        ],
        "tip": "Ricorda l'esempio della barca di Wang e Bovik: stesso MSE=210 ma SSIM diversi!",
        "sub": "Misure di distorsione (Hamming, MSE, SSIM, PSNR) e norme di Minkowski.",
        "tStart": 0.0,
        "tEnd": 58.29
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s10_02_teorema_rd.png",
        "keywords": [
          "Codice (2^{nR}, n)",
          "Regione RD (closure)",
          "R(D) = min I(X; X_hat)",
          "Convessa e non crescente"
        ],
        "tip": "Il Teorema RD eguaglia il limite operativo (bit del file) alla minima informazione mutua I(X; X_hat).",
        "sub": "Codice RD, chiusura topologica della regione RD e Teorema Fondamentale R(D) = R^(I)(D).",
        "tStart": 58.84,
        "tEnd": 107.5
      }
    ]
  },
  {
    "id": "iet_pod_11_rd_binaria_gaussiana",
    "badge": "🎓 11 · RD Binaria & Gaussiana",
    "title": "11 — RD di Sorgente Binaria Bern(p) e Gaussiana N(0, σ²) (6 dB/bit)",
    "guides": "Riassunto 11",
    "relatedGuideId": "sum_iet_guida_11",
    "desc": "Lezione orale sull'undicesimo riassunto: dimostrazione di R(D) = H(p) - H(D) tramite BSC(D), dimostrazione di R(D) = 1/2 log(sigma^2/D) tramite canale additivo, e regola dei 6 dB/bit.",
    "audio": "audio/iet_podcast_11.mp3",
    "duration": 112.99,
    "durationLabel": "1:53",
    "scenes": [
      "1. RD Binaria (BSC)",
      "2. RD Gaussiana & 6 dB/bit"
    ],
    "sceneStarts": [
      0.0,
      56.95
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s11_01_rd_binaria.png",
        "keywords": [
          "H(p) - H(D)",
          "Canale test BSC(D)",
          "r = (p - D)/(1 - 2D)",
          "R(D) = 0 per D > p"
        ],
        "tip": "Per D >= p (con p <= 1/2) basta ricostruire sempre 0 senza trasmettere bit!",
        "sub": "Rate-Distortion per sorgente Bern(p): lower bound e raggiungibilità tramite canale test BSC.",
        "tStart": 0.0,
        "tEnd": 56.4
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s11_02_rd_gaussiana.png",
        "keywords": [
          "1/2 log2(sigma^2 / D)",
          "Canale X = X_hat + Z",
          "D(R) = sigma^2 2^{-2R}",
          "Regola 6 dB/bit"
        ],
        "tip": "Aggiungere 1 bit riduce l'MSE di un fattore 4 (-6 dB/bit). Con 1 bit il limite è 0,25 sigma^2!",
        "sub": "Rate-Distortion Gaussiana via canale test additivo e regola dei 6 dB/bit.",
        "tStart": 56.95,
        "tEnd": 112.99
      }
    ]
  },
  {
    "id": "iet_pod_12_vq_lbg_waterfilling",
    "badge": "🎓 12 · VQ, LBG & Water-Filling",
    "title": "12 — Quantizzazione Vettoriale (Sphere Packing, LBG 2D) e Reverse Water-Filling",
    "guides": "Riassunto 12",
    "relatedGuideId": "sum_iet_guida_12",
    "desc": "Lezione orale sul dodicesimo riassunto: vantaggio della VQ su sorgenti correlate e indipendenti, tassellatura esagonale, LBG in MATLAB e Reverse Water-Filling su m Gaussiane.",
    "audio": "audio/iet_podcast_12.mp3",
    "duration": 108.47,
    "durationLabel": "1:48",
    "scenes": [
      "1. Sphere Packing & LBG 2D",
      "2. Reverse Water-Filling"
    ],
    "sceneStarts": [
      0.0,
      64.79
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s12_01_vq_lbg.png",
        "keywords": [
          "Sphere Packing esagonale",
          "LBG (1980)",
          "Celle vuote & Splitting",
          "0,0344 -> 0,02936 -> 0,017"
        ],
        "tip": "La griglia esagonale in 2D riempie lo spazio meglio di quella quadrata anche per variabili indipendenti!",
        "sub": "Quantizzazione Vettoriale: impacchettamento di sfere esagonale e algoritmo LBG in MATLAB.",
        "tStart": 0.0,
        "tEnd": 64.24
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s12_02_reverse_water_filling.png",
        "keywords": [
          "m Gaussiane parallele",
          "D_i = min(lambda, sigma_i^2)",
          "sum D_i = D",
          "0 bit sotto lambda"
        ],
        "tip": "Le sorgenti con varianza <= lambda non ricevono bit (si ricostruiscono con 0)!",
        "sub": "Reverse Water-Filling per allocare i bit tra m sorgenti Gaussiane parallele.",
        "tStart": 64.79,
        "tEnd": 108.47
      }
    ]
  },
  {
    "id": "iet_pod_13_universali_kt",
    "badge": "🎓 13 · Codici Universali & KT",
    "title": "13 — Ridondanza Minimax, Gallager-Ryabko, Laplace e Krichevsky-Trofimov",
    "guides": "Riassunto 13",
    "relatedGuideId": "sum_iet_guida_13",
    "desc": "Lezione orale sul tredicesimo riassunto: codifica universale online, ridondanza minimax uguale alla capacità (Gallager-Ryabko), Laplace e Krichevsky-Trofimov.",
    "audio": "audio/iet_podcast_13.mp3",
    "duration": 138.82,
    "durationLabel": "2:19",
    "scenes": [
      "1. Gallager-Ryabko, Laplace & KT",
      "2. Dimostrazione & Confronto Laplace vs KT"
    ],
    "sceneStarts": [
      0.0,
      75.62
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s13_01_universali_kt.png",
        "keywords": [
          "R* = C (Gallager-Ryabko)",
          "Laplace: (k+1)/(i+2)",
          "KT Beta(1/2,1/2): (k+1/2)/(i+1)",
          "Bound ~ 1/2 log n"
        ],
        "tip": "La prior Beta(1/2, 1/2) risolve il problema ai bordi k=0 e k=n garantendo un bound uniforme!",
        "sub": "Ridondanza Minimax, Teorema di Gallager-Ryabko e stimatori online di Laplace e Krichevsky-Trofimov.",
        "tStart": 0.0,
        "tEnd": 75.07
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s13_02_dettagli_kt.png",
        "keywords": [
          "Mistura q*(x) = sum pi*(theta) p_theta(x)",
          "Laplace ai bordi: ~log n",
          "KT uniforme: <= 1/2 log n + 1",
          "Prior Beta(1/2, 1/2)"
        ],
        "tip": "Ricorda il confronto numerico: su sequenze tutte uguali (0^n o 1^n), Laplace spreca circa log(n) bit mentre KT resta sotto (1/2)log(n)+1!",
        "sub": "Costruzione della mistura ottima sul simplesso e confronto asintotico tra Laplace e Krichevsky-Trofimov.",
        "tStart": 75.62,
        "tEnd": 138.82
      }
    ]
  },
  {
    "id": "iet_pod_14_codifica_aritmetica",
    "badge": "🎓 14 · Codifica Aritmetica",
    "title": "14 — Codifica Aritmetica e Shannon-Fano-Elias",
    "guides": "Riassunto 14",
    "relatedGuideId": "sum_iet_guida_14",
    "desc": "Lezione orale sul quattordicesimo riassunto: perché la codifica aritmetica batte Huffman su sorgenti sbilanciate, lemma U=F(Y), esempio ACAA e precisione finita.",
    "audio": "audio/iet_podcast_14.mp3",
    "duration": 133.39,
    "durationLabel": "2:13",
    "scenes": [
      "1. Aritmetica & Shannon-Fano-Elias",
      "2. Esempio ACAA & Precisione Finita"
    ],
    "sceneStarts": [
      0.0,
      63.11
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s14_01_codifica_aritmetica.png",
        "keywords": [
          "U = F(Y) ~ U[0,1]",
          "Sottointervalli in [0,1)",
          "Shannon-Fano-Elias (+2 bit)",
          "123 vs 92 bit in MATLAB"
        ],
        "tip": "La codifica aritmetica scende sotto 1 bit/simbolo su PMF molto sbilanciate perché non usa lunghezze intere per simbolo!",
        "sub": "Codifica Aritmetica incrementale, lemma U=F(Y), esempio ternario ACAA e precisione finita.",
        "tStart": 0.0,
        "tEnd": 62.56
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s14_02_aritmetica_esempio.png",
        "keywords": [
          "[0, 0.4) -> [0.32, 0.4) -> [0.32, 0.3328)",
          "Ampiezza = P(ACAA) = 0.0128",
          "Scaling E1/E2/E3",
          "Underflow [0.25, 0.75)"
        ],
        "tip": "All'esame sappi fare i 4 restringimenti di ACAA e spiega che lo scaling E1/E2/E3 evita che i registri a precisione finita vadano in underflow!",
        "sub": "Calcolo passo-passo dell'esempio ACAA e meccanismo di rescaling a precisione finita.",
        "tStart": 63.11,
        "tEnd": 133.39
      }
    ]
  },
  {
    "id": "iet_pod_15_lempel_ziv",
    "badge": "🎓 15 · Lempel-Ziv (LZ77/78/LZW)",
    "title": "15 — Algoritmi a Dizionario Adattivo: LZ77, LZ78 e LZW",
    "guides": "Riassunto 15",
    "relatedGuideId": "sum_iet_guida_15",
    "desc": "Lezione orale sul quindicesimo riassunto: finestra scorrevole LZ77 (gzip/PNG), albero LZ78, dizionario pre-popolato LZW (GIF) e ottimalità asintotica via tempo di ricorrenza.",
    "audio": "audio/iet_podcast_15.mp3",
    "duration": 120.95,
    "durationLabel": "2:01",
    "scenes": [
      "1. LZ77, LZ78, LZW & Ottimalità",
      "2. Parsing & Tempo di Ricorrenza"
    ],
    "sceneStarts": [
      0.0,
      62.95
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s15_01_lempel_ziv.png",
        "keywords": [
          "LZ77: (F, P, L) -> gzip/PNG",
          "LZ78: albero",
          "LZW: solo indici -> GIF",
          "Ricorrenza R_n -> H(X)"
        ],
        "tip": "LZ77 e LZ78 raggiungono asintoticamente il tasso entropico per ogni sorgente ergodica senza stimarne la PMF!",
        "sub": "Confronto tra LZ77 (sliding window), LZ78 (albero), LZW (Welch) e ottimalità asintotica.",
        "tStart": 0.0,
        "tEnd": 62.4
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s15_02_lz_dettagli.png",
        "keywords": [
          "Search Buffer vs Look-Ahead",
          "LZ78: memoria infinita",
          "LZW: 0..255 ASCII",
          "1/n E[log R_n] -> H(X)"
        ],
        "tip": "Ricorda la differenza strutturale: LZ77 dimentica ciò che esce dalla finestra scorrevole, mentre LZ78 ricorda tutto nell'albero!",
        "sub": "Dettagli operativi di LZ77, LZ78, LZW e significato del tempo di ricorrenza.",
        "tStart": 62.95,
        "tEnd": 120.95
      }
    ]
  },
  {
    "id": "iet_pod_16_information_bottleneck",
    "badge": "🎓 16 · Blahut-Arimoto & IB",
    "title": "16 — Blahut-Arimoto, Information Bottleneck e Deep Neural Networks",
    "guides": "Riassunto 16",
    "relatedGuideId": "sum_iet_guida_16",
    "desc": "Lezione orale sul sedicesimo riassunto: algoritmo di Blahut-Arimoto, principio IB (compressione vs rilevanza su Y), distorsione naturale d_IB e interpretazione delle DNN.",
    "audio": "audio/iet_podcast_16.mp3",
    "duration": 126.03,
    "durationLabel": "2:06",
    "scenes": [
      "1. Blahut-Arimoto, IB & DNN",
      "2. Equazioni IB & Piano Informativo"
    ],
    "sceneStarts": [
      0.0,
      67.67
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s16_01_information_bottleneck.png",
        "keywords": [
          "Blahut-Arimoto (2 passi)",
          "L = I(X;X_hat) - beta I(X_hat;Y)",
          "d_IB = D_KL(p(y|x)||p(y|x_hat))",
          "DNN & DPI"
        ],
        "tip": "Nelle DNN gli strati profondi scendono lungo beta comprimendo i dettagli irrilevanti di X per generalizzare meglio!",
        "sub": "Algoritmo di Blahut-Arimoto, Information Bottleneck e analisi delle reti neurali profonde.",
        "tStart": 0.0,
        "tEnd": 67.12
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s16_02_ib_equazioni_dnn.png",
        "keywords": [
          "3 equazioni autoconsistenti",
          "D_IB = I(X;Y | X_hat)",
          "Fitting vs Compressione (SGD)",
          "Delta C & Delta G"
        ],
        "tip": "Ricorda le due fasi dell'addestramento SGD sul piano informativo: prima Fitting (sale I(X_hat;Y)), poi Compressione (scende I(X;X_hat))!",
        "sub": "Le 3 equazioni autoconsistenti dell'IB e le due fasi dell'addestramento nelle reti neurali.",
        "tStart": 67.67,
        "tEnd": 126.03
      }
    ]
  },
  {
    "id": "iet_pod_04b_dpi_fano",
    "badge": "🧩 04B · DPI, Statistiche & Fano",
    "title": "04B — Disuguaglianze Fondamentali, DPI, Statistiche Sufficienti e Fano",
    "guides": "Modulo 04B (Integrazione)",
    "relatedGuideId": "sum_iet_guida_04b",
    "desc": "Modulo integrativo sulle dispense lec02 (pp. 19–57): limiti di entropia, disuguaglianza log-sum, convessità, Data Processing Inequality, statistiche sufficienti e Fano.",
    "audio": "audio/iet_podcast_04b.mp3",
    "duration": 151.83,
    "durationLabel": "2:32",
    "scenes": [
      "1. DPI, Statistiche Sufficienti & Fano",
      "2. Dimostrazioni & Esempi Classici"
    ],
    "sceneStarts": [
      0.0,
      74.87
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s04b_01_dpi_fano.png",
        "keywords": [
          "H(X|Y) <= H(X) in media",
          "Log-Sum & Convessità",
          "DPI: I(X;Y) >= I(X;Z)",
          "Fano: P_e >= (H(X|Y)-1)/log|X|"
        ],
        "tip": "Ricorda all'orale che H(X|Y) <= H(X) vale sempre IN MEDIA su Y, ma per un singolo valore y può anche aumentare!",
        "sub": "Limiti dell'entropia, convessità della KLD, Data Processing Inequality e disuguaglianza di Fano.",
        "tStart": 0.0,
        "tEnd": 74.32
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s04b_02_dimostrazioni.png",
        "keywords": [
          "I(X;Y,Z) in 2 modi",
          "Bernoulli / Normale / Uniforme",
          "Fano con |X|-1",
          "Pr(X=X') >= 2^(-H(X))"
        ],
        "tip": "Impara la dimostrazione della DPI in 3 righe espandendo I(X; Y, Z) e ricorda i 3 esempi di statistica sufficiente!",
        "sub": "Dimostrazione della DPI, esempi di statistiche sufficienti, Fano rafforzata e lemma di collisione.",
        "tStart": 74.87,
        "tEnd": 151.83
      }
    ]
  },
  {
    "id": "iet_pod_04c_aep_discreto",
    "badge": "🧩 04C · AEP Discreto",
    "title": "04C — AEP Discreto, Insieme Tipico e Compressione Dati",
    "guides": "Modulo 04C (Integrazione)",
    "relatedGuideId": "sum_iet_guida_04c",
    "desc": "Modulo integrativo su lec03: teorema AEP discreto via Legge Debole dei Grandi Numeri, proprietà dell'insieme tipico A_eps^(n) e teorema di compressione.",
    "audio": "audio/iet_podcast_04c.mp3",
    "duration": 127.71,
    "durationLabel": "2:08",
    "scenes": [
      "1. AEP Discreto & Insieme Tipico",
      "2. Dimostrazione Cardinalità & B_delta"
    ],
    "sceneStarts": [
      0.0,
      69.11
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s04c_01_aep_discreto.png",
        "keywords": [
          "WLLN -> AEP Discreto",
          "Equipartizione p(x^n) ~ 2^(-nH)",
          "Pr(A_eps^(n)) > 1 - eps",
          "Compressione a H(X) bit"
        ],
        "tip": "L'insieme tipico contiene quasi tutta la probabilità pur avendo solo circa 2^(nH) sequenze su |X|^n totali!",
        "sub": "Asymptotic Equipartition Property nel discreto, insieme tipico e teorema di compressione.",
        "tStart": 0.0,
        "tEnd": 68.56
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s04c_02_aep_dimostrazione.png",
        "keywords": [
          "Upper bound <= 2^{n(H+eps)}",
          "Lower bound > (1-eps)2^{n(H-eps)}",
          "|B_delta| ~= 2^{nH}",
          "3 modi di convergenza"
        ],
        "tip": "La dimostrazione dei due bound su |A_eps^(n)| dura due righe: somma <= 1 per l'upper bound e Pr(A_eps) > 1-eps per il lower bound!",
        "sub": "Dimostrazione dei bound sulla cardinalità di A_eps^(n) e confronto con l'insieme minimo B_delta^(n).",
        "tStart": 69.11,
        "tEnd": 127.71
      }
    ]
  },
  {
    "id": "iet_pod_04d_markov_entropy_rate",
    "badge": "🧩 04D · Markov & Entropy Rate",
    "title": "04D — Processi Stocastici, Catene di Markov ed Entropy Rate",
    "guides": "Modulo 04D (Integrazione)",
    "relatedGuideId": "sum_iet_guida_04d",
    "desc": "Modulo integrativo su lec04: processi stazionari, catene di Markov, uguaglianza H(X)=H'(X) via Lemma di Cesàro, 2a legge della termodinamica e HMM.",
    "audio": "audio/iet_podcast_04d.mp3",
    "duration": 141.67,
    "durationLabel": "2:22",
    "scenes": [
      "1. Markov & Entropy Rate",
      "2. Dimostrazione Cesàro, 2 stati & HMM"
    ],
    "sceneStarts": [
      0.0,
      71.27
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s04d_01_markov_entropy_rate.png",
        "keywords": [
          "H(X) = H'(X) (Cesàro)",
          "mu * P = mu",
          "H(X) = -sum mu_i P_ij log P_ij",
          "2a Legge Termodinamica"
        ],
        "tip": "Per dimostrare H(X) = H'(X) servono due passi: decrescenza di H(X_n | X_1^{n-1}) e Lemma di Cesàro!",
        "sub": "Processi stazionari, catene di Markov, tasso di entropia e seconda legge della termodinamica.",
        "tStart": 0.0,
        "tEnd": 70.72
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s04d_02_markov_dettagli.png",
        "keywords": [
          "2 stati: mu1=beta/(alpha+beta)",
          "Chain rule KLD => 2a Legge",
          "H(X_n) cresce verso uniforme",
          "HMM: sandwhich H(Y)"
        ],
        "tip": "Ricorda l'esempio a 2 stati: mu1 = beta/(alpha+beta), mu2 = alpha/(alpha+beta), e la memoria abbassa sempre H(X) rispetto a H(X_1)!",
        "sub": "Dettagli della dimostrazione di Cesàro, calcolo a 2 stati, seconda legge e Hidden Markov Models.",
        "tStart": 71.27,
        "tEnd": 141.67
      }
    ]
  },
  {
    "id": "iet_pod_04e_kraft_huffman",
    "badge": "🧩 04E · Kraft & Huffman",
    "title": "04E — Disuguaglianza di Kraft-McMillan, Codici Ottimi e Huffman",
    "guides": "Modulo 04E (Integrazione)",
    "relatedGuideId": "sum_iet_guida_04e",
    "desc": "Modulo integrativo su lec05 e lec06: classi di codici, Kraft-McMillan, limiti H <= L* < H+1, Wrong Code, ottimalità di Huffman e Shannon-Fano-Elias.",
    "audio": "audio/iet_podcast_04e.mp3",
    "duration": 150.35,
    "durationLabel": "2:30",
    "scenes": [
      "1. Kraft, McMillan & Huffman",
      "2. Dimostrazioni McMillan, Huffman & SFE"
    ],
    "sceneStarts": [
      0.0,
      84.43
    ],
    "turns": [
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 0,
        "image": "images/slides_iet/iet_s04e_01_kraft_huffman.png",
        "keywords": [
          "Kraft-McMillan: sum D^(-l_i) <= 1",
          "H_D(X) <= L* < H_D(X)+1",
          "Wrong Code: +D(p||q)",
          "Huffman Canonico & SFE"
        ],
        "tip": "Ricorda: per McMillan i codici univocamente decifrabili non fanno meglio dei codici prefissi! E per Huffman D-ario servono 1+k(D-1) simboli.",
        "sub": "Disuguaglianza di Kraft, teorema di McMillan, codici ottimi, Huffman e Shannon-Fano-Elias.",
        "tStart": 0.0,
        "tEnd": 83.88
      },
      {
        "speaker": "Sulafat",
        "speakerCode": "F",
        "scene": 1,
        "image": "images/slides_iet/iet_s04e_02_mcmillan_ottimalita.png",
        "keywords": [
          "(sum D^-l)^k <= k l_max -> 1",
          "L - H_D = D(p||r) + log(1/c)",
          "Trimming, Swapping & Riduzione",
          "SFE: F_bar(x), L < H+2"
        ],
        "tip": "Per l'orale ricorda i 3 passi della dimostrazione di McMillan (potenza k-esima, a(m) <= D^m, limite k -> inf) e come si costruisce il codice canonico di Huffman!",
        "sub": "Dimostrazione di McMillan, limite inferiore L >= H_D, ottimalità canonica di Huffman e Shannon-Fano-Elias.",
        "tStart": 84.43,
        "tEnd": 150.35
      }
    ]
  }
];
