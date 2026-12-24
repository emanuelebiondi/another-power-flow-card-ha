# Another Power Flow Card (HACS)

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?logo=homeassistantcommunitystore)](https://hacs.xyz/)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5.svg?logo=homeassistant)](https://www.home-assistant.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Custom Lovelace card per Home Assistant costruita in **TypeScript + Lit + Rollup**, progettata per offrire la massima leggibilità da lontano con riquadri arrotondati, percorsi ortogonali illuminati, barra proporzionale del mix fonti su **CASA**, pillole di stato su **RETE** e **BATTERIA**, fino a **2 carichi extra** configurabili e un editor visuale completo.

<p align="center">
  <img src="docs/preview-overview.png" alt="Another Power Flow Card — Anteprima Scuro, Chiaro e Carichi Extra" width="100%" />
</p>

---

## Caratteristiche

- **Alta leggibilità da lontano**: valori grandi (`24–25 px`) con allineamento tabulare, icone Material Design e card arrotondate.
- **7 flussi ortogonali dinamici + 2 carichi extra**:
  - `SOLARE → CASA`, `SOLARE → BATTERIA`, `SOLARE → RETE`, `RETE → CASA`, `RETE → BATTERIA`, `BATTERIA → CASA`, `CASA → PERDITE`.
  - Le tracce attive si illuminano e animano pillole `6×18` / `18×6` a **60 fps** con velocità proporzionale ai Watt.
- **Barra Mix Fonti su CASA**: visualizza a colpo d'occhio quanta parte del consumo domestico arriva da Solare, Batteria e Rete.
- **Fino a 2 carichi extra (`individual`)**: aggiungi riquadri dedicati (es. Auto EV / Wallbox, Pompa di Calore, Clima, Boiler) con titolo, icona `mdi:*`, colore personalizzato, `%` su Casa o entità secondaria e sottrazione opzionale dal totale Casa.
- **Temi Scuro e Chiaro automatici**: segue il tema di Home Assistant (`theme: auto`) oppure forza le palette dedicate Scuro (`#1C1C1C` / `#242424`) e Chiaro (`#FFFFFF` / `#F8FAFC`), con override colori opzionali.
- **Completamente personalizzabile da UI**: editor visuale a 6 sezioni espandibili con selettori nativi Home Assistant (`entity`, `icon`, `color_rgb`).
- **Interattiva**: cliccando qualsiasi card (e separatamente `% SOC` o `W` su Batteria) si apre la finestra `more-info` di Home Assistant.

### Galleria

| Tema Scuro (5 nodi) | Tema Chiaro (5 nodi) | Con 2 Carichi Extra (EV + Pompa di Calore) |
| :---: | :---: | :---: |
| <img src="docs/preview-dark.png" alt="Tema Scuro 5 nodi" width="280" /> | <img src="docs/preview-light.png" alt="Tema Chiaro 5 nodi" width="280" /> | <img src="docs/preview-extra-loads.png" alt="Tema Scuro con 2 Carichi Extra" width="280" /> |

---

## Installazione

### Metodo 1 — HACS (Consigliato)

1. In Home Assistant apri **HACS**.
2. Apri il menu in alto a destra (**⋮**) → **Repository personalizzati** (*Custom repositories*).
3. Inserisci l'URL del repository:
   ```text
   https://github.com/emanuelebiondi/another-power-flow-card-ha
   ```
   e seleziona la categoria **Dashboard** (o **Lovelace**).
4. Cerca **Another Power Flow Card**, clicca **Scarica** e ricarica il browser.

### Metodo 2 — Manuale

1. Scarica [dist/another-power-flow-card-ha.js](dist/another-power-flow-card-ha.js) (o dall'ultima GitHub Release).
2. Copialo in `/config/www/another-power-flow-card-ha.js`.
3. Aggiungi la risorsa in **Impostazioni → Plance → Risorse**:
   - **URL**: `/local/another-power-flow-card-ha.js`
   - **Tipo**: **Modulo JavaScript**

---

## Configurazione da UI (Editor Visuale)

Aggiungi la card dalla plancia (**+ Aggiungi scheda → Another Power Flow Card**). L'editor visuale integrato è diviso in 6 sezioni espandibili:

1. **Entità principali e nodi attivi**: seleziona i sensori di Solare, Rete, Batteria (`%`, `W` e opzionale `battery_autonomy`), Casa, Perdite inverter (opzionale), attiva/disattiva i nodi `Solare`, `Perdite`, `Batteria`, scegli la larghezza batteria (`Compatta 168px`, `Centrata 272px`, `Allineata SX 354px`, `Piena 452px`) e l'eventuale capacità in `kWh` per il calcolo automatico della previsione.
2. **Carico Extra 1 (es. Auto / Wallbox)**: imposta sensore potenza, titolo, icona MDI, colore RGB, eventuale entità secondaria (es. temperatura o kWh), potenza massima della barra (`max_power`), soglia di attivazione e opzioni `show_zero`, `show_home_percent`, `subtract_from_home`, `invert_sign`.
3. **Carico Extra 2 (es. Pompa di Calore)**: stesse opzioni complete per il secondo carico.
4. **Personalizzazione Nodi**: cambia titolo, icona MDI e colori (inclusi colori separati per Immissione Rete e Scarica Batteria) di ogni nodo base.
5. **Flussi, Soglie, Segni e Unità**: regola `grid_import_threshold` (default `100 W`), `min_flow_watts` (`20 W`), inversione segni, formato (`W`, `Auto kW`, `Sempre kW`), decimali, velocità animazione (`0.25x–3x`) e visibilità barre/badge.
6. **Aspetto, Tema e Bordi**: titolo esterno opzionale, tema (`auto`/`dark`/`light`), lingua etichette (`it`/`en`), raggio angoli (`card_radius`, `outer_radius`), sfondo trasparente, colori custom canvas/riquadri/bordi e `demo_mode`.

---

## Configurazione YAML (Esempi)

### 1. Configurazione base (5 nodi)

```yaml
type: custom:another-power-flow-card-ha
entities:
  pv_power: sensor.inverter_pv_power
  grid_power: sensor.inverter_grid_l1_power
  battery_soc: sensor.inverter_battery_scale_remapped
  battery_power: sensor.inverter_battery_power
  load_power: sensor.inverter_load_power
  inverter_losses: sensor.inverter_power_losses
theme: auto
language: it
grid_import_threshold: 100
invert_grid: false
invert_battery: false
```

### 2. Con 2 Carichi Extra (Wallbox EV + Pompa di Calore)

```yaml
type: custom:another-power-flow-card-ha
entities:
  pv_power: sensor.inverter_pv_power
  grid_power: sensor.inverter_grid_l1_power
  battery_soc: sensor.inverter_battery_scale_remapped
  battery_power: sensor.inverter_battery_power
  load_power: sensor.inverter_load_power
  inverter_losses: sensor.inverter_power_losses
individual:
  - entity: sensor.wallbox_power
    name: AUTO EV
    icon: mdi:car-electric
    color: "#EC4899"
    max_power: 7400
    subtract_from_home: true
  - entity: sensor.pompa_calore_power
    name: POMPA CAL.
    icon: mdi:heat-pump
    color: "#F97316"
    secondary_entity: sensor.pompa_calore_mandata
    show_zero: true
```

### 3. Impianto senza batteria / perdite nascoste e nodi personalizzati

```yaml
type: custom:another-power-flow-card-ha
show_battery: false
show_losses: false
entities:
  pv_power: sensor.fotovoltaico_w
  grid_power: sensor.contatore_rete_w
  load_power: sensor.consumo_casa_w
nodes:
  pv:
    name: FOTOVOLTAICO
    color: "#FACC15"
  home:
    name: APPARTAMENTO
    icon: mdi:home-lightning-bolt
    color: "#2DD4BF"
power_format: auto_kw
power_decimals: 2
card_radius: 18
```

---

## Riferimento Opzioni

### Opzioni Principali

| Opzione | Tipo | Default | Descrizione |
| :--- | :--- | :--- | :--- |
| `entities.pv_power` | `string` | `""` | Sensore potenza fotovoltaico (`W`, `kW`, `MW`). |
| `entities.grid_power` | `string` | `""` | Sensore potenza rete (`> 0` prelievo, `< 0` immissione). |
| `entities.battery_soc` | `string` | `""` | Sensore carica residua batteria (`%`). |
| `entities.battery_power` | `string` | `""` | Sensore potenza batteria (`> 0` carica, `< 0` scarica). |
| `entities.battery_autonomy` | `string` | `""` | Sensore opzionale autonomia/previsione batteria (ore, minuti, `HH:MM` o testo). |
| `entities.load_power` | `string` | `""` | Sensore consumo casa. |
| `entities.inverter_losses` | `string` | `""` | Sensore opzionale perdite inverter. |
| `show_solar` / `show_losses` / `show_battery` | `boolean` | `true` | Mostra o nasconde i relativi nodi e tracce. |
| `battery_width` | `168 \| 272 \| 354 \| 452` | `168` | Larghezza riquadro batteria: Compatta (`168`), Centrata (`272`), Allineata SX (`354`) o Piena (`452`) con batteria stilizzata a tacche e previsione autonomia. |
| `battery_capacity_kwh` | `number` | `0` | Capacità batteria in `kWh` usata per stimare autonomia/fine carica se `battery_autonomy` non è configurato. |
| `show_home_mix_bar` / `show_battery_bar` / `show_status_pills` | `boolean` | `true` | Mostra o nasconde barre interne e pillole di stato. |
| `theme` | `'auto' \| 'dark' \| 'light'` | `'auto'` | `'auto'` segue il tema di Home Assistant. |
| `language` | `'it' \| 'en'` | `'it'` | Lingua delle etichette predefinite (`SOLARE`/`RETE`/`CASA` vs `SOLAR`/`GRID`/`HOME`). |
| `grid_import_threshold` | `number` | `100` | Soglia in Watt oltre cui la rete entra in stato `PRELEVA` e illumina i flussi da rete. |
| `min_flow_watts` | `number` | `20` | Soglia minima in Watt per illuminare e animare i flussi Solare/Batteria. |
| `invert_grid` / `invert_battery` | `boolean` | `false` | Inverte la convenzione di segno del sensore (`-1`). |
| `power_format` | `'watts' \| 'auto_kw' \| 'kw'` | `'watts'` | Formato unità (`W`, passaggio automatico a `kW` da `1000 W`, o sempre `kW`). |
| `power_decimals` | `0 \| 1 \| 2` | `0` | Numero di decimali per i valori di potenza. |
| `animate_dots` / `flow_speed` | `boolean` / `number` | `true` / `1` | Abilita animazione 60 fps e moltiplicatore velocità (`0.25–3.0`). |
| `card_radius` / `outer_radius` | `number` | `20` | Raggio angoli (`0–32 px`) per riquadri interni e card esterna. |
| `transparent_background` | `boolean` | `false` | Rende trasparente lo sfondo e il bordo della card esterna. |
| `background_color_dark` / `card_background_color_dark` / `border_color_dark` | `string \| [r,g,b]` | tema scuro | Colori personalizzati applicati solo quando è attivo il tema **Scuro**. |
| `background_color_light` / `card_background_color_light` / `border_color_light` | `string \| [r,g,b]` | tema chiaro | Colori personalizzati applicati solo quando è attivo il tema **Chiaro**. |
| `background_color` / `card_background_color` / `border_color` | `string \| [r,g,b]` | tema | Override globale opzionale (con contrasto testo automatico). |
| `demo_mode` | `boolean` | `false` | Mostra dati simulati (attivo automaticamente se nessuna entità è configurata). |

### Convenzione dei Segni

| Sensore | Valore positivo (`> 0`) | Valore negativo (`< 0`) | Se il tuo inverter è opposto |
| :--- | :--- | :--- | :--- |
| `grid_power` | Prelievo (`PRELEVA`, `Rete → Casa`) | Immissione (`IMMETTE`, `Solare → Rete`) | Imposta `invert_grid: true` |
| `battery_power` | Carica (`CARICA`, `+W`) | Scarica (`SCARICA`, `-W`) | Imposta `invert_battery: true` |

### Carichi Extra (`individual`, max 2)

| Campo | Tipo | Default | Descrizione |
| :--- | :--- | :--- | :--- |
| `entity` | `string` | `""` | Sensore potenza del carico (`W`, `kW`, `MW`). |
| `name` | `string` | `AUTO EV` / `POMPA CAL.` | Titolo mostrato nel riquadro. |
| `icon` | `string` | `mdi:car-electric` / `mdi:heat-pump` | Qualsiasi icona MDI (`mdi:...`). |
| `color` | `string \| [r,g,b]` | `#EC4899` / `#F97316` | Colore di bordo, icona, badge, traccia e pillola animata. |
| `secondary_entity` | `string` | `""` | Entità opzionale mostrata nel badge in alto a destra. |
| `max_power` | `number` | `0` | Se `> 0`, rende la barra inferiore proporzionale (`watts / max_power`). |
| `threshold` | `number` | `20` | Soglia minima in Watt per attivare il bordo, la barra e la pillola animata. |
| `show_zero` | `boolean` | `true` | Mantiene visibile il riquadro anche a `0 W`. |
| `show_home_percent` | `boolean` | `true` | Mostra `%` sul carico Casa nel badge se `secondary_entity` è vuota. |
| `subtract_from_home` | `boolean` | `false` | Sottrae questo assorbimento dal valore mostrato su **CASA**. |
| `invert_sign` | `boolean` | `false` | Inverte il segno se il sensore riporta valori negativi in assorbimento. |

---

## Sviluppo locale

```bash
npm install
npm run validate   # Typecheck + test Vitest + build Rollup in dist/another-power-flow-card-ha.js
npm run preview    # Avvia preview locale su http://127.0.0.1:4174/
npm run watch      # Ricompila automaticamente ad ogni modifica in src/
```
