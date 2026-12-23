import { LitElement, css, html, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  EDITOR_TAG,
} from './constants';
import { normalizeConfig } from './flow';
import type {
  AnotherPowerFlowCardConfig,
  CardLanguage,
  EntitiesConfig,
  HomeAssistant,
} from './types';

interface EditorFormData {
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  load_power?: string;
  inverter_losses?: string;
  title?: string;
  theme?: 'auto' | 'dark' | 'light';
  language?: CardLanguage;
  power_format?: 'watts' | 'auto_kw';
  grid_import_threshold?: number;
  min_flow_watts?: number;
  show_clock?: boolean;
  invert_grid?: boolean;
  invert_battery?: boolean;
  animate_dots?: boolean;
  transparent_background?: boolean;
  demo_mode?: boolean;
}

const LABELS_IT: Record<string, string> = {
  pv_power: 'Sensore Potenza Solare (PV)',
  grid_power: 'Sensore Potenza Rete',
  battery_soc: 'Sensore Batteria SOC (%)',
  battery_power: 'Sensore Potenza Batteria',
  load_power: 'Sensore Carico Casa',
  inverter_losses: 'Sensore Perdite Inverter (opzionale)',
  title: 'Titolo Card (opzionale)',
  theme: 'Tema',
  language: 'Lingua etichette card',
  power_format: 'Formato potenza',
  grid_import_threshold: 'Soglia prelievo Rete / PRELEVA (W)',
  min_flow_watts: 'Soglia minima flusso animato (W)',
  show_clock: 'Mostra riquadro Ora e Data',
  invert_grid: 'Inverti segno Rete (grid_import_sign = -1)',
  invert_battery: 'Inverti segno Batteria (battery_charge_sign = -1)',
  animate_dots: 'Anima indicatori sui flussi',
  transparent_background: 'Sfondo card trasparente',
  demo_mode: 'Modalità Demo',
};

const LABELS_EN: Record<string, string> = {
  pv_power: 'Solar Power Entity (PV)',
  grid_power: 'Grid Power Entity',
  battery_soc: 'Battery SOC Entity (%)',
  battery_power: 'Battery Power Entity',
  load_power: 'Home Load Power Entity',
  inverter_losses: 'Inverter Losses Entity (optional)',
  title: 'Card Title (optional)',
  theme: 'Theme',
  language: 'Card Label Language',
  power_format: 'Power Format',
  grid_import_threshold: 'Grid Import Threshold (W)',
  min_flow_watts: 'Minimum Flow Threshold (W)',
  show_clock: 'Show Date & Time Card',
  invert_grid: 'Invert Grid Sign (grid_import_sign = -1)',
  invert_battery: 'Invert Battery Sign (battery_charge_sign = -1)',
  animate_dots: 'Animate Flow Pulses',
  transparent_background: 'Transparent Card Background',
  demo_mode: 'Demo Mode',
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
    return Boolean(this.hass?.language?.toLowerCase().startsWith('it') ?? true);
  }

  private _toFormData(): EditorFormData {
    const norm = normalizeConfig(this._config);
    return {
      pv_power: norm.entities.pv_power || undefined,
      grid_power: norm.entities.grid_power || undefined,
      battery_soc: norm.entities.battery_soc || undefined,
      battery_power: norm.entities.battery_power || undefined,
      load_power: norm.entities.load_power || undefined,
      inverter_losses: norm.entities.inverter_losses || undefined,
      title: norm.title,
      theme: norm.theme,
      language: norm.language,
      power_format: norm.power_format,
      grid_import_threshold: norm.grid_import_threshold,
      min_flow_watts: norm.min_flow_watts,
      show_clock: norm.show_clock,
      invert_grid: norm.invert_grid,
      invert_battery: norm.invert_battery,
      animate_dots: norm.animate_dots,
      transparent_background: norm.transparent_background,
      demo_mode: norm.demo_mode,
    };
  }

  private _buildSchema() {
    const it = this._isItalian();
    return [
      {
        name: 'pv_power',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'grid_power',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'battery_soc',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'battery_power',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'load_power',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'inverter_losses',
        selector: { entity: { domain: ['sensor', 'input_number', 'number'] } },
      },
      {
        name: 'title',
        selector: { text: {} },
      },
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
            name: 'power_format',
            selector: {
              select: {
                mode: 'dropdown',
                options: [
                  { value: 'watts', label: 'Watt (%.0f W)' },
                  { value: 'auto_kw', label: 'Auto kW (>= 1000 W)' },
                ],
              },
            },
          },
          {
            name: 'grid_import_threshold',
            selector: {
              number: { min: 0, max: 500, step: 5, mode: 'box', unit_of_measurement: 'W' },
            },
          },
          {
            name: 'min_flow_watts',
            selector: {
              number: { min: 0, max: 500, step: 5, mode: 'box', unit_of_measurement: 'W' },
            },
          },
        ],
      },
      {
        name: 'show_clock',
        selector: { boolean: {} },
      },
      {
        name: 'invert_grid',
        selector: { boolean: {} },
      },
      {
        name: 'invert_battery',
        selector: { boolean: {} },
      },
      {
        name: 'animate_dots',
        selector: { boolean: {} },
      },
      {
        name: 'transparent_background',
        selector: { boolean: {} },
      },
      {
        name: 'demo_mode',
        selector: { boolean: {} },
      },
    ];
  }

  private _computeLabel = (schema: { name?: string }): string => {
    const key = schema.name ?? '';
    const dict = this._isItalian() ? LABELS_IT : LABELS_EN;
    return dict[key] ?? key;
  };

  private _emitFormData(data: EditorFormData): void {
    const entities: EntitiesConfig = {};
    const entityKeys: Array<keyof EntitiesConfig> = [
      'pv_power',
      'grid_power',
      'battery_soc',
      'battery_power',
      'load_power',
      'inverter_losses',
    ];
    for (const key of entityKeys) {
      const value = data[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        entities[key] = value.trim();
      }
    }

    const nextConfig: AnotherPowerFlowCardConfig = {
      type: this._config?.type ?? 'custom:another-power-flow-card-ha',
      entities,
      theme: data.theme ?? 'auto',
    };

    const title = data.title?.trim();
    if (title) {
      nextConfig.title = title;
    }
    if (data.language && data.language !== 'it') {
      nextConfig.language = data.language;
    }
    if (data.show_clock === false) {
      nextConfig.show_clock = false;
    }
    if (data.invert_grid) {
      nextConfig.invert_grid = true;
    }
    if (data.invert_battery) {
      nextConfig.invert_battery = true;
    }
    if (data.power_format && data.power_format !== 'watts') {
      nextConfig.power_format = data.power_format;
    }
    if (
      typeof data.grid_import_threshold === 'number' &&
      Number.isFinite(data.grid_import_threshold) &&
      data.grid_import_threshold !== DEFAULT_GRID_IMPORT_THRESHOLD_WATTS
    ) {
      nextConfig.grid_import_threshold = data.grid_import_threshold;
    }
    if (
      typeof data.min_flow_watts === 'number' &&
      Number.isFinite(data.min_flow_watts) &&
      data.min_flow_watts !== DEFAULT_MIN_FLOW_WATTS
    ) {
      nextConfig.min_flow_watts = data.min_flow_watts;
    }
    if (data.animate_dots === false) {
      nextConfig.animate_dots = false;
    }
    if (data.transparent_background) {
      nextConfig.transparent_background = true;
    }
    if (data.demo_mode) {
      nextConfig.demo_mode = true;
    }

    this._config = nextConfig;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _handleHaFormChanged(ev: CustomEvent<{ value: EditorFormData }>): void {
    ev.stopPropagation();
    if (ev.detail?.value) {
      this._emitFormData(ev.detail.value);
    }
  }

  private _handleFallbackInput(
    key: keyof EditorFormData,
    value: string | boolean | number,
  ): void {
    const current = this._toFormData();
    this._emitFormData({
      ...current,
      [key]: value,
    });
  }

  protected render(): TemplateResult {
    if (!this._config) {
      return html``;
    }

    const data = this._toFormData();
    if (this._hasHaForm && this.hass) {
      return html`
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${this._buildSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._handleHaFormChanged}
        ></ha-form>
      `;
    }

    const labels = this._isItalian() ? LABELS_IT : LABELS_EN;
    const textKeys: Array<keyof EntitiesConfig> = [
      'pv_power',
      'grid_power',
      'battery_soc',
      'battery_power',
      'load_power',
      'inverter_losses',
    ];

    return html`
      <div class="fallback-form">
        ${textKeys.map(
          (key) => html`
            <label class="field">
              <span>${labels[key]}</span>
              <input
                type="text"
                .value=${data[key] ?? ''}
                placeholder="sensor.example"
                @change=${(e: Event) =>
                  this._handleFallbackInput(key, (e.target as HTMLInputElement).value)}
              />
            </label>
          `,
        )}
        <label class="field">
          <span>${labels.theme}</span>
          <select
            .value=${data.theme ?? 'auto'}
            @change=${(e: Event) =>
              this._handleFallbackInput('theme', (e.target as HTMLSelectElement).value)}
          >
            <option value="auto">auto</option>
            <option value="dark">dark</option>
            <option value="light">light</option>
          </select>
        </label>
      </div>
    `;
  }

  public static styles = css`
    :host {
      display: block;
    }
    ha-form {
      display: block;
      width: 100%;
    }
    .fallback-form {
      display: grid;
      gap: 12px;
    }
    .field {
      display: grid;
      gap: 4px;
      font-size: 13px;
    }
    .field input,
    .field select {
      padding: 8px 10px;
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
