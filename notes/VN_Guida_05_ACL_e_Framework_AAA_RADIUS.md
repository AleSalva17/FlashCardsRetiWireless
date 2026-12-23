# 05 — Access Control Lists (ACL) e Framework AAA / RADIUS

> **In una frase — Che problema risolvono questi argomenti?**  
> Spiegano **come controllare concretamente chi può entrare nella rete e quale traffico può passare** sui dispositivi di rete (router e switch), combinando il filtraggio pacchetto per pacchetto (**ACL**) con il controllo centralizzato degli utenti (**AAA / RADIUS**).

---

## 1. Il filo logico del discorso — Parte I: Access Control Lists (ACL)

### A. Che cos'è una ACL e quali tipologie esistono
Una **ACL (*Access Control List*)** è una lista ordinata di regole (`permit` oppure `deny`) configurata su un router/switch per **filtrare pacchetti** (sicurezza) o **classificare flussi** (es. per selezionare il traffico da sottoporre a NAT o QoS).

Le tipologie principali (con la numerazione vista nel corso / Huawei) sono:
- **Basic ACL (`2000–2999`):** filtra **solo sull'indirizzo IP sorgente** (e su eventuali fasce orarie). Semplice e leggera.
- **Advanced ACL (`3000–3999`):** filtraggio completo su **IP sorgente, IP destinazione, protocollo (TCP/UDP/ICMP) e porte L4**.
- **Layer 2 ACL (`4000–4999`):** filtra su campi di Livello 2 come **indirizzi MAC** ed **EtherType**.

---

### B. Come funziona il Matching: First-Match, `step = 5`, `config` vs `auto` e Wildcard
Quando un pacchetto attraversa un'interfaccia su cui è applicata una ACL (in ingresso `inbound` o in uscita `outbound`), il dispositivo applica regole molto precise:
1. **Meccanismo *First-Match*:** le regole vengono controllate **una alla volta in ordine**; appena una regola fa match, la sua azione (`permit` o `deny`) viene eseguita **immediatamente** e tutte le regole successive vengono ignorate.
2. **Numerazione automatica `step = 5`:** per default le regole sono numerate `5, 10, 15, 20...`. Questo non è casuale: lascia **spazi vuoti intermedi** così l'amministratore può inserire in futuro una regola più restrittiva (es. regola `7`) *prima* di una regola più generica (`10`) senza dover cancellare e riscrivere tutta la lista.
3. **Ordine di valutazione `config` vs `auto`:**
   - **`config` (default):** le regole sono valutate rigorosamente nell'ordine crescente dei loro numeri ID (`5`, poi `10`, ecc.).
   - **`auto`:** il dispositivo riordina automaticamente le regole in base alla **specificità** (*depth-first*), mettendo sempre **prima le regole più specifiche** e in fondo quelle più generiche.
4. **Le 3 Wildcard Mask speciali da ricordare a memoria:**
   - **`0.0.0.0`** → confronta tutti i 32 bit → identifica un **singolo host esatto**.
   - **`255.255.255.255`** → ignora tutti i 32 bit → fa match con **qualsiasi indirizzo (`any`)**.
   - **`0.0.0.1`** → confronta i primi 31 bit e ignora solo l'ultimo bit (e combinazioni non contigue come `0.0.0.254` permettono di selezionare tutti gli **IP pari o tutti gli IP dispari** di una sottorete!).
5. **Comando di verifica:** **`display acl all`** mostra tutte le ACL configurate, le regole e quanti pacchetti hanno fatto match.

---

## 2. Il filo logico del discorso — Parte II: Framework AAA e RADIUS

### A. Perché nasce AAA e cosa significano le 3 "A"
Quando una rete cresce, gestire gli utenti con password locali diverse su ogni singolo apparato diventa impossibile e insicuro. Il framework **AAA** centralizza e struttura il controllo degli accessi in tre pilastri distinti:
1. **Authentication (*Chi sei?*):** verifica l'identità dell'utente (spesso nella forma `utente@dominio`, dove il dominio seleziona gli schemi AAA da applicare). Può operare in modalità **`none`** (nessun controllo), **`local`** (database interno del dispositivo) o **`remote`** (server AAA centrale).
2. **Authorization (*Cosa puoi fare?*):** dopo l'autenticazione, stabilisce i privilegi e le risorse consentite all'utente (es. livello di privilegio `0–15`, quali comandi può eseguire, quale VLAN o ACL assegnargli). Anche questa può essere `none`, `local` o `remote`.
3. **Accounting (*Cosa hai fatto?*):** registra l'inizio, la durata, i comandi eseguiti e il volume di traffico della sessione per **auditing, sicurezza e fatturazione**.
   - **Regola fondamentale da dire all'esame:** l'Accounting funziona **ESCLUSIVAMENTE in modalità remota (`remote`)** su un server AAA dedicato (non esiste Accounting locale sul router!).

---

### B. Architettura AAA, protocollo RADIUS e verifica
L'architettura si basa su tre attori: **Utente** ↔ **NAS (*Network Access Server*, es. router/switch/AP di bordo)** ↔ **AAA Server** (centrale).
- **RADIUS:** è il protocollo client-server più diffuso tra NAS e AAA Server. La sua caratteristica architetturale da ricordare è che **unifica Authentication e Authorization** nello stesso scambio di messaggi (quando il server accetta l'autenticazione restituisce subito anche gli attributi di autorizzazione), separando invece l'Accounting. *(Nota comparativa dalle lezioni: HWTACACS/TACACS+ separa invece completamente tutte e tre le fasi ed è più usato per l'amministrazione dei dispositivi).*
- **Comando di verifica:** **`display aaa offline-record`** consente di ispezionare i record delle sessioni degli utenti disconnessi/offline (molto utile per capire *perché* un utente è stato buttato fuori).

---

## 3. Numeri, sigle e comandi da non dimenticare
- **ACL:** Basic (`2000–2999`), Advanced (`3000–3999`), L2 (`4000–4999`) · **First-Match** · **`step = 5`** · ordine **`config` vs `auto`**.
- **Wildcard notevoli:** `0.0.0.0` (1 host), `255.255.255.255` (any), `0.0.0.1` (ignora ultimo bit).
- **AAA:** Authentication (`none/local/remote`), Authorization (`none/local/remote`), **Accounting (`SOLO remote`)** · **RADIUS** combina Auth + Authz.
- **Comandi CLI:** `display acl all` · `display aaa offline-record`.

---

## 4. Possibili domande del professore & collegamenti
- ***"Perché in una ACL l'ordine delle regole è critico? E cosa cambia tra `config` e `auto`?"*** → Perché vige il *first-match*: se metti un `deny any` in cima, nessuna regola sotto verrà mai valutata (in `config` conta l'ID numerico, in `auto` il router porta automaticamente in alto le regole più specifiche).
- ***"Qual è il vincolo operativo della fase di Accounting in AAA?"*** → Richiede obbligatoriamente un **server remoto** (es. RADIUS); non si fa Accounting locale.
- **Collegamenti col resto del corso:**
  - Il concetto di filtraggio ACL evolve nel Cloud nei **Security Group di Amazon EC2 e OpenStack** (`12_Cloud_Computing...`, `13_OpenStack_Core.md`) e nelle **NetworkPolicy di Calico in Kubernetes** (`17_Kubernetes.md`).
  - L'approccio centralizzato AAA è l'antenato di rete di **Keystone** in OpenStack (autenticazione, autorizzazione RBAC e auditing).
