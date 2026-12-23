# Ripasso Cap. 10B — OpenStack Telemetria (Ceilometer/Gnocchi/Aodh) & Heat Auto-Scaling

> **Sezione**: Cap. 10B · Ripasso Orale · **Riferimento**: Riassunto Cap. 10 (Seconda Parte)
> **Come usarla**: leggi prima le **Parole Chiave** per attivare la memoria, poi ripeti il discorso ad alta voce seguendo la **Traccia**, controllando i numeri e gli spunti d'esame.

---

## 1. Telemetria: Ceilometer → Gnocchi → Aodh

**Parole chiave:** `Compute / Central / Notification Agent` · `AMQP RabbitMQ` · `Gnocchi (Pre-Aggregazione)` · `Aodh (Evaluator / Listener / Notifier)` · `Stati: ok / alarm / insufficient data` · `Sliding Window`

**Traccia per ripetere il discorso:**
- **Ceilometer:** cattura metriche via **Compute Agent** (Compute), **Central Agent** (Controller) e **Notification Agent** (invio su RabbitMQ; vecchio Collector deprecato).
- **Gnocchi:** DB serie temporali che **pre-aggrega i dati prima di salvarli** → query velocissime.
- **Aodh:** confronta metriche con soglie (su *sliding window*) tramite **Alarm Evaluator** e notifica via **Alarm Notifier**. Stati: `ok`, `alarm`, **`insufficient data`** (se persiste → guasto/desincronizzazione!).

> **Spunto d'esame:** Spiega subito *perché* Gnocchi è veloce (pre-aggregazione) e *cosa rivela* un `insufficient data` persistente.

## 2. Orchestrazione Heat, Template HOT & Auto-Scaling a Doppia Soglia

**Parole chiave:** `Stack` · `HOT (YAML)` · `Obbligatorie: version + resources` · `hidden: true / constraints / outputs` · `env.yaml + basic-server + autoscaling` · `AutoScalingGroup (min 1, max 3, metadata stack_id)` · `ScalingPolicy (+1 / -1)` · `Doppia Soglia 60% / 15% + Cooldown 180 s + Granularity 300 s`

**Traccia per ripetere il discorso:**
- **Heat & HOT:** orchestra uno **Stack** via YAML; obbligatorie solo `heat_template_version` e `resources`; `parameters` customizzabili (`default`, **`hidden: true`** per password, `constraints`) + `outputs` (`get_attr`).
- **3 File dell'Auto-Scaling:** `env.yaml` (parametri), `basic-server-template.yaml` (*nested stack* singola VM+porta), `autoscaling-template.yaml` (rete, subnet `10.0.20.0/24`, router, SG ICMP+SSH:22, `AutoScalingGroup` 1–3 VM con `metadata` `stack_id`, 2 `ScalingPolicy` `+1/-1`, 2 allarmi Aodh `gt 60` / `lt 15`).
- **Doppia soglia (60% e 15%):** evita il **comportamento oscillante** (*flapping*) di una soglia unica, stabilizzando la CPU tra 15% e 60% (testato con `yes > /dev/null` → CPU 96% → scale-up fino a 3 VM → `kill` → scale-down dopo cooldown 180 s).

> **Spunto d'esame:** Se ti chiedono l'auto-scaling Heat, centra la risposta sui **3 file**, sul **nested stack** e sul **perché delle 2 soglie (60% vs 15%)**.
