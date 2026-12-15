# Ripasso Cap. 2 — Sicurezza, Zero Trust, Crittografia, PKI, ACL e AAA

> **Sezione**: Cap. 2 · Ripasso Orale · **Riferimento**: Riassunto Cap. 2
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. CIA, Identity/SSO, Zero Trust & Shared Responsibility

**Parole chiave:** `Triade CIA` · `Azure AD Risk Detection` · `IdP / SSO / Federation` · `AD DS vs Azure AD` · `3 Principi Zero Trust` · `6 Pilastri` · `Shared Responsibility` · `Defense in Depth` · `Rest / Transit / Salt`

**Traccia per ripetere il discorso:**
- **CIA & Identità:** Confidenzialità, Integrità, Disponibilità; l'**IdP** abilita **SSO** e **Federazione** (es. eduroam); **AD DS** (on-premise) vs **Azure AD** (cloud, con risk detection su viaggi impossibili/IP anonimi).
- **Zero Trust:** 3 principi (**Verify Explicitly**, **Least Privilege**, **Assume Breach**) su 6 pilastri (*Identities, Devices, Apps, Data, Infra, Networks*).
- **Modelli Cloud:** **Shared Responsibility** (dati e identità restano sempre al cliente), **Defense in Depth** (difesa a cipolla), **Encryption at Rest / in Transit** e **Salt** sulle password contro rainbow tables.

> **Spunto d'esame:** Concludi sempre la parte Zero Trust spiegando che nel cloud non esiste più il perimetro ('castello medievale').

## 2. Crittografia (Simmetrica, RSA), `ap1.0–ap5.0`, Hash/CA & Secure Mail

**Parole chiave:** `DES 56b/16r` · `3DES` · `AES 128/192/256` · `RSA (p,q,n,e,d)` · `ap1.0→ap5.0` · `Nonce` · `MITM` · `MD5 128b / SHA-1 160b` · `Firma Digitale & CA` · `Secure Mail`

**Traccia per ripetere il discorso:**
- **Simmetrica vs Asimmetrica:** stessa chiave segreta (DES 56b insicuro, 3DES, **AES** 128/192/256) vs coppia pubblica/privata (**RSA**: $n=pq$, $ed \equiv 1 \pmod{\phi(n)}$, sicurezza basata su fattorizzazione).
- **Escalation `ap1.0 → ap5.0`:** `ap1` spoofing → `ap2` IP spoofing → `ap3` replay password → `ap4` **Nonce** simmetrico → `ap5` Nonce asimmetrico, ancora vulnerabile a **MITM** senza certificati.
- **Hash, Firma & CA:** Hash one-way (**MD5 128b** violato, **SHA-1 160b**); **Firma Digitale** $K_A^-(H(m))$ dà integrità + autenticità + non ripudio; la **CA** certifica $K^+$ eliminando il MITM.
- **Secure Mail:** 3 modalità — confidenzialità ($K_S(m) + K_B^+(K_S)$), firma ($m + K_A^-(H(m))$), o **combinata** (firma dentro la cifratura con $K_S$).

> **Spunto d'esame:** Usa la sequenza `ap1.0 → ap5.0 → CA` come filo narrativo: spiega da sola *perché* esistono i certificati!

## 3. ACL (Access Control Lists) & Framework AAA / RADIUS

**Parole chiave:** `Basic / Advanced / L2` · `First-Match` · `Step = 5` · `config vs auto` · `Wildcard 0.0.0.0 / 255.255.255.255 / 0.0.0.1` · `display acl all` · `Auth / Authz / Acct (SOLO Remoto)` · `RADIUS` · `display aaa offline-record`

**Traccia per ripetere il discorso:**
- **ACL:** liste ordinate `permit`/`deny` (Basic 2000–2999 solo IP sorgente; Advanced 3000–3999 IP/proto/porte; L2 4000–4999). Matching *first-match*, **step=5** per inserimenti futuri, ordine `config` (ID crescente) vs `auto` (più specifica prima).
- **Wildcard notevoli:** `0.0.0.0` (singolo host), `255.255.255.255` (any), `0.0.0.1` (ignora ultimo bit). Verifica: `display acl all`.
- **AAA & RADIUS:** **Authentication** (`none/local/remote`), **Authorization**, **Accounting** (**SOLO remoto** su server!). **RADIUS** gestisce Authentication e Authorization insieme. Verifica: `display aaa offline-record`.

> **Spunto d'esame:** Il fatto che l'**Accounting funzioni SOLO in remoto** è un dettaglio d'oro da ricordare.
