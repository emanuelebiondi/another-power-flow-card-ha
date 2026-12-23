# another-power-flow-card-ha

Custom Lovelace card for Home Assistant (HACS) built with **TypeScript + Lit + Rollup**, reproducing 1:1 the ESP32-S3 LVGL solar power flow diagram from [`esp32s3-display-v2`](../esp32s3-display-v2) (`page_solar.yaml` / `ui_base.yaml`).

## Features

- **1:1 ESP32 Flow Layout**: Exact 5-node geometry (Solar, Inverter, Grid, Home, Battery), circle sizes, border widths, outer vector icons (sun, pylon, conversion arrows, house, battery), and 6 flow paths.
- **Exact Dark & Light Palettes**: Follows Home Assistant's dark/light theme automatically (`theme: auto`) or locks to ESP32 Dark (`#101418`) / Light (`#F1F5F9`).
- **Proportional Flow Animation**: Smooth 60 fps dot animation matching the ESP32 wattage-proportional speed curves, deadbands (`15 W` grid/battery, `5 W` inverter), and `20 W` minimum animated threshold.
- **Built-in Visual Editor**: Native Home Assistant `<ha-form>` UI editor with entity pickers, theme selector, sign inversion toggles, arrow style (`->`/`v` or Unicode), unit formatting (`W` / `auto kW`), and demo preview.
- **Interactive Nodes**: Tap/click any node (including separate SoC and Power targets on Battery) to open Home Assistant's `more-info` history dialog.
- **Automatic Unit Scaling**: Supports `W`, `kW`, and `MW` source sensors.

## Installation

### Via HACS (Custom Repository)

1. Open **HACS → Frontend** (or **Dashboards**) in Home Assistant.
2. Open the top-right menu (`⋮`) → **Custom repositories**.
3. Add `https://github.com/emanuelebiondi/another-power-flow-card-ha` with category **Dashboard** (or **Lovelace**).
4. Search for **Another Power Flow Card** and install it.
5. Reload your browser.

### Manual Installation

1. Download `dist/another-power-flow-card-ha.js` from this repository (or the latest release).
2. Copy it to `/config/www/another-power-flow-card-ha.js`.
3. Add `/local/another-power-flow-card-ha.js` as a **JavaScript Module** under **Settings → Dashboards → Resources**.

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
| `theme` | `'auto' \| 'dark' \| 'light'` | `'auto'` | `'auto'` follows Home Assistant theme; `'dark'` / `'light'` locks ESP32 palette. |
| `invert_grid` | `boolean` | `false` | Invert grid power sign (`grid_import_sign: -1`). |
| `invert_battery` | `boolean` | `false` | Invert battery power sign (`battery_charge_sign: -1`). |
| `arrow_style` | `'ascii' \| 'unicode'` | `'ascii'` | `'ascii'` uses `->`/`<-`/`v`/`^` (ESP32 exact); `'unicode'` uses `→`/`←`/`↓`/`↑`. |
| `power_format` | `'watts' \| 'auto_kw'` | `'watts'` | `'watts'` displays `%.0f W` (ESP32 exact); `'auto_kw'` switches `>= 1000 W` to `kW`. |
| `min_flow_watts` | `number` | `20` | Minimum watts required to show and animate flow dots. |
| `animate_dots` | `boolean` | `true` | Enable smooth 60 fps flow dot animation. |
| `transparent_background` | `boolean` | `false` | Remove card background and border. |
| `demo_mode` | `boolean` | `false` | Force demo preview values (also auto-enabled when no entities are configured). |

## Development

```bash
npm install
npm run validate   # Typecheck + Vitest + Rollup build into dist/another-power-flow-card-ha.js
npm run watch      # Rebuild dist/ on source changes
```
