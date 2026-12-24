import { LitElement, css, html, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  DARK_PALETTE,
  DEFAULT_BATTERY_WIDTH,
  DEFAULT_CARD_RADIUS,
  DEFAULT_EXTRA_LOADS,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  DEFAULT_OUTER_RADIUS,
  EDITOR_TAG,
  LIGHT_PALETTE,
} from './constants';
import { normalizeColor, normalizeConfig, parseBatteryWidth } from './flow';
import type {
  AnotherPowerFlowCardConfig,
  CardLanguage,
  EntitiesConfig,
  HomeAssistant,
  IndividualLoadConfig,
  NodesCustomizationConfig,
  PowerFormat,
  ThemeMode,
} from './types';

interface MainEntitiesFormData {
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  battery_autonomy?: string;
  load_power?: string;
  inverter_losses?: string;
  show_solar?: boolean;
  show_losses?: boolean;
  show_battery?: boolean;
  battery_width?: string;
  battery_capacity_kwh?: number;
}

interface ExtraLoadFormData {
  entity?: string;
  name?: string;
  icon?: string;
  secondary_entity?: string;
  max_power?: number;
  threshold?: number;
  show_zero?: boolean;
  show_home_percent?: boolean;
  subtract_from_home?: boolean;
  invert_sign?: boolean;
}

interface NodesTextIconFormData {
  pv_name?: string;
  pv_icon?: string;
  losses_name?: string;
  losses_icon?: string;
  grid_name?: string;
  grid_icon?: string;
  home_name?: string;
  home_icon?: string;
  battery_name?: string;
  battery_icon?: string;
}

interface FlowSettingsFormData {
  grid_import_threshold?: number;
  min_flow_watts?: number;
  invert_grid?: boolean;
  invert_battery?: boolean;
  power_format?: PowerFormat;
  power_decimals?: string;
  animate_dots?: boolean;
  flow_speed?: number;
  show_home_mix_bar?: boolean;
  show_battery_bar?: boolean;
  show_status_pills?: boolean;
}

interface AppearanceFormData {
  title?: string;
  theme?: ThemeMode;
  language?: CardLanguage;
  card_radius?: number;
  outer_radius?: number;
  transparent_background?: boolean;
  demo_mode?: boolean;
}

const LABELS_IT: Record<string, string> = {
  pv_power: 'Sensore Potenza Solare (PV)',
  grid_power: 'Sensore Potenza Rete',
  battery_soc: 'Sensore Batteria SOC (%)',
  battery_power: 'Sensore Potenza Batteria',
  battery_autonomy: 'Sensore Autonomia Batteria (opzionale)',
  load_power: 'Sensore Carico Casa',
  inverter_losses: 'Sensore Perdite Inverter (opzionale)',
  show_solar: 'Mostra riquadro Solare',
  show_losses: 'Mostra riquadro Perdite',
  show_battery: 'Mostra riquadro Batteria',
  battery_width: 'Larghezza riquadro Batteria',
  battery_capacity_kwh: 'Capacità batteria (kWh, stima senza sensore)',
  entity: 'Sensore potenza carico',
  name: 'Titolo riquadro',
  icon: 'Icona MDI',
  secondary_entity: 'Entità secondaria / badge (opzionale)',
  max_power: 'Potenza massima barra (W, 0 = barra fissa)',
  threshold: 'Soglia attivazione flusso (W)',
  show_zero: 'Mostra riquadro anche a 0 W',
  show_home_percent: 'Mostra % sul carico Casa (se senza badge)',
  subtract_from_home: 'Sottrai questo consumo dal totale Casa',
  invert_sign: 'Inverti segno sensore',
  pv_name: 'Solare — Titolo',
  pv_icon: 'Solare — Icona',
  losses_name: 'Perdite — Titolo',
  losses_icon: 'Perdite — Icona',
  grid_name: 'Rete — Titolo',
  grid_icon: 'Rete — Icona',
  home_name: 'Casa — Titolo',
  home_icon: 'Casa — Icona',
  battery_name: 'Batteria — Titolo (senza pillole)',
  battery_icon: 'Batteria — Icona',
  grid_import_threshold: 'Soglia prelievo Rete / PRELEVA (W)',
  min_flow_watts: 'Soglia minima flusso animato (W)',
  invert_grid: 'Inverti segno Rete (grid_import_sign = -1)',
  invert_battery: 'Inverti segno Batteria (battery_charge_sign = -1)',
  power_format: 'Formato potenza',
  power_decimals: 'Decimali potenza',
  animate_dots: 'Anima indicatori sui flussi',
  flow_speed: 'Velocità animazione flussi',
  show_home_mix_bar: 'Mostra barra mix fonti su Casa',
  show_battery_bar: 'Mostra barra % su Batteria',
  show_status_pills: 'Mostra badge stato (PRELEVA / CARICA)',
  title: 'Titolo esterno card (opzionale)',
  theme: 'Tema',
  language: 'Lingua etichette card',
  card_radius: 'Raggio angoli riquadri (px)',
  outer_radius: 'Raggio angoli card esterna (px)',
  transparent_background: 'Sfondo card esterna trasparente',
  demo_mode: 'Modalità Demo (anteprima con dati simulati)',
};

const LABELS_EN: Record<string, string> = {
  pv_power: 'Solar Power Entity (PV)',
  grid_power: 'Grid Power Entity',
  battery_soc: 'Battery SOC Entity (%)',
  battery_power: 'Battery Power Entity',
  battery_autonomy: 'Battery Autonomy Entity (optional)',
  load_power: 'Home Load Power Entity',
  inverter_losses: 'Inverter Losses Entity (optional)',
  show_solar: 'Show Solar Tile',
  show_losses: 'Show Losses Tile',
  show_battery: 'Show Battery Tile',
  battery_width: 'Battery Tile Width',
  battery_capacity_kwh: 'Battery Capacity (kWh, fallback estimate)',
  entity: 'Load Power Entity',
  name: 'Tile Title',
  icon: 'MDI Icon',
  secondary_entity: 'Secondary / Badge Entity (optional)',
  max_power: 'Max Bar Power (W, 0 = solid accent)',
  threshold: 'Flow Activation Threshold (W)',
  show_zero: 'Show Tile at 0 W',
  show_home_percent: 'Show % of Home Load (when no badge)',
  subtract_from_home: 'Subtract Power from Home Total',
  invert_sign: 'Invert Sensor Sign',
  pv_name: 'Solar — Title',
  pv_icon: 'Solar — Icon',
  losses_name: 'Losses — Title',
  losses_icon: 'Losses — Icon',
  grid_name: 'Grid — Title',
  grid_icon: 'Grid — Icon',
  home_name: 'Home — Title',
  home_icon: 'Home — Icon',
  battery_name: 'Battery — Title (when pills hidden)',
  battery_icon: 'Battery — Icon',
  grid_import_threshold: 'Grid Import Threshold (W)',
  min_flow_watts: 'Minimum Flow Threshold (W)',
  invert_grid: 'Invert Grid Sign (grid_import_sign = -1)',
  invert_battery: 'Invert Battery Sign (battery_charge_sign = -1)',
  power_format: 'Power Format',
  power_decimals: 'Power Decimals',
  animate_dots: 'Animate Flow Pulses',
  flow_speed: 'Animation Speed Multiplier',
  show_home_mix_bar: 'Show Home Source-Mix Bar',
  show_battery_bar: 'Show Battery SOC Bar',
  show_status_pills: 'Show Status Pills (IMPORT / CHARGING)',
  title: 'Outer Card Title (optional)',
  theme: 'Theme',
  language: 'Card Label Language',
  card_radius: 'Inner Tile Corner Radius (px)',
  outer_radius: 'Outer Card Corner Radius (px)',
  transparent_background: 'Transparent Outer Card Background',
  demo_mode: 'Demo Mode (simulated preview)',
};

@customElement(EDITOR_TAG)
export class AnotherPowerFlowCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: AnotherPowerFlowCardConfig;
  @state() private _hasHaForm = false;

  public connectedCallback(): void {
    super.connectedCallback();
    void this._ensureHaForm();
  }

  public setConfig(config: AnotherPowerFlowCardConfig): void {
    this._config = config;
  }

  private async _ensureHaForm(): Promise<void> {
    if (customElements.get('ha-form')) {
      this._hasHaForm = true;
      return;
    }

    const loader = (window as unknown as { loadCardHelpers?: () => Promise<unknown> })
      .loadCardHelpers;
    if (typeof loader === 'function') {
      try {
        await loader();
      } catch {
        // Ignore helper load failure outside HA runtime
      }
    }

    if (customElements.get('ha-form')) {
      this._hasHaForm = true;
      return;
    }

    void customElements.whenDefined('ha-form').then(() => {
      this._hasHaForm = true;
    });
  }

  private _isItalian(): boolean {
    return this.hass?.language ? this.hass.language.toLowerCase().startsWith('it') : true;
  }

  private _computeLabel = (schema: { name?: string }): string => {
    const key = schema.name ?? '';
    const dict = this._isItalian() ? LABELS_IT : LABELS_EN;
    return dict[key] ?? key;
  };

  private _emitConfig(nextConfig: AnotherPowerFlowCardConfig): void {
    this._config = nextConfig;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _cloneBaseConfig(): AnotherPowerFlowCardConfig {
    const raw = this._config ?? { type: 'custom:another-power-flow-card-ha' };
    return {
      ...raw,
      entities: { ...(raw.entities ?? {}) },
      individual: Array.isArray(raw.individual) ? raw.individual.map((item) => ({ ...item })) : [],
      nodes: raw.nodes
        ? {
            pv: raw.nodes.pv ? { ...raw.nodes.pv } : undefined,
            losses: raw.nodes.losses ? { ...raw.nodes.losses } : undefined,
            grid: raw.nodes.grid ? { ...raw.nodes.grid } : undefined,
            home: raw.nodes.home ? { ...raw.nodes.home } : undefined,
            battery: raw.nodes.battery ? { ...raw.nodes.battery } : undefined,
          }
        : undefined,
    };
  }

  private _renderColorControl(
    label: string,
    customValue: string,
    defaultHex: string,
    onChange: (hex: string) => void,
    onReset: () => void,
  ): TemplateResult {
    const isCustom = Boolean(customValue);
    const activeHex = customValue || defaultHex;
    const it = this._isItalian();

    return html`
      <div class="color-row">
        <div class="color-meta">
          <span class="color-label">${label}</span>
          <span class="color-hex ${isCustom ? 'is-custom' : ''}">
            ${activeHex} ${isCustom ? (it ? '· Custom' : '· Custom') : '(Default)'}
          </span>
        </div>
        <div class="color-actions">
          <input
            class="color-picker"
            type="color"
            .value=${activeHex}
            aria-label=${label}
            @change=${(e: Event) => {
              const picked = normalizeColor((e.target as HTMLInputElement).value);
              if (picked) {
                if (picked === defaultHex.toUpperCase()) {
                  onReset();
                } else {
                  onChange(picked);
                }
              }
            }}
          />
          <button
            type="button"
            class="btn-reset"
            ?disabled=${!isCustom}
            title=${it ? 'Ripristina colore predefinito' : 'Reset to default color'}
            @click=${onReset}
          >
            ↺ Default
          </button>
        </div>
      </div>
    `;
  }

  // --- Section 1: Main Entities ---
  private _mainEntitiesData(): MainEntitiesFormData {
    const norm = normalizeConfig(this._config);
    return {
      pv_power: norm.entities.pv_power || undefined,
      grid_power: norm.entities.grid_power || undefined,
      battery_soc: norm.entities.battery_soc || undefined,
      battery_power: norm.entities.battery_power || undefined,
      battery_autonomy: norm.entities.battery_autonomy || undefined,
      load_power: norm.entities.load_power || undefined,
      inverter_losses: norm.entities.inverter_losses || undefined,
      show_solar: norm.show_solar,
      show_losses: norm.show_losses,
      show_battery: norm.show_battery,
      battery_width: String(norm.battery_width),
      battery_capacity_kwh: norm.battery_capacity_kwh,
    };
  }

  private _mainEntitiesSchema() {
    const it = this._isItalian();
    const entitySel = { entity: { domain: ['sensor', 'input_number', 'number'] } };
    const autonomySel = {
      entity: { domain: ['sensor', 'input_number', 'number', 'input_text'] },
    };
    return [
      { name: 'pv_power', selector: entitySel },
      { name: 'grid_power', selector: entitySel },
      { name: 'battery_soc', selector: entitySel },
      { name: 'battery_power', selector: entitySel },
      { name: 'battery_autonomy', selector: autonomySel },
      { name: 'load_power', selector: entitySel },
      { name: 'inverter_losses', selector: entitySel },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'show_solar', selector: { boolean: {} } },
          { name: 'show_losses', selector: { boolean: {} } },
          { name: 'show_battery', selector: { boolean: {} } },
        ],
      },
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'battery_width',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: '168', label: it ? 'Compatta (168px)' : 'Compact (168px)' },
                  { value: '272', label: it ? 'Centrata (272px)' : 'Centered (272px)' },
                  { value: '354', label: it ? 'Allineata SX (354px)' : 'Left-aligned (354px)' },
                  { value: '452', label: it ? 'Piena (452px)' : 'Full width (452px)' },
                ],
              },
            },
          },
          {
            name: 'battery_capacity_kwh',
            selector: {
              number: { min: 0, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'kWh' },
            },
          },
        ],
      },
    ];
  }

  private _onMainEntitiesChanged(data: MainEntitiesFormData): void {
    const next = this._cloneBaseConfig();
    const entities: EntitiesConfig = {};
    const keys: Array<keyof EntitiesConfig> = [
      'pv_power',
      'grid_power',
      'battery_soc',
      'battery_power',
      'battery_autonomy',
      'load_power',
      'inverter_losses',
    ];
    for (const k of keys) {
      const val = data[k];
      if (typeof val === 'string' && val.trim()) {
        entities[k] = val.trim();
      }
    }
    next.entities = entities;
    delete next.pv_power;
    delete next.grid_power;
    delete next.battery_soc;
    delete next.battery_power;
    delete next.battery_autonomy;
    delete next.load_power;
    delete next.inverter_losses;
    delete next.pv_power_entity;
    delete next.grid_power_entity;
    delete next.battery_soc_entity;
    delete next.battery_power_entity;
    delete next.battery_autonomy_entity;
    delete next.load_power_entity;
    delete next.inverter_losses_entity;

    if (data.show_solar === false) next.show_solar = false;
    else delete next.show_solar;

    if (data.show_losses === false) next.show_losses = false;
    else delete next.show_losses;

    if (data.show_battery === false) next.show_battery = false;
    else delete next.show_battery;

    const width = parseBatteryWidth(data.battery_width);
    if (width !== DEFAULT_BATTERY_WIDTH) {
      next.battery_width = width;
    } else {
      delete next.battery_width;
    }

    if (
      typeof data.battery_capacity_kwh === 'number' &&
      Number.isFinite(data.battery_capacity_kwh) &&
      data.battery_capacity_kwh > 0
    ) {
      next.battery_capacity_kwh = data.battery_capacity_kwh;
    } else {
      delete next.battery_capacity_kwh;
    }

    this._emitConfig(next);
  }

  // --- Section 2 & 3: Extra Individual Loads ---
  private _extraLoadData(index: 0 | 1): ExtraLoadFormData {
    const raw = this._config?.individual?.[index];
    const preset = DEFAULT_EXTRA_LOADS[index];
    const norm = normalizeConfig(this._config);
    const defaultName = norm.language === 'it' ? preset.name_it : preset.name_en;

    return {
      entity: raw?.entity || undefined,
      name: raw?.name ?? defaultName,
      icon: raw?.icon ?? preset.icon,
      secondary_entity: raw?.secondary_entity || undefined,
      max_power: raw?.max_power ?? 0,
      threshold: raw?.threshold ?? DEFAULT_MIN_FLOW_WATTS,
      show_zero: raw?.show_zero !== false,
      show_home_percent: raw?.show_home_percent !== false,
      subtract_from_home: Boolean(raw?.subtract_from_home),
      invert_sign: Boolean(raw?.invert_sign),
    };
  }

  private _extraLoadSchema() {
    const entitySel = { entity: { domain: ['sensor', 'input_number', 'number'] } };
    const anyEntitySel = { entity: {} };
    return [
      { name: 'entity', selector: entitySel },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ],
      },
      { name: 'secondary_entity', selector: anyEntitySel },
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'max_power',
            selector: {
              number: { min: 0, max: 50000, step: 100, mode: 'box', unit_of_measurement: 'W' },
            },
          },
          {
            name: 'threshold',
            selector: {
              number: { min: 0, max: 1000, step: 5, mode: 'box', unit_of_measurement: 'W' },
            },
          },
        ],
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'show_zero', selector: { boolean: {} } },
          { name: 'show_home_percent', selector: { boolean: {} } },
          { name: 'subtract_from_home', selector: { boolean: {} } },
          { name: 'invert_sign', selector: { boolean: {} } },
        ],
      },
    ];
  }

  private _commitExtraLoad(index: 0 | 1, item: IndividualLoadConfig): void {
    const next = this._cloneBaseConfig();
    const list: IndividualLoadConfig[] = [...(next.individual ?? [])];
    while (list.length <= index) {
      list.push({});
    }
    list[index] = item;
    while (list.length > 0 && Object.keys(list[list.length - 1]).length === 0) {
      list.pop();
    }
    if (list.length > 0) {
      next.individual = list;
    } else {
      delete next.individual;
    }
    this._emitConfig(next);
  }

  private _onExtraLoadChanged(index: 0 | 1, data: ExtraLoadFormData): void {
    const prev = this._config?.individual?.[index];
    const item: IndividualLoadConfig = {};
    if (data.entity?.trim()) item.entity = data.entity.trim();
    if (data.name?.trim()) item.name = data.name.trim();
    if (data.icon?.trim()) item.icon = data.icon.trim();
    const prevColor = normalizeColor(prev?.color);
    if (prevColor) item.color = prevColor;
    if (data.secondary_entity?.trim()) item.secondary_entity = data.secondary_entity.trim();
    if (typeof data.max_power === 'number' && data.max_power > 0) item.max_power = data.max_power;
    if (typeof data.threshold === 'number' && data.threshold !== DEFAULT_MIN_FLOW_WATTS) {
      item.threshold = data.threshold;
    }
    if (data.show_zero === false) item.show_zero = false;
    if (data.show_home_percent === false) item.show_home_percent = false;
    if (data.subtract_from_home) item.subtract_from_home = true;
    if (data.invert_sign) item.invert_sign = true;
    this._commitExtraLoad(index, item);
  }

  private _setExtraLoadColor(index: 0 | 1, hex: string | undefined): void {
    const prev = { ...(this._config?.individual?.[index] ?? {}) };
    if (hex) {
      prev.color = hex;
    } else {
      delete prev.color;
    }
    this._commitExtraLoad(index, prev);
  }

  private _clearExtraLoad(index: 0 | 1): void {
    const next = this._cloneBaseConfig();
    const list = [...(next.individual ?? [])];
    list.splice(index, 1);
    if (list.length > 0) {
      next.individual = list;
    } else {
      delete next.individual;
    }
    this._emitConfig(next);
  }

  // --- Section 4: Node Customizations ---
  private _nodesData(): NodesTextIconFormData {
    const nodes = this._config?.nodes ?? {};
    return {
      pv_name: nodes.pv?.name ?? '',
      pv_icon: nodes.pv?.icon ?? '',
      losses_name: nodes.losses?.name ?? '',
      losses_icon: nodes.losses?.icon ?? '',
      grid_name: nodes.grid?.name ?? '',
      grid_icon: nodes.grid?.icon ?? '',
      home_name: nodes.home?.name ?? '',
      home_icon: nodes.home?.icon ?? '',
      battery_name: nodes.battery?.name ?? '',
      battery_icon: nodes.battery?.icon ?? '',
    };
  }

  private _nodesSchema() {
    return [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'pv_name', selector: { text: {} } },
          { name: 'pv_icon', selector: { icon: {} } },
          { name: 'losses_name', selector: { text: {} } },
          { name: 'losses_icon', selector: { icon: {} } },
          { name: 'grid_name', selector: { text: {} } },
          { name: 'grid_icon', selector: { icon: {} } },
          { name: 'home_name', selector: { text: {} } },
          { name: 'home_icon', selector: { icon: {} } },
          { name: 'battery_name', selector: { text: {} } },
          { name: 'battery_icon', selector: { icon: {} } },
        ],
      },
    ];
  }

  private _cleanupNodesObject(nodes: NodesCustomizationConfig): NodesCustomizationConfig | undefined {
    const cleaned: NodesCustomizationConfig = {};
    for (const key of ['pv', 'losses', 'grid', 'home', 'battery'] as const) {
      const entry = nodes[key];
      if (entry && Object.keys(entry).length > 0) {
        cleaned[key] = entry as never;
      }
    }
    return Object.keys(cleaned).length > 0 ? cleaned : undefined;
  }

  private _onNodesChanged(data: NodesTextIconFormData): void {
    const next = this._cloneBaseConfig();
    const prev = next.nodes ?? {};
    const nodes: NodesCustomizationConfig = {};

    const pvColor = normalizeColor(prev.pv?.color);
    if (data.pv_name?.trim() || data.pv_icon?.trim() || pvColor) {
      nodes.pv = {};
      if (data.pv_name?.trim()) nodes.pv.name = data.pv_name.trim();
      if (data.pv_icon?.trim()) nodes.pv.icon = data.pv_icon.trim();
      if (pvColor) nodes.pv.color = pvColor;
    }

    const lossesColor = normalizeColor(prev.losses?.color);
    if (data.losses_name?.trim() || data.losses_icon?.trim() || lossesColor) {
      nodes.losses = {};
      if (data.losses_name?.trim()) nodes.losses.name = data.losses_name.trim();
      if (data.losses_icon?.trim()) nodes.losses.icon = data.losses_icon.trim();
      if (lossesColor) nodes.losses.color = lossesColor;
    }

    const gridColor = normalizeColor(prev.grid?.color);
    const gridExport = normalizeColor(prev.grid?.export_color);
    if (data.grid_name?.trim() || data.grid_icon?.trim() || gridColor || gridExport) {
      nodes.grid = {};
      if (data.grid_name?.trim()) nodes.grid.name = data.grid_name.trim();
      if (data.grid_icon?.trim()) nodes.grid.icon = data.grid_icon.trim();
      if (gridColor) nodes.grid.color = gridColor;
      if (gridExport) nodes.grid.export_color = gridExport;
    }

    const homeColor = normalizeColor(prev.home?.color);
    if (data.home_name?.trim() || data.home_icon?.trim() || homeColor) {
      nodes.home = {};
      if (data.home_name?.trim()) nodes.home.name = data.home_name.trim();
      if (data.home_icon?.trim()) nodes.home.icon = data.home_icon.trim();
      if (homeColor) nodes.home.color = homeColor;
    }

    const battColor = normalizeColor(prev.battery?.color);
    const battDis = normalizeColor(prev.battery?.discharge_color);
    if (data.battery_name?.trim() || data.battery_icon?.trim() || battColor || battDis) {
      nodes.battery = {};
      if (data.battery_name?.trim()) nodes.battery.name = data.battery_name.trim();
      if (data.battery_icon?.trim()) nodes.battery.icon = data.battery_icon.trim();
      if (battColor) nodes.battery.color = battColor;
      if (battDis) nodes.battery.discharge_color = battDis;
    }

    const cleaned = this._cleanupNodesObject(nodes);
    if (cleaned) next.nodes = cleaned;
    else delete next.nodes;
    this._emitConfig(next);
  }

  private _setNodeColor(
    node: keyof NodesCustomizationConfig,
    field: 'color' | 'export_color' | 'discharge_color',
    hex: string | undefined,
  ): void {
    const next = this._cloneBaseConfig();
    const nodes: NodesCustomizationConfig = { ...(next.nodes ?? {}) };
    const entry = { ...(nodes[node] ?? {}) } as Record<string, unknown>;
    if (hex) {
      entry[field] = hex;
    } else {
      delete entry[field];
    }
    nodes[node] = entry as never;
    const cleaned = this._cleanupNodesObject(nodes);
    if (cleaned) next.nodes = cleaned;
    else delete next.nodes;
    this._emitConfig(next);
  }

  private _resetNodes(): void {
    const next = this._cloneBaseConfig();
    delete next.nodes;
    this._emitConfig(next);
  }

  // --- Section 5: Flows & Units ---
  private _flowsData(): FlowSettingsFormData {
    const norm = normalizeConfig(this._config);
    return {
      grid_import_threshold: norm.grid_import_threshold,
      min_flow_watts: norm.min_flow_watts,
      invert_grid: norm.invert_grid,
      invert_battery: norm.invert_battery,
      power_format: norm.power_format,
      power_decimals: String(norm.power_decimals),
      animate_dots: norm.animate_dots,
      flow_speed: norm.flow_speed,
      show_home_mix_bar: norm.show_home_mix_bar,
      show_battery_bar: norm.show_battery_bar,
      show_status_pills: norm.show_status_pills,
    };
  }

  private _flowsSchema() {
    const it = this._isItalian();
    return [
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'grid_import_threshold',
            selector: {
              number: { min: 0, max: 1000, step: 5, mode: 'box', unit_of_measurement: 'W' },
            },
          },
          {
            name: 'min_flow_watts',
            selector: {
              number: { min: 0, max: 500, step: 5, mode: 'box', unit_of_measurement: 'W' },
            },
          },
          {
            name: 'power_format',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: 'watts', label: 'Watt (%.0f W)' },
                  { value: 'auto_kw', label: 'Auto kW (>= 1000 W)' },
                  { value: 'kw', label: it ? 'Sempre kW' : 'Always kW' },
                ],
              },
            },
          },
          {
            name: 'power_decimals',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: '0', label: '0' },
                  { value: '1', label: '1' },
                  { value: '2', label: '2' },
                ],
              },
            },
          },
        ],
      },
      {
        name: 'flow_speed',
        selector: {
          number: { min: 0.25, max: 3, step: 0.25, mode: 'slider', unit_of_measurement: 'x' },
        },
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'invert_grid', selector: { boolean: {} } },
          { name: 'invert_battery', selector: { boolean: {} } },
          { name: 'animate_dots', selector: { boolean: {} } },
          { name: 'show_home_mix_bar', selector: { boolean: {} } },
          { name: 'show_battery_bar', selector: { boolean: {} } },
          { name: 'show_status_pills', selector: { boolean: {} } },
        ],
      },
    ];
  }

  private _onFlowsChanged(data: FlowSettingsFormData): void {
    const next = this._cloneBaseConfig();

    if (
      typeof data.grid_import_threshold === 'number' &&
      data.grid_import_threshold !== DEFAULT_GRID_IMPORT_THRESHOLD_WATTS
    ) {
      next.grid_import_threshold = data.grid_import_threshold;
    } else {
      delete next.grid_import_threshold;
    }

    if (
      typeof data.min_flow_watts === 'number' &&
      data.min_flow_watts !== DEFAULT_MIN_FLOW_WATTS
    ) {
      next.min_flow_watts = data.min_flow_watts;
    } else {
      delete next.min_flow_watts;
    }

    if (data.invert_grid) next.invert_grid = true;
    else delete next.invert_grid;
    delete next.grid_import_sign;

    if (data.invert_battery) next.invert_battery = true;
    else delete next.invert_battery;
    delete next.battery_charge_sign;

    if (data.power_format && data.power_format !== 'watts') {
      next.power_format = data.power_format;
    } else {
      delete next.power_format;
    }

    const dec = Number(data.power_decimals);
    if (dec === 1 || dec === 2) {
      next.power_decimals = dec;
    } else {
      delete next.power_decimals;
    }

    if (data.animate_dots === false) next.animate_dots = false;
    else delete next.animate_dots;

    if (typeof data.flow_speed === 'number' && data.flow_speed !== 1) {
      next.flow_speed = data.flow_speed;
    } else {
      delete next.flow_speed;
    }

    if (data.show_home_mix_bar === false) next.show_home_mix_bar = false;
    else delete next.show_home_mix_bar;

    if (data.show_battery_bar === false) next.show_battery_bar = false;
    else delete next.show_battery_bar;

    if (data.show_status_pills === false) next.show_status_pills = false;
    else delete next.show_status_pills;

    this._emitConfig(next);
  }

  // --- Section 6: Appearance & Theme Colors ---
  private _appearanceData(): AppearanceFormData {
    const norm = normalizeConfig(this._config);
    return {
      title: norm.title,
      theme: norm.theme,
      language: norm.language,
      card_radius: norm.card_radius,
      outer_radius: norm.outer_radius,
      transparent_background: norm.transparent_background,
      demo_mode: norm.demo_mode,
    };
  }

  private _appearanceSchema() {
    const it = this._isItalian();
    return [
      { name: 'title', selector: { text: {} } },
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'theme',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  {
                    value: 'auto',
                    label: it ? 'Automatico (Home Assistant)' : 'Auto (Home Assistant)',
                  },
                  { value: 'dark', label: it ? 'Scuro (#1C1C1C)' : 'Dark (#1C1C1C)' },
                  { value: 'light', label: it ? 'Chiaro (#FFFFFF)' : 'Light (#FFFFFF)' },
                ],
              },
            },
          },
          {
            name: 'language',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: 'it', label: 'Italiano (SOLARE / RETE / CASA)' },
                  { value: 'en', label: 'English (SOLAR / GRID / HOME)' },
                ],
              },
            },
          },
          {
            name: 'card_radius',
            selector: {
              number: { min: 0, max: 32, step: 2, mode: 'slider', unit_of_measurement: 'px' },
            },
          },
          {
            name: 'outer_radius',
            selector: {
              number: { min: 0, max: 32, step: 2, mode: 'slider', unit_of_measurement: 'px' },
            },
          },
        ],
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'transparent_background', selector: { boolean: {} } },
          { name: 'demo_mode', selector: { boolean: {} } },
        ],
      },
    ];
  }

  private _onAppearanceChanged(data: AppearanceFormData): void {
    const next = this._cloneBaseConfig();
    if (data.title?.trim()) next.title = data.title.trim();
    else delete next.title;

    next.theme = data.theme ?? 'auto';

    if (data.language && data.language !== 'it') next.language = data.language;
    else delete next.language;

    if (typeof data.card_radius === 'number' && data.card_radius !== DEFAULT_CARD_RADIUS) {
      next.card_radius = data.card_radius;
    } else {
      delete next.card_radius;
    }

    if (typeof data.outer_radius === 'number' && data.outer_radius !== DEFAULT_OUTER_RADIUS) {
      next.outer_radius = data.outer_radius;
    } else {
      delete next.outer_radius;
    }

    if (data.transparent_background) next.transparent_background = true;
    else delete next.transparent_background;

    if (data.demo_mode) next.demo_mode = true;
    else delete next.demo_mode;

    this._emitConfig(next);
  }

  private _setThemeColorField(
    field:
      | 'background_color'
      | 'card_background_color'
      | 'border_color'
      | 'background_color_dark'
      | 'card_background_color_dark'
      | 'border_color_dark'
      | 'background_color_light'
      | 'card_background_color_light'
      | 'border_color_light',
    hex: string | undefined,
  ): void {
    const next = this._cloneBaseConfig();
    if (hex) {
      next[field] = hex;
    } else {
      delete next[field];
    }
    this._emitConfig(next);
  }

  private _resetAllThemeColors(): void {
    const next = this._cloneBaseConfig();
    delete next.background_color;
    delete next.card_background_color;
    delete next.border_color;
    delete next.background_color_dark;
    delete next.card_background_color_dark;
    delete next.border_color_dark;
    delete next.background_color_light;
    delete next.card_background_color_light;
    delete next.border_color_light;
    this._emitConfig(next);
  }

  private _renderThemeColorsBlock(): TemplateResult {
    const it = this._isItalian();
    const norm = normalizeConfig(this._config);
    const hasLegacyGlobal = Boolean(
      norm.background_color || norm.card_background_color || norm.border_color,
    );
    const hasAnyThemeColor =
      hasLegacyGlobal ||
      Boolean(
        norm.background_color_dark ||
          norm.card_background_color_dark ||
          norm.border_color_dark ||
          norm.background_color_light ||
          norm.card_background_color_light ||
          norm.border_color_light,
      );

    return html`
      <div class="color-group">
        <div class="color-group-title">
          ${it ? 'Colori Tema Scuro (Dark)' : 'Dark Theme Colors'}
        </div>
        ${this._renderColorControl(
          it ? 'Sfondo canvas (Scuro)' : 'Canvas Background (Dark)',
          norm.background_color_dark,
          DARK_PALETTE.pageBg,
          (hex) => this._setThemeColorField('background_color_dark', hex),
          () => this._setThemeColorField('background_color_dark', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Sfondo riquadri (Scuro)' : 'Tile Background (Dark)',
          norm.card_background_color_dark,
          DARK_PALETTE.cardBg,
          (hex) => this._setThemeColorField('card_background_color_dark', hex),
          () => this._setThemeColorField('card_background_color_dark', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Bordi inattivi (Scuro)' : 'Idle Borders (Dark)',
          norm.border_color_dark,
          DARK_PALETTE.cardBorder,
          (hex) => this._setThemeColorField('border_color_dark', hex),
          () => this._setThemeColorField('border_color_dark', undefined),
        )}
      </div>

      <div class="color-group">
        <div class="color-group-title">
          ${it ? 'Colori Tema Chiaro (Light)' : 'Light Theme Colors'}
        </div>
        ${this._renderColorControl(
          it ? 'Sfondo canvas (Chiaro)' : 'Canvas Background (Light)',
          norm.background_color_light,
          LIGHT_PALETTE.pageBg,
          (hex) => this._setThemeColorField('background_color_light', hex),
          () => this._setThemeColorField('background_color_light', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Sfondo riquadri (Chiaro)' : 'Tile Background (Light)',
          norm.card_background_color_light,
          LIGHT_PALETTE.cardBg,
          (hex) => this._setThemeColorField('card_background_color_light', hex),
          () => this._setThemeColorField('card_background_color_light', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Bordi inattivi (Chiaro)' : 'Idle Borders (Light)',
          norm.border_color_light,
          LIGHT_PALETTE.cardBorder,
          (hex) => this._setThemeColorField('border_color_light', hex),
          () => this._setThemeColorField('border_color_light', undefined),
        )}
      </div>

      ${hasLegacyGlobal
        ? html`
            <div class="color-group">
              <div class="color-group-title">
                ${it
                  ? 'Override globali YAML (applicati a entrambi i temi)'
                  : 'Global YAML Overrides (both themes)'}
              </div>
              ${norm.background_color
                ? this._renderColorControl(
                    it ? 'Sfondo globale (background_color)' : 'Global Background',
                    norm.background_color,
                    DARK_PALETTE.pageBg,
                    (hex) => this._setThemeColorField('background_color', hex),
                    () => this._setThemeColorField('background_color', undefined),
                  )
                : html``}
              ${norm.card_background_color
                ? this._renderColorControl(
                    it ? 'Sfondo riquadri globale' : 'Global Tile Background',
                    norm.card_background_color,
                    DARK_PALETTE.cardBg,
                    (hex) => this._setThemeColorField('card_background_color', hex),
                    () => this._setThemeColorField('card_background_color', undefined),
                  )
                : html``}
              ${norm.border_color
                ? this._renderColorControl(
                    it ? 'Bordi globali' : 'Global Border',
                    norm.border_color,
                    DARK_PALETTE.cardBorder,
                    (hex) => this._setThemeColorField('border_color', hex),
                    () => this._setThemeColorField('border_color', undefined),
                  )
                : html``}
            </div>
          `
        : html``}

      <div class="section-actions">
        <button
          type="button"
          class="btn-secondary"
          ?disabled=${!hasAnyThemeColor}
          @click=${() => this._resetAllThemeColors()}
        >
          ${it ? '↺ Ripristina tutti gli sfondi/bordi default' : '↺ Reset All Background & Border Colors'}
        </button>
      </div>
    `;
  }

  private _renderNodesColorsBlock(): TemplateResult {
    const it = this._isItalian();
    const norm = normalizeConfig(this._config);
    const isLight =
      norm.theme === 'light' || (norm.theme === 'auto' && this.hass?.themes?.darkMode === false);
    const paletteDefaults = isLight ? LIGHT_PALETTE : DARK_PALETTE;

    return html`
      <div class="color-group">
        <div class="color-group-title">
          ${it ? 'Colori nodi (con reset singolo)' : 'Node Colors (individual reset)'}
        </div>
        ${this._renderColorControl(
          it ? 'Solare' : 'Solar',
          norm.nodes.pv.color,
          paletteDefaults.pv,
          (hex) => this._setNodeColor('pv', 'color', hex),
          () => this._setNodeColor('pv', 'color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Perdite' : 'Losses',
          norm.nodes.losses.color,
          paletteDefaults.losses,
          (hex) => this._setNodeColor('losses', 'color', hex),
          () => this._setNodeColor('losses', 'color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Rete (Prelievo)' : 'Grid (Import)',
          norm.nodes.grid.color,
          paletteDefaults.gridIn,
          (hex) => this._setNodeColor('grid', 'color', hex),
          () => this._setNodeColor('grid', 'color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Rete (Immissione)' : 'Grid (Export)',
          norm.nodes.grid.export_color,
          paletteDefaults.gridOut,
          (hex) => this._setNodeColor('grid', 'export_color', hex),
          () => this._setNodeColor('grid', 'export_color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Casa' : 'Home',
          norm.nodes.home.color,
          paletteDefaults.home,
          (hex) => this._setNodeColor('home', 'color', hex),
          () => this._setNodeColor('home', 'color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Batteria (Carica)' : 'Battery (Charge)',
          norm.nodes.battery.color,
          paletteDefaults.battChg,
          (hex) => this._setNodeColor('battery', 'color', hex),
          () => this._setNodeColor('battery', 'color', undefined),
        )}
        ${this._renderColorControl(
          it ? 'Batteria (Scarica)' : 'Battery (Discharge)',
          norm.nodes.battery.discharge_color,
          paletteDefaults.battDis,
          (hex) => this._setNodeColor('battery', 'discharge_color', hex),
          () => this._setNodeColor('battery', 'discharge_color', undefined),
        )}
      </div>
    `;
  }

  private _renderHaSection<T extends object>(
    data: T,
    schema: unknown[],
    onChange: (val: T) => void,
  ): TemplateResult {
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${(ev: CustomEvent<{ value: T }>) => {
          ev.stopPropagation();
          if (ev.detail?.value) {
            onChange(ev.detail.value);
          }
        }}
      ></ha-form>
    `;
  }

  private _renderFallbackEditor(): TemplateResult {
    const it = this._isItalian();
    const mainData = this._mainEntitiesData();
    const extra0 = this._extraLoadData(0);
    const extra1 = this._extraLoadData(1);
    const appData = this._appearanceData();

    const entityKeys: Array<keyof EntitiesConfig> = [
      'pv_power',
      'grid_power',
      'battery_soc',
      'battery_power',
      'battery_autonomy',
      'load_power',
      'inverter_losses',
    ];

    return html`
      <div class="sections">
        <details class="section" open>
          <summary>${it ? '1. Entità principali' : '1. Core Entities'}</summary>
          <div class="section-body fallback-form">
            ${entityKeys.map(
              (key) => html`
                <label class="field">
                  <span>${this._computeLabel({ name: key })}</span>
                  <input
                    type="text"
                    .value=${mainData[key] ?? ''}
                    placeholder="sensor.example"
                    @change=${(e: Event) =>
                      this._onMainEntitiesChanged({
                        ...mainData,
                        [key]: (e.target as HTMLInputElement).value,
                      })}
                  />
                </label>
              `,
            )}
            <div class="row-2">
              <label class="field">
                <span>${this._computeLabel({ name: 'battery_width' })}</span>
                <select
                  .value=${mainData.battery_width ?? '168'}
                  @change=${(e: Event) =>
                    this._onMainEntitiesChanged({
                      ...mainData,
                      battery_width: (e.target as HTMLSelectElement).value,
                    })}
                >
                  <option value="168">${it ? 'Compatta (168px)' : 'Compact (168px)'}</option>
                  <option value="272">${it ? 'Centrata (272px)' : 'Centered (272px)'}</option>
                  <option value="354">${it ? 'Allineata SX (354px)' : 'Left-aligned (354px)'}</option>
                  <option value="452">${it ? 'Piena (452px)' : 'Full width (452px)'}</option>
                </select>
              </label>
              <label class="field">
                <span>${this._computeLabel({ name: 'battery_capacity_kwh' })}</span>
                <input
                  type="number"
                  min="0"
                  max="200"
                  step="0.5"
                  .value=${String(mainData.battery_capacity_kwh ?? 0)}
                  @change=${(e: Event) =>
                    this._onMainEntitiesChanged({
                      ...mainData,
                      battery_capacity_kwh: Number((e.target as HTMLInputElement).value) || 0,
                    })}
                />
              </label>
            </div>
          </div>
        </details>

        ${([0, 1] as const).map((idx) => {
          const data = idx === 0 ? extra0 : extra1;
          const customCol = normalizeColor(this._config?.individual?.[idx]?.color);
          return html`
            <details class="section">
              <summary>
                ${it ? `Carico Extra ${idx + 1}` : `Extra Load ${idx + 1}`}
                ${data.entity ? html`<span class="summary-tag">${data.name}</span>` : html``}
              </summary>
              <div class="section-body fallback-form">
                <label class="field">
                  <span>${this._computeLabel({ name: 'entity' })}</span>
                  <input
                    type="text"
                    .value=${data.entity ?? ''}
                    placeholder="sensor.wallbox_power"
                    @change=${(e: Event) =>
                      this._onExtraLoadChanged(idx, {
                        ...data,
                        entity: (e.target as HTMLInputElement).value,
                      })}
                  />
                </label>
                <div class="row-2">
                  <label class="field">
                    <span>${this._computeLabel({ name: 'name' })}</span>
                    <input
                      type="text"
                      .value=${data.name ?? ''}
                      @change=${(e: Event) =>
                        this._onExtraLoadChanged(idx, {
                          ...data,
                          name: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </label>
                  <label class="field">
                    <span>${this._computeLabel({ name: 'icon' })}</span>
                    <input
                      type="text"
                      .value=${data.icon ?? ''}
                      placeholder="mdi:car-electric"
                      @change=${(e: Event) =>
                        this._onExtraLoadChanged(idx, {
                          ...data,
                          icon: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </label>
                </div>
                ${this._renderColorControl(
                  it ? 'Colore accento' : 'Accent Color',
                  customCol,
                  DEFAULT_EXTRA_LOADS[idx].color,
                  (hex) => this._setExtraLoadColor(idx, hex),
                  () => this._setExtraLoadColor(idx, undefined),
                )}
              </div>
            </details>
          `;
        })}

        <details class="section">
          <summary>${it ? 'Aspetto, Tema e Colori' : 'Appearance, Theme & Colors'}</summary>
          <div class="section-body fallback-form">
            <label class="field">
              <span>${this._computeLabel({ name: 'theme' })}</span>
              <select
                .value=${appData.theme ?? 'auto'}
                @change=${(e: Event) =>
                  this._onAppearanceChanged({
                    ...appData,
                    theme: (e.target as HTMLSelectElement).value as ThemeMode,
                  })}
              >
                <option value="auto">auto</option>
                <option value="dark">dark</option>
                <option value="light">light</option>
              </select>
            </label>
            <label class="field">
              <span>${this._computeLabel({ name: 'language' })}</span>
              <select
                .value=${appData.language ?? 'it'}
                @change=${(e: Event) =>
                  this._onAppearanceChanged({
                    ...appData,
                    language: (e.target as HTMLSelectElement).value as CardLanguage,
                  })}
              >
                <option value="it">Italiano</option>
                <option value="en">English</option>
              </select>
            </label>
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `;
  }

  protected render(): TemplateResult {
    if (!this._config) {
      return html``;
    }

    if (!this._hasHaForm || !this.hass) {
      return this._renderFallbackEditor();
    }

    const it = this._isItalian();
    const extra0Configured = Boolean(this._config.individual?.[0]?.entity);
    const extra1Configured = Boolean(this._config.individual?.[1]?.entity);

    return html`
      <div class="sections">
        <details class="section" open>
          <summary>${it ? '1. Entità principali e nodi attivi' : '1. Core Entities & Nodes'}</summary>
          <div class="section-body">
            ${this._renderHaSection(this._mainEntitiesData(), this._mainEntitiesSchema(), (val) =>
              this._onMainEntitiesChanged(val),
            )}
          </div>
        </details>

        ${([0, 1] as const).map((idx) => {
          const isConfigured = idx === 0 ? extra0Configured : extra1Configured;
          const customColor = normalizeColor(this._config?.individual?.[idx]?.color);
          const defaultColor = DEFAULT_EXTRA_LOADS[idx].color;
          return html`
            <details class="section">
              <summary>
                ${idx === 0
                  ? it
                    ? '2. Carico Extra 1 (es. Auto / Wallbox)'
                    : '2. Extra Load 1 (e.g. EV Charger)'
                  : it
                    ? '3. Carico Extra 2 (es. Pompa di Calore)'
                    : '3. Extra Load 2 (e.g. Heat Pump)'}
                ${isConfigured
                  ? html`<span class="summary-tag">${this._config?.individual?.[idx]?.name || 'ON'}</span>`
                  : html``}
              </summary>
              <div class="section-body">
                ${this._renderHaSection(this._extraLoadData(idx), this._extraLoadSchema(), (val) =>
                  this._onExtraLoadChanged(idx, val),
                )}
                ${this._renderColorControl(
                  it ? 'Colore accento carico' : 'Load Accent Color',
                  customColor,
                  defaultColor,
                  (hex) => this._setExtraLoadColor(idx, hex),
                  () => this._setExtraLoadColor(idx, undefined),
                )}
                ${this._config?.individual?.[idx]
                  ? html`
                      <div class="section-actions">
                        <button
                          type="button"
                          class="btn-secondary"
                          @click=${() => this._clearExtraLoad(idx)}
                        >
                          ${it ? `Rimuovi Carico Extra ${idx + 1}` : `Remove Extra Load ${idx + 1}`}
                        </button>
                      </div>
                    `
                  : html``}
              </div>
            </details>
          `;
        })}

        <details class="section">
          <summary>
            ${it
              ? '4. Personalizzazione Nodi (Titoli, Icone, Colori)'
              : '4. Node Customization (Titles, Icons, Colors)'}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._nodesData(), this._nodesSchema(), (val) =>
              this._onNodesChanged(val),
            )}
            ${this._renderNodesColorsBlock()}
            <div class="section-actions">
              <button
                type="button"
                class="btn-secondary"
                ?disabled=${!this._config.nodes}
                @click=${() => this._resetNodes()}
              >
                ${it ? '↺ Ripristina tutti i nodi predefiniti' : '↺ Reset All Nodes to Default'}
              </button>
            </div>
          </div>
        </details>

        <details class="section">
          <summary>
            ${it ? '5. Flussi, Soglie, Segni e Unità' : '5. Flows, Thresholds & Units'}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._flowsData(), this._flowsSchema(), (val) =>
              this._onFlowsChanged(val),
            )}
          </div>
        </details>

        <details class="section">
          <summary>
            ${it ? '6. Aspetto, Tema e Colori' : '6. Appearance, Theme & Colors'}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._appearanceData(), this._appearanceSchema(), (val) =>
              this._onAppearanceChanged(val),
            )}
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `;
  }

  public static styles = css`
    :host {
      display: block;
    }

    .sections {
      display: grid;
      gap: 10px;
    }

    .section {
      border: 1px solid var(--divider-color, #334155);
      border-radius: 10px;
      overflow: hidden;
      background: var(--card-background-color, transparent);
    }

    .section summary {
      cursor: pointer;
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      user-select: none;
      list-style: none;
    }

    .section summary::-webkit-details-marker {
      display: none;
    }

    .section summary::after {
      content: '▾';
      font-size: 12px;
      opacity: 0.7;
      transition: transform 120ms ease;
    }

    .section:not([open]) summary::after {
      transform: rotate(-90deg);
    }

    .summary-tag {
      margin-left: auto;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.16);
      color: var(--primary-color, #38bdf8);
    }

    .section-body {
      padding: 4px 14px 14px;
      display: grid;
      gap: 12px;
    }

    ha-form {
      display: block;
      width: 100%;
    }

    .color-group {
      border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.24));
      border-radius: 8px;
      padding: 10px 12px;
      display: grid;
      gap: 8px;
    }

    .color-group-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color, #94a3b8);
      letter-spacing: 0.02em;
    }

    .color-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 4px 0;
    }

    .color-meta {
      display: grid;
      gap: 2px;
    }

    .color-label {
      font-size: 13px;
      font-weight: 500;
    }

    .color-hex {
      font-family: monospace;
      font-size: 11px;
      color: var(--secondary-text-color, #94a3b8);
    }

    .color-hex.is-custom {
      color: var(--primary-color, #38bdf8);
      font-weight: 600;
    }

    .color-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .color-picker {
      width: 40px;
      height: 28px;
      padding: 1px 2px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      cursor: pointer;
    }

    .btn-reset {
      padding: 4px 9px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-reset:hover:not(:disabled) {
      border-color: var(--primary-color, #38bdf8);
      color: var(--primary-color, #38bdf8);
    }

    .btn-reset:disabled {
      opacity: 0.38;
      cursor: default;
    }

    .section-actions {
      display: flex;
      justify-content: flex-end;
    }

    .btn-secondary {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }

    .btn-secondary:hover:not(:disabled) {
      border-color: var(--primary-color, #38bdf8);
    }

    .btn-secondary:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .fallback-form {
      display: grid;
      gap: 10px;
    }

    .row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .field {
      display: grid;
      gap: 4px;
      font-size: 12px;
    }

    .field input,
    .field select {
      padding: 7px 9px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'another-power-flow-card-ha-editor': AnotherPowerFlowCardEditor;
  }
}
