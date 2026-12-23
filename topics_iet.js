// Database flashcards Information and Estimation Theory
// Lezioni 01 (20 febbraio) e 02 (21 febbraio)
window.IET_TOPICS = [
  {
    "topic_id": "iet_lec01_fondamenti",
    "topic_name": "Lez. 01 — Origini, Source/Channel Coding ed Entropia Discreta",
    "cards": [
      {
        "id": "iet_lec01_001",
        "front": "Quali sono le due grandezze fondamentali introdotte da Claude Shannon (1948) e qual è il loro legame?",
        "back": "• **Entropia della sorgente ($H$):** limite minimo teorico per la **compressione senza perdita (*lossless*)**.\n• **Capacità di canale ($C$):** massima velocità affidabile di trasmissione su un canale rumoroso.\n• **Condizione di comunicazione affidabile:** è possibile trasmettere in modo essenzialmente privo di errori quando **$H < C$**.",
        "node": "Fondamenti — Limiti di Shannon",
        "note": "Lezione 01 — 20 febbraio",
        "image": "images/iet/fig_01_02_limiti_compressione_trasmissione.png",
        "image_side": "back",
        "extra": "Oltrepassare H in compressione o C in trasmissione introduce inevitabilmente errori o distorsione.",
        "difficolta": 1,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_002",
        "front": "Che cos'è la complessità di Kolmogorov $K$ e in cosa differisce dalla complessità computazionale?",
        "back": "• **Complessità di Kolmogorov ($K$):** lunghezza (in bit) del **programma binario più corto** su un calcolatore universale in grado di generare i dati osservati.\n• **Differenza:** $K$ misura la **dimensione della descrizione** (asintoticamente tende all'entropia $H$), mentre la complessità computazionale misura il **tempo o le risorse di calcolo** necessarie per eseguire il programma.",
        "node": "Fondamenti — Kolmogorov & Rasoio di Occam",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "È collegata al Rasoio di Occam: tra più modelli che spiegano i dati, scegliere il più compatto.",
        "difficolta": 2,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_003",
        "front": "Quali sono i tre livelli della comunicazione secondo Shannon e Weaver?",
        "back": "1. **Livello A (Tecnico):** trasmissione accurata di bit e simboli (oggetto classico della teoria dell'informazione).\n2. **Livello B (Semantico):** trasmissione del significato inteso.\n3. **Livello C (Efficacia):** effetto sul comportamento del destinatario.",
        "node": "Comunicazione — Tre livelli",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "La comunicazione semantica moderna studia come trasmettere poche feature essenziali condividendo contesto o modelli di ricostruzione.",
        "difficolta": 1,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_004",
        "front": "Come si riducono i bit per carattere nella compressione di un testo alfabetico (27 simboli)?",
        "back": "• **Lunghezza fissa:** $\\lceil \\log_2 27 \\rceil = 5\\text{ bit/carattere}$.\n• **Lunghezza variabile:** codici corti alle lettere frequenti, lunghi alle rare ($\\approx 4\\text{ bit/carattere}$).\n• **Digrammi / $n$-grammi:** sfruttando le correlazioni tra lettere consecutive si scende attorno a **$2{,}5\\text{ bit/carattere}$**.",
        "node": "Source Coding — Ridondanza",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Senza perdere alcuna informazione (compressione lossless).",
        "difficolta": 1,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_005",
        "front": "Come funziona il Canale Simmetrico Binario (BSC) e qual è l'errore del codice a ripetizione $R_3$?",
        "back": "• **BSC($p$):** ogni bit (`0` o `1`) viene invertito con probabilità di crossover **$p$** e ricevuto correttamente con probabilità **$1-p$**.\n• **Codice $R_3$ (`0->000`, `1->111`) a maggioranza:** sbaglia se si invertono almeno $2$ bit su $3$:\n$$P_e = 3p^2(1-p) + p^3$$\nPer $p=0{,}1$, $P_e = 0{,}028$ ($2{,}8\\%$), ma il tasso scende a $R=1/3$.",
        "node": "Channel Coding — BSC e R3",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "I codici ottimi di Shannon ottengono errore tendente a 0 mantenendo un rate positivo < C.",
        "difficolta": 2,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_006",
        "front": "Qual è la definizione di Entropia Discreta $H(X)$ e quali convenzioni si usano?",
        "back": "$$H(X) = -\\sum_{x \\in \\mathcal{X}} p(x)\\log_2 p(x) = \\mathbb{E}\\!\\left[\\log_2\\frac{1}{p(X)}\\right] \\ge 0$$\n• **Convenzione:** $0\\log_2 0 = 0$ (per continuità $\\lim_{p\\to 0^+} p\\log p = 0$).\n• **Unità:** in base $2$ si misura in **bit**; in base $e$ in **nat**.",
        "node": "Entropia — Definizione",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Dipende solo dalle probabilità p(x), non dai valori o nomi assunti dai simboli.",
        "difficolta": 1,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_007",
        "front": "Quali sono i tre assiomi che caratterizzano univocamente l'Entropia di Shannon?",
        "back": "1. **Normalizzazione:** $H_2(1/2, 1/2) = 1$.\n2. **Continuità:** $H_2(p, 1-p)$ è continua in $p$.\n3. **Raggruppamento (additività ricorsiva):** dividere una scelta in due passi somma le entropie pesate.",
        "node": "Entropia — Assiomi",
        "note": "Lezione 01 — 20 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "L'unica funzione simmetrica che li soddisfa (a meno di una costante positiva) è -sum p_i log p_i.",
        "difficolta": 2,
        "topic": "iet_lec01_fondamenti"
      },
      {
        "id": "iet_lec01_008",
        "front": "Quali sono le proprietà principali della funzione di Entropia Binaria $H(p)$?",
        "back": "$$H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$$\n• **Simmetrica** rispetto a $p=1/2$ e **concava** su $[0, 1]$.\n• **Estremi nulli:** $H(0) = H(1) = 0$ (certezza assoluta).\n• **Massimo:** $H(1/2) = 1\\text{ bit}$ (massima incertezza).",
        "node": "Entropia — Entropia Binaria",
        "note": "Lezione 01 — 20 febbraio",
        "image": "images/iet/fig_01_04_entropia_binaria.png",
        "image_side": "back",
        "extra": "Cambio di base: H_b(X) = (log_b a) * H_a(X).",
        "difficolta": 1,
        "topic": "iet_lec01_fondamenti"
      }
    ]
  },
  {
    "topic_id": "iet_lec02_congiunta_kld_mutua",
    "topic_name": "Lez. 02 — 20 Domande, Congiunta, Condizionata, KLD e Informazione Mutua",
    "cards": [
      {
        "id": "iet_lec02_001",
        "front": "L'entropia $H(X)$ cambia se rinominiamo i simboli $\\{A,B,C,D\\}$ in $\\{10,20,30,40\\}$ a parità di probabilità?",
        "back": "**No.** L'entropia dipende **unicamente dal codominio della PMF** (le probabilità $p(x)$), e **non** dalle etichette o dai valori numerici dei simboli.\nPer $p = (1/2, 1/4, 1/8, 1/8)$ vale sempre $H(X) = 7/4 = 1{,}75\\text{ bit/simbolo}$.",
        "node": "Entropia — Invarianza",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "A differenza di media e varianza, che invece dipendono dai valori di X.",
        "difficolta": 1,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_002",
        "front": "Qual è l'interpretazione dell'entropia tramite il gioco delle '20 Questions' (domande sì/no)?",
        "back": "$H(X)$ è il **numero medio minimo di domande binarie (sì/no)** necessarie per identificare il simbolo estratto.\nPer $\\{A,B,C,D\\}$ con $(1/2, 1/4, 1/8, 1/8)$, chiedendo prima $A$, poi $B$, poi $C$ si fanno in media $0{,}5(1)+0{,}25(2)+0{,}25(3) = 1{,}75$ domande $= H(X)$.",
        "node": "Entropia — 20 Questions",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Ogni domanda sì/no corrisponde a 1 bit di un codice a lunghezza variabile a prefisso.",
        "difficolta": 1,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_003",
        "front": "Come si definiscono Entropia Congiunta $H(X,Y)$ ed Entropia Condizionata $H(Y|X)$?",
        "back": "• **Congiunta:** $H(X,Y) = -\\sum_{x,y} p(x,y)\\log_2 p(x,y) = -\\mathbb{E}_{p(x,y)}[\\log_2 p(X,Y)]$.\n• **Condizionata:**\n$$H(Y|X) = \\sum_x p(x)H(Y|X=x) = -\\sum_{x,y} p(x,y)\\log_2 p(y|x) = -\\mathbb{E}_{p(x,y)}[\\log_2 p(Y|X)]$$",
        "node": "Entropia Multivariata — Definizioni",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Il valore atteso nella forma compatta è sempre rispetto alla congiunta p(x,y).",
        "difficolta": 2,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_004",
        "front": "Cosa afferma la Regola della Catena (Chain Rule) per l'Entropia?",
        "back": "Per due variabili:\n$$H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$$\nCondizionata a $Z$: $H(X,Y|Z) = H(X|Z) + H(Y|X,Z)$.\nPer $n$ variabili: $H(X_1^n) = \\sum_{i=1}^n H(X_i | X_1^{i-1})$.",
        "node": "Chain Rule — Entropia",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Si dimostra da p(x,y) = p(x)p(y|x) dentro il logaritmo e marginalizzazione.",
        "difficolta": 1,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_005",
        "front": "In generale $H(X|Y)$ e $H(Y|X)$ sono uguali? Cosa invece è sempre simmetrico?",
        "back": "**No**, in generale $H(X|Y) \\neq H(Y|X)$ (nell'esempio $4\\times 4$: $H(X|Y)=11/8$ vs $H(Y|X)=13/8$).\nÈ invece **sempre simmetrica la riduzione di incertezza**:\n$$H(X) - H(X|Y) = H(Y) - H(Y|X) = I(X;Y)$$",
        "node": "Esempio 4x4 — Asimmetria vs Simmetria",
        "note": "Lezione 02 — 21 febbraio",
        "image": "images/iet/fig_02_01_tabella_congiunta_4x4.png",
        "image_side": "back",
        "extra": "Nell'esempio 4x4 tale riduzione vale 3/8 bit in entrambe le direzioni.",
        "difficolta": 2,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_006",
        "front": "Perché nell'esperimento sulla Divina Commedia di Dante il file ZIP scende sotto i $4\\text{ bit/lettera}$ dell'entropia marginale?",
        "back": "Perché l'entropia marginale ($\\approx 4\\text{ bit}$) tratta le lettere come indipendenti, mentre nel testo reale le lettere consecutive sono **correlate** (digrammi/$n$-grammi), riducendo l'entropia effettiva sotto i $4\\text{ bit/simbolo}$ insieme alla codifica a lunghezza variabile.",
        "node": "Applicazione — Entropia di Dante",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Da 577.792 byte ASCII (8 bit/char) a 290.193 byte con ZIP.",
        "difficolta": 2,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_007",
        "front": "Che cos'è la Divergenza di Kullback-Leibler $D(p \\| q)$ e qual è il suo significato operativo?",
        "back": "$$D(p \\| q) = \\sum_{x} p(x)\\log_2\\frac{p(x)}{q(x)} = \\mathbb{E}_p\\!\\left[\\log_2\\frac{p(X)}{q(X)}\\right] \\ge 0$$\nMisura il numero medio di **bit extra sprecati per simbolo** quando si progetta un codice ottimo usando la stima $q$ al posto della distribuzione vera $p$. Il rapporto nel logaritmo è il *Log-Likelihood Ratio* (LLR).",
        "node": "KLD — Definizione",
        "note": "Lezione 02 — 21 febbraio",
        "image": "images/iet/fig_02_02_kld_esempio_binario.png",
        "image_side": "back",
        "extra": "D(p||q) = 0 se e solo se p = q ovunque.",
        "difficolta": 2,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_008",
        "front": "Perché la Divergenza KL non è una vera distanza metrica?",
        "back": "Perché:\n1. **Non è simmetrica:** in generale $D(p \\| q) \\neq D(q \\| p)$ (es. binario $r=1/2, s=1/4$: $0{,}2075$ vs $0{,}1887\\text{ bit}$).\n2. **Non soddisfa la disuguaglianza triangolare.**",
        "node": "KLD — Proprietà",
        "note": "Lezione 02 — 21 febbraio",
        "image": "",
        "image_side": "nessuno",
        "extra": "Convenzioni: 0 log(0/q) = 0; p log(p/0) = +infinito per p > 0.",
        "difficolta": 1,
        "topic": "iet_lec02_congiunta_kld_mutua"
      },
      {
        "id": "iet_lec02_009",
        "front": "Come si definisce l'Informazione Mutua $I(X;Y)$ e qual è il suo legame con Entropia ed Entropia Condizionata?",
        "back": "$$I(X;Y) = D(p(x,y) \\| p(x)p(y)) = \\sum_{x,y} p(x,y)\\log_2\\frac{p(x,y)}{p(x)p(y)} \\ge 0$$\nIdentità con le entropie:\n$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X,Y)$$\nMisura la **riduzione d'incertezza su $X$ osservando $Y$** ($0$ sse indipendenti).",
        "node": "Informazione Mutua — Definizioni",
        "note": "Lezione 02 — 21 febbraio",
        "image": "images/iet/fig_02_03_venn_entropia_mutua.png",
        "image_side": "back",
        "extra": "Nel diagramma di Venn corrisponde all'intersezione tra X e Y.",
        "difficolta": 2,
        "topic": "iet_lec02_congiunta_kld_mutua"
      }
    ]
  },
  {
    "topic_id": "iet_lec03_04_differenziale",
    "topic_name": "Lez. 03–04 — Entropia Differenziale, AEP Continuo, Quantizzazione e Mutua",
    "cards": [
      {
        "id": "iet_lec03_001",
        "front": "Come si definisce l'Entropia Differenziale $h(X)$ e perché può essere negativa?",
        "back": "$$h(X) = -\\int_S f(x)\\log_2 f(x)\\,dx$$\nPuò essere negativa perché $f(x)$ è una **densità** (può valere $>1$, es. $\\mathcal{U}(0, 1/8) \\implies h = -3$ bit). Tuttavia $2^{h(X)}$ è il **volume del supporto**, sempre $\\ge 0$.",
        "node": "Entropia Differenziale — Definizione",
        "note": "Lezione 03 — 20 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "Si indica con h minuscolo; esiste sotto l'ipotesi che f(x) e l'integrale siano ben definiti.",
        "difficolta": 1,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec03_002",
        "front": "Quanto vale l'entropia differenziale di una Normale $\\mathcal{N}(0, \\sigma^2)$?",
        "back": "$$h(\\mathcal{N}(0,\\sigma^2)) = \\frac{1}{2}\\ln(2\\pi e\\sigma^2)\\text{ nats} = \\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\text{ bits}$$\nDipende esclusivamente dalla varianza $\\sigma^2$.",
        "node": "Entropia Differenziale — Normale",
        "note": "Lezione 03 — 20 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "Il termine 'e' compare perché E[X^2]/(2 sigma^2) = 1/2 = (1/2) ln(e).",
        "difficolta": 1,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec03_003",
        "front": "Che cosa rappresenta $2^{h(X)}$ nell'AEP continuo e nell'Insieme Tipico $A_\\epsilon^{(n)}$?",
        "back": "Il volume dell'insieme tipico soddisfa $\\text{Vol}(A_\\epsilon^{(n)}) \\approx 2^{n h(X)}$. Quindi **$2^{h(X)}$ è il lato equivalente** del cubo $n$-dimensionale di volume minimo che concentra almeno probabilità $1-\\epsilon$.",
        "node": "AEP Continuo — Typical Set",
        "note": "Lezione 03 — 20 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "L'entropia differenziale è legata al volume del typical set; l'informazione di Fisher alla sua superficie.",
        "difficolta": 2,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec04_001",
        "front": "Qual è la relazione tra entropia della variabile quantizzata $X^\\Delta$ (passo $\\Delta = 2^{-n}$) e $h(X)$?",
        "back": "$$H(X^\\Delta) + \\log_2\\Delta \\to h(X) \\quad (\\Delta \\to 0)$$\nCon passo $\\Delta = 2^{-n}$ ($n$ bit frazionari): **$H(X^\\Delta) \\approx h(X) + n$ bit**, cioè il numero medio di bit per descrivere $X$ con accuratezza di $n$ bit.",
        "node": "Quantizzazione — Accuratezza a n bit",
        "note": "Lezione 03–04 — 20/21 marzo",
        "image": "images/iet/fig_03_01_quantizzazione_bin_delta.png",
        "image_side": "back",
        "extra": "Per una variabile discreta (supporto di volume 0), h = -infinito.",
        "difficolta": 2,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec04_002",
        "front": "Quanto vale l'entropia differenziale della Normale Multivariata $\\mathcal{N}_n(\\boldsymbol{\\mu}, K)$?",
        "back": "$$h(X_1, \\dots, X_n) = \\frac{1}{2}\\log_2\\!\\big((2\\pi e)^n |K|\\big)\\text{ bits}$$\ndove $|K| = \\det(K)$ è il determinante della matrice di covarianza $K$.",
        "node": "Normale Multivariata",
        "note": "Lezione 04 — 21 marzo",
        "image": "images/iet/fig_04_01_dimostrazione_normale_multivariata.png",
        "image_side": "back",
        "extra": "Nella dimostrazione il termine quadratico produce tr(K K^-1) / 2 = n/2.",
        "difficolta": 2,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec04_003",
        "front": "Quando è finita la KLD continua $D(f \\| g)$ e come si definisce universalmente $I(X;Y)$?",
        "back": "• **$D(f \\| g)$** è finita solo se il **supporto di $f$ è contenuto in quello di $g$** ($g>0$ dove $f>0$).\n• **Definizione universale di $I(X;Y)$** (anche per distribuzioni miste/singolari): $I(X;Y) = \\sup_{\\mathcal{P},\\mathcal{Q}} I([X]_{\\mathcal{P}}; [Y]_{\\mathcal{Q}})$ su tutte le partizioni finite.",
        "node": "KLD & Partizioni — Caso Continuo",
        "note": "Lezione 04 — 21 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "Nella quantizzazione uniforme, I(X^Delta; Y^Delta) -> I(X;Y) perche' i termini -log(Delta) si elidono.",
        "difficolta": 2,
        "topic": "iet_lec03_04_differenziale"
      },
      {
        "id": "iet_lec04_004",
        "front": "Quanto vale l'Informazione Mutua tra due Gaussiane correlate $(X, Y) \\sim \\mathcal{N}_2(\\mathbf{0}, K)$ con correlazione $\\rho$?",
        "back": "$$I(X; Y) = h(X) + h(Y) - h(X, Y) = -\\frac{1}{2}\\log_2(1 - \\rho^2)$$\n• Se $\\rho = 0$ (indipendenti): $I(X;Y) = 0$.\n• Se $\\rho = \\pm 1$ (dipendenza perfetta): $I(X;Y) = +\\infty$.",
        "node": "Gaussiane Correlate — Mutua",
        "note": "Lezione 04 — 21 marzo",
        "image": "images/iet/fig_04_02_mi_gaussiane_correlate.png",
        "image_side": "back",
        "extra": "Deriva da |K| = sigma^4 (1 - rho^2).",
        "difficolta": 1,
        "topic": "iet_lec03_04_differenziale"
      }
    ]
  },
  {
    "topic_id": "iet_lec05_proprieta_stima",
    "topic_name": "Lez. 05 — Disuguaglianze su h(X), Hadamard, Max Entropia e MSE",
    "cards": [
      {
        "id": "iet_lec05_001",
        "front": "Come si dimostra $D(f \\| g) \\ge 0$ quasi ovunque e quali corollari ne seguono?",
        "back": "Applicando la **disuguaglianza di Jensen** alla funzione concava $\\log$:\n$$-D(f \\| g) = \\mathbb{E}_f\\!\\left[\\log\\frac{g}{f}\\right] \\le \\log\\,\\mathbb{E}_f\\!\\left[\\frac{g}{f}\\right] = \\log\\int_S g \\le 0$$\nCorollari: $I(X;Y) \\ge 0$ e **$h(X \\mid Y) \\le h(X)$** (il condizionamento riduce l'entropia).",
        "node": "KLD Continua — Jensen",
        "note": "Lezione 05 — 24 marzo",
        "image": "images/iet/fig_05_01_jensen_kld_continua.png",
        "image_side": "back",
        "extra": "Uguaglianza sse f = g quasi ovunque (a.e.).",
        "difficolta": 2,
        "topic": "iet_lec05_proprieta_stima"
      },
      {
        "id": "iet_lec05_002",
        "front": "Che cosa afferma la Disuguaglianza di Hadamard e come si dimostra con l'entropia?",
        "back": "$$|K| \\le \\prod_{i=1}^n K_{ii}$$\nSi applica $h(X_1,\\dots,X_n) \\le \\sum_{i=1}^n h(X_i)$ a $\\mathbf{X} \\sim \\mathcal{N}_n(\\mathbf{0}, K)$: eliminando $\\frac{1}{2}\\log$ e $(2\\pi e)^n$ dai due lati resta $|K| \\le \\prod_i K_{ii}$.",
        "node": "Hadamard — Covarianza",
        "note": "Lezione 05 — 24 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "Uguaglianza sse le variabili sono scorrelate/indipendenti (K diagonale).",
        "difficolta": 2,
        "topic": "iet_lec05_proprieta_stima"
      },
      {
        "id": "iet_lec05_003",
        "front": "Come cambia $h(X)$ sotto traslazione $X+c$, scala $aX$ e trasformazione lineare $A\\mathbf{X}$?",
        "back": "• **Traslazione:** $h(X+c) = h(X)$ (conta solo la forma della PDF).\n• **Scala scalare:** $h(aX) = h(X) + \\log_2|a|$.\n• **Lineare multivariata:** $h(A\\mathbf{X}) = h(\\mathbf{X}) + \\log_2|\\det(A)|$.",
        "node": "Trasformazioni su h(X)",
        "note": "Lezione 05 — 24 marzo",
        "image": "images/iet/fig_05_02_traslazione_scala.png",
        "image_side": "back",
        "extra": "Il modulo |a| garantisce che la PDF resti non negativa e di area 1.",
        "difficolta": 1,
        "topic": "iet_lec05_proprieta_stima"
      },
      {
        "id": "iet_lec05_004",
        "front": "Quale distribuzione massimizza l'entropia differenziale a parità di matrice di covarianza $K$?",
        "back": "La **Normale Multivariata $\\mathcal{N}_n(\\mathbf{0}, K)$**:\n$$h(\\mathbf{X}) \\le \\frac{1}{2}\\log_2\\big((2\\pi e)^n |K|\\big)$$\nSi dimostra da $0 \\le D(g \\| \\phi_K) = -h(g) + h(\\phi_K)$ perché $\\mathbb{E}_g[\\log\\phi_K]$ dipende solo da $K$.",
        "node": "Massima Entropia — Gaussiana",
        "note": "Lezione 05 — 24 marzo",
        "image": "images/iet/fig_05_03_max_entropia_gaussiana.png",
        "image_side": "back",
        "extra": "In 1D, a parita' di varianza, la Gaussiana batte Uniforme ed Esponenziale.",
        "difficolta": 2,
        "topic": "iet_lec05_proprieta_stima"
      },
      {
        "id": "iet_lec05_005",
        "front": "Qual è il limite inferiore sull'errore quadratico medio (MSE) in funzione dell'entropia differenziale?",
        "back": "$$\\mathbb{E}[(X - \\hat{X})^2] \\ge \\frac{1}{2\\pi e} e^{2h(X)}, \\qquad \\mathbb{E}[(X - \\hat{X}(Y))^2] \\ge \\frac{1}{2\\pi e} e^{2h(X \\mid Y)}$$\nL'uguaglianza vale sse $X$ (o $(X,Y)$) è Gaussiana e $\\hat{X} = \\mathbb{E}[X]$ (o $\\mathbb{E}[X \\mid Y]$).",
        "node": "Stima — Lower Bound MSE",
        "note": "Lezione 05 — 24 marzo",
        "image": "images/iet/fig_05_04_errore_stima_mse.png",
        "image_side": "back",
        "extra": "Fissa una soglia invalicabile per qualsiasi stimatore.",
        "difficolta": 2,
        "topic": "iet_lec05_proprieta_stima"
      }
    ]
  },
  {
    "topic_id": "iet_lec06_rate_distortion_lloyd",
    "topic_name": "Lez. 06 — Rate-Distortion, Gaussiana a 1 Bit e Algoritmo di Lloyd-Max",
    "cards": [
      {
        "id": "iet_lec06_001",
        "front": "Qual è il problema duale della Rate-Distortion Theory e perché la codifica congiunta batte quella separata?",
        "back": "• **Duale RD:** minimizzare la distorsione $D(R)$ a rate fissato $R$ (o minimizzare il rate $R(D)$ a distorsione fissata $D$).\n• **Congiunta vs separata:** anche per V.A. indipendenti, quantizzare separatamente forma una **griglia rettangolare** che riempie lo spazio in modo meno efficiente rispetto alla quantizzazione congiunta.",
        "node": "Rate-Distortion — Fondamenti",
        "note": "Lezione 06 — 27 marzo",
        "image": "",
        "image_side": "nessuno",
        "extra": "Con R bit per campione si hanno al massimo 2^R punti di riproduzione.",
        "difficolta": 1,
        "topic": "iet_lec06_rate_distortion_lloyd"
      },
      {
        "id": "iet_lec06_002",
        "front": "Quali sono soglia e punti di riproduzione ottimali per quantizzare a $1$ bit una Gaussiana $\\mathcal{N}(0, \\sigma^2)$?",
        "back": "• **Soglia:** $x = 0$ (bit di segno).\n• **Livelli ottimali (medie condizionate):**\n$$\\hat{X}(x) = \\pm\\sqrt{\\frac{2}{\\pi}}\\,\\sigma \\approx \\pm 0{,}7979\\,\\sigma$$",
        "node": "Quantizzazione — Gaussiana 1 Bit",
        "note": "Lezione 06 — 27 marzo",
        "image": "images/iet/fig_06_01_gaussiana_1bit.png",
        "image_side": "back",
        "extra": "Calcolato integrando 2 x f_X(x) da 0 a +infinito tramite la derivata della Gaussiana.",
        "difficolta": 2,
        "topic": "iet_lec06_rate_distortion_lloyd"
      },
      {
        "id": "iet_lec06_003",
        "front": "Quali sono le due proprietà di ottimalità alla base dell'algoritmo di Lloyd-Max?",
        "back": "1. **Dati i punti di riproduzione:** le regioni ottimali sono **partizioni di Voronoi** (nearest-neighbor; in 1D i punti medi tra centri adiacenti).\n2. **Date le regioni:** i punti ottimali sono i **centroidi** (medie condizionate su ciascuna regione).",
        "node": "Lloyd-Max — Condizioni",
        "note": "Lezione 06 — 27 marzo",
        "image": "images/iet/fig_06_02_algoritmo_lloyd.png",
        "image_side": "back",
        "extra": "Converge monotonicamente a un minimo locale; il criterio di arresto va messo su |D_k - D_{k-1}|.",
        "difficolta": 2,
        "topic": "iet_lec06_rate_distortion_lloyd"
      }
    ]
  },
  {
    "topic_id": "iet_lec07_10_rd_teoria_vq",
    "topic_name": "Lez. 07–10 — Distorsione, Teorema RD, RD Binaria/Gaussiana, LBG e Water-Filling",
    "cards": [
      {
        "id": "iet_lec07_001",
        "front": "Qual è il limite dell'MSE rispetto a metriche come SSIM e PSNR sulle immagini?",
        "back": "L'MSE ($d=(x-\\hat{x})^2$) misura solo differenze puntuali e **non riflette la percezione umana**: JPEG, blurring e rumore sale e pepe possono avere identico $\\text{MSE}=210$ pur avendo qualità visiva molto diversa, catturata invece dall'indice strutturale **SSIM** (o **PEAQ** per audio).",
        "node": "Distorsione — MSE vs SSIM",
        "note": "Lezione 07 — 28 marzo",
        "image": "images/iet/fig_07_02_mse_vs_ssim_barca.png",
        "image_side": "back",
        "extra": "Distorsione di Hamming: E[d(X,X_hat)] = Pr(X != X_hat).",
        "difficolta": 1,
        "topic": "iet_lec07_10_rd_teoria_vq"
      },
      {
        "id": "iet_lec08_001",
        "front": "Che cosa afferma il Teorema Fondamentale della Rate-Distortion?",
        "back": "La funzione operativa $R(D)$ (minimo rate raggiungibile a distorsione $D$) coincide con la **Information Rate-Distortion Function**:\n$$R(D) = R^{(I)}(D) = \\min_{p(\\hat{x}\\mid x):\\, \\mathbb{E}[d(X,\\hat{X})] \\le D} I(X; \\hat{X})$$\nÈ una funzione **non crescente e convessa** di $D$.",
        "node": "Teorema RD",
        "note": "Lezione 08 — 31 marzo",
        "image": "images/iet/fig_07_03_regione_rd.png",
        "image_side": "back",
        "extra": "Non si puo' scendere sotto distorsione D usando meno di R(D) bit/campione.",
        "difficolta": 2,
        "topic": "iet_lec07_10_rd_teoria_vq"
      },
      {
        "id": "iet_lec09_001",
        "front": "Quanto vale $R(D)$ per una sorgente binaria $\\text{Bern}(p)$ con distorsione di Hamming e come si dimostra la raggiungibilità?",
        "back": "$$R(D) = \\begin{cases} H(p) - H(D), & 0 \\le D \\le \\min\\{p, 1-p\\} \\\\ 0, & D > \\min\\{p, 1-p\\} \\end{cases}$$\nLa raggiungibilità ($D \\le p \\le 1/2$) si ottiene con un **canale test BSC($D$)** scegliendo $\\Pr(\\hat{X}=1) = r = \\frac{p-D}{1-2D}$.",
        "node": "RD Binaria — Bern(p)",
        "note": "Lezione 08–09 — 31 marzo / 3 aprile",
        "image": "images/iet/fig_08_01_bsc_rd_binaria.png",
        "image_side": "back",
        "extra": "Per D >= p si trasmette sempre 0 (0 bit) ottenendo errore p <= D.",
        "difficolta": 2,
        "topic": "iet_lec07_10_rd_teoria_vq"
      },
      {
        "id": "iet_lec09_002",
        "front": "Quanto valgono $R(D)$ e $D(R)$ per una sorgente Gaussiana $\\mathcal{N}(0, \\sigma^2)$ e cos'è la regola dei $6\\text{ dB/bit}$?",
        "back": "$$R(D) = \\begin{cases} \\frac{1}{2}\\log_2\\frac{\\sigma^2}{D}, & 0 \\le D \\le \\sigma^2 \\\\ 0, & D > \\sigma^2 \\end{cases} \\qquad D(R) = \\sigma^2\\,2^{-2R}$$\nOgni bit aggiunto divide la distorsione per $4$ (**$-6\\text{ dB/bit}$**). Con $1$ bit: $D(1) = 0{,}25\\sigma^2$ (vs $0{,}3633\\sigma^2$ dello scalare ottimo).",
        "node": "RD Gaussiana & 6 dB/bit",
        "note": "Lezione 09 — 3 aprile",
        "image": "images/iet/fig_09_02_test_channel_gaussiano.png",
        "image_side": "back",
        "extra": "Canale test Gaussiano: X = X_hat + Z con X_hat ~ N(0, sigma^2 - D) e Z ~ N(0, D) indipendenti.",
        "difficolta": 2,
        "topic": "iet_lec07_10_rd_teoria_vq"
      },
      {
        "id": "iet_lec10_001",
        "front": "Perché la Quantizzazione Vettoriale (LBG 2D) migliora anche per sorgenti indipendenti?",
        "back": "Per l'**impacchettamento di sfere (*sphere packing*)**: in $2$D una griglia rettangolare lascia spazi vuoti e angoli rari inutilizzati, mentre **LBG** dispone i centroidi in una **tassellatura esagonale** riducendo l'MSE (es. da $0{,}0344$ scalare a $0{,}02936$ in 2D per Gaussiana $\\rho=0$, e $0{,}017$ per $\\rho=0{,}8$).",
        "node": "VQ — Sphere Packing & LBG",
        "note": "Lezione 09–10 — 3/4 aprile",
        "image": "images/iet/fig_09_04_vq_altezza_peso.png",
        "image_side": "back",
        "extra": "Vedi anche la nota Esercitazioni MATLAB per Iris, Voronoi, splitting, ciambella e QPSK.",
        "difficolta": 2,
        "topic": "iet_lec07_10_rd_teoria_vq"
      },
      {
        "id": "iet_lec10_002",
        "front": "Come funziona il *Reverse Water-Filling* per $m$ sorgenti Gaussiane indipendenti in parallelo?",
        "back": "$$R(D) = \\sum_{i=1}^m \\frac{1}{2}\\log_2\\frac{\\sigma_i^2}{D_i}, \\qquad D_i = \\min(\\lambda, \\sigma_i^2), \\qquad \\sum_{i=1}^m D_i = D$$\nLe variabili con $\\sigma_i^2 \\le \\lambda$ ricevono **$0$ bit** ($D_i = \\sigma_i^2$); quelle che emergono ($\\sigma_i^2 > \\lambda$) ricevono tutte distorsione residua $\\lambda$.",
        "node": "Reverse Water-Filling",
        "note": "Lezione 10 — 4 aprile",
        "image": "images/iet/fig_10_01_reverse_water_filling.png",
        "image_side": "back",
        "extra": "Alloca i bit solo alle componenti con varianza sopra la soglia lambda.",
        "difficolta": 2,
        "topic": "iet_lec07_10_rd_teoria_vq"
      }
    ]
  },
  {
    "topic_id": "iet_lec11_14_codici_universali",
    "topic_name": "Lez. 11–14 — Codici Universali, Laplace/KT, Codifica Aritmetica e Lempel-Ziv",
    "cards": [
      {
        "id": "iet_lec11_001",
        "front": "Che cos'è la ridondanza minimax $R^*$ e cosa afferma il Teorema di Gallager-Ryabko?",
        "back": "$$R^* = \\min_q \\max_\\theta D(p_\\theta \\| q) = C = \\max_{\\pi(\\theta)} I(\\theta; X)$$\nLa ridondanza minimax di una classe $\\{p_\\theta\\}$ coincide con la **capacità $C$** del canale fittizio $\\theta \\to X$ con righe $p_\\theta$, e $q^*(x) = \\sum_\\theta \\pi^*(\\theta)p_\\theta(x)$.",
        "node": "Codici Universali — Gallager-Ryabko",
        "note": "Lezione 11 — 14 aprile",
        "image": "images/iet/fig_11_02_gallager_ryabko_canale.png",
        "image_side": "back",
        "extra": "Sul simplesso delle probabilita', q* e' il centro della information ball minima.",
        "difficolta": 2,
        "topic": "iet_lec11_14_codici_universali"
      },
      {
        "id": "iet_lec12_001",
        "front": "Quali sono le leggi di aggiornamento di Laplace (prior uniforme) e di Krichevsky-Trofimov (Beta(1/2,1/2))?",
        "back": "• **Laplace:** $q(x_{i+1}=1 \\mid x^i) = \\frac{k_i + 1}{i + 2}$ (debole ai bordi $k=0,n$).\n• **Krichevsky-Trofimov:** $q_{1/2}(x_{i+1}=1 \\mid x^i) = \\frac{k_i + 1/2}{i + 1}$ (garantisce bound uniforme $\\le nH(k/n) + \\frac{1}{2}\\log_2 n + \\log_2\\frac{\\pi}{8}$).",
        "node": "Mixture PMF — Laplace vs KT",
        "note": "Lezione 12 — 17 aprile",
        "image": "",
        "image_side": "nessuno",
        "extra": "k_i e' il numero di 1 osservati nei primi i bit.",
        "difficolta": 2,
        "topic": "iet_lec11_14_codici_universali"
      },
      {
        "id": "iet_lec13_001",
        "front": "Perché la Codifica Aritmetica supera Huffman e qual è il ruolo del lemma $U = F(Y)$?",
        "back": "La codifica aritmetica rappresenta l'intera sequenza con un **sottointervallo di $[0, 1)$** di ampiezza $P(x^n)$, eliminando il vincolo di lunghezze intere per simbolo (decisivo su PMF *skewed*).\nPer il lemma $U = F(Y) \\sim \\mathcal{U}[0, 1]$, i bit trasformati sono i.i.d. $\\text{Bern}(1/2)$ (compressi al massimo).",
        "node": "Codifica Aritmetica",
        "note": "Lezione 13 — 18 aprile",
        "image": "images/iet/fig_13_01_codifica_aritmetica_3aria.png",
        "image_side": "back",
        "extra": "In MATLAB su 100 simboli sbilanciati: Huffman 123 bit vs Aritmetica 92 bit.",
        "difficolta": 2,
        "topic": "iet_lec11_14_codici_universali"
      },
      {
        "id": "iet_lec14_001",
        "front": "Che differenza c'è tra LZ77, LZ78 e LZW?",
        "back": "• **LZ77:** finestra scorrevole $W$ sul passato recente; emette `(0, C)` o `(1, P, L)` (`gzip`, `PNG`).\n• **LZ78:** dizionario ad albero delle frasi più corte mai viste; emette `(prefisso, simbolo)`.\n• **LZW:** pre-popola il dizionario con l'alfabeto e invia **solo indici** in 1 passata (`compress`, `GIF`).",
        "node": "Lempel-Ziv — LZ77, LZ78, LZW",
        "note": "Lezione 14 — 21 aprile",
        "image": "images/iet/fig_14_02_lzw_esempio.png",
        "image_side": "back",
        "extra": "Tutti asintoticamente ottimali per sorgenti stazionarie ergodiche (tempo di ricorrenza R_n per LZ77).",
        "difficolta": 1,
        "topic": "iet_lec11_14_codici_universali"
      }
    ]
  },
  {
    "topic_id": "iet_lec15_information_bottleneck",
    "topic_name": "Lez. 15 — Blahut-Arimoto, Information Bottleneck e Deep Neural Networks",
    "cards": [
      {
        "id": "iet_lec15_001",
        "front": "Qual è il funzionale Lagrangiano dell'Information Bottleneck (IB) e quale distorsione emerge?",
        "back": "Data la catena $Y \\to X \\to \\hat{X}$, si minimizza:\n$$\\mathcal{L}[p(\\hat{x}\\mid x)] = I(X; \\hat{X}) - \\beta\\,I(\\hat{X}; Y)$$\nEmerge naturalmente la distorsione $d_{IB}(x;\\hat{x}) = D_{KL}(p(y\\mid x)\\|p(y\\mid \\hat{x}))$, con media $D_{IB} = I(X; Y \\mid \\hat{X})$.",
        "node": "Information Bottleneck — Principio",
        "note": "Lezione 15 — 28 aprile",
        "image": "images/iet/fig_15_01_curva_ib_piano.png",
        "image_side": "back",
        "extra": "Risolto con 3 equazioni autoconsistenti iterative a beta fissato.",
        "difficolta": 2,
        "topic": "iet_lec15_information_bottleneck"
      },
      {
        "id": "iet_lec15_002",
        "front": "Come spiega l'Information Bottleneck gli strati delle Deep Neural Networks (DNN)?",
        "back": "Gli strati nascosti formano una catena di Markov $Y \\to X \\to \\mathbf{h}_1 \\to \\dots \\to \\hat{Y}$ soggetta alla **Data Processing Inequality**: $I(Y;X) \\ge I(Y;\\mathbf{h}_1) \\ge \\dots \\ge I(Y;\\hat{Y})$.\nGli strati profondi comprimono $X$ scartando il rumore irrilevante verso il limite IB, riducendo il *generalization gap* $\\Delta G$.",
        "node": "IB & Deep Learning",
        "note": "Lezione 15 — 28 aprile",
        "image": "images/iet/fig_15_02_dnn_information_plane.png",
        "image_side": "back",
        "extra": "Spostarsi negli strati profondi equivale a far decrescere il parametro beta.",
        "difficolta": 2,
        "topic": "iet_lec15_information_bottleneck"
      }
    ]
  },
  {
    "id": "iet_lec02b_06_integrazione",
    "title": "Moduli Integrativi — DPI, Fano, AEP Discreto, Markov, Kraft & Huffman",
    "subtitle": "Dispense lec02 (pp. 19–57) – lec06 (Compressione senza perdita)",
    "icon": "🧩",
    "cards": [
      {
        "id": "iet_int_001",
        "front": "Cosa afferma la Data Processing Inequality (DPI) per una catena di Markov $X \\to Y \\to Z$?",
        "back": "Se $X \\to Y \\to Z$ ($X$ e $Z$ condizionalmente indipendenti dato $Y$, cioè $I(X;Z\\mid Y)=0$), allora:\n$$I(X; Y) \\ge I(X; Z)$$\n**Significato:** nessuna elaborazione deterministica o aleatoria $Z = g(Y)$ può aumentare l'informazione che $Y$ contiene su $X$.",
        "node": "DPI",
        "note": "Modulo 02B — lec02 pp. 40–42",
        "image": "images/iet/lec02_p41_data_processing_inequality.png",
        "image_side": "back",
        "extra": "Si dimostra espandendo I(X; Y, Z) in due modi con la chain rule.",
        "difficolta": 2,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_002",
        "front": "Quando una statistica $T(X)$ è sufficiente (e quando minimale) per un parametro $\\theta$?",
        "back": "$T(X)$ è **sufficiente** per $\\theta$ se vale l'uguaglianza nella DPI per ogni distribuzione di $\\theta$:\n$$I(\\theta; T(X)) = I(\\theta; X) \\iff \\theta \\to T(X) \\to X$$\nEsempi: $\\sum X_i$ per Bernoulli($\\theta$), $\\bar{X}_n$ per $\\mathcal{N}(\\theta, 1)$, $(\\min X_i, \\max X_i)$ per $\\mathcal{U}(\\theta, \\theta+1)$. È **minimale** se è funzione di ogni altra statistica sufficiente.",
        "node": "Statistiche Sufficienti",
        "note": "Modulo 02B — lec02 pp. 43–48",
        "image": "images/iet/lec02_p44_sufficient_statistics.png",
        "image_side": "back",
        "extra": "Una statistica sufficiente comprime X senza perdere alcuna informazione su theta.",
        "difficolta": 2,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_003",
        "front": "Cosa lega la Disuguaglianza di Fano?",
        "back": "Per uno stimatore $\\hat{X} = g(Y)$ con probabilità d'errore $P_e = \\Pr(\\hat{X} \\ne X)$ nella catena $X \\to Y \\to \\hat{X}$:\n$$H(P_e) + P_e \\log |\\mathcal{X}| \\ge H(X \\mid \\hat{X}) \\ge H(X \\mid Y)$$\nForma indebolita: $P_e \\ge \\frac{H(X\\mid Y) - 1}{\\log |\\mathcal{X}|}$. Se $\\hat{X} \\in \\mathcal{X}$, si può rafforzare con $\\log(|\\mathcal{X}| - 1)$.",
        "node": "Fano",
        "note": "Modulo 02B — lec02 pp. 49–55",
        "extra": "Se H(X|Y) è alta, nessun elaboratore di Y può avere probabilità d'errore arbitrariamente piccola.",
        "difficolta": 3,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_004",
        "front": "Cosa afferma l'AEP discreto e quali sono le 3 proprietà dell'Insieme Tipico $A_\\epsilon^{(n)}$?",
        "back": "Per $X_1,\\dots,X_n$ i.i.d. $\\sim p(x)$, $-\\frac{1}{n}\\log p(X_1^n) \\xrightarrow{P} H(X)$ (per la WLLN).\nL'**Insieme Tipico** $A_\\epsilon^{(n)} = \\{x^n : 2^{-n(H+\\epsilon)} \\le p(x^n) \\le 2^{-n(H-\\epsilon)}\\}$ soddisfa:\n1. **Equipartizione:** $p(x^n) \\approx 2^{-nH}$;\n2. **Alta probabilità:** $\\Pr(A_\\epsilon^{(n)}) > 1 - \\epsilon$ per $n$ grande;\n3. **Cardinalità:** $(1-\\epsilon)2^{n(H-\\epsilon)} \\le |A_\\epsilon^{(n)}| \\le 2^{n(H+\\epsilon)}$.",
        "node": "AEP Discreto",
        "note": "Modulo 02C — lec03 pp. 1–14",
        "image": "images/iet/lec03_p11_aep_compression.png",
        "image_side": "back",
        "extra": "Permette di comprimere a ~H(X) bit/simbolo codificando separatamente A_eps^(n) e il suo complemento.",
        "difficolta": 2,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_005",
        "front": "Cos'è l'Entropy Rate $H(\\mathcal{X})$ di un processo stazionario e quanto vale per una catena di Markov?",
        "back": "Per un processo **stazionario**, esistono e coincidono (via Lemma di Cesàro):\n$$H(\\mathcal{X}) = \\lim_{n\\to\\infty}\\frac{1}{n}H(X_1^n) = \\lim_{n\\to\\infty}H(X_n \\mid X_1^{n-1}) = H'(\\mathcal{X})$$\nPer una **catena di Markov** stazionaria con matrice $P$ e distribuzione $\\boldsymbol{\\mu} P = \\boldsymbol{\\mu}$:\n$$H(\\mathcal{X}) = H(X_2 \\mid X_1) = -\\sum_{i,j} \\mu_i P_{ij} \\log P_{ij}$$",
        "node": "Markov & Entropy Rate",
        "note": "Modulo 02D — lec04 pp. 1–21",
        "image": "images/iet/lec04_p07_markov_chain_2state.png",
        "image_side": "back",
        "extra": "In una catena di Markov D(mu_n || mu) è non crescente (2a legge della termodinamica).",
        "difficolta": 3,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_006",
        "front": "Cosa stabiliscono la Disuguaglianza di Kraft e il Teorema di McMillan?",
        "back": "- **Kraft:** un codice **istantaneo (prefisso)** $D$-ario con lunghezze $l_1, \\dots, l_m$ esiste sse $\\sum_i D^{-l_i} \\le 1$.\n- **McMillan:** la stessa disuguaglianza vale per **tutti** i codici univocamente decifrabili (UD).\n**Conseguenza:** i codici UD non permettono lunghezze migliori dei codici prefissi.",
        "node": "Kraft & McMillan",
        "note": "Modulo 02E — lec05 pp. 14–40",
        "image": "images/iet/lec05_p15_kraft_tree.png",
        "image_side": "back",
        "extra": "McMillan si dimostra considerando l'estensione k-esima e passando al limite per k -> inf.",
        "difficolta": 2,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_007",
        "front": "Quali sono i limiti di lunghezza media $L^*$ per un codice ottimo e qual è la penalità del 'Codice Sbagliato'?",
        "back": "- Ogni codice UD soddisfa $L \\ge H_D(X)$ (uguaglianza sse la PMF è $D$-adica, $p_i = D^{-l_i}$).\n- Il codice ottimo (e il codice di Shannon $l_i = \\lceil \\log_D(1/p_i) \\rceil$) soddisfa:\n$$H_D(X) \\le L^* < H_D(X) + 1$$\n- **Wrong Code:** progettare con $q(x)$ invece della vera $p(x)$ comporta una penalità media pari a $D(p \\| q)$ bit/simbolo.",
        "node": "Codici Ottimi & Wrong Code",
        "note": "Modulo 02E — lec05 pp. 20–33",
        "extra": "Codificando blocchi di n simboli, l'overhead +1 si riduce a +1/n e L_n* -> H(X).",
        "difficolta": 2,
        "topic": "iet_lec02b_06_integrazione"
      },
      {
        "id": "iet_int_008",
        "front": "Come funziona la codifica di Huffman (incluso il caso $D$-ario) e come si dimostra che è ottima?",
        "back": "Fonde ricorsivamente i $D$ simboli meno probabili fino a $1$ nodo. Per $D \\ge 3$, servono $1 + k(D-1)$ simboli: se mancano, si aggiungono **simboli dummy** a probabilità $0$.\n**Ottimalità:** ogni codice ottimo si può trasformare in un **codice canonico** (potatura, riordino, scambio) in cui le due codeword più lunghe differiscono solo nell'ultimo bit e corrispondono a $p_{m-1}, p_m$; per induzione sulla riduzione di Huffman si ottiene l'ottimalità globale.",
        "node": "Huffman",
        "note": "Modulo 02E — lec06 pp. 1–18",
        "image": "images/iet/lec06_p03_huffman_binary_example.png",
        "image_side": "back",
        "extra": "Shannon-Fano-Elias invece tronca la CDF modificata F_bar(x) a ceil(log(1/p(x)))+1 bit (L < H+2).",
        "difficolta": 3,
        "topic": "iet_lec02b_06_integrazione"
      }
    ]
  }
];
