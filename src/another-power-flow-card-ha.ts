import { LitElement, css, html, svg, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  CARD_BOXES,
  CARD_TAG,
  CARD_VERSION,
  EDITOR_TAG,
  HOME_MIX_TRACK_WIDTH,
  SVG_WIDTH,
} from './constants';
import './editor';
import {
  buildLayoutPlan,
  computeFlowState,
  normalizeColor,
  normalizeConfig,
  pillRectAtPhase,
  relativeLuminance,
  resolveOuterSurface,
  resolvePalette,
  stepPillPhase,
} from './flow';
import { renderMdiIcon } from './icons';
import type {
  AnotherPowerFlowCardConfig,
  CardBoxGeometry,
  ComputedFlowState,
  ComputedIndividualLoad,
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

  private readonly _phases: Record<FlowSegmentKey, number> = {
    pv_home: 0.65,
    pv_grid: 0.72,
    pv_batt: 0.5,
    grid_home: 0.3,
    grid_batt: 0.35,
    batt_home: 0.7,
    home_losses: 0.5,
    home_extra_0: 0.45,
    home_extra_1: 0.55,
  };

  private _pillElements = new Map<FlowSegmentKey, SVGRectElement>();
  private _latestFlow: ComputedFlowState = computeFlowState(
    undefined,
    this._normalizedConfig,
    resolvePalette(undefined, this._normalizedConfig, true),
  );
  private _latestSegments: FlowSegmentGeometry[] = [];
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
    if (!this._normalizedConfig.show_battery && this._latestFlow.extraLoads.length === 0) {
      return 5;
    }
    return this._latestFlow.extraLoads.length > 0 && this._normalizedConfig.show_battery ? 9 : 7;
  }

  public getGridOptions() {
    const hasExtraRow =
      this._latestFlow.extraLoads.length > 0 && this._normalizedConfig.show_battery;
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: hasExtraRow ? 6 : 4,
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
      this._lastFrameMs = null;
      this._syncAnimationLoop();
    }
  };

  private _cachePillElements(): void {
    this._pillElements.clear();
    for (const seg of this._latestSegments) {
      const el = this.renderRoot.querySelector<SVGRectElement>(`[data-pill="${seg.key}"]`);
      if (el) {
        this._pillElements.set(seg.key, el);
      }
    }
  }

  private _hasActiveFlow(): boolean {
    return this._latestSegments.some((seg) => this._latestFlow.activeTracks[seg.key]);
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
      this._lastFrameMs === null
        ? 0
        : Math.min(0.1, Math.max(0, (nowMs - this._lastFrameMs) / 1000));
    this._lastFrameMs = nowMs;

    let anyActive = false;
    const speed = this._normalizedConfig.flow_speed;

    for (const seg of this._latestSegments) {
      const active = this._latestFlow.activeTracks[seg.key];
      const watts = this._latestFlow.flows[seg.key];
      this._phases[seg.key] = stepPillPhase(
        this._phases[seg.key],
        active,
        watts,
        seg,
        dtSeconds,
        speed,
      );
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
    for (const seg of this._latestSegments) {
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

  private _titleFontSize(title: string, availableWidth: number): number {
    if (title.length > 14 && availableWidth < 130) return 10;
    if (title.length > 11 && availableWidth < 100) return 10;
    return 11.5;
  }

  private _polylinePath(seg: FlowSegmentGeometry): string {
    const pts = seg.points;
    if (pts.length <= 2 || !seg.rounded) {
      return pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    }

    const parts: string[] = [`M ${pts[0].x} ${pts[0].y}`];
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      const len1 = Math.hypot(curr.x - prev.x, curr.y - prev.y);
      const len2 = Math.hypot(next.x - curr.x, next.y - curr.y);
      const dx1 = Math.sign(curr.x - prev.x);
      const dy1 = Math.sign(curr.y - prev.y);
      const dx2 = Math.sign(next.x - curr.x);
      const dy2 = Math.sign(next.y - curr.y);
      const r = Math.min(8, len1 / 2, len2 / 2);

      parts.push(`L ${curr.x - dx1 * r} ${curr.y - dy1 * r}`);
      parts.push(`Q ${curr.x} ${curr.y} ${curr.x + dx2 * r} ${curr.y + dy2 * r}`);
    }
    const last = pts[pts.length - 1];
    parts.push(`L ${last.x} ${last.y}`);
    return parts.join(' ');
  }

  private _renderPvCard(palette: FlowPalette, flow: ComputedFlowState) {
    if (!this._normalizedConfig.show_solar) {
      return svg``;
    }
    const box = CARD_BOXES.pv;
    const radius = this._normalizedConfig.card_radius;
    const entityId = this._nodeEntityId('pv');
    const interactive = Boolean(entityId);
    const active = flow.pvActive;
    const custom = this._normalizedConfig.nodes.pv;
    const title = custom.name || (this._normalizedConfig.language === 'it' ? 'SOLARE' : 'SOLAR');
    const icon = custom.icon || 'mdi:solar-power';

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
          rx=${radius}
          fill=${palette.cardBg}
          stroke=${active ? palette.pv : palette.cardBorder}
          stroke-width=${active ? 2 : 1}
        />
        ${renderMdiIcon(icon, box.x + 14, box.y + 12, 20, active ? palette.pv : palette.textMuted)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size=${this._titleFontSize(title, box.width - 48)}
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
    if (!this._normalizedConfig.show_losses) {
      return svg``;
    }
    const box = CARD_BOXES.losses;
    const radius = this._normalizedConfig.card_radius;
    const entityId = this._nodeEntityId('losses');
    const interactive = Boolean(entityId);
    const active = flow.lossesActive;
    const custom = this._normalizedConfig.nodes.losses;
    const title = custom.name || (this._normalizedConfig.language === 'it' ? 'PERDITE' : 'LOSSES');
    const icon = custom.icon || 'mdi:sine-wave';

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
          rx=${radius}
          fill=${palette.cardBg}
          stroke=${palette.cardBorder}
          stroke-width="1"
        />
        ${renderMdiIcon(icon, box.x + 14, box.y + 12, 20, palette.losses)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size=${this._titleFontSize(title, box.width - 48)}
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
    const radius = this._normalizedConfig.card_radius;
    const entityId = this._nodeEntityId('grid');
    const interactive = Boolean(entityId);
    const custom = this._normalizedConfig.nodes.grid;
    const title = custom.name || (this._normalizedConfig.language === 'it' ? 'RETE' : 'GRID');
    const icon = custom.icon || 'mdi:transmission-tower';

    const borderColor =
      flow.gridMode === 'import'
        ? palette.gridIn
        : flow.gridMode === 'export'
          ? palette.gridOut
          : palette.cardBorder;
    const borderWidth = flow.gridMode === 'idle' ? 1 : 2;
    const iconColor = flow.gridMode === 'export' ? palette.gridOut : palette.gridIn;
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
    const showPill = this._normalizedConfig.show_status_pills;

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
          rx=${radius}
          fill=${palette.cardBg}
          stroke=${borderColor}
          stroke-width=${borderWidth}
        />
        ${renderMdiIcon(icon, box.x + 14, box.y + 12, 20, iconColor)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size=${this._titleFontSize(title, box.width - 48)}
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${showPill ? box.y + 52 : box.y + 58}
          fill=${palette.textPrimary}
          font-size=${this._valueFontSize(flow.gridLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.gridLabel}</text>
        ${showPill
          ? svg`
              <rect
                x=${pillX}
                y=${pillY}
                width=${pillW}
                height=${pillH}
                rx="10.5"
                fill=${pillBg}
              />
              ${flow.gridMode === 'import'
                ? renderMdiIcon('mdi:arrow-right', pillX + 9, pillY + 3.5, 14, pillFg)
                : flow.gridMode === 'export'
                  ? renderMdiIcon('mdi:arrow-left', pillX + 9, pillY + 3.5, 14, pillFg)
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
            `
          : svg``}
      </g>
    `;
  }

  private _renderHomeCard(palette: FlowPalette, flow: ComputedFlowState) {
    const box = CARD_BOXES.home;
    const radius = this._normalizedConfig.card_radius;
    const entityId = this._nodeEntityId('home');
    const interactive = Boolean(entityId);
    const custom = this._normalizedConfig.nodes.home;
    const title = custom.name || (this._normalizedConfig.language === 'it' ? 'CASA' : 'HOME');
    const icon = custom.icon || 'mdi:home';

    const trackX = box.x + 16;
    const trackY = box.y + 82;
    const showMix = this._normalizedConfig.show_home_mix_bar;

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
          rx=${radius}
          fill=${palette.cardBg}
          stroke=${palette.home}
          stroke-width="2"
        />
        ${renderMdiIcon(icon, box.x + 14, box.y + 12, 20, palette.home)}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 23}
          fill=${palette.textMuted}
          font-size=${this._titleFontSize(title, box.width - 48)}
          dominant-baseline="central"
        >${title}</text>
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${showMix ? box.y + 52 : box.y + 58}
          fill=${palette.textPrimary}
          font-size=${this._valueFontSize(flow.homeLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${flow.homeLabel}</text>
        ${showMix
          ? svg`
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
            `
          : svg``}
      </g>
    `;
  }

  private _renderBatteryCard(palette: FlowPalette, flow: ComputedFlowState) {
    if (!this._normalizedConfig.show_battery) {
      return svg``;
    }
    const box = CARD_BOXES.battery;
    const radius = Math.min(32, this._normalizedConfig.card_radius + 2);
    const e = this._normalizedConfig.entities;
    const socEntity = e.battery_soc || e.battery_power;
    const powerEntity = e.battery_power || e.battery_soc;
    const mainEntity = powerEntity || socEntity;
    const interactive = Boolean(mainEntity);
    const custom = this._normalizedConfig.nodes.battery;
    const icon = custom.icon || 'mdi:battery-high';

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

    const showPill = this._normalizedConfig.show_status_pills;
    const showBar = this._normalizedConfig.show_battery_bar;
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
        aria-label=${`${custom.name || 'Battery'}: ${flow.batterySocLabel}, ${flow.batteryPowerLabel} (${flow.batteryStateLabel})`}
        @click=${interactive ? (ev: Event) => this._openMoreInfo(mainEntity, ev) : undefined}
        @keydown=${interactive ? (ev: KeyboardEvent) => this._handleNodeKeydown(mainEntity, ev) : undefined}
      >
        <title>${`${custom.name || 'Battery'}: ${flow.batterySocLabel} (${flow.batteryPowerLabel})`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${radius}
          fill=${palette.cardBg}
          stroke=${borderColor}
          stroke-width=${borderWidth}
        />
        ${renderMdiIcon(icon, box.x + 14, box.y + 11, 20, iconColor)}
        ${custom.name && !showPill
          ? svg`
              <text
                class="card-title"
                x=${box.x + 39}
                y=${box.y + 21}
                fill=${palette.textMuted}
                font-size="11.5"
                dominant-baseline="central"
              >${custom.name}</text>
            `
          : svg``}
        ${showPill
          ? svg`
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
            `
          : svg``}
        <text
          class=${socEntity ? 'card-value clickable-text' : 'card-value'}
          x=${box.x + 14}
          y=${showBar ? box.y + 56 : box.y + 62}
          fill=${palette.textPrimary}
          font-size="25"
          text-anchor="start"
          dominant-baseline="central"
          @click=${socEntity ? (ev: Event) => this._openMoreInfo(socEntity, ev) : undefined}
        >${flow.batterySocLabel}</text>
        <text
          class=${powerEntity ? 'card-value clickable-text' : 'card-value'}
          x=${box.x + box.width - 14}
          y=${showBar ? box.y + 57 : box.y + 63}
          fill=${powerColor}
          font-size=${this._valueFontSize(flow.batteryPowerLabel, 18)}
          text-anchor="end"
          dominant-baseline="central"
          @click=${powerEntity ? (ev: Event) => this._openMoreInfo(powerEntity, ev) : undefined}
        >${flow.batteryPowerLabel}</text>
        ${showBar
          ? svg`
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
            `
          : svg``}
      </g>
    `;
  }

  private _renderExtraCard(
    extra: ComputedIndividualLoad,
    box: CardBoxGeometry,
    palette: FlowPalette,
  ) {
    const entityId = extra.config.entity;
    const secondaryId = extra.config.secondary_entity;
    const interactive = Boolean(entityId);
    const title = extra.config.name.toUpperCase();

    const hasBadge = Boolean(extra.badgeLabel);
    const badgeW = hasBadge ? Math.min(76, Math.max(38, extra.badgeLabel.length * 6.5 + 14)) : 0;
    const badgeH = 19;
    const badgeX = box.x + box.width - 12 - badgeW;
    const badgeY = box.y + 12;

    const titleAvailW = box.width - 42 - (hasBadge ? badgeW + 8 : 12);
    const barW = box.width - 32;
    const barX = box.x + 16;
    const barY = box.y + 85;
    const fillW =
      extra.fillRatio !== null && extra.fillRatio > 0
        ? Math.max(8, Math.round(barW * extra.fillRatio))
        : 0;

    return svg`
      <g
        class=${interactive ? 'card-group clickable' : 'card-group'}
        role=${interactive ? 'button' : 'img'}
        tabindex=${interactive ? '0' : '-1'}
        aria-label=${`${title}: ${extra.valueLabel}`}
        @click=${interactive ? (e: Event) => this._openMoreInfo(entityId, e) : undefined}
        @keydown=${interactive ? (e: KeyboardEvent) => this._handleNodeKeydown(entityId, e) : undefined}
      >
        <title>${`${title}: ${extra.valueLabel}${hasBadge ? ` (${extra.badgeLabel})` : ''}`}</title>
        <rect
          class="node-card"
          x=${box.x}
          y=${box.y}
          width=${box.width}
          height=${box.height}
          rx=${box.radius}
          fill=${palette.cardBg}
          stroke=${extra.active ? extra.accentColor : palette.cardBorder}
          stroke-width=${extra.active ? 2 : 1}
        />
        ${renderMdiIcon(
          extra.config.icon,
          box.x + 14,
          box.y + 12,
          20,
          extra.active ? extra.accentColor : palette.textMuted,
        )}
        <text
          class="card-title"
          x=${box.x + 39}
          y=${box.y + 22.5}
          fill=${palette.textMuted}
          font-size=${this._titleFontSize(title, titleAvailW)}
          dominant-baseline="central"
        >${title}</text>
        ${hasBadge
          ? svg`
              <g
                class=${secondaryId ? 'clickable-text' : ''}
                @click=${secondaryId ? (e: Event) => this._openMoreInfo(secondaryId, e) : undefined}
              >
                <rect
                  x=${badgeX}
                  y=${badgeY}
                  width=${badgeW}
                  height=${badgeH}
                  rx="9.5"
                  fill=${extra.active ? extra.pillBg : palette.pillIdleBg}
                />
                <text
                  class="pill-label"
                  x=${badgeX + badgeW / 2}
                  y=${badgeY + badgeH / 2 + 0.5}
                  fill=${extra.active ? extra.pillText : palette.textMuted}
                  font-size="10"
                  text-anchor="middle"
                  dominant-baseline="central"
                >${extra.badgeLabel}</text>
              </g>
            `
          : svg``}
        <text
          class="card-value"
          x=${box.x + box.width / 2}
          y=${box.y + 56}
          fill=${extra.active ? palette.textPrimary : palette.textMuted}
          font-size=${this._valueFontSize(extra.valueLabel, 24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${extra.valueLabel}</text>
        <rect
          x=${barX}
          y=${barY}
          width=${barW}
          height="5"
          rx="2.5"
          fill=${palette.barTrack}
        />
        ${fillW > 0
          ? svg`
              <rect
                x=${barX}
                y=${barY}
                width=${fillW}
                height="5"
                rx="2.5"
                fill=${extra.accentColor}
              />
            `
          : svg``}
      </g>
    `;
  }

  private _detectAutoDarkFallback(): boolean {
    if (
      typeof window !== 'undefined' &&
      typeof getComputedStyle === 'function' &&
      this.isConnected
    ) {
      const style = getComputedStyle(this);
      const raw =
        style.getPropertyValue('--card-background-color').trim() ||
        style.getPropertyValue('--primary-background-color').trim();
      const rgbMatch = raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      if (rgbMatch) {
        const hex = normalizeColor([
          Number(rgbMatch[1]),
          Number(rgbMatch[2]),
          Number(rgbMatch[3]),
        ]);
        if (hex) {
          return relativeLuminance(hex) < 0.35;
        }
      } else {
        const hex = normalizeColor(raw);
        if (hex) {
          return relativeLuminance(hex) < 0.35;
        }
      }
    }
    return this._prefersDark;
  }

  protected render(): TemplateResult {
    const config = this._normalizedConfig;
    const palette = resolvePalette(this.hass, config, this._detectAutoDarkFallback());
    const flow = computeFlowState(this.hass, config, palette);
    const plan = buildLayoutPlan(config, palette, flow.extraLoads);

    this._latestFlow = flow;
    this._latestSegments = plan.segments;

    const surface = resolveOuterSurface(config, palette);
    const hostStyles = [
      surface.haCardBackgroundOverride ? `--ha-card-background:${surface.haCardBackgroundOverride}` : '',
      surface.haCardBorderOverride ? `--ha-card-border-color:${surface.haCardBorderOverride}` : '',
      `--apf-bg:${surface.background}`,
      `--apf-border:${surface.border}`,
      `--apf-radius:${config.outer_radius}px`,
      `--apf-text:${palette.textPrimary}`,
      `--apf-muted:${palette.textMuted}`,
      `--apf-divider:${surface.divider}`,
    ]
      .filter(Boolean)
      .join(';');

    const idleSegments = plan.segments.filter((seg) => !flow.activeTracks[seg.key]);
    const activeSegments = plan.segments.filter((seg) => flow.activeTracks[seg.key]);

    return html`
      <ha-card
        style=${hostStyles}
        class=${config.transparent_background ? 'transparent' : ''}
      >
        ${config.title ? html`<div class="card-header">${config.title}</div>` : html``}
        <div class="flow-container">
          ${flow.isDemo ? html`<span class="demo-badge">DEMO</span>` : html``}
          <svg
            class="flow-svg"
            viewBox=${`0 0 ${SVG_WIDTH} ${plan.viewBoxHeight}`}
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
                    stroke=${palette.trackIdle}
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
                    stroke=${seg.trackColor}
                    stroke-width="4"
                  />
                `,
              )}
            </g>

            <!-- Layer 2: Moving flow pulse pills (6x18 / 18x6 / 6x16) -->
            <g class="flow-pills" pointer-events="none">
              ${plan.segments.map((seg) => {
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
                    fill=${seg.pillColor}
                    style=${active ? '' : 'display:none'}
                  />
                `;
              })}
            </g>

            <!-- Layer 3: Rounded distance-readable node cards -->
            <g class="flow-cards">
              ${this._renderPvCard(palette, flow)}
              ${this._renderLossesCard(palette, flow)}
              ${this._renderGridCard(palette, flow)}
              ${this._renderHomeCard(palette, flow)}
              ${this._renderBatteryCard(palette, flow)}
              ${flow.extraLoads.map((extra, idx) =>
                this._renderExtraCard(extra, plan.extraBoxes[idx], palette),
              )}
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
      background: var(--apf-bg, #1c1c1c);
      border: var(--apf-border, 1px solid #363636);
      border-radius: var(--apf-radius, var(--ha-card-border-radius, 20px));
      overflow: hidden;
      color: var(--apf-text, #e1e1e1);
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
      color: var(--apf-text, #e1e1e1);
      border-bottom: 1px solid var(--apf-divider, #363636);
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      top: 12px;
      left: 14px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #9b9b9b);
      border: 1px solid var(--apf-divider, #363636);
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
        'Distance-readable ESP32-S3 LVGL rounded-card solar power flow diagram with customizable nodes and extra loads.',
      preview: true,
      documentationURL: 'https://github.com/emanuelebiondi/another-power-flow-card-ha',
    });
  }

  console.info(
    `%c ANOTHER-POWER-FLOW-CARD-HA %c v${CARD_VERSION} `,
    'color: #1C1C1C; background: #22D3EE; font-weight: 700; border-radius: 3px 0 0 3px;',
    'color: #E1E1E1; background: #242424; font-weight: 600; border-radius: 0 3px 3px 0;',
  );
}

declare global {
  interface HTMLElementTagNameMap {
    'another-power-flow-card-ha': AnotherPowerFlowCardHa;
  }
}
