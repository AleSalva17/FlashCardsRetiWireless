# 01 — NAT, IPv4/IPv6, Subnetting, VLSM, CIDR e Wildcard

> **In una frase — Che problema risolvono questi argomenti?**  
> Spiegano come **indirizzare e segmentare in modo ordinato e scalabile una rete IP** evitando lo spreco di indirizzi IPv4 pubblici (con il **NAT** e il **Subnetting/VLSM**) e preparando il terreno al passaggio verso **IPv6**.

---

## 1. Il filo logico del discorso (da ripetere all'orale)

### A. Perché nasce il NAT e le sue 5 modalità
Parti sempre dal problema storico: gli indirizzi **IPv4** sono lunghi **32 bit** (~4,3 miliardi in tutto), troppo pochi per tutti i dispositivi collegati a Internet. Per tamponare l'esaurimento sono stati riservati dei **blocchi di indirizzi privati** (usabili liberamente dentro case e aziende, ma **non instradabili** su Internet pubblico).  
Il **NAT (Network Address Translation)** gira sul router di confine tra rete privata e rete pubblica e traduce gli indirizzi IP nei pacchetti in transito, mascherando anche la topologia interna della LAN.

Esistono **5 modalità principali**, che conviene elencare in ordine crescente di efficienza:
1. **NAT Statico (`1:1` fisso):** associa in modo permanente un preciso IP privato a un preciso IP pubblico. Consente comunicazioni bidirezionali trasparenti, ma **non risparmia indirizzi IPv4** perché ogni host privato blocca un IP pubblico anche quando è spento.
2. **NAT Dinamico (con pool):** il router ha un *pool* di IP pubblici e ne presta uno temporaneamente a un host privato quando apre una sessione verso Internet; allo scadere del timeout l'IP torna libero. È comunque una mappatura **`1:1` per sessione attiva**: se il pool si esaurisce, i nuovi host restano bloccati.
3. **NAPT / PAT (*Network Address and Port Translation*):** è la vera svolta. Il router traduce **sia l'indirizzo IP sia la porta di Livello 4 (TCP/UDP, 16 bit)**, realizzando un multiplexing **`N:1`** in cui migliaia di host privati condividono **un unico IP pubblico**.
   - *Come funziona andata e ritorno:* all'andata il router sostituisce `(IP privato, porta interna)` con `(IP pubblico, porta esterna univoca)` e salva la riga nella **tabella NAPT**; al ritorno della risposta usa la porta esterna per ritrovare in tabella l'host privato esatto a cui consegnare il pacchetto.
4. **Easy IP:** è un caso particolare di NAPT pensato per piccole reti/router domestici: non si configura alcun pool di indirizzi pubblici, ma si usa direttamente l'**IP pubblico assegnato dinamicamente all'interfaccia WAN** del router (es. dall'ISP).
5. **NAT Server (*Port Forwarding*):** serve nel verso opposto, cioè quando hai un **server interno** (es. un web server privato su porta `80`/`443`) che deve essere raggiungibile dall'esterno. Si mappa staticamente `(IP pubblico, porta esterna) -> (IP privato del server, porta interna)`, esponendo solo quel servizio senza aprire il resto della LAN.

---

### B. Indirizzi IPv4 speciali e il confronto con IPv6 (e Anycast)
Prima di passare al subnetting, ricorda i tre indirizzi **IPv4 speciali** fondamentali:
- **`0.0.0.0/0`**: indica la **default route** (qualsiasi rete non elencata esplicitamente in tabella di routing) oppure un host che non ha ancora un IP configurato.
- **`127.0.0.0/8`** (tipicamente `127.0.0.1`): indirizzo di **loopback**, usato per testare lo stack TCP/IP interno della macchina senza far uscire traffico sulla scheda di rete fisica.
- **`169.254.0.0/16`** (APIPA / Link-Local): assegnato automaticamente dal sistema operativo quando il client cerca un server **DHCP** ma non riceve risposta.

Il superamento definitivo del NAT e della scarsità di indirizzi è **IPv6**:
- Passa da **32 bit** a **128 bit** (spazio praticamente inesauribile).
- **Elimina il broadcast** (sostituito dal multicast, molto più pulito ed efficiente).
- Introduce nativamente l'indirizzamento **Anycast**: uno stesso indirizzo IPv6 viene assegnato a più nodi/interfacce geograficamente distribuiti, e i protocolli di routing consegnano automaticamente il pacchetto al nodo **topologicamente più vicino** (ottimo per DNS e CDN).

---

### C. Dalla "Rete Piatta" a Subnetting, VLSM, CIDR e Wildcard Mask
Immagina di mettere tutti gli host di un'azienda in un'unica grande rete senza suddivisioni: ottieni una **rete piatta (*flat network*)**.  
- **Perché è un problema:** forma un unico enorme **dominio di broadcast** (ogni richiesta ARP o broadcast raggiunge tutti i PC sprecando banda e CPU), non isola i reparti (scarsa sicurezza) e scala malissimo.

La soluzione a Livello 3 è il **Subnetting**, cioè "prendere in prestito" bit dalla parte Host per creare sottoreti più piccole:
- **Network ID:** si calcola con l'**AND bit-a-bit** tra indirizzo IP e Subnet Mask (tutti `0` nella parte host).
- **Broadcast di sottorete:** tutti `1` nella parte host.
- **Host utilizzabili:** $2^h - 2$, dove $h = 32 - /n$ sono i bit di host (si escludono Network ID e Broadcast).

Per non sprecare indirizzi si superano le vecchie classi fisse (A, B, C) con tre strumenti chiave:
- **CIDR (*Classless Inter-Domain Routing*):** sostituisce le classi fisse con la notazione flessibile a prefisso **`/n`** (permettendo sia di dividere reti sia di aggregarle).
- **VLSM (*Variable Length Subnet Mask*):** permette di assegnare **maschere di lunghezza diversa** a sottoreti diverse all'interno della stessa rete aziendale (es. `/26` per un ufficio da 50 PC e `/30` per un link punto-punto tra due router con soli 2 IP utili), azzerando gli sprechi.
- **Wildcard Mask:** è la maschera "inversa" usata in **ACL e OSPF**: il bit **`0`** significa *"confronta esattamente questo bit"*, il bit **`1`** significa *"ignora questo bit (*don't care*)"*. A differenza della Subnet Mask (che ha sempre bit `1` contigui seguiti da `0`), la Wildcard può avere anche bit `0` e `1` **non contigui** (es. per filtrare solo IP pari o dispari).

---

## 2. Numeri, sigle e regole da non dimenticare
- **IPv4 = 32 bit** | **IPv6 = 128 bit** (no broadcast, sì **Anycast**).
- **5 NAT:** Statico (`1:1`), Dinamico (pool `1:1`), **NAPT/PAT** (`N:1` con porte 16 bit), **Easy IP** (IP interfaccia WAN), **NAT Server** (esposizione server interno).
- **IPv4 speciali:** `0.0.0.0/0` (default), `127.0.0.0/8` (loopback), `169.254.0.0/16` (DHCP fallito).
- **Formula host:** $2^h - 2$.
- **Wildcard:** `0` = match esatto, `1` = ignora.

---

## 3. Possibili domande del professore & collegamenti
- ***"Qual è l'unica forma di NAT che risparmia davvero indirizzi IPv4 pubblici?"*** → **NAPT/PAT** (e la sua variante **Easy IP**), perché usa il multiplexing delle porte L4 (`N:1`).
- ***"Che differenza c'è tra Subnet Mask e Wildcard Mask?"*** → Oltre all'inversione di significato tra `0` e `1`, la Subnet Mask identifica confini di rete (bit `1` contigui), mentre la Wildcard filtra pattern arbitrari (anche non contigui, usati nelle ACL del Cap. 2).
- **Collegamenti col resto del corso:**
  - Il limite della **rete piatta** torna a Livello 2 con le **VLAN** (`06_VLAN_e_InterVLAN.md`).
  - L'idea del NAT torna trasformata nel Cloud con i **Floating IP di OpenStack Neutron** (`13_OpenStack_Core.md`), mentre **Kubernetes** (`17_Kubernetes.md`) impone al contrario una regola ferrea **No-NAT** tra Pod!
