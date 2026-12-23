# 12 — Cloud Computing (Modelli, Serverless, Sicurezza, AWS, Azure ed Edge)

> **In una frase — Di cosa tratta questo capitolo?**  
> Spiega **cos'è davvero il Cloud Computing visto "dall'interno"** (Data Center multi-tenant, modelli di servizio e deployment, economie di scala e limiti, sicurezza senza perimetro, esempi AWS/Azure) fino alla sua proiezione vicino agli utenti con l'**Edge Computing**.

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Data Center, Multi-Tenancy, Vantaggi e Quando il Cloud NON Conviene
Immagina un moderno **Data Center**: un'area grande come decine di campi da calcio piena zeppa di rack di calcolo, storage e networking.
- **La sfida più dura:** l'ambiente **multi-tenant** (*tenant* = inquilino), cioè far condividere la stessa infrastruttura a tantissimi clienti senza che si infastidiscano tra loro (da qui la necessità di VXLAN e VPN L2).
- **Caratteristiche chiave:** il **networking è primario** (tiene insieme tutto), **pay-per-use** (paghi a consumo come un noleggio), **multi-tenancy**, alta banda tra DC distribuiti — che coincidono con i tratti tecnici NIST (*on-demand self-service, broad network access, resource pooling, location independence, rapid elasticity, measured service*).
- **Perché conviene il Cloud (4 vantaggi forti):**
  1. **Scalabilità sub-lineare dei costi** sui grandi volumi.
  2. **Disaster recovery geografico:** dati replicati su DC distanti resistono a calamità naturali o guerre.
  3. **Sicurezza fisica professionale** (contro i server aziendali tenuti in "uno sgabuzzino polveroso").
  4. **Sistemisti altamente qualificati** (Google, Amazon, Microsoft, IBM) senza dover mantenere un costoso reparto ICT interno.
- **Quando il Cloud NON conviene (punto molto amato dal prof!):**
  - Se l'applicazione è **single-thread o monolitica** non può sfruttare l'elasticità e va prima riprogrammata ("cloudificata", architettura SOA).
  - Se un'azienda IT ha competenze interne e un **carico costante senza picchi** (analogia del prof: *"se usi la macchina tutti i giorni conviene comprarla, non noleggiarla"*).
  - **Dati sensibili, privacy, localizzazione e responsabilità (*liability*):** affidarsi a terzi implica perdita di controllo e costi di migrazione.

---

### B. Modelli di Servizio (SaaS, PaaS, IaaS), Pay-per-Use, Maturità SaaS e Serverless
La cloud si classifica lungo 3 assi (*caratteristiche, deployment, servizio*). Sul fronte dei **servizi**:
1. **SaaS (*Software as a Service*):** usi applicazioni già pronte del provider via web (Office 365, Teams, Dropbox, Google Docs, AutoCAD cloud). Il provider gestisce tutto, ma **dati e account restano sempre responsabilità dell'utente**.
2. **PaaS (*Platform as a Service*):** il provider fornisce la piattaforma di sviluppo/runtime (IDE, DB, Java/Python/.NET — es. AWS Elastic Beanstalk, Google App Engine, Azure PaaS); tu sviluppi e gestisci la tua app e i dati.
3. **IaaS (*Infrastructure as a Service*):** affitti macchine virtuali nude, storage e reti (es. **Amazon EC2**, **OpenStack**); gestisci tutto dal Sistema Operativo in su, mentre il provider gestisce hardware fisico e hypervisor.
- **Complessità del pay-per-use:** a differenza di acqua o luce (un solo contatore facile da verificare), nel cloud paghi configurazioni di RAM, core, banda, latenza, jitter → la verifica è complessa e può generare contenziosi (AGCOM/Corecom) con piccoli operatori (mentre i colossi come Amazon, ~60% del mercato, sono affidabili).
- **4 Livelli di Maturità / Scalabilità SaaS:**
  - *Level 1 (Ad-Hoc/Custom):* 1 app custom per ogni tenant (sforzo lineare, non scalabile).
  - *Level 2 (Configurable):* single-tenant ma configurabile via metadata (ancora lineare).
  - *Level 3 (Configurable Multi-Tenant):* isolamento multi-tenant tramite VM e soprattutto **container**.
  - *Level 4 (Scalable Multi-Tenant-Efficient):* elasticità automatica con **load balancing e orchestrazione** (Kubernetes).
  - *Nota energetica:* l'orchestrazione permette il **consolidamento server** (concentrare i carichi sul minimo numero di macchine per spegnere le altre e ridurre consumi e raffreddamento — da qui anche DC nei paesi nordici o sottomarini).
- **Modello Serverless (es. AWS Lambda):** non significa "senza server", ma che lo sviluppatore **non dimensiona né gestisce alcun server** (ci pensa il provider). L'app viene spenta quando inattiva e riavviata su richiesta in **~20 ms** grazie alle **micro-VM** (solo i servizi minimi → avvio lampo e bassa superficie d'attacco).
  - *Vincolo di latenza:* 20 ms sono irrilevanti per una telecamera di videosorveglianza periodica, ma **inaccettabili per la guida autonoma**!

---

### C. Modelli di Deployment e Middleware IaaS Open Source
- **4 Modelli di Deployment:**
  - **Pubblico:** aperto a tutti come un negozio, infrastruttura omogenea, economie di scala.
  - **Privato:** controllo totale end-to-end (in casa o gestito da terzi), infrastruttura anche eterogenea (es. OpenStack).
  - **Community:** cloud privata condivisa tra soggetti con interessi comuni per dividere i costi (es. IBM SoftLayer per agenzie federali USA).
  - **Ibrido:** combina privato/community e pubblico (es. ***cloud bursting*** per i picchi o multi-cloud su Azure+IBM in base al prezzo dinamico) — richiede uno sforzo progettuale superiore.
- **Piattaforme IaaS Open Source:** **OpenStack** (Rackspace + NASA 2010, **Apache v2.0**, Python, installazione *difficile*), **CloudStack** (Citrix 2011, Apache v2.0, Java/C, *media*), **Eucalyptus** (Rice/UCSB/HP, **GPL v3.0**, Java/C, *media*), **OpenNebula** (Apache v2.0, C++/C/Ruby/Java, *media*).
- **Pro e Contro dell'Open Source:** supporto community spesso migliore del commerciale; differenza tra licenze permissive (**Apache**: puoi commercializzare) vs copyleft (**GPL**: obbligo di rilasciare aperto); **tallone d'Achille:** chi scrive open source è *"allergico alla documentazione"*, spesso scarsa o mescolata tra versioni diverse.

---

### D. Sicurezza nel Cloud: Minacce, Snapshot, Zero Trust e Identità
1. **Minacce classiche:** perdita dati, downtime (es. Facebook 2019, centinaia di milioni di dollari persi in mezza giornata), phishing vs **spear phishing** (mirato al singolo), password cracking su potenza DC, botnet DoS.
2. **Minacce specifiche della virtualizzazione:**
   - Isolamento CPU non assoluto al 100%: **Spectre e Meltdown** (esecuzione speculativa per carpire password).
   - **Snapshot delle VM:** accumulo disordinato di immagini (costi) e rischio di **"far risorgere" malware** già rimossi ripristinando vecchi snapshot (*"come i virus della preistoria quando si sciolgono i ghiacci"*).
   - **CVE** note su hypervisor (KVM, VMware, Xen).
3. **Zero Trust & Identità centrale:** mancando il perimetro ("castello medievale"), la sicurezza ruota su **Shared Responsibility** (anche a livello legale per capire chi risarcisce), **Zero Trust** (proteggendo fino all'**impianto di raffreddamento** del DC!), classifiche **OWASP** (SQL injection 2017, Broken Access Control 2021), cifratura *at rest/in transit*, **Identity Provider** con 4 pilastri (*Amministrazione, Autenticazione utenti e servizi, Autorizzazione a token/'badge', Auditing*, es. **Keystone** ed **eduroam**), e conformità normativa regionale (**GDPR** Europa vs USA/Canada/Cina).

---

### E. Esempi Reali: Amazon EC2, Microsoft Azure ed Edge Computing
- **Amazon EC2 (IaaS):** VM elastiche (AMI, regioni, Availability Zone, auto-scaling, DB SQL e NoSQL come Cassandra).
  - **3 tipi di Storage:** **Instance Storage** (effimero, muore con la VM), **EBS Block Storage** (volumi persistenti montabili come dischi esterni, replicabili/snapshottabili), **S3 Object Storage** (file + metadati via API REST/HTTP, **non montabile su FS**, ottimo per backup/condivisione come Dropbox/Drive).
  - **Security Group (firewall virtuale per VM) — esempio web a 3 livelli:** Web Server (accesso pubblico solo **443/HTTPS**, porta `80` chiusa) → Application Server (solo dai Web Server) → Database (solo IP autorizzati + **22/SSH**).
- **Microsoft Azure:** nato con vocazione **PaaS** (poi esteso a tutto), data center proprietari Microsoft, supporto multi-linguaggio (.NET, Java, Python, PHP), BLOB e SQL Azure.
- **Edge Computing ("propaggini della cloud" vicino agli utenti):** nasce per ridurre la **latenza** e rispettare vincoli di **localizzazione dei dati** (a prezzo di risorse più limitate del DC centrale). Distingui bene i tre concetti:
  - **Fog Computing (FC):** infrastruttura decentralizzata ampia con nodi eterogenei (router, switch, gateway IoT, set-top box) tra utenti e cloud.
  - **MEC (*Mobile/Multi-access Edge Computing*):** calcolo portato al margine della rete radio, co-locato con la stazione radio base. *Regola del prof:* **l'Edge è ricompreso nel Fog, ma non tutto il Fog è Edge!**
  - **Cloudlet:** "data center in a box" locale su WLAN a bassissima latenza.
  - *Frontiera di ricerca citata:* orchestrazione di servizi nell'Edge combinando **Kubernetes + Reinforcement Learning** (veicoli autonomi, IoT, industria).

---

## 2. Numeri, sigle e regole da non dimenticare
- **Servizi:** `SaaS` (app web), `PaaS` (dev platform), `IaaS` (VM/rete/storage).
- **Serverless:** micro-VM, avvio **~20 ms** (ok videosorveglianza, no guida autonoma).
- **Deployment:** Pubblico · Privato · Community · Ibrido (*cloud bursting*).
- **Storage AWS:** `Instance` (effimero) · `EBS` (block persistente) · `S3` (object REST).
- **Security Group 3 livelli:** Web `:443` → App (solo da Web) → DB (IP autorizzati + `:22`).
- **Gerarchia Edge:** **Edge (MEC) $\subset$ Fog** (non viceversa) + **Cloudlet**.

---

## 3. Possibili domande del professore & collegamenti
- ***"Perché un'azienda potrebbe decidere che il Cloud NON le conviene?"*** → App monolitiche/single-thread non elastiche, carico costante con competenze ICT interne (auto comprata vs noleggiata), vincoli su privacy/dati sensibili/liability.
- ***"Che differenza passa tra Block Storage (EBS) e Object Storage (S3)?"*** → EBS è montabile come un disco nel file system per elaborazione/DB; S3 archivia file+metadati via HTTP/REST (non montabile), ideale per backup e distribuzione.
- **Collegamenti col resto del corso:**
  - Tutti i concetti di Amazon EC2 (AMI, EBS, S3, Security Group, Auto-scaling) hanno il loro esatto gemello open source in **OpenStack** (`13_OpenStack_Core.md` e `14_OpenStack_Telemetria_e_Heat...`).
  - Il modello **Serverless** si modella matematicamente nella Teoria delle Code come **$M/M/\infty$** (`16_NascitaMorte_Poisson_MM1_e_MultiServente.md`).
