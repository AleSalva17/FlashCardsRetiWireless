# Riassunto Modulo 2: Sicurezza, Zero Trust, Crittografia, PKI, ACL e AAA/RADIUS

> **Materia**: Virtual Networks and Cloud Computing (UniPG · Prof. Gianluca Reali, 9 CFU)
> **Copertura**: Lezioni 05–06 (8–10 marzo) · **Modulo 2 · Sicurezza & AAA**
> **Panoramica**: Triade CIA, Minacce di Identità, IdP/SSO/Federazione, Zero Trust (PDP/PEP, JIT/JEA), Shared Responsibility, Crittografia Simmetrica (AES-CBC) & Asimmetrica (RSA), Firma Digitale, PKI/X.509, Secure Mail, ACL (2000–5999) e AAA (RADIUS vs HWTACACS).

---

## 1. Modelli Architetturali

### Triade CIA & Pilastri
- Confidenzialità
- Integrità
- Disponibilità
- Autenticazione
- Non Ripudio

### Minacce di Identità
- Brute Force & Dictionary
- Credential Stuffing
- Password Spraying
- Phishing & Spear Phishing

### Modern Authentication
- Identity Provider (IdP)
- Security Token (JWT, SAML)
- Single Sign-On (SSO)
- Federation (Eduroam)
- Directory (AD DS, Azure AD)

### Paradigma Zero Trust
- 'Never Trust, Always Verify'
- Verify Explicitly
- Least Privilege (JIT/JEA)
- Assume Breach
- Policy Decision Point (PDP)
- 6 Pilastri (Identities, Devices, Apps,
- Data, Infra, Networks)

### Shared Responsibility Model
- On-Premise (100% Cliente)
- IaaS (Compute/Storage Provider,
- OS/App/Net Cliente)
- PaaS (Runtime Provider, App Cliente)
- SaaS (100% Provider tranne Dati/ID)
- Regola: Dati & ID sempre del Cliente

### Defense-in-Depth
- Difesa a Cipolla multilivello
- Protezione Data at Rest, in Transit, in Use

## 2. Crittografia & PKI

### Crittografia Simmetrica
- Chiave segreta condivisa K_S
- Algoritmi a blocchi: DES, 3DES, AES
- Modalità ECB vs CBC (IV)
- Problema Key Distribution
- Scalabilità O(N^2)

### Crittografia Asimmetrica
- Coppia Chiavi (K+ pubblica, K- privata)
- RSA & Diffie-Hellman
- Proprietà: D(K-, E(K+, m)) = m
- Scalabilità O(N)
- Costo computazionale elevato

### Crittografia Ibrida
- Handshake Asimmetrico (scambio K_S)
- Canale Dati Simmetrico (AES veloce)

### Protocolli Autenticazione
- ap1.0: Spoofing
- ap2.0: IP Spoofing
- ap3.0/3.1: Replay Attack
- ap4.0: Nonce Challenge-Response
- ap5.0: Asimmetrico + Nonce
- Vulnerabilità letale: MITM (Trudy)

### Hash & Firma Digitale
- Hash One-Way (SHA-256)
- Firma S = K_A^-(H(m))
- Verifica: K_A+(S) == H(m)
- Integrità + Autenticità + Non Ripudio

### PKI & Certificati X.509
- Certification Authority (CA)
- Cert = K_CA^-(ID + K+)
- Trust Chain (Root CA -> Intermediate -> Leaf)
- Trusted Root Store (es. Baltimore CyberTrust)

### Secure Mail (PGP / S-MIME / PEC)
- Confidenzialità: E(K_S, m) + E(K_B+, K_S)
- Integrità: m + K_A-(H(m))
- Combinata: E(K_S, m || Firma) + E(K_B+, K_S)

## 3. Controllo Accessi (ACL/AAA) & Segmentazione VLAN

### Access Control Lists (ACL)
- Basic (2000-2999), Advanced (3000-3999)
- L2 (4000-4999), User-Def (5000-5999)
- First-Match, Step 5, Implicit Deny
- Wildcard (0=esatto, 1=ignora, non-consec.)
- Direzione Inbound vs Outbound

### Framework AAA & Domini
- Authentication (none/local/remote)
- Authorization (Privilege 0-15, ACL, VLAN)
- Accounting (SOLO remoto su server!)
- Entità: User@Domain, NAS, AAA Server
- Protocolli: RADIUS (Auth+Authz) e HWTACACS

### Virtual LAN (VLAN) & IEEE 802.1Q
- Riduzione Junk Traffic & Domini Broadcast
- Tag 4 Byte: TPID 0x8100, PRI 3b, CFI 1b, VID 12b
- Limite 4094 VLAN -> Preludio VXLAN
- Assegnazione: Interface (PVID), MAC, Subnet
- Porte: Access, Trunk (Permitted), Hybrid

## Quadro Sinottico d'Esame

| Concetto Chiave | Definizione Sintetica | Dettaglio Tecnico / Formule | Nota di Riferimento |
| :--- | :--- | :--- | :--- |
| **Triade CIA** | Pilastri della sicurezza informatica: riservatezza, accuratezza e resilienza del dato. | Cifratura (C), Hash (I), Ridondanza/Anti-DDoS (A). | Lezione 05 8 marzo - 01 - Sicurezza Reti, Modelli Cloud e Architettura Zero Trust |
| **Identity Provider (IdP)** | Entità centrale fidata per autenticazione, token release e federazione. | OAuth 2.0, OpenID Connect, SAML 2.0, JWT. | Lezione 05 8 marzo - 01 - Sicurezza Reti, Modelli Cloud e Architettura Zero Trust |
| **Zero Trust** | Modello architetturale basato sulla verifica continua e assenza di zone fidate. | Policy Decision Point (PDP), Least Privilege (JIT/JEA), Assume Breach. | Lezione 05 8 marzo - 01 - Sicurezza Reti, Modelli Cloud e Architettura Zero Trust |
| **Shared Responsibility** | Matrice di demarcazione della sicurezza tra utente e cloud provider. | On-Premise vs IaaS vs PaaS vs SaaS. Dati e ID sempre del Cliente. | Lezione 05 8 marzo - 01 - Sicurezza Reti, Modelli Cloud e Architettura Zero Trust |
| **Crittografia Simmetrica** | Cifratura veloce a singola chiave segreta condivisa $K_S$. | AES-128/256, DES, 3DES, modalità CBC con IV. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **Crittografia Asimmetrica** | Cifratura a coppia di chiavi pubblica ($K^+$) e privata ($K^-$). | RSA, Diffie-Hellman, fattorizzazione primi e aritmetica modulare. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **Crittografia Ibrida** | Unione di asimmetrica (handshake e scambio $K_S$) e simmetrica (dati). | TLS/HTTPS, SSH, IPsec VPN. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **Attacco MITM** | Interposizione attiva dell'attaccante che sostituisce le chiavi pubbliche. | Sostituzione $K_A^+ \to K_T^+$ e $K_B^+ \to K_T^+$. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **Firma Digitale** | Impronta crittografica $H(m)$ cifrata con la chiave privata del mittente $K_A^-$. | $S = K_A^-(H(m))$, verifica tramite $K_A^+(S) \stackrel{?}{=} H(m)$. Non Ripudio. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **PKI & Certificati X.509** | Infrastruttura a chiave pubblica per autenticare il possesso di $K^+$. | Certification Authority (CA), catena di fiducia, Root Store. | Lezione 05 8 marzo - 02 - Crittografia, Firme Digitali e PKI |
| **Secure Mail** | Messaggistica sicura nelle 3 declinazioni: confidenzialità, firma o combinata. | $E(K_S, m \parallel K_A^-(H(m))) + E(K_B^+, K_S)$, PGP, S-MIME, PEC. | Lezione 06 10 marzo - 01 - Secure Mail, ACL e Framework AAA-RADIUS |
| **Access Control Lists (ACL)** | Liste ordinate *first-match* per filtrare/classificare traffico L2/L3/L4. | Basic (2000-2999), Advanced (3000-3999), Wildcard Mask, `inbound`/`outbound`. | Lezione 06 10 marzo - 01 - Secure Mail, ACL e Framework AAA-RADIUS |
| **Framework AAA & RADIUS** | Controllo accessi basato su identità (`user@domain`), NAS e server remoti. | Authentication, Authorization (0-15), Accounting (solo remoto), RADIUS/HWTACACS. | Lezione 06 10 marzo - 01 - Secure Mail, ACL e Framework AAA-RADIUS |
| **VLAN & IEEE 802.1Q** | Virtualizzazione L2 in domini di broadcast isolati su singola rete fisica. | Tag 4 Byte (`0x8100`, PRI, CFI, VID 12-bit), PVID, porte Access, Trunk, Hybrid. | Lezione 06 10 marzo - 02 - Virtual LAN (VLAN), Standard 802.1Q e Porte Switch |
