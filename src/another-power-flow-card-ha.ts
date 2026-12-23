import { LitElement, css, html, svg, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  CARD_BOXES,
  CARD_TAG,
  CARD_VERSION,
  EDITOR_TAG,
  FLOW_SEGMENTS,
  HOME_MIX_TRACK_WIDTH,
  SVG_VIEWBOX,
} from './constants';
import './editor';
import {
  computeFlowState,
  formatClockParts,
  normalizeConfig,
  pillRectAtPhase,
  resolvePalette,
  stepPillPhase,
} from './flow';
import { renderMdiIcon } from './icons';
import type {
  AnotherPowerFlowCardConfig,
  ComputedFlowState,
  FlowPalette,
  FlowSegmentGeometry,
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
  @state() private _now: Date = new Date();

  private readonly _phases: Record<FlowSegmentKey, number> = FLOW_SEGMENTS.reduce(
    (acc, seg) => {
      acc[seg.key] = seg.initialPhase;
      return acc;
    },
    {} as Record<FlowSegmentKey, number>,
  );

  private _pillElements = new Map<FlowSegmentKey, SVGRectElement>();
  private _latestFlow: ComputedFlowState = computeFlowState(
    undefined,
    this._normalizedConfig,
    resolvePalette(undefined, this._normalizedConfig, true),
  );
  private _rafId: number | null = null;
  private _lastFrameMs: number | null = null;
  private _clockTimer: number | null = null;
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
    return 7;
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 7,
      min_rows: 5,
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
    this._startClockTimer();
    this._syncAnimationLoop();
  }

  public disconnectedCallback(): void {
    this._stopAnimationLoop();
    this._stopClockTimer();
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
    this._cachePillElements();
    this._applyPillsToDom();
    this._syncAnimationLoop();
  }

  private _handleMediaChange = (event: MediaQueryListEvent): void => {
    this._prefersDark = event.matches;
  };

  private _handleVisibilityChange = (): void => {
    if (document.hidden) {
      this._stopAnimationLoop();
    } else {
      this._now = new Date();
      this._lastFrameMs = null;
      this._syncAnimationLoop();
    }
  };

  private _startClockTimer(): void {
    this._stopClockTimer();
    if (typeof window === 'undefined') {
      return;
    }
    this._now = new Date();
    this._clockTimer = window.setInterval(() => {
      if (!this._normalizedConfig.show_clock) return;
      const current = new Date();
      if (
        current.getMinutes() !== this._now.getMinutes() ||
        current.getHours() !== this._now.getHours()
      ) {
        this._now = current;
      }
    }, 1000);
  }

  private _stopClockTimer(): void {
    if (this._clockTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this._clockTimer);
    }
    this._clockTimer = null;
  }

  private _cachePillElements(): void {
    this._pillElements.clear();
    for (const seg of FLOW_SEGMENTS) {
      const el = this.renderRoot.querySelector<SVGRectElement>(`[data-pill="${seg.key}"]`);
      if (el) {
        this._pillElements.set(seg.key, el);
      }
    }
  }

  private _hasActiveFlow(): boolean {
    return FLOW_SEGMENTS.some((seg) => this._latestFlow.activeTracks[seg.key]);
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

    for (const seg of FLOW_SEGMENTS) {
      const active = this._latestFlow.activeTracks[seg.key];
      const watts = this._latestFlow.flows[seg.key];
      this._phases[seg.key] = stepPillPhase(this._phases[seg.key], active, watts, seg, dtSeconds);
      if (active) {
        anyActive = true;
      }
    }

    this._applyPillsToDom();

    if (anyActive) {
      this._rafId = requestAnimationFrame(this._onFrame);
    } else {
      this._lastFrameMs = null;
    }
  };

  private _applyPillsToDom(): void {
    for (const seg of FLOW_SEGMENTS) {
      const pill = this._pillElements.get(seg.key);
      if (!pill) {
        continue;
      }
      const active = this._latestFlow.activeTracks[seg.key];
      if (!active) {
        pill.style.display = 'none';
        continue;
      }
      const rect = pillRectAtPhase(seg, this._phases[seg.key]);
      pill.style.display = '';
      pill.setAttribute('x', rect.x.toFixed(2));
      pill.setAttribute('y', rect.y.toFixed(2));
      pill.setAttribute('width', String(rect.width));
      pill.setAttribute('height', String(rect.height));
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
      case 'pv':
        return e.pv_power;
      case 'losses':
        return e.inverter_losses;
      case 'grid':
        return e.grid_power;
      case 'home':
        return e.load_power;
      case 'battery':
        return e.battery_power || e.battery_soc;
    }
  }

  private _valueFontSize(label: string, baseSize = 24): number {
    if (label.length >= 9) return baseSize - 5;
    if (label.length >= 8) return baseSize - 3;
    if (label.length >= 7) return baseSize - 2;
    return baseSize;
  }

  private _trackColor(key: FlowSegmentKey, active: boolean, palette: FlowPalette): string {
    if (!active) {
      return palette.trackIdle;
    }
    switch (key) {
      case 'pv_home':
        return palette.pvTrack;
      case 'pv_grid':
        return palette.gridOutTrack;
      case 'pv_batt':
        return palette.battChgTrack;
      case 'grid_home':
        return palette.gridInTrack;
      case 'grid_batt':
        return palette.gridBattTrack;
      case 'batt_home':
        return palette.battDisTrack;
      case 'home_losses':
        return palette.lossesTrack;
    }
  }

  private _pillColor(key: FlowSegmentKey, palette: FlowPalette): string {
    switch (key) {
      case 'pv_home':
        return palette.pv;
      case 'pv_grid':
        return palette.gridOut;
      case 'pv_batt':
        return palette.battChg;
      case 'grid_home':
        return palette.gridIn;
      case 'grid_batt':
        return palette.gridBattPill;
      case 'batt_home':
        return palette.battDis;
      case 'home_losses':
        return palette.losses;
    }
  }

  private _polylinePath(seg: FlowSegmentGeometry): string {
    const pts = seg.points;
    if (pts.length === 2 || !seg.rounded) {
      return pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    }
    // Rounded 90-degree corner (r=8) matching LVGL joint="curve" / line_rounded
    const r = 8;
    const p0 = pts[0];
    const p1 = pts[1];
    const p2 = pts[2];
    const dx1 = Math.sign(p1.x - p0.x);
    const dy1 = Math.sign(p1.y - p0.y);
    const dx2 = Math.sign(p2.x - p1.x);
    const dy2 = Math.sign(p2.y - p1.y);
    return `M ${p0.x} ${p0.y} L ${p1.x - dx1 * r} ${p1.y - dy1 * r} Q ${p1.x} ${p1.y} ${p1.x + dx2 * r} ${p1.y + dy2 * r} L ${p2.x} ${p2.y}`;
  }

  private _renderClockCard(palette: FlowPalette, flow: ComputedFlowState) {
    if (!this._normalizedConfig.show_clock) {
      return svg``;
    }
    const box = CARD_BOXES.clock;
    const clock = formatClockParts(this._now, this._normalizedConfig.language);
    return svg`
      <g class="card-group" pointer-events="none">
        <rect
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${palette.cardBorder}
          stroke-width="1"
        />
        <circle
          cx=${box.x + 122}
          cy=${box.y + 14}
          r="4"
          fill=${flow.haConnected ? palette.haOk : palette.haOff}
        />
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 42}
          fill=${palette.textPrimary}
          font-size="29"
          text-anchor="middle"
          dominant-baseline="central"
        >${clock.time}</text>
        <text
          class="card-subtitle"
          x=${box.x + box.width / 2}
          y=${box.y + 76}
          fill=${palette.textMuted}
          font-size="13.5"
          text-anchor="middle"
          dominant-baseline="central"
        >${clock.date}</text>
      </g>
    `;
  }

  private _renderPvCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.pv;
    const entityId = this._nodeEntityId('pv');
    const interactive = Boolean(entityId);
    const active = flow.pvActive;
    const title = this._normalizedConfig.language === 'it' ? 'SOLARE' : 'SOLAR';

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${title}: ${flow.solarLabel}`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${title}: ${flow.solarLabel}`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${active ? palette.pv : palette.cardBorder}
          stroke-width=${active ? 2 : 1}
        />
        ${renderMdiIcon('pv', box.x + 14, box.y + 12, 20, active ? palette.pv : palette.textMuted)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 56}
          fill=${active ? palette.textPrimary : palette.textMuted}
          font-size=${this._valueFontSize(flow.solarLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.solarLabel}</text>
        <rect
          x=${box.x + 20}
          y=${box.y + 88}
          width="98"
          height="4"
          rx="2"
          fill=${active ? palette.pv : palette.barTrack}
        />
      </g>
    `;
  }

  private _renderLossesCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.losses;
    const entityId = this._nodeEntityId('losses');
    const interactive = Boolean(entityId);
    const active = flow.lossesActive;
    const title = this._normalizedConfig.language === 'it' ? 'PERDITE' : 'LOSSES';

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${title}: ${flow.lossesLabel}`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${title}: ${flow.lossesLabel}`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${palette.cardBorder}
          stroke-width="1"
        />
        ${renderMdiIcon('losses', box.x + 14, box.y + 12, 20, palette.losses)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 56}
          fill=${palette.textPrimary}
          font-size=${this._valueFontSize(flow.lossesLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.lossesLabel}</text>
        <rect
          x=${box.x + 20}
          y=${box.y + 88}
          width="98"
          height="4"
          rx="2"
          fill=${active ? palette.losses : palette.barTrack}
        />
      </g>
    `;
  }

  private _renderGridCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.grid;
    const entityId = this._nodeEntityId('grid');
    const interactive = Boolean(entityId);
    const title = this._normalizedConfig.language === 'it' ? 'RETE' : 'GRID';

    const borderColor =
      flow.gridMode === 'import'
        ? palette.gridIn
        : flow.gridMode === 'export'
          ? palette.gridOut
          : palette.cardBorder;
    const borderWidth = flow.gridMode === 'idle' ? 1 : 2;
    const iconColor =
      flow.gridMode === 'export' ? palette.gridOut : palette.gridIn;
    const pillBg =
      flow.gridMode === 'import'
        ? palette.pillInBg
        : flow.gridMode === 'export'
          ? palette.pillOutBg
          : palette.pillIdleBg;
    const pillFg =
      flow.gridMode === 'import'
        ? palette.gridIn
        : flow.gridMode === 'export'
          ? palette.gridOut
          : palette.textMuted;

    const pillW = 98;
    const pillH = 21;
    const pillX = box.x + (box.width - pillW) / 2;
    const pillY = box.y + 74;

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${title}: ${flow.gridLabel} (${flow.gridPillLabel})`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${title}: ${flow.gridLabel} (${flow.gridPillLabel})`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${borderColor}
          stroke-width=${borderWidth}
        />
        ${renderMdiIcon('grid', box.x + 14, box.y + 12, 20, iconColor)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 52}
          fill=${palette.textPrimary}
          font-size=${this._valueFontSize(flow.gridLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.gridLabel}</text>
        <rect
          x=${pillX}
          y=${pillY}
          width=${pillW}
          height=${pillH}
          rx="10.5"
          fill=${pillBg}
        />
        ${flow.gridMode === 'import'
          ? renderMdiIcon('arrow_right', pillX + 9, pillY + 3.5, 14, pillFg)
          : flow.gridMode === 'export'
            ? renderMdiIcon('arrow_left', pillX + 9, pillY + 3.5, 14, pillFg)
            : svg``}
        <text
          class="pill-label"
          x=${flow.gridMode === 'idle' ? pillX + pillW / 2 : pillX + 57}
          y=${pillY + pillH / 2 + 0.5}
          fill=${pillFg}
          font-size="10.5"
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.gridPillLabel}</text>
      </g>
    `;
  }

  private _renderHomeCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.home;
    const entityId = this._nodeEntityId('home');
    const interactive = Boolean(entityId);
    const title = this._normalizedConfig.language === 'it' ? 'CASA' : 'HOME';

    const trackX = box.x + 16;
    const trackY = box.y + 82;

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${title}: ${flow.homeLabel}`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${title}: ${flow.homeLabel}`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${palette.home}
          stroke-width="2"
        />
        ${renderMdiIcon('home', box.x + 14, box.y + 12, 20, palette.home)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 52}
          fill=${palette.textPrimary}
          font-size=${this._valueFontSize(flow.homeLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.homeLabel}</text>
        <rect
          x=${trackX}
          y=${trackY}
          width=${HOME_MIX_TRACK_WIDTH}
          height="8"
          rx="4"
          fill=${palette.barTrack}
        />
        ${flow.homeMixSegments.map(
          (seg) => svg`
            <rect
              x=${trackX + seg.x}
              y=${trackY}
              width=${seg.width}
              height="8"
              rx="3"
              fill=${seg.color}
            />
          `,
        )}
      </g>
    `;
  }

  private _renderBatteryCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.battery;
    const e = this._normalizedConfig.entities;
    const socEntity = e.battery_soc || e.battery_power;
    const powerEntity = e.battery_power || e.battery_soc;
    const mainEntity = powerEntity || socEntity;
    const interactive = Boolean(mainEntity);

    const isCharge = flow.batteryMode === 'charge';
    const isDischarge = flow.batteryMode === 'discharge';

    const borderColor = isCharge
      ? palette.battChg
      : isDischarge
        ? palette.battDis
        : palette.cardBorder;
    const borderWidth = flow.batteryMode === 'idle' ? 1 : 2;
    const iconColor = isCharge
      ? palette.battChg
      : isDischarge
        ? palette.battDis
        : palette.textMuted;
    const pillBg = isCharge
      ? palette.pillChgBg
      : isDischarge
        ? palette.pillDisBg
        : palette.pillIdleBg;
    const pillFg = isCharge
      ? palette.battChgText
      : isDischarge
        ? palette.battDis
        : palette.textMuted;
    const powerColor = isCharge
      ? palette.battChgPower
      : isDischarge
        ? palette.battDis
        : palette.textMuted;
    const barColor = isCharge
      ? palette.battChg
      : isDischarge
        ? palette.battDis
        : palette.battIdleBar;

    const pillW = Math.max(54, flow.batteryStateLabel.length * 7 + 20);
    const pillH = 20;
    const pillX = box.x + box.width - 14 - pillW;
    const pillY = box.y + 11;

    const soc = flow.batterySocPercent ?? 0;
    const barTrackW = 140;
    const fillW = soc > 0 ? Math.max(8, Math.round((barTrackW * soc) / 100)) : 0;

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`Battery: ${flow.batterySocLabel}, ${flow.batteryPowerLabel} (${flow.batteryStateLabel})`}
        @click=${interactive ? (ev: Event) => this._openMoreInfo(mainEntity, ev) : undefined}
        @keydown=${interactive ? (ev: KeyboardEvent) => this._handleNodeKeydown(mainEntity, ev) : undefined}
      >
        <title>${`Battery: ${flow.batterySocLabel} (${flow.batteryPowerLabel})`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${borderColor}
          stroke-width=${borderWidth}
        />
        ${renderMdiIcon('battery', box.x + 14, box.y + 11, 20, iconColor)}
        <rect
          x=${pillX}
          y=${pillY}
          width=${pillW}
          height=${pillH}
          rx="10"
          fill=${pillBg}
        />
        <text
          class="pill-label"
          x=${pillX + pillW / 2}
          y=${pillY + pillH / 2 + 0.5}
          fill=${pillFg}
          font-size="10"
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.batteryStateLabel}</text>
        <text
          class=${socEntity ? 'card-value clickable-text' : 'card-value'}
          x=${box.x + 14}
          y=${box.y + 56}
          fill=${palette.textPrimary}
          font-size="25"
          text-anchor="start"
          dominant-baseline="central"
          @click=${socEntity ? (ev: Event) => this._openMoreInfo(socEntity, ev) : undefined}
        >${flow.batterySocLabel}</text>
        <text
          class=${powerEntity ? 'card-value clickable-text' : 'card-value'}
          x=${box.x + box.width - 14}
          y=${box.y + 57}
          fill=${powerColor}
          font-size=${this._valueFontSize(flow.batteryPowerLabel, 18)}
          text-anchor="end"
          dominant-baseline="central"
          @click=${powerEntity ? (ev: Event) => this._openMoreInfo(powerEntity, ev) : undefined}
        >${flow.batteryPowerLabel}</text>
        <rect
          x=${box.x + 14}
          y=${box.y + 84}
          width=${barTrackW}
          height="8"
          rx="4"
          fill=${palette.barTrack}
        />
        ${fillW > 0
          ? svg`
              <rect
                x=${box.x + 14}
                y=${box.y + 84}
                width=${fillW}
                height="8"
                rx="4"
                fill=${barColor}
              />
            `
          : svg``}
      </g>
    `;
  }

  protected render(): TemplateResult {
    const config = this._normalizedConfig;
    const palette = resolvePalette(this.hass, config, this._prefersDark);
    const flow = computeFlowState(this.hass, config, palette);
    this._latestFlow = flow;

    const cardBg = config.transparent_background ? 'transparent' : palette.pageBg;
    const cardBorder = config.transparent_background ? 'none' : `1px solid ${palette.cardBorder}`;

    const idleSegments = FLOW_SEGMENTS.filter((seg) => !flow.activeTracks[seg.key]);
    const activeSegments = FLOW_SEGMENTS.filter((seg) => flow.activeTracks[seg.key]);

    return html`
      <ha-card
        style=${`--apf-bg:${cardBg};--apf-border:${cardBorder};--apf-text:${palette.textPrimary};--apf-muted:${palette.textMuted};--apf-divider:${palette.cardBorder};`}
        class=${config.transparent_background ? 'transparent' : ''}
      >
        ${config.title ? html`<div class="card-header">${config.title}</div>` : html``}
        <div class="flow-container">
          ${flow.isDemo ? html`<span class="demo-badge">DEMO</span>` : html``}
          <svg
            class="flow-svg"
            viewBox=${SVG_VIEWBOX}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Solar Power Flow Graph"
          >
            <!-- Layer 1a: Inactive orthogonal tracks -->
            <g class="flow-tracks-idle" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${idleSegments.map(
                (seg) => svg`
                  <path
                    d=${this._polylinePath(seg)}
                    stroke=${this._trackColor(seg.key, false, palette)}
                    stroke-width="3"
                  />
                `,
              )}
            </g>

            <!-- Layer 1b: Illuminated active tracks on top -->
            <g class="flow-tracks-active" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${activeSegments.map(
                (seg) => svg`
                  <path
                    d=${this._polylinePath(seg)}
                    stroke=${this._trackColor(seg.key, true, palette)}
                    stroke-width="4"
                  />
                `,
              )}
            </g>

            <!-- Layer 2: Moving flow pulse pills (6x18 / 18x6 / 6x16) -->
            <g class="flow-pills" pointer-events="none">
              ${FLOW_SEGMENTS.map((seg) => {
                const active = flow.activeTracks[seg.key];
                const rect = pillRectAtPhase(seg, this._phases[seg.key]);
                return svg`
                  <rect
                    data-pill=${seg.key}
                    x=${rect.x.toFixed(2)}
                    y=${rect.y.toFixed(2)}
                    width=${rect.width}
                    height=${rect.height}
                    rx="3"
                    fill=${this._pillColor(seg.key, palette)}
                    style=${active ? '' : 'display:none'}
                  />
                `;
              })}
            </g>

            <!-- Layer 3: Rounded distance-readable node cards -->
            <g class="flow-cards">
              ${this._renderClockCard(palette, flow)}
              ${this._renderPvCard(palette, flow)}
              ${this._renderLossesCard(palette, flow)}
              ${this._renderGridCard(palette, flow)}
              ${this._renderHomeCard(palette, flow)}
              ${this._renderBatteryCard(palette, flow)}
            </g>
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
      background: var(--apf-bg, #0b0f17);
      border: var(--apf-border, 1px solid #263144);
      border-radius: var(--ha-card-border-radius, 20px);
      overflow: hidden;
      color: var(--apf-text, #f8fafc);
      position: relative;
      box-sizing: border-box;
    }

    ha-card.transparent {
      box-shadow: none;
    }

    .card-header {
      padding: 12px 16px 10px;
      font-size: 16px;
      font-weight: 600;
      color: var(--apf-text, #f8fafc);
      border-bottom: 1px solid var(--apf-divider, #263144);
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      bottom: 12px;
      right: 14px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #8e9bae);
      border: 1px solid var(--apf-divider, #263144);
      opacity: 0.85;
      pointer-events: none;
      z-index: 1;
    }

    .flow-svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: var(--ha-font-family-body, 'Roboto', system-ui, -apple-system, 'Segoe UI', sans-serif);
    }

    .card-title {
      font-weight: 600;
      letter-spacing: 0.04em;
      user-select: none;
      -webkit-user-select: none;
    }

    .card-subtitle {
      font-weight: 500;
      user-select: none;
      -webkit-user-select: none;
    }

    .card-value {
      font-weight: 700;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
    }

    .pill-label {
      font-weight: 700;
      letter-spacing: 0.03em;
      user-select: none;
      -webkit-user-select: none;
    }

    .card-group.clickable {
      cursor: pointer;
      outline: none;
    }

    .card-group.clickable .node-card {
      transition: filter 140ms ease;
    }

    .card-group.clickable:hover .node-card,
    .card-group.clickable:focus-visible .node-card {
      filter: drop-shadow(0 0 6px rgba(148, 163, 184, 0.32));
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
      description:
        'Distance-readable ESP32-S3 LVGL rounded-card solar power flow diagram for Home Assistant.',
      preview: true,
      documentationURL: 'https://github.com/emanuelebiondi/another-power-flow-card-ha',
    });
  }

  console.info(
    `%c ANOTHER-POWER-FLOW-CARD-HA %c v${CARD_VERSION} `,
    'color: #0B0F17; background: #22D3EE; font-weight: 700; border-radius: 3px 0 0 3px;',
    'color: #F8FAFC; background: #131924; font-weight: 600; border-radius: 0 3px 3px 0;',
  );
}

declare global {
  interface HTMLElementTagNameMap {
    'another-power-flow-card-ha': AnotherPowerFlowCardHa;
  }
}
