import { LitElement, css, html, svg, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  CARD_TAG,
  CARD_VERSION,
  EDITOR_TAG,
  FLOW_SEGMENTS,
  NODE_GEOMETRY,
  SVG_VIEWBOX,
} from './constants';
import './editor';
import {
  computeFlowState,
  dotCoordinatesAtPhase,
  normalizeConfig,
  resolvePalette,
  stepPhase,
} from './flow';
import { renderOuterIcons } from './icons';
import type {
  AnotherPowerFlowCardConfig,
  ComputedFlowState,
  FlowPalette,
  FlowSegmentKey,
  HomeAssistant,
  NodeKey,
  NormalizedConfig,
} from './types';

interface CustomCardRegistration {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

declare global {
  interface Window {
    customCards?: CustomCardRegistration[];
  }
}

@customElement(CARD_TAG)
export class AnotherPowerFlowCardHa extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _normalizedConfig: NormalizedConfig = normalizeConfig(undefined);
  @state() private _prefersDark = true;

  private readonly _phases: Record<FlowSegmentKey, number> = FLOW_SEGMENTS.reduce(
    (acc, seg) => {
      acc[seg.key] = seg.initialPhase;
      return acc;
    },
    {} as Record<FlowSegmentKey, number>,
  );

  private _dotElements = new Map<FlowSegmentKey, SVGCircleElement>();
  private _latestFlow: ComputedFlowState = computeFlowState(undefined, this._normalizedConfig);
  private _rafId: number | null = null;
  private _lastFrameMs: number | null = null;
  private _colorSchemeQuery: MediaQueryList | null = null;

  public static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TAG);
  }

  public static getStubConfig(): Record<string, unknown> {
    return {
      entities: {
        pv_power: '',
        grid_power: '',
        battery_soc: '',
        battery_power: '',
        load_power: '',
        inverter_losses: '',
      },
      theme: 'auto',
    };
  }

  public setConfig(config: AnotherPowerFlowCardConfig): void {
    if (!config || typeof config !== 'object') {
      throw new Error('Invalid card configuration');
    }
    this._normalizedConfig = normalizeConfig(config);
  }

  public getCardSize(): number {
    return 6;
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 6,
      min_rows: 4,
    };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this._colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this._prefersDark = this._colorSchemeQuery.matches;
      this._colorSchemeQuery.addEventListener('change', this._handleMediaChange);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._handleVisibilityChange);
    }
    this._syncAnimationLoop();
  }

  public disconnectedCallback(): void {
    this._stopAnimationLoop();
    if (this._colorSchemeQuery) {
      this._colorSchemeQuery.removeEventListener('change', this._handleMediaChange);
      this._colorSchemeQuery = null;
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._handleVisibilityChange);
    }
    super.disconnectedCallback();
  }

  protected updated(_changedProps: PropertyValues): void {
    super.updated(_changedProps);
    this._cacheDotElements();
    this._applyDotsToDom();
    this._syncAnimationLoop();
  }

  private _handleMediaChange = (event: MediaQueryListEvent): void => {
    this._prefersDark = event.matches;
  };

  private _handleVisibilityChange = (): void => {
    if (document.hidden) {
      this._stopAnimationLoop();
    } else {
      this._lastFrameMs = null;
      this._syncAnimationLoop();
    }
  };

  private _cacheDotElements(): void {
    this._dotElements.clear();
    for (const seg of FLOW_SEGMENTS) {
      const el = this.renderRoot.querySelector<SVGCircleElement>(`[data-dot="${seg.key}"]`);
      if (el) {
        this._dotElements.set(seg.key, el);
      }
    }
  }

  private _hasActiveFlow(): boolean {
    const minFlow = this._normalizedConfig.min_flow_watts;
    return FLOW_SEGMENTS.some((seg) => this._latestFlow.flows[seg.key] >= minFlow);
  }

  private _syncAnimationLoop(): void {
    const shouldAnimate =
      this.isConnected &&
      this._normalizedConfig.animate_dots &&
      this._hasActiveFlow() &&
      (typeof document === 'undefined' || !document.hidden);

    if (shouldAnimate) {
      if (this._rafId === null && typeof requestAnimationFrame === 'function') {
        this._lastFrameMs = null;
        this._rafId = requestAnimationFrame(this._onFrame);
      }
    } else {
      this._stopAnimationLoop();
    }
  }

  private _stopAnimationLoop(): void {
    if (this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
    }
    this._rafId = null;
    this._lastFrameMs = null;
  }

  private _onFrame = (nowMs: number): void => {
    this._rafId = null;
    if (!this.isConnected || !this._normalizedConfig.animate_dots || document.hidden) {
      return;
    }

    const dtSeconds =
      this._lastFrameMs === null ? 0 : Math.min(0.1, Math.max(0, (nowMs - this._lastFrameMs) / 1000));
    this._lastFrameMs = nowMs;

    let anyActive = false;
    const minFlow = this._normalizedConfig.min_flow_watts;

    for (const seg of FLOW_SEGMENTS) {
      const watts = this._latestFlow.flows[seg.key];
      const stepped = stepPhase(this._phases[seg.key], watts, seg.scale, dtSeconds, minFlow);
      this._phases[seg.key] = stepped.phase;
      if (stepped.active) {
        anyActive = true;
      }
    }

    this._applyDotsToDom();

    if (anyActive) {
      this._rafId = requestAnimationFrame(this._onFrame);
    } else {
      this._lastFrameMs = null;
    }
  };

  private _applyDotsToDom(): void {
    const minFlow = this._normalizedConfig.min_flow_watts;
    for (const seg of FLOW_SEGMENTS) {
      const dot = this._dotElements.get(seg.key);
      if (!dot) {
        continue;
      }
      const active = this._latestFlow.flows[seg.key] >= minFlow;
      if (!active) {
        dot.style.display = 'none';
        continue;
      }
      const pos = dotCoordinatesAtPhase(seg, this._phases[seg.key]);
      dot.style.display = '';
      dot.setAttribute('cx', pos.x.toFixed(2));
      dot.setAttribute('cy', pos.y.toFixed(2));
    }
  }

  private _openMoreInfo(entityId: string, event?: Event): void {
    if (!entityId) {
      return;
    }
    event?.stopPropagation();
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        bubbles: true,
        composed: true,
        detail: { entityId },
      }),
    );
  }

  private _handleNodeKeydown(entityId: string, event: KeyboardEvent): void {
    if (!entityId) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this._openMoreInfo(entityId, event);
    }
  }

  private _nodeEntityId(node: NodeKey): string {
    const e = this._normalizedConfig.entities;
    switch (node) {
      case 'solar':
        return e.pv_power;
      case 'inverter':
        return e.inverter_losses;
      case 'grid':
        return e.grid_power;
      case 'home':
        return e.load_power;
      case 'battery':
        return e.battery_power || e.battery_soc;
    }
  }

  private _fontSizeForLabel(label: string, baseSize: number): number {
    if (label.length >= 9) {
      return Math.max(11.5, baseSize - 3.5);
    }
    if (label.length >= 8) {
      return Math.max(12.5, baseSize - 2.5);
    }
    if (label.length >= 7) {
      return Math.max(13.5, baseSize - 1.5);
    }
    return baseSize;
  }

  private _renderNodeCircle(
    node: NodeKey,
    palette: FlowPalette,
    label: string,
    ariaTitle: string,
    textColor: string,
  ) {
    const geom = NODE_GEOMETRY[node];
    const entityId = this._nodeEntityId(node);
    const interactive = Boolean(entityId);
    const fontSize = this._fontSizeForLabel(label, 15.5);

    return svg`
      <g
        class=${interactive ? 'node-group clickable' : 'node-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${ariaTitle}: ${label}`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${ariaTitle}: ${label}`}</title>
        <circle
          class="node-circle"
          cx=${geom.cx}
          cy=${geom.cy}
          r=${geom.r}
          fill=${palette.circleBg}
          stroke=${geom.strokeColor}
          stroke-width=${geom.strokeWidth}
        />
        <text
          class="node-value"
          x=${geom.cx}
          y=${geom.cy}
          fill=${textColor}
          font-size=${fontSize}
          text-anchor="middle"
          dominant-baseline="central"
        >${label}</text>
      </g>
    `;
  }

  private _renderBatteryNode(palette: FlowPalette, flow: ComputedFlowState) {
    const geom = NODE_GEOMETRY.battery;
    const e = this._normalizedConfig.entities;
    const socEntity = e.battery_soc || e.battery_power;
    const powerEntity = e.battery_power || e.battery_soc;
    const mainEntity = powerEntity || socEntity;
    const interactive = Boolean(mainEntity);

    return svg`
      <g
        class=${interactive ? 'node-group clickable' : 'node-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`Battery: ${flow.batterySocLabel}, ${flow.batteryPowerLabel}`}
        @click=${interactive ? (ev: Event) => this._openMoreInfo(mainEntity, ev) : undefined}
        @keydown=${interactive ? (ev: KeyboardEvent) => this._handleNodeKeydown(mainEntity, ev) : undefined}
      >
        <title>${`Battery: ${flow.batterySocLabel} (${flow.batteryPowerLabel})`}</title>
        <circle
          class="node-circle"
          cx=${geom.cx}
          cy=${geom.cy}
          r=${geom.r}
          fill=${palette.circleBg}
          stroke=${geom.strokeColor}
          stroke-width=${geom.strokeWidth}
        />
        <text
          class=${socEntity ? 'node-value clickable-text' : 'node-value'}
          x=${geom.cx}
          y=${geom.cy - 11}
          fill=${palette.primaryText}
          font-size="15.5"
          text-anchor="middle"
          dominant-baseline="central"
          @click=${socEntity ? (ev: Event) => this._openMoreInfo(socEntity, ev) : undefined}
        >${flow.batterySocLabel}</text>
        <text
          class=${powerEntity ? 'node-value clickable-text' : 'node-value'}
          x=${geom.cx}
          y=${geom.cy + 12}
          fill=${palette.batteryTextAndIcon}
          font-size=${this._fontSizeForLabel(flow.batteryPowerLabel, 14)}
          text-anchor="middle"
          dominant-baseline="central"
          @click=${powerEntity ? (ev: Event) => this._openMoreInfo(powerEntity, ev) : undefined}
        >${flow.batteryPowerLabel}</text>
      </g>
    `;
  }

  protected render(): TemplateResult {
    const config = this._normalizedConfig;
    const palette = resolvePalette(this.hass, config, this._prefersDark);
    const flow = computeFlowState(this.hass, config);
    this._latestFlow = flow;

    const cardBg = config.transparent_background ? 'transparent' : palette.screenBg;
    const cardBorder = config.transparent_background ? 'none' : `1px solid ${palette.cardBorder}`;

    return html`
      <ha-card
        style=${`--apf-bg:${cardBg};--apf-border:${cardBorder};--apf-text:${palette.primaryText};--apf-muted:${palette.mutedText};--apf-divider:${palette.cardBorder};`}
        class=${config.transparent_background ? 'transparent' : ''}
      >
        ${config.title
          ? html`<div class="card-header">${config.title}</div>`
          : html``}
        <div class="flow-container">
          ${flow.isDemo ? html`<span class="demo-badge">DEMO</span>` : html``}
          <svg
            class="flow-svg"
            viewBox=${SVG_VIEWBOX}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Solar Power Flow Graph"
          >
            <!-- Layer 1: 6 connecting lines (exact page_solar.yaml coordinates) -->
            <g class="flow-lines">
              ${FLOW_SEGMENTS.map(
                (seg) => svg`
                  <line
                    x1=${seg.lineX1}
                    y1=${seg.lineY1}
                    x2=${seg.lineX2}
                    y2=${seg.lineY2}
                    stroke=${seg.color}
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                `,
              )}
            </g>

            <!-- Layer 2: 6 animated flow dots -->
            <g class="flow-dots" pointer-events="none">
              ${FLOW_SEGMENTS.map((seg) => {
                const active = flow.flows[seg.key] >= config.min_flow_watts;
                const pos = dotCoordinatesAtPhase(seg, this._phases[seg.key]);
                return svg`
                  <circle
                    data-dot=${seg.key}
                    cx=${pos.x.toFixed(2)}
                    cy=${pos.y.toFixed(2)}
                    r=${seg.dotRadius}
                    fill=${seg.color}
                    style=${active ? '' : 'display:none'}
                  />
                `;
              })}
            </g>

            <!-- Layer 3: 5 node circles & inside labels -->
            <g class="flow-nodes">
              ${this._renderNodeCircle('solar', palette, flow.solarLabel, 'Solar PV', palette.primaryText)}
              ${this._renderNodeCircle('inverter', palette, flow.inverterLabel, 'Inverter Losses', palette.primaryText)}
              ${this._renderNodeCircle('grid', palette, flow.gridLabel, 'Grid', palette.gridTextAndIcon)}
              ${this._renderNodeCircle('home', palette, flow.homeLabel, 'Home Load', palette.primaryText)}
              ${this._renderBatteryNode(palette, flow)}
            </g>

            <!-- Layer 4: 5 outer icons -->
            ${renderOuterIcons(palette)}
          </svg>
        </div>
      </ha-card>
    `;
  }

  public static styles = css`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      width: 100%;
      background: var(--apf-bg, #101418);
      border: var(--apf-border, 1px solid #263240);
      border-radius: var(--ha-card-border-radius, 18px);
      overflow: hidden;
      color: var(--apf-text, #f1f5f9);
      position: relative;
      box-sizing: border-box;
    }

    ha-card.transparent {
      box-shadow: none;
    }

    .card-header {
      padding: 12px 16px 10px;
      font-size: 18px;
      font-weight: 600;
      color: var(--apf-text, #f1f5f9);
      border-bottom: 1px solid var(--apf-divider, #263240);
      letter-spacing: 0.01em;
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      top: 10px;
      left: 12px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #8b98a8);
      border: 1px solid var(--apf-divider, #263240);
      opacity: 0.85;
      pointer-events: none;
      z-index: 1;
    }

    .flow-svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: 'Montserrat', var(--ha-font-family-body, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    }

    .node-value {
      font-weight: 500;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
    }

    .node-group.clickable {
      cursor: pointer;
      outline: none;
    }

    .node-group.clickable .node-circle {
      transition: filter 140ms ease;
    }

    .node-group.clickable:hover .node-circle,
    .node-group.clickable:focus-visible .node-circle {
      filter: drop-shadow(0 0 5px rgba(148, 163, 184, 0.4));
    }

    .clickable-text {
      cursor: pointer;
    }
  `;
}

if (typeof window !== 'undefined') {
  window.customCards = window.customCards ?? [];
  if (!window.customCards.some((card) => card.type === CARD_TAG)) {
    window.customCards.push({
      type: CARD_TAG,
      name: 'Another Power Flow Card',
      description: 'ESP32-S3 LVGL solar power flow graph reproduced 1:1 for Home Assistant.',
      preview: true,
      documentationURL: 'https://github.com/emanuelebiondi/another-power-flow-card-ha',
    });
  }

  console.info(
    `%c ANOTHER-POWER-FLOW-CARD-HA %c v${CARD_VERSION} `,
    'color: #101418; background: #49D3D1; font-weight: 700; border-radius: 3px 0 0 3px;',
    'color: #F1F5F9; background: #161E26; font-weight: 600; border-radius: 0 3px 3px 0;',
  );
}

declare global {
  interface HTMLElementTagNameMap {
    'another-power-flow-card-ha': AnotherPowerFlowCardHa;
  }
}
