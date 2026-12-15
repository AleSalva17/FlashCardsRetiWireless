# 04 — Sicurezza, Zero Trust, Crittografia, RSA, Autenticazione (`ap1–5`), PKI e Secure Mail

> **In una frase — Che problema risolvono questi argomenti?**  
> Spiegano **come proteggere identità, dati e comunicazioni** sia a livello architetturale moderno (**Zero Trust**, **IdP**, **Shared Responsibility**) sia a livello crittografico rigoroso (dalla cifratura simmetrica/asimmetrica fino a **firme digitali**, **certificati CA** e **Secure Mail**).

---

## 1. Il filo logico del discorso — Parte I: Sicurezza Moderna & Zero Trust

### A. Triade CIA, Identità (IdP/SSO/Federation) e Risk Detection
Qualunque architettura di sicurezza mira ai **3 pilastri della Triade CIA**:
- **Confidentiality (Confidenzialità):** solo chi è autorizzato legge i dati.
- **Integrity (Integrità):** i dati non vengono alterati in modo non autorizzato.
- **Availability (Disponibilità):** servizi e dati restano accessibili quando servono (anti-downtime/DoS).

Nelle reti moderne e nel Cloud non è più gestibile autenticare utenti macchina per macchina: il centro diventa l'**Identità** gestita da un **Identity Provider (IdP)** che rilascia token di sicurezza:
- **SSO (*Single Sign-On*):** ti autentichi una sola volta presso l'IdP e accedi a tutte le app collegate.
- **Federation (Federazione):** domini diversi si fidano reciprocamente dei rispettivi IdP (esempio classico del prof: **eduroam**, con cui ti connetti in un'altra università usando le credenziali UniPG).
- **AD DS vs Azure AD:** *Active Directory Domain Services* è la directory aziendale on-premise; *Azure AD* è il servizio cloud che integra anche **Risk Detection** automatico (rileva accessi da **posizioni geograficamente impossibili**, IP anonimi/Tor o credenziali compromesse).

---

### B. Zero Trust, Shared Responsibility, Defense in Depth e Protezione Dati
La sicurezza classica era come un **castello medievale** (firewall perimetrale: *"tutto ciò che è dentro è fidato"*). Nel cloud e nello smart working il perimetro sparisce, quindi si adotta **Zero Trust** (*Never Trust, Always Verify*):
- **3 Principi:** (1) **Verify Explicitly** (verifica sempre identità, dispositivo, posizione, contesto); (2) **Least Privilege** (privilegio minimo indispensabile); (3) **Assume Breach** (progetta e monitora supponendo che un intruso sia già dentro).
- **6 Pilastri:** **Identities, Devices, Applications, Data, Infrastructure, Networks**.
- **Modelli collegati:**
  - **Shared Responsibility Model:** divide legalmente e tecnicamente i compiti tra provider e cliente (da On-Premise dove tutto è del cliente fino a IaaS/PaaS/SaaS, ma **Dati, Identità e Dispositivi restano sempre del cliente**).
  - **Defense in Depth:** difesa "a cipolla" su più strati indipendenti.
  - **Cloud Adoption Framework:** linee guida strutturate per migrare in sicurezza al cloud.
  - **Protezione dei dati:** **Encryption at Rest** (dati cifrati su disco/backup), **Encryption in Transit** (dati cifrati in rete, es. HTTPS/TLS) e **Salt** (stringa casuale aggiunta alle password prima dell'hash per rendere inutili le *rainbow tables* e differenziare hash di password uguali).

---

## 2. Il filo logico del discorso — Parte II: Crittografia, Autenticazione, PKI e Secure Mail

### A. Crittografia Simmetrica (DES, 3DES, AES) vs Asimmetrica (RSA)
- **Crittografia Simmetrica:** mittente e destinatario condividono **la stessa chiave segreta $K_S$**. È velocissima, ma ha il problema critico di **come scambiare in sicurezza $K_S$** su una rete insicura.
  - **DES:** chiave da **56 bit**, **16 round** (ormai troppo debole/violabile).
  - **3DES:** applica DES tre volte per irrobustirlo (più lento).
  - **AES:** standard moderno a blocchi con chiavi da **128, 192 o 256 bit**.
- **Crittografia Asimmetrica (RSA):** ogni soggetto ha una **chiave pubblica ($K^+$)** distribuibile a chiunque e una **chiave privata ($K^-$)** tenuta segreta. Elimina il bisogno di una chiave condivisa ma è computazionalmente molto più pesante.
  - **Come funziona RSA:** si scelgono due grandi numeri primi $p, q$; si calcola $n = pq$ e $\phi(n) = (p-1)(q-1)$; si sceglie $e$ coprimo con $\phi(n)$ → **Pubblica $(n, e)$**; si calcola $d$ tale che $ed \equiv 1 \pmod{\phi(n)}$ → **Privata $(n, d)$**.
  - **Cifratura:** $c = m^e \bmod n$ | **Decifratura:** $m = c^d \bmod n$. La sicurezza poggia sulla difficoltà di **fattorizzare $n$**.
- *Nella pratica* si usa la **crittografia ibrida**: RSA per scambiare in sicurezza una chiave di sessione $K_S$, poi **AES** per cifrare velocemente tutti i dati.

---

### B. La storia dei protocolli di autenticazione (`ap1.0` → `ap5.0`) e perché nascono le CA
Racconta questa sequenza come una "gara tra guardie e ladri" (Alice, Bob e l'attaccante Trudy) — è facilissima da ricordare:
1. **`ap1.0`**: Alice scrive *"Sono Alice"* → Trudy fa un banale **spoofing**.
2. **`ap2.0`**: Bob controlla l'IP sorgente → Trudy fa **IP Spoofing**.
3. **`ap3.0 / ap3.1`**: Alice manda una password (in chiaro o cifrata) → Trudy la registra e la ritrasmette (**Replay / Playback Attack**).
4. **`ap4.0`**: Bob invia ad Alice un **Nonce ($R$)** (numero casuale usato una sola volta) e Alice glielo rimanda cifrato con la chiave simmetrica condivisa $K_{A-B}(R)$ → **risolve il Replay**, ma richiede che Alice e Bob si siano già scambiati una chiave segreta.
5. **`ap5.0`**: Alice firma il Nonce con la propria chiave privata asimmetrica $K_A^-(R)$ e Bob verifica con $K_A^+$ → elimina la chiave segreta condivisa, ma è vulnerabile all'**attacco Man-in-the-Middle (MITM)**: se Trudy si mette in mezzo e consegna a Bob la *propria* chiave pubblica spacciandola per quella di Alice, Bob non può accorgersene!

---

### C. Hash, Firma Digitale, Certification Authority (CA) e Secure Mail
Per chiudere definitivamente il problema del MITM e garantire l'integrità dei documenti servono tre mattoni:
- **Funzioni di Hash:** trasformano un messaggio di lunghezza arbitraria in un'impronta (*digest*) fissa (**MD5 = 128 bit**, violato; **SHA-1 = 160 bit**, oggi sostituito da SHA-256). Devono essere **one-way** (non invertibili) e **resistenti alle collisioni**.
- **Firma Digitale:** invece di cifrare l'intero documento con RSA (lentissimo), Alice calcola $H(m)$ e cifra **solo l'hash con la propria chiave privata**: $S = K_A^-(H(m))$. Bob decifra $S$ con $K_A^+$ e lo confronta con $H(m)$ ricalcolato → garantisce **integrità, autenticità e non ripudio**.
- **Certification Authority (CA):** è l'ente terzo fidato che risolve il MITM di `ap5.0`. La CA verifica l'identità di Alice e le rilascia un **certificato digitale** (firmato con la chiave privata della CA, $K_{CA}^-$) che lega in modo inconfutabile *"Alice ↔ $K_A^+$"*.
- **Secure Mail (le 3 combinazioni):**
  1. **Solo Confidenzialità:** Alice genera una chiave simmetrica di sessione $K_S$, invia $K_S(m)$ + $K_B^+(K_S)$.
  2. **Solo Integrità/Autenticità:** Alice invia $m$ + la firma $K_A^-(H(m))$.
  3. **Combinata (completa):** Alice firma l'hash, cifra **messaggio + firma** con $K_S$, e allega $K_B^+(K_S)$ per Bob. Bob usa prima $K_B^-$ per ottenere $K_S$, decifra tutto e infine usa $K_A^+$ per verificare la firma.

---

## 3. Numeri, sigle e formule da non dimenticare
- **Zero Trust:** 3 principi (*Verify Explicitly, Least Privilege, Assume Breach*) · 6 pilastri (*Identities, Devices, Apps, Data, Infra, Networks*).
- **Simmetrica:** DES (`56 bit`, `16 round`), 3DES, AES (`128/192/256 bit`).
- **Hash:** MD5 (`128 bit`, violato), SHA-1 (`160 bit`), SHA-256.
- **RSA:** $n = pq$, $ed \equiv 1 \pmod{\phi(n)}$, $c = m^e \bmod n$.
- **Progressione:** `ap1` (spoofing) → `ap2` (IP spoofing) → `ap3` (replay) → `ap4` (Nonce simmetrico) → `ap5` (Nonce asimmetrico, **MITM**) → **CA / Certificati**.

---

## 4. Possibili domande del professore & collegamenti
- ***"Perché nella Secure Mail non si cifra l'intera email direttamente con la chiave pubblica di Bob?"*** → Perché la crittografia asimmetrica (RSA) è computazionalmente molto lenta; si usa quindi una chiave simmetrica di sessione $K_S$ per il corpo e si cifra solo $K_S$ con $K_B^+$.
- ***"Perché il modello Zero Trust nasce proprio con il Cloud?"*** → Perché in un data center distribuito con VM che nascono e muoiono di continuo non esiste più un perimetro fisico fidato (vedi `12_Cloud_Computing...`).
- **Collegamenti col resto del corso:**
  - L'**Identity Provider con token** diventa concreto in **OpenStack Keystone** (`13_OpenStack_Core.md`, dove tornano anche **AES**, **SHA-256** e la **CA** dei token PKI!).
  - Il giudizio negativo su **MD5** torna tale e quale nella sicurezza del protocollo **LDP di MPLS** (`09_MPLS...`).
