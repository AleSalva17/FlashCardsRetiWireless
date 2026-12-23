# Ripasso Cap. 9 — Cloud Computing, Modelli, Sicurezza, AWS/Azure ed Edge

> **Sezione**: Cap. 9 · Ripasso Orale · **Riferimento**: Riassunto Cap. 9
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Caratteristiche, Pro/Contro, Modelli (SaaS/PaaS/IaaS), Serverless & Deployment

**Parole chiave:** `Multi-Tenancy` · `Pay-per-Use` · `Scalabilità Sub-Lineare` · `Quando NON Conviene (Single-Thread / Uso Costante)` · `SaaS / PaaS / IaaS` · `4 Livelli Maturità SaaS` · `Serverless & Micro-VM (~20 ms)` · `Pubblico / Privato / Community / Ibrido (Bursting)` · `OpenStack / CloudStack / Eucalyptus / OpenNebula`

**Traccia per ripetere il discorso:**
- **Fondamenti:** grandi Data Center, **multi-tenancy**, pay-per-use; conviene per scalabilità sub-lineare, disaster recovery, sicurezza fisica; **non conviene** per app single-thread/monolitiche o carico costante (analogia auto comprata vs noleggiata).
- **Servizi:** **SaaS** (Office 365, Teams), **PaaS** (App Engine, Azure), **IaaS** (EC2, OpenStack). Evoluzione SaaS da Level 1 (Ad-Hoc) a Level 4 (Scalable Multi-Tenant con Kubernetes) + consolidamento energetico.
- **Serverless (AWS Lambda):** micro-VM attivate in ~20 ms (ottimo per carichi intermittenti, **troppo lento per guida autonoma**).
- **Deployment & Open Source:** Pubblico, Privato, Community (agenzie federali USA), Ibrido (*cloud bursting*); licenze **Apache 2.0** vs **GPL v3.0**; tallone d'Achille open source: documentazione frammentata.

> **Spunto d'esame:** Usa gli esempi del professore: auto comprata vs noleggiata, 20 ms per videosorveglianza vs guida autonoma!

## 2. Sicurezza Cloud, AWS EC2 (Storage & Security Group), Azure & Edge Computing

**Parole chiave:** `Spectre / Meltdown` · `Snapshot ('Virus Preistorici')` · `Shared Responsibility` · `Zero Trust + IdP (eduroam)` · `GDPR` · `EC2 Instance / EBS / S3` · `3 Security Group (443 / App / 22)` · `Fog vs MEC (Edge ⊂ Fog) vs Cloudlet`

**Traccia per ripetere il discorso:**
- **Sicurezza:** minacce classiche + **Spectre/Meltdown** + **Snapshot VM** (costi e 'resurrezione' di vecchi malware) + **Zero Trust** (proteggere anche il raffreddamento!) + **IdP/token** (es. eduroam) + conformità GDPR.
- **AWS EC2 & Azure:** Storage **Instance** (effimero), **EBS** (block persistente montabile), **S3** (object REST, non montabile); **Security Group** web a 3 livelli (Web :443, App solo da Web, DB solo IP autorizzati + SSH :22); **Azure** nato PaaS.
- **Edge Computing:** avvicina il calcolo agli utenti per bassa latenza/data locality → **Fog** (nodi eterogenei), **MEC** (su stazione radio base: **Edge ⊂ Fog, non viceversa**), **Cloudlet** ('DC in a box' su WLAN); orchestrazione Edge con Kubernetes + Reinforcement Learning.

> **Spunto d'esame:** Ricorda sempre la relazione insiemistica del prof: **l'Edge è dentro il Fog, ma non tutto il Fog è Edge**.
