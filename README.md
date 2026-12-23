# another-power-flow-card-ha

Custom Lovelace card for Home Assistant (HACS) built with **TypeScript + Lit + Rollup**, reproducing the distance-readable rounded-card solar power flow design from `esphome-energy-dashboard` (`Ridisegno Display E Gestione Schermate`).

## Features

- **Distance-Readable Rounded Cards**: Bold `24–29 px` values, Material Design Icons, live Date/Time + HA status dot card, `SOLARE` & `PERDITE` accent bars, `RETE` directional pill (`PRELEVA` / `IMMETTE` / `NEUTRA`), `CASA` proportional source-mix bar (PV / Battery / Grid), and wide `BATTERIA` card (`CARICA` / `SCARICA` / `IDLE` badge, `% SOC`, signed `W`, progress bar).
- **7 Illuminated Orthogonal Flow Tracks**: `pv_home`, `pv_grid`, `pv_batt`, `grid_home`, `grid_batt`, `batt_home`, and `home_losses`, with smooth 60 fps `6×18` / `18×6` glowing pulse pills matching the ESP32 speed curves.
- **Dark & Light Palettes**: Follows Home Assistant theme automatically (`theme: auto`) or locks to Dark (`#0B0F17` / `#131924`) or Light (`#ECF1F7` / `#FFFFFF`).
- **Built-in Visual Editor**: Native Home Assistant `<ha-form>` UI editor with entity pickers, theme/language/unit selectors, grid import threshold, sign inversion toggles, clock visibility toggle, and demo preview.
- **Interactive Nodes**: Click/tap any power card (and separate SOC / power readouts on Battery) to open Home Assistant's `more-info` dialog.

## Installation

### Via HACS (Custom Repository)

1. Open **HACS → Frontend** (or **Dashboards**) in Home Assistant.
2. Open the top-right menu (`⋮`) → **Custom repositories**.
3. Add `https://github.com/emanuelebiondi/another-power-flow-card-ha` with category **Dashboard**.
4. Search for **Another Power Flow Card** and install it.
5. Reload your browser.

### Manual Installation

1. Copy `dist/another-power-flow-card-ha.js` to `/config/www/another-power-flow-card-ha.js`.
2. Add `/local/another-power-flow-card-ha.js` as a **JavaScript Module** under **Settings → Dashboards → Resources**.

## Configuration

### Example YAML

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
show_clock: true
grid_import_threshold: 100
invert_grid: false
invert_battery: false
```

### Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities.pv_power` | `string` | `""` | Solar PV power sensor (`W`, `kW`, or `MW`). |
| `entities.grid_power` | `string` | `""` | Grid power sensor (`> 0` import, `< 0` export). |
| `entities.battery_soc` | `string` | `""` | Battery State of Charge sensor (`%`). |
| `entities.battery_power` | `string` | `""` | Battery power sensor (`> 0` charging, `< 0` discharging). |
| `entities.load_power` | `string` | `""` | Home load power sensor. |
| `entities.inverter_losses` | `string` | `""` | Optional inverter losses sensor (`W`/`kW`). |
| `title` | `string` | `""` | Optional card header title. |
| `theme` | `'auto' \| 'dark' \| 'light'` | `'auto'` | `'auto'` follows Home Assistant theme; `'dark'` / `'light'` locks palette. |
| `language` | `'it' \| 'en'` | `'it'` | Card label language (`SOLARE`/`RETE`/`CASA` vs `SOLAR`/`GRID`/`HOME`). |
| `show_clock` | `boolean` | `true` | Show the top-left Date & Time card with HA connection dot. |
| `grid_import_threshold` | `number` | `100` | Watts above which grid import shows `PRELEVA` and animates grid import tracks. |
| `min_flow_watts` | `number` | `20` | Minimum watts to illuminate and animate solar/battery tracks. |
| `invert_grid` | `boolean` | `false` | Invert grid power sign (`grid_import_sign: -1`). |
| `invert_battery` | `boolean` | `false` | Invert battery power sign (`battery_charge_sign: -1`). |
| `power_format` | `'watts' \| 'auto_kw'` | `'watts'` | `'watts'` shows `%.0f W`; `'auto_kw'` switches `>= 1000 W` to `kW`. |
| `animate_dots` | `boolean` | `true` | Enable smooth 60 fps flow pulse animation. |
| `transparent_background` | `boolean` | `false` | Remove outer card background and border. |
| `demo_mode` | `boolean` | `false` | Force demo preview values (auto-enabled when no entities are configured). |

## Development

```bash
npm install
npm run validate   # Typecheck + Vitest + Rollup build into dist/another-power-flow-card-ha.js
npm run watch      # Rebuild dist/ on source changes
```
