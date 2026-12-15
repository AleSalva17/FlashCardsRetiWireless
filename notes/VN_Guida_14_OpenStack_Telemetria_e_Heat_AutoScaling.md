# 14 — OpenStack Telemetria (Ceilometer, Gnocchi, Aodh) e Orchestrazione Heat (Auto-Scaling)

> **In una frase — Che problema risolvono questi servizi?**  
> Permettono a una cloud OpenStack di **monitorare in automatico lo stato delle risorse** (**Ceilometer → Gnocchi → Aodh**) e di **creare, configurare e scalare automaticamente intere infrastrutture virtuali via codice YAML** (**Heat / HOT**), reagendo ai picchi di carico senza alcun intervento manuale.

---

## 1. Il filo logico del discorso — Parte I: La Catena di Telemetria

Per far scalare una cloud in automatico servono prima gli "occhi" (raccolta dati), la "memoria veloce" (database) e il "campanello d'allarme" (soglie). In OpenStack sono **3 servizi in catena**:

### 1. Ceilometer (raccolta delle statistiche)
Colleziona periodicamente (*polling*) dati di utilizzo su CPU, RAM, disco e rete tramite **3 agenti** (ignora il vecchio *Collector* ormai deprecato):
- **Compute Agent:** gira su ogni **nodo Compute** e raccoglie i consumi delle VM in esecuzione lì sopra.
- **Central Agent:** gira sul **Controller** e monitora le risorse non legate ai nodi Compute.
- **Notification Agent:** invia tutti i campioni in modo affidabile e disaccoppiato tramite **AMQP (`RabbitMQ`)**.

### 2. Gnocchi (database delle serie temporali)
I dati raccolti da Ceilometer finiscono in **Gnocchi**, un database specializzato per serie temporali.
- **La sua caratteristica tecnica chiave:** invece di salvare solo miliardi di dati grezzi e fare i conti al momento della lettura, **Gnocchi pre-aggrega i dati PRIMA di memorizzarli**. In questo modo, quando Aodh o l'operatore interroga le statistiche, la risposta è **istantanea**.

### 3. Aodh (*Monitoring as a Service* — gli Allarmi)
Prende le metriche aggregate da Gnocchi e le confronta con delle **soglie di attivazione** per scatenare azioni automatiche (il nome richiama una divinità associata a fulmini e saette).
- **Componenti interne:** **API server** (+ DB metadati), **Alarm Evaluator** (controlla se la soglia è superata), **Notification Listener** e **Alarm Notifier** (invia fisicamente l'allarme).
- **I 3 stati possibili di un allarme:**
  - **`ok`**: tutto rientra nella soglia.
  - **`alarm`**: soglia superata → parte l'azione configurata.
  - **`insufficient data`**: non ci sono ancora abbastanza campioni per decidere. *Attenzione all'esame:* è normale solo nei primi minuti all'avvio; **se persiste a lungo indica un guasto o una desincronizzazione** tra il polling di Ceilometer, il salvataggio in Gnocchi e la valutazione di Aodh!
- **Parametri per definire un allarme:** metrica (es. `cpu_util`), soglia (es. `70%`), operatore (`gt` / `lt`), metodo di aggregazione (`mean`, picco, dev. std), granularità (es. `600 s` = 10 min), numero di periodi di valutazione (es. `3`) e finestra temporale (quasi sempre **sliding window**, es. ultimi 300 s, preferita ad *all time*).

---

## 2. Il filo logico del discorso — Parte II: Orchestrazione con Heat e Template HOT

### A. Perché serve l'orchestrazione e cos'è uno Stack
Gestire applicazioni distribuite *data-intensive* creando a mano decine di VM, subnet, router e security group è lentissimo e fonte continua di errori. Con l'orchestrazione (**Heat** in OpenStack, simile a **Terraform** per VM o **Kubernetes** per container), tutto viene descritto in uno script YAML riproducibile.
- **Stack:** è l'**aggregato completo di tutte le risorse** create insieme per un tenant (VM, reti, subnet, router, interfacce, security group).

### B. Struttura di un template HOT (*Heat Orchestration Template*)
Un template HOT è un file YAML con:
- **Solo 2 sezioni obbligatorie:** **`heat_template_version`** (data della release per interpretare correttamente la sintassi) e **`resources`** (elenco delle risorse da creare, es. `OS::Nova::Server`).
- **Sezioni opzionali ma fondamentali per un buon progetto** (superando l'approccio "ingenuo" con valori hardcoded):
  - `description` e `parameter_groups`.
  - **`parameters`**: rende il template riutilizzabile; supporta valori **`default`**, attributo **`hidden: true`** (nasconde segreti come `database_password` quando si interroga lo stack!), e **`constraints`** (limita i valori consentiti, es. solo determinati flavor per un tenant).
  - **`outputs`**: restituisce valori generati a runtime (es. l'IP DHCP assegnato alla VM tramite `get_attr`).
  - `conditions` + funzioni intrinseche (`get_param`, `get_resource`, `get_attr`, `str_replace`).

---

### C. L'Esempio Pratico Completo di Auto-Scaling (3 File + Doppia Soglia!)
Per realizzare l'auto-scaling elastico delle VM in OpenStack Heat si separano configurazione, singola macchina e logica di scaling in **3 file YAML**:

1. **`env.yaml` (file dei parametri di ambiente):** permette di cambiare il comportamento dell'esperimento senza toccare il codice degli altri due file. Specifica: immagine (`CirrOS`), flavor (`m1.nano`), DNS (`8.8.8.8`), chiave SSH (`mykey`), `external_network_id` (rete provider), **`granularity = 300 s`** (5 minuti), **`cooldown = 180 s`** (3 minuti), **`threshold_high = 60%`**, **`threshold_low = 15%`**.
2. **`basic-server-template.yaml` (*nested stack*):** descrive come costruire una **singola istanza VM** (`OS::Nova::Server`) collegata alla sua porta di rete (`OS::Neutron::Port`) usando `get_param` e `get_resource`.
3. **`autoscaling-template.yaml` (template principale):** costruisce l'intero ecosistema:
   - **Rete completa:** `OS::Neutron::Net` (`fixed_network`), `OS::Neutron::Subnet` (`10.0.20.0/24`), `OS::Neutron::Router` + `RouterInterface`, `OS::Neutron::SecurityGroup` (apre **ICMP** per `ping` e **TCP porta 22** per SSH).
   - **`OS::Heat::AutoScalingGroup`:** imposta **`min_size: 1`** e **`max_size: 3`** (tetto massimo deciso dal provider), richiama `basic-server-template.yaml` come *nested stack*, e inserisce un campo **`metadata` con lo `stack_id`** per filtrare le query di Aodh **solo sulle VM di questo stack**.
   - **2 `OS::Heat::ScalingPolicy`:** `adjustment_type: change_in_capacity`, con passo **`+1`** (scale-up, aggiunge 1 VM alla volta) e **`-1`** (scale-down, toglie 1 VM alla volta) + `cooldown`.
   - **2 Allarmi `OS::Aodh::GnocchiAggregationByResourcesAlarm`:** `cpu_alarm_high` (`cpu_util`, `mean`, `gt 60%`, 1 periodo da 300 s → invoca via `str_replace` la policy scale-up) e `cpu_alarm_low` (`lt 15%` → invoca la policy scale-down).

- **Perché si usano DUE soglie diverse (`60%` e `15%`) invece di una sola? (Domanda chiave!):**
  Se usassi una sola soglia (es. 60%), appena la CPU sale al 61% verrebbe creata una nuova VM, la CPU media scenderebbe subito al 55% e la VM verrebbe immediatamente distrutta, ri-salendo al 61% in un **ciclo oscillante continuo (*flapping*)**. Le due soglie (isteresi) + il **cooldown** mantengono il sistema stabile nella fascia operativa **`[15%, 60%]`**.

- **Sequenza della dimostrazione pratica in aula:**
  1. `source admin-openrc` → `openstack stack create` (con `autoscaling-template.yaml` + `env.yaml`), monitoraggio con `openstack stack list`, `openstack stack event list`, `openstack alarm list`.
  2. Stress test dentro CirrOS lanciando **`yes > /dev/null`** → `top` mostra CPU al **96%** → ogni 5 min (*granularity*) nascono la 2ª e la 3ª VM (`max_size: 3`), verificato con `openstack metric ... show`.
  3. `kill` del processo → CPU sotto il **15%** → dopo il **cooldown (180 s)** le VM vengono rimosse una alla volta tornando a 1.

---

## 3. Numeri, sigle e regole da non dimenticare
- **Catena Telemetria:** **Ceilometer** (Compute + Central + Notification Agent → RabbitMQ) → **Gnocchi** (pre-aggregazione) → **Aodh** (`ok` / `alarm` / `insufficient data`).
- **Template HOT:** obbligatorie solo **`heat_template_version`** e **`resources`**; funzioni `get_param`, `get_resource`, `get_attr`, `str_replace`; sicurezza `hidden: true` + `constraints`.
- **Auto-Scaling Lab:** 3 file (`env.yaml`, `basic-server-template.yaml`, `autoscaling-template.yaml`) · `min=1, max=3` · **`granularity = 300 s`** · **`cooldown = 180 s`** · **Doppia soglia `60%` / `15%`** · stress test `yes > /dev/null` (96% CPU).

---

## 4. Possibili domande del professore & collegamenti
- ***"Perché Gnocchi è molto più veloce di un normale DB di serie temporali?"*** → Perché **pre-aggrega** i dati prima di scriverli su disco anziché calcolare le medie al momento della query.
- ***"Se vedi un allarme Aodh bloccato su `insufficient data`, cosa significa?"*** → Che c'è una desincronizzazione o un servizio fermo nella catena Ceilometer → RabbitMQ → Gnocchi → Aodh.
- **Collegamenti col resto del corso:** questo meccanismo di auto-scaling con **doppia soglia / cooldown** sulle VM è il parallelo diretto dell'**Horizontal Pod Autoscaler (HPA) + Metric Server + Cooldown** sui container in **Kubernetes** (`17_Kubernetes.md`)!
