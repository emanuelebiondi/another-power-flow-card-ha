import { LitElement, css, html, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  DEFAULT_CARD_RADIUS,
  DEFAULT_EXTRA_LOADS,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  DEFAULT_OUTER_RADIUS,
  EDITOR_TAG,
} from './constants';
import { hexToRgbTuple, normalizeColor, normalizeConfig } from './flow';
import type {
  AnotherPowerFlowCardConfig,
  CardLanguage,
  ColorValue,
  EntitiesConfig,
  HomeAssistant,
  IndividualLoadConfig,
  NodesCustomizationConfig,
  PowerFormat,
  ThemeMode,
} from './types';

type RGBTuple = [number, number, number];

interface MainEntitiesFormData {
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  load_power?: string;
  inverter_losses?: string;
  show_solar?: boolean;
  show_losses?: boolean;
  show_battery?: boolean;
}

interface ExtraLoadFormData {
  entity?: string;
  name?: string;
  icon?: string;
  color?: RGBTuple;
  secondary_entity?: string;
  max_power?: number;
  threshold?: number;
  show_zero?: boolean;
  show_home_percent?: boolean;
  subtract_from_home?: boolean;
  invert_sign?: boolean;
}

interface NodesFormData {
  pv_name?: string;
  pv_icon?: string;
  pv_color?: RGBTuple;
  losses_name?: string;
  losses_icon?: string;
  losses_color?: RGBTuple;
  grid_name?: string;
  grid_icon?: string;
  grid_color?: RGBTuple;
  grid_export_color?: RGBTuple;
  home_name?: string;
  home_icon?: string;
  home_color?: RGBTuple;
  battery_name?: string;
  battery_icon?: string;
  battery_color?: RGBTuple;
  battery_discharge_color?: RGBTuple;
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
  background_color?: RGBTuple;
  card_background_color?: RGBTuple;
  border_color?: RGBTuple;
  demo_mode?: boolean;
}

const LABELS_IT: Record<string, string> = {
  pv_power: 'Sensore Potenza Solare (PV)',
  grid_power: 'Sensore Potenza Rete',
  battery_soc: 'Sensore Batteria SOC (%)',
  battery_power: 'Sensore Potenza Batteria',
  load_power: 'Sensore Carico Casa',
  inverter_losses: 'Sensore Perdite Inverter (opzionale)',
  show_solar: 'Mostra riquadro Solare',
  show_losses: 'Mostra riquadro Perdite',
  show_battery: 'Mostra riquadro Batteria',
  entity: 'Sensore potenza carico',
  name: 'Titolo riquadro',
  icon: 'Icona MDI',
  color: 'Colore accento',
  secondary_entity: 'Entità secondaria / badge (opzionale)',
  max_power: 'Potenza massima barra (W, 0 = barra fissa)',
  threshold: 'Soglia attivazione flusso (W)',
  show_zero: 'Mostra riquadro anche a 0 W',
  show_home_percent: 'Mostra % sul carico Casa (se senza badge)',
  subtract_from_home: 'Sottrai questo consumo dal totale Casa',
  invert_sign: 'Inverti segno sensore',
  pv_name: 'Solare — Titolo',
  pv_icon: 'Solare — Icona',
  pv_color: 'Solare — Colore',
  losses_name: 'Perdite — Titolo',
  losses_icon: 'Perdite — Icona',
  losses_color: 'Perdite — Colore',
  grid_name: 'Rete — Titolo',
  grid_icon: 'Rete — Icona',
  grid_color: 'Rete — Colore Prelievo',
  grid_export_color: 'Rete — Colore Immissione',
  home_name: 'Casa — Titolo',
  home_icon: 'Casa — Icona',
  home_color: 'Casa — Colore',
  battery_name: 'Batteria — Titolo (senza pillole)',
  battery_icon: 'Batteria — Icona',
  battery_color: 'Batteria — Colore Carica',
  battery_discharge_color: 'Batteria — Colore Scarica',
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
  background_color: 'Colore sfondo canvas (opzionale)',
  card_background_color: 'Colore sfondo riquadri (opzionale)',
  border_color: 'Colore bordi inattivi (opzionale)',
  demo_mode: 'Modalità Demo (anteprima con dati simulati)',
};

const LABELS_EN: Record<string, string> = {
  pv_power: 'Solar Power Entity (PV)',
  grid_power: 'Grid Power Entity',
  battery_soc: 'Battery SOC Entity (%)',
  battery_power: 'Battery Power Entity',
  load_power: 'Home Load Power Entity',
  inverter_losses: 'Inverter Losses Entity (optional)',
  show_solar: 'Show Solar Tile',
  show_losses: 'Show Losses Tile',
  show_battery: 'Show Battery Tile',
  entity: 'Load Power Entity',
  name: 'Tile Title',
  icon: 'MDI Icon',
  color: 'Accent Color',
  secondary_entity: 'Secondary / Badge Entity (optional)',
  max_power: 'Max Bar Power (W, 0 = solid accent)',
  threshold: 'Flow Activation Threshold (W)',
  show_zero: 'Show Tile at 0 W',
  show_home_percent: 'Show % of Home Load (when no badge)',
  subtract_from_home: 'Subtract Power from Home Total',
  invert_sign: 'Invert Sensor Sign',
  pv_name: 'Solar — Title',
  pv_icon: 'Solar — Icon',
  pv_color: 'Solar — Color',
  losses_name: 'Losses — Title',
  losses_icon: 'Losses — Icon',
  losses_color: 'Losses — Color',
  grid_name: 'Grid — Title',
  grid_icon: 'Grid — Icon',
  grid_color: 'Grid — Import Color',
  grid_export_color: 'Grid — Export Color',
  home_name: 'Home — Title',
  home_icon: 'Home — Icon',
  home_color: 'Home — Color',
  battery_name: 'Battery — Title (when pills hidden)',
  battery_icon: 'Battery — Icon',
  battery_color: 'Battery — Charge Color',
  battery_discharge_color: 'Battery — Discharge Color',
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
  background_color: 'Custom Canvas Background Color',
  card_background_color: 'Custom Tile Background Color',
  border_color: 'Custom Idle Border Color',
  demo_mode: 'Demo Mode (simulated preview)',
};

function toOptionalRgb(val: ColorValue | undefined): RGBTuple | undefined {
  const hex = normalizeColor(val);
  return hex ? hexToRgbTuple(hex) : undefined;
}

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
      nodes: raw.nodes ? { ...raw.nodes } : undefined,
    };
  }

  // --- Section 1: Main Entities ---
  private _mainEntitiesData(): MainEntitiesFormData {
    const norm = normalizeConfig(this._config);
    return {
      pv_power: norm.entities.pv_power || undefined,
      grid_power: norm.entities.grid_power || undefined,
      battery_soc: norm.entities.battery_soc || undefined,
      battery_power: norm.entities.battery_power || undefined,
      load_power: norm.entities.load_power || undefined,
      inverter_losses: norm.entities.inverter_losses || undefined,
      show_solar: norm.show_solar,
      show_losses: norm.show_losses,
      show_battery: norm.show_battery,
    };
  }

  private _mainEntitiesSchema() {
    const entitySel = { entity: { domain: ['sensor', 'input_number', 'number'] } };
    return [
      { name: 'pv_power', selector: entitySel },
      { name: 'grid_power', selector: entitySel },
      { name: 'battery_soc', selector: entitySel },
      { name: 'battery_power', selector: entitySel },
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
    // Remove flat aliases if present so YAML stays clean
    delete next.pv_power;
    delete next.grid_power;
    delete next.battery_soc;
    delete next.battery_power;
    delete next.load_power;
    delete next.inverter_losses;
    delete next.pv_power_entity;
    delete next.grid_power_entity;
    delete next.battery_soc_entity;
    delete next.battery_power_entity;
    delete next.load_power_entity;
    delete next.inverter_losses_entity;

    if (data.show_solar === false) next.show_solar = false;
    else delete next.show_solar;

    if (data.show_losses === false) next.show_losses = false;
    else delete next.show_losses;

    if (data.show_battery === false) next.show_battery = false;
    else delete next.show_battery;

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
      color: toOptionalRgb(raw?.color ?? preset.color),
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
          { name: 'color', selector: { color_rgb: {} } },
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

  private _onExtraLoadChanged(index: 0 | 1, data: ExtraLoadFormData): void {
    const next = this._cloneBaseConfig();
    const list: IndividualLoadConfig[] = [...(next.individual ?? [])];
    while (list.length <= index) {
      list.push({});
    }

    const item: IndividualLoadConfig = {};
    if (data.entity?.trim()) item.entity = data.entity.trim();
    if (data.name?.trim()) item.name = data.name.trim();
    if (data.icon?.trim()) item.icon = data.icon.trim();
    const hex = normalizeColor(data.color);
    if (hex) item.color = hex;
    if (data.secondary_entity?.trim()) item.secondary_entity = data.secondary_entity.trim();
    if (typeof data.max_power === 'number' && data.max_power > 0) item.max_power = data.max_power;
    if (typeof data.threshold === 'number' && data.threshold !== DEFAULT_MIN_FLOW_WATTS) {
      item.threshold = data.threshold;
    }
    if (data.show_zero === false) item.show_zero = false;
    if (data.show_home_percent === false) item.show_home_percent = false;
    if (data.subtract_from_home) item.subtract_from_home = true;
    if (data.invert_sign) item.invert_sign = true;

    list[index] = item;

    // Trim trailing completely empty slots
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
  private _nodesData(): NodesFormData {
    const nodes = this._config?.nodes ?? {};
    return {
      pv_name: nodes.pv?.name ?? '',
      pv_icon: nodes.pv?.icon ?? '',
      pv_color: toOptionalRgb(nodes.pv?.color),
      losses_name: nodes.losses?.name ?? '',
      losses_icon: nodes.losses?.icon ?? '',
      losses_color: toOptionalRgb(nodes.losses?.color),
      grid_name: nodes.grid?.name ?? '',
      grid_icon: nodes.grid?.icon ?? '',
      grid_color: toOptionalRgb(nodes.grid?.color),
      grid_export_color: toOptionalRgb(nodes.grid?.export_color),
      home_name: nodes.home?.name ?? '',
      home_icon: nodes.home?.icon ?? '',
      home_color: toOptionalRgb(nodes.home?.color),
      battery_name: nodes.battery?.name ?? '',
      battery_icon: nodes.battery?.icon ?? '',
      battery_color: toOptionalRgb(nodes.battery?.color),
      battery_discharge_color: toOptionalRgb(nodes.battery?.discharge_color),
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
          { name: 'pv_color', selector: { color_rgb: {} } },
          { name: 'losses_name', selector: { text: {} } },
          { name: 'losses_icon', selector: { icon: {} } },
          { name: 'losses_color', selector: { color_rgb: {} } },
          { name: 'grid_name', selector: { text: {} } },
          { name: 'grid_icon', selector: { icon: {} } },
          { name: 'grid_color', selector: { color_rgb: {} } },
          { name: 'grid_export_color', selector: { color_rgb: {} } },
          { name: 'home_name', selector: { text: {} } },
          { name: 'home_icon', selector: { icon: {} } },
          { name: 'home_color', selector: { color_rgb: {} } },
          { name: 'battery_name', selector: { text: {} } },
          { name: 'battery_icon', selector: { icon: {} } },
          { name: 'battery_color', selector: { color_rgb: {} } },
          { name: 'battery_discharge_color', selector: { color_rgb: {} } },
        ],
      },
    ];
  }

  private _onNodesChanged(data: NodesFormData): void {
    const next = this._cloneBaseConfig();
    const nodes: NodesCustomizationConfig = {};

    const pvColor = normalizeColor(data.pv_color);
    if (data.pv_name?.trim() || data.pv_icon?.trim() || pvColor) {
      nodes.pv = {};
      if (data.pv_name?.trim()) nodes.pv.name = data.pv_name.trim();
      if (data.pv_icon?.trim()) nodes.pv.icon = data.pv_icon.trim();
      if (pvColor) nodes.pv.color = pvColor;
    }

    const lossesColor = normalizeColor(data.losses_color);
    if (data.losses_name?.trim() || data.losses_icon?.trim() || lossesColor) {
      nodes.losses = {};
      if (data.losses_name?.trim()) nodes.losses.name = data.losses_name.trim();
      if (data.losses_icon?.trim()) nodes.losses.icon = data.losses_icon.trim();
      if (lossesColor) nodes.losses.color = lossesColor;
    }

    const gridColor = normalizeColor(data.grid_color);
    const gridExport = normalizeColor(data.grid_export_color);
    if (data.grid_name?.trim() || data.grid_icon?.trim() || gridColor || gridExport) {
      nodes.grid = {};
      if (data.grid_name?.trim()) nodes.grid.name = data.grid_name.trim();
      if (data.grid_icon?.trim()) nodes.grid.icon = data.grid_icon.trim();
      if (gridColor) nodes.grid.color = gridColor;
      if (gridExport) nodes.grid.export_color = gridExport;
    }

    const homeColor = normalizeColor(data.home_color);
    if (data.home_name?.trim() || data.home_icon?.trim() || homeColor) {
      nodes.home = {};
      if (data.home_name?.trim()) nodes.home.name = data.home_name.trim();
      if (data.home_icon?.trim()) nodes.home.icon = data.home_icon.trim();
      if (homeColor) nodes.home.color = homeColor;
    }

    const battColor = normalizeColor(data.battery_color);
    const battDis = normalizeColor(data.battery_discharge_color);
    if (data.battery_name?.trim() || data.battery_icon?.trim() || battColor || battDis) {
      nodes.battery = {};
      if (data.battery_name?.trim()) nodes.battery.name = data.battery_name.trim();
      if (data.battery_icon?.trim()) nodes.battery.icon = data.battery_icon.trim();
      if (battColor) nodes.battery.color = battColor;
      if (battDis) nodes.battery.discharge_color = battDis;
    }

    if (Object.keys(nodes).length > 0) {
      next.nodes = nodes;
    } else {
      delete next.nodes;
    }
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

  // --- Section 6: Appearance ---
  private _appearanceData(): AppearanceFormData {
    const norm = normalizeConfig(this._config);
    return {
      title: norm.title,
      theme: norm.theme,
      language: norm.language,
      card_radius: norm.card_radius,
      outer_radius: norm.outer_radius,
      transparent_background: norm.transparent_background,
      background_color: toOptionalRgb(this._config?.background_color),
      card_background_color: toOptionalRgb(this._config?.card_background_color),
      border_color: toOptionalRgb(this._config?.border_color),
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
                  { value: 'dark', label: it ? 'Scuro (#0B0F17)' : 'Dark (#0B0F17)' },
                  { value: 'light', label: it ? 'Chiaro (#ECF1F7)' : 'Light (#ECF1F7)' },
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
          { name: 'background_color', selector: { color_rgb: {} } },
          { name: 'card_background_color', selector: { color_rgb: {} } },
          { name: 'border_color', selector: { color_rgb: {} } },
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

    const bgHex = normalizeColor(data.background_color);
    if (bgHex) next.background_color = bgHex;
    else delete next.background_color;

    const cardBgHex = normalizeColor(data.card_background_color);
    if (cardBgHex) next.card_background_color = cardBgHex;
    else delete next.card_background_color;

    const bdHex = normalizeColor(data.border_color);
    if (bdHex) next.border_color = bdHex;
    else delete next.border_color;

    if (data.demo_mode) next.demo_mode = true;
    else delete next.demo_mode;

    this._emitConfig(next);
  }

  private _resetCustomColors(): void {
    const next = this._cloneBaseConfig();
    delete next.background_color;
    delete next.card_background_color;
    delete next.border_color;
    this._emitConfig(next);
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
      'load_power',
      'inverter_losses',
    ];

    return html`
      <div class="sections">
        <details class="section" open>
          <summary>${it ? 'Entità principali' : 'Core Entities'}</summary>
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
          </div>
        </details>

        ${([0, 1] as const).map((idx) => {
          const data = idx === 0 ? extra0 : extra1;
          const colorHex = normalizeColor(data.color, DEFAULT_EXTRA_LOADS[idx].color);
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
                <label class="field">
                  <span>${this._computeLabel({ name: 'color' })}</span>
                  <input
                    type="color"
                    .value=${colorHex}
                    @change=${(e: Event) =>
                      this._onExtraLoadChanged(idx, {
                        ...data,
                        color: hexToRgbTuple((e.target as HTMLInputElement).value),
                      })}
                  />
                </label>
              </div>
            </details>
          `;
        })}

        <details class="section">
          <summary>${it ? 'Aspetto e Tema' : 'Appearance & Theme'}</summary>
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
    const hasCustomColors = Boolean(
      this._config.background_color ||
        this._config.card_background_color ||
        this._config.border_color,
    );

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

        <details class="section">
          <summary>
            ${it ? '2. Carico Extra 1 (es. Auto / Wallbox)' : '2. Extra Load 1 (e.g. EV Charger)'}
            ${extra0Configured
              ? html`<span class="summary-tag">${this._config.individual?.[0]?.name || 'ON'}</span>`
              : html``}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._extraLoadData(0), this._extraLoadSchema(), (val) =>
              this._onExtraLoadChanged(0, val),
            )}
            ${this._config.individual?.[0]
              ? html`
                  <div class="section-actions">
                    <button type="button" class="btn-secondary" @click=${() => this._clearExtraLoad(0)}>
                      ${it ? 'Rimuovi Carico Extra 1' : 'Remove Extra Load 1'}
                    </button>
                  </div>
                `
              : html``}
          </div>
        </details>

        <details class="section">
          <summary>
            ${it ? '3. Carico Extra 2 (es. Pompa di Calore)' : '3. Extra Load 2 (e.g. Heat Pump)'}
            ${extra1Configured
              ? html`<span class="summary-tag">${this._config.individual?.[1]?.name || 'ON'}</span>`
              : html``}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._extraLoadData(1), this._extraLoadSchema(), (val) =>
              this._onExtraLoadChanged(1, val),
            )}
            ${this._config.individual?.[1]
              ? html`
                  <div class="section-actions">
                    <button type="button" class="btn-secondary" @click=${() => this._clearExtraLoad(1)}>
                      ${it ? 'Rimuovi Carico Extra 2' : 'Remove Extra Load 2'}
                    </button>
                  </div>
                `
              : html``}
          </div>
        </details>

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
            ${this._config.nodes
              ? html`
                  <div class="section-actions">
                    <button type="button" class="btn-secondary" @click=${() => this._resetNodes()}>
                      ${it ? 'Ripristina nodi predefiniti' : 'Reset Default Nodes'}
                    </button>
                  </div>
                `
              : html``}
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
            ${it ? '6. Aspetto, Tema e Bordi' : '6. Appearance, Theme & Radius'}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._appearanceData(), this._appearanceSchema(), (val) =>
              this._onAppearanceChanged(val),
            )}
            ${hasCustomColors
              ? html`
                  <div class="section-actions">
                    <button
                      type="button"
                      class="btn-secondary"
                      @click=${() => this._resetCustomColors()}
                    >
                      ${it ? 'Ripristina colori tema' : 'Reset Theme Colors'}
                    </button>
                  </div>
                `
              : html``}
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

    .btn-secondary:hover {
      border-color: var(--primary-color, #38bdf8);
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

    .field input[type='color'] {
      padding: 2px 4px;
      height: 34px;
      width: 72px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'another-power-flow-card-ha-editor': AnotherPowerFlowCardEditor;
  }
}
