# another-power-flow-card-ha

Custom Lovelace card for Home Assistant (HACS) built with **TypeScript + Lit + Rollup**, featuring a distance-readable rounded-card solar power flow diagram and full UI customization.

## Features

- **Distance-Readable Rounded Cards**: Bold `24–25 px` values, Material Design Icons, `SOLARE` & `PERDITE` accent bars, `RETE` directional pill (`PRELEVA` / `IMMETTE` / `NEUTRA`), `CASA` proportional source-mix bar (PV / Battery / Grid), and wide `BATTERIA` card (`CARICA` / `SCARICA` / `IDLE` badge, `% SOC`, signed `W`, progress bar).
- **Up to 2 Extra Individual Loads (`individual`)**: Add dedicated tiles below (e.g. EV Charger / Wallbox, Heat Pump, AC, Boiler) with custom title, MDI icon, RGB color, optional secondary badge entity or `%` of Home load, `max_power` proportional bar, and `subtract_from_home` support.
- **Highly Customizable via Visual UI**: Collapsible `<ha-form>` sections for core entities, extra loads, custom node titles/icons/colors, flow thresholds/speed/units, corner radii, and custom background/tile colors.
- **Illuminated Orthogonal Flow Tracks**: `pv_home`, `pv_grid`, `pv_batt`, `grid_home`, `grid_batt`, `batt_home`, `home_losses`, plus dynamic `home_extra_0` / `home_extra_1` with smooth 60 fps `6×18` / `18×6` glowing pulse pills.
- **Dark & Light Palettes**: Follows Home Assistant theme automatically (`theme: auto`) or locks to Dark (`#0B0F17` / `#131924`) or Light (`#ECF1F7` / `#FFFFFF`).
- **Interactive Nodes**: Click/tap any power tile (and separate SOC / power readouts on Battery) to open Home Assistant's `more-info` dialog.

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
theme: auto
language: it
grid_import_threshold: 100
invert_grid: false
invert_battery: false
```

### Main Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entities.pv_power` | `string` | `""` | Solar PV power sensor (`W`, `kW`, or `MW`). |
| `entities.grid_power` | `string` | `""` | Grid power sensor (`> 0` import, `< 0` export). |
| `entities.battery_soc` | `string` | `""` | Battery State of Charge sensor (`%`). |
| `entities.battery_power` | `string` | `""` | Battery power sensor (`> 0` charging, `< 0` discharging). |
| `entities.load_power` | `string` | `""` | Home load power sensor. |
| `entities.inverter_losses` | `string` | `""` | Optional inverter losses sensor (`W`/`kW`). |
| `individual` | `array` (max 2) | `[]` | Extra load cards (`entity`, `name`, `icon`, `color`, `secondary_entity`, `max_power`, `threshold`, `show_zero`, `show_home_percent`, `subtract_from_home`, `invert_sign`). |
| `nodes` | `object` | `{}` | Custom `name`, `icon`, `color` overrides per base node (`pv`, `losses`, `grid`, `home`, `battery`). |
| `show_solar` / `show_losses` / `show_battery` | `boolean` | `true` | Toggle visibility of base tiles and their tracks. |
| `show_home_mix_bar` / `show_battery_bar` / `show_status_pills` | `boolean` | `true` | Toggle inner bars and status pills. |
| `theme` | `'auto' \| 'dark' \| 'light'` | `'auto'` | `'auto'` follows Home Assistant theme; `'dark'` / `'light'` locks palette. |
| `language` | `'it' \| 'en'` | `'it'` | Default tile/status labels. |
| `grid_import_threshold` | `number` | `100` | Watts above which grid import shows `PRELEVA` and animates grid import tracks. |
| `min_flow_watts` | `number` | `20` | Minimum watts to illuminate and animate solar/battery tracks. |
| `invert_grid` / `invert_battery` | `boolean` | `false` | Invert sensor sign convention. |
| `power_format` | `'watts' \| 'auto_kw' \| 'kw'` | `'watts'` | Unit formatting (`W`, auto `kW >= 1000 W`, or always `kW`). |
| `power_decimals` | `0 \| 1 \| 2` | `0` | Decimal places for formatted power values. |
| `animate_dots` / `flow_speed` | `boolean` / `number` | `true` / `1` | Toggle 60 fps flow animation and adjust speed multiplier (`0.25–3.0`). |
| `card_radius` / `outer_radius` | `number` | `20` | Corner radius (`0–32 px`) for inner tiles and outer card. |
| `transparent_background` | `boolean` | `false` | Remove outer card background and border. |
| `background_color` / `card_background_color` / `border_color` | `string \| [r,g,b]` | theme | Optional custom palette colors. |
| `demo_mode` | `boolean` | `false` | Force demo preview values (auto-enabled when no entities are configured). |

## Development

```bash
npm install
npm run validate   # Typecheck + Vitest + Rollup build into dist/another-power-flow-card-ha.js
npm run preview    # Start local preview server on http://127.0.0.1:4174/
npm run watch      # Rebuild dist/ on source changes
```
