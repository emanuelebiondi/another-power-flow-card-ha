import {
  BATTERY_BOX_BY_WIDTH,
  BATTERY_LOW_SOC_THRESHOLD,
  CARD_BOXES,
  CORE_SEGMENT_MAP,
  DARK_PALETTE,
  DEFAULT_BATTERY_WIDTH,
  DEFAULT_CARD_RADIUS,
  DEFAULT_EXTRA_LOADS,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  DEFAULT_OUTER_RADIUS,
  DEMO_SNAPSHOT,
  ESP32_TICK_SECONDS,
  HOME_MIX_TRACK_WIDTH,
  INVERTER_DEADBAND_WATTS,
  LIGHT_PALETTE,
  MAX_INDIVIDUAL_LOADS,
  MAX_PX_PER_TICK,
  MIN_PX_PER_TICK,
  SVG_HEIGHT_BASE,
  SVG_HEIGHT_EXTENDED,
} from './constants';
import type {
  AnotherPowerFlowCardConfig,
  BatteryMode,
  BatteryWidth,
  CardBoxGeometry,
  CardLanguage,
  ColorValue,
  ComputedFlowState,
  ComputedIndividualLoad,
  CoreFlowSegmentKey,
  ExtraFlowSegmentKey,
  FlowPalette,
  FlowSegmentGeometry,
  FlowSegmentKey,
  GridMode,
  HomeAssistant,
  HomeMixBarSegment,
  IndividualLoadConfig,
  NormalizedConfig,
  NormalizedIndividualLoad,
  Point2D,
  PowerFormat,
  ThemeMode,
} from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parseSign(value: number | string | undefined): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value.trim());
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return 1;
}

function pickString(...candidates: Array<string | undefined>): string {
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  return '';
}

function isValidThemeMode(value: unknown): value is ThemeMode {
  return value === 'auto' || value === 'dark' || value === 'light';
}

function isValidPowerFormat(value: unknown): value is PowerFormat {
  return value === 'watts' || value === 'auto_kw' || value === 'kw';
}

function isValidLanguage(value: unknown): value is CardLanguage {
  return value === 'it' || value === 'en';
}

export function parseBatteryWidth(value: unknown): BatteryWidth {
  if (value === 272 || value === '272' || value === 'centered') return 272;
  if (value === 354 || value === '354' || value === 'left') return 354;
  if (value === 452 || value === '452' || value === 'full') return 452;
  return DEFAULT_BATTERY_WIDTH;
}

export function getBatteryBox(
  width: BatteryWidth = DEFAULT_BATTERY_WIDTH,
  cardRadius = DEFAULT_CARD_RADIUS,
): CardBoxGeometry {
  const base = BATTERY_BOX_BY_WIDTH[width] ?? BATTERY_BOX_BY_WIDTH[DEFAULT_BATTERY_WIDTH];
  return {
    ...base,
    radius: Math.min(32, cardRadius + 2),
  };
}

export function normalizeColor(value: ColorValue | undefined, fallback = ''): string {
  if (Array.isArray(value) && value.length === 3) {
    const parts = value.map((c) => clamp(Math.round(Number(c) || 0), 0, 255));
    return `#${parts.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      return trimmed.toUpperCase();
    }
    if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
      const r = trimmed[1];
      const g = trimmed[2];
      const b = trimmed[3];
      return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
    }
  }
  return fallback;
}

export function hexToRgbTuple(hex: string): [number, number, number] {
  const norm = normalizeColor(hex, '#000000');
  const r = Number.parseInt(norm.slice(1, 3), 16);
  const g = Number.parseInt(norm.slice(3, 5), 16);
  const b = Number.parseInt(norm.slice(5, 7), 16);
  return [r, g, b];
}

export function mixHex(fgHex: string, bgHex: string, fgWeight: number): string {
  const w = clamp(fgWeight, 0, 1);
  const [fr, fg, fb] = hexToRgbTuple(fgHex);
  const [br, bg, bb] = hexToRgbTuple(bgHex);
  const r = Math.round(br + (fr - br) * w);
  const g = Math.round(bg + (fg - bg) * w);
  const b = Math.round(bb + (fb - bb) * w);
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

export function relativeLuminance(hex: string): number {
  const [r8, g8, b8] = hexToRgbTuple(hex);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r8) + 0.7152 * toLinear(g8) + 0.0722 * toLinear(b8);
}

function normalizeIndividualLoad(
  raw: IndividualLoadConfig | undefined,
  index: 0 | 1,
  language: CardLanguage,
): NormalizedIndividualLoad {
  const preset = DEFAULT_EXTRA_LOADS[index];
  const cfg = raw ?? {};
  const defaultName = language === 'it' ? preset.name_it : preset.name_en;

  return {
    index,
    entity: pickString(cfg.entity),
    name: pickString(cfg.name, defaultName),
    icon: pickString(cfg.icon, preset.icon),
    color: normalizeColor(cfg.color, preset.color),
    secondary_entity: pickString(cfg.secondary_entity),
    max_power:
      typeof cfg.max_power === 'number' && Number.isFinite(cfg.max_power) && cfg.max_power > 0
        ? cfg.max_power
        : 0,
    threshold:
      typeof cfg.threshold === 'number' && Number.isFinite(cfg.threshold) && cfg.threshold >= 0
        ? cfg.threshold
        : DEFAULT_MIN_FLOW_WATTS,
    show_zero: cfg.show_zero !== false,
    show_home_percent: cfg.show_home_percent !== false,
    subtract_from_home: Boolean(cfg.subtract_from_home),
    invert_sign: Boolean(cfg.invert_sign),
  };
}

export function normalizeConfig(
  raw: Partial<AnotherPowerFlowCardConfig> | undefined,
): NormalizedConfig {
  const cfg = raw ?? {};
  const nested = cfg.entities ?? {};
  const language: CardLanguage = isValidLanguage(cfg.language) ? cfg.language : 'it';

  const entities = {
    pv_power: pickString(nested.pv_power, cfg.pv_power, cfg.pv_power_entity),
    grid_power: pickString(nested.grid_power, cfg.grid_power, cfg.grid_power_entity),
    battery_soc: pickString(nested.battery_soc, cfg.battery_soc, cfg.battery_soc_entity),
    battery_power: pickString(nested.battery_power, cfg.battery_power, cfg.battery_power_entity),
    battery_autonomy: pickString(
      nested.battery_autonomy,
      cfg.battery_autonomy,
      cfg.battery_autonomy_entity,
    ),
    load_power: pickString(nested.load_power, cfg.load_power, cfg.load_power_entity),
    inverter_losses: pickString(
      nested.inverter_losses,
      cfg.inverter_losses,
      cfg.inverter_losses_entity,
    ),
  };

  const rawIndividual = Array.isArray(cfg.individual)
    ? cfg.individual.slice(0, MAX_INDIVIDUAL_LOADS)
    : [];

  const individual: NormalizedIndividualLoad[] = rawIndividual.map((item, idx) =>
    normalizeIndividualLoad(item, idx as 0 | 1, language),
  );

  const rawNodes = cfg.nodes ?? {};
  const nodes = {
    pv: {
      name: pickString(rawNodes.pv?.name),
      icon: pickString(rawNodes.pv?.icon),
      color: normalizeColor(rawNodes.pv?.color),
    },
    losses: {
      name: pickString(rawNodes.losses?.name),
      icon: pickString(rawNodes.losses?.icon),
      color: normalizeColor(rawNodes.losses?.color),
    },
    grid: {
      name: pickString(rawNodes.grid?.name),
      icon: pickString(rawNodes.grid?.icon),
      color: normalizeColor(rawNodes.grid?.color),
      export_color: normalizeColor(rawNodes.grid?.export_color),
    },
    home: {
      name: pickString(rawNodes.home?.name),
      icon: pickString(rawNodes.home?.icon),
      color: normalizeColor(rawNodes.home?.color),
    },
    battery: {
      name: pickString(rawNodes.battery?.name),
      icon: pickString(rawNodes.battery?.icon),
      color: normalizeColor(rawNodes.battery?.color),
      discharge_color: normalizeColor(rawNodes.battery?.discharge_color),
    },
  };

  const minFlow =
    typeof cfg.min_flow_watts === 'number' &&
    Number.isFinite(cfg.min_flow_watts) &&
    cfg.min_flow_watts >= 0
      ? cfg.min_flow_watts
      : DEFAULT_MIN_FLOW_WATTS;

  const gridThreshold =
    typeof cfg.grid_import_threshold === 'number' &&
    Number.isFinite(cfg.grid_import_threshold) &&
    cfg.grid_import_threshold >= 0
      ? cfg.grid_import_threshold
      : DEFAULT_GRID_IMPORT_THRESHOLD_WATTS;

  const flowSpeed =
    typeof cfg.flow_speed === 'number' && Number.isFinite(cfg.flow_speed)
      ? clamp(cfg.flow_speed, 0.25, 3)
      : 1;

  const decimals = cfg.power_decimals === 1 || cfg.power_decimals === 2 ? cfg.power_decimals : 0;

  const cardRadius =
    typeof cfg.card_radius === 'number' && Number.isFinite(cfg.card_radius)
      ? clamp(cfg.card_radius, 0, 32)
      : DEFAULT_CARD_RADIUS;

  const outerRadius =
    typeof cfg.outer_radius === 'number' && Number.isFinite(cfg.outer_radius)
      ? clamp(cfg.outer_radius, 0, 32)
      : DEFAULT_OUTER_RADIUS;

  const batteryCapacityKwh =
    typeof cfg.battery_capacity_kwh === 'number' &&
    Number.isFinite(cfg.battery_capacity_kwh) &&
    cfg.battery_capacity_kwh > 0
      ? cfg.battery_capacity_kwh
      : 0;

  return {
    title: typeof cfg.title === 'string' ? cfg.title.trim() : '',
    entities,
    individual,
    nodes,
    show_solar: cfg.show_solar !== false,
    show_losses: cfg.show_losses !== false,
    show_battery: cfg.show_battery !== false,
    battery_width: parseBatteryWidth(cfg.battery_width),
    battery_capacity_kwh: batteryCapacityKwh,
    show_home_mix_bar: cfg.show_home_mix_bar !== false,
    show_battery_bar: cfg.show_battery_bar !== false,
    show_status_pills: cfg.show_status_pills !== false,
    theme: isValidThemeMode(cfg.theme) ? cfg.theme : 'auto',
    language,
    invert_grid: Boolean(cfg.invert_grid) || parseSign(cfg.grid_import_sign) < 0,
    invert_battery: Boolean(cfg.invert_battery) || parseSign(cfg.battery_charge_sign) < 0,
    grid_import_threshold: gridThreshold,
    min_flow_watts: minFlow,
    animate_dots: cfg.animate_dots !== false,
    flow_speed: flowSpeed,
    power_format: isValidPowerFormat(cfg.power_format) ? cfg.power_format : 'watts',
    power_decimals: decimals,
    card_radius: cardRadius,
    outer_radius: outerRadius,
    transparent_background: Boolean(cfg.transparent_background),
    background_color: normalizeColor(cfg.background_color),
    card_background_color: normalizeColor(cfg.card_background_color),
    border_color: normalizeColor(cfg.border_color),
    background_color_dark: normalizeColor(cfg.background_color_dark),
    card_background_color_dark: normalizeColor(cfg.card_background_color_dark),
    border_color_dark: normalizeColor(cfg.border_color_dark),
    background_color_light: normalizeColor(cfg.background_color_light),
    card_background_color_light: normalizeColor(cfg.card_background_color_light),
    border_color_light: normalizeColor(cfg.border_color_light),
    demo_mode: Boolean(cfg.demo_mode),
  };
}

export function hasAnyConfiguredEntity(config: NormalizedConfig): boolean {
  const hasCore = Object.values(config.entities).some((entityId) => entityId.length > 0);
  const hasExtra = config.individual.some((item) => item.entity.length > 0);
  return hasCore || hasExtra;
}

export function parseEntityNumeric(
  hass: HomeAssistant | undefined,
  entityId: string,
): number | null {
  if (!hass || !entityId) {
    return null;
  }
  const entity = hass.states[entityId];
  if (!entity) {
    return null;
  }
  const raw = entity.state?.trim();
  if (!raw) {
    return null;
  }
  const lower = raw.toLowerCase();
  if (lower === 'unavailable' || lower === 'unknown' || lower === 'none' || lower === 'nan') {
    return null;
  }
  const normalized = raw.replace(',', '.');
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseEntityWatts(
  hass: HomeAssistant | undefined,
  entityId: string,
): number | null {
  const value = parseEntityNumeric(hass, entityId);
  if (value === null) {
    return null;
  }
  const unit = hass?.states[entityId]?.attributes?.unit_of_measurement;
  if (typeof unit === 'string') {
    const normalizedUnit = unit.trim().toLowerCase();
    if (normalizedUnit === 'kw') {
      return value * 1000;
    }
    if (normalizedUnit === 'mw') {
      return value * 1_000_000;
    }
  }
  return value;
}

export function parseEntityPercent(
  hass: HomeAssistant | undefined,
  entityId: string,
): number | null {
  const value = parseEntityNumeric(hass, entityId);
  if (value === null) {
    return null;
  }
  return clamp(value, 0, 100);
}

export function formatEntitySecondary(
  hass: HomeAssistant | undefined,
  entityId: string,
): string {
  if (!hass || !entityId) {
    return '';
  }
  const entity = hass.states[entityId];
  if (!entity) {
    return '';
  }
  const raw = entity.state?.trim();
  if (!raw) {
    return '';
  }
  const lower = raw.toLowerCase();
  if (lower === 'unavailable' || lower === 'unknown' || lower === 'none') {
    return '';
  }
  const unit =
    typeof entity.attributes?.unit_of_measurement === 'string'
      ? entity.attributes.unit_of_measurement.trim()
      : '';
  return unit ? `${raw} ${unit}` : raw;
}

export function formatWatts(
  watts: number | null,
  format: PowerFormat,
  decimals: 0 | 1 | 2 = 0,
): string {
  if (watts === null || !Number.isFinite(watts)) {
    return '-- W';
  }
  const clean = Math.abs(watts) < 0.05 ? 0 : watts;
  if (format === 'kw' || (format === 'auto_kw' && Math.abs(clean) >= 1000)) {
    const kw = clean / 1000;
    const dec = decimals === 0 ? 2 : decimals;
    return `${kw.toFixed(dec)} kW`;
  }
  return `${clean.toFixed(decimals)} W`;
}

export function formatSignedWatts(
  watts: number | null,
  format: PowerFormat,
  decimals: 0 | 1 | 2 = 0,
): string {
  if (watts === null || !Number.isFinite(watts)) {
    return '-- W';
  }
  const rounded = Math.round(watts);
  if (rounded === 0) {
    return format === 'kw' ? `${(0).toFixed(decimals === 0 ? 2 : decimals)} kW` : '0 W';
  }
  const absFormatted = formatWatts(Math.abs(watts), format, decimals);
  return rounded > 0 ? `+${absFormatted}` : `-${absFormatted}`;
}

export function formatPercent(percent: number | null): string {
  if (percent === null || !Number.isFinite(percent)) {
    return '--%';
  }
  return `${Math.round(clamp(percent, 0, 100))}%`;
}

export function resolvePalette(
  hass: HomeAssistant | undefined,
  config: NormalizedConfig,
  prefersDarkFallback = true,
): FlowPalette {
  let isLight: boolean;
  if (config.theme === 'light') {
    isLight = true;
  } else if (config.theme === 'dark') {
    isLight = false;
  } else if (typeof hass?.themes?.darkMode === 'boolean') {
    isLight = !hass.themes.darkMode;
  } else {
    isLight = !prefersDarkFallback;
  }
  const base = isLight ? { ...LIGHT_PALETTE } : { ...DARK_PALETTE };

  const customPageBg = isLight
    ? config.background_color_light || config.background_color
    : config.background_color_dark || config.background_color;
  const customCardBg = isLight
    ? config.card_background_color_light || config.card_background_color
    : config.card_background_color_dark || config.card_background_color;
  const customBorder = isLight
    ? config.border_color_light || config.border_color
    : config.border_color_dark || config.border_color;

  if (customPageBg) {
    base.pageBg = customPageBg;
  }
  if (customCardBg) {
    base.cardBg = customCardBg;
    // Keep text, tracks, and idle pills readable if a custom card bg reverses luminance
    const cardIsLight = relativeLuminance(customCardBg) >= 0.35;
    if (cardIsLight !== isLight) {
      const textSource = cardIsLight ? LIGHT_PALETTE : DARK_PALETTE;
      base.textPrimary = textSource.textPrimary;
      base.textMuted = textSource.textMuted;
      base.barTrack = textSource.barTrack;
      base.wellBg = textSource.wellBg;
      base.pillIdleBg = textSource.pillIdleBg;
      base.trackIdle = textSource.trackIdle;
    }
  }
  if (customBorder) {
    base.cardBorder = customBorder;
  }

  const trackWeight = isLight ? 0.45 : 0.32;
  const pillWeight = isLight ? 0.16 : 0.22;

  if (config.nodes.pv.color) {
    base.pv = config.nodes.pv.color;
    base.pvTrack = mixHex(base.pv, base.cardBg, trackWeight);
  }
  if (config.nodes.losses.color) {
    base.losses = config.nodes.losses.color;
    base.lossesTrack = mixHex(base.losses, base.cardBg, trackWeight);
  }
  if (config.nodes.home.color) {
    base.home = config.nodes.home.color;
  }
  if (config.nodes.grid.color) {
    base.gridIn = config.nodes.grid.color;
    base.gridInTrack = mixHex(base.gridIn, base.cardBg, trackWeight);
    base.pillInBg = mixHex(base.gridIn, base.cardBg, pillWeight);
  }
  if (config.nodes.grid.export_color) {
    base.gridOut = config.nodes.grid.export_color;
    base.gridOutTrack = mixHex(base.gridOut, base.cardBg, trackWeight);
    base.pillOutBg = mixHex(base.gridOut, base.cardBg, pillWeight);
  }
  if (config.nodes.battery.color) {
    base.battChg = config.nodes.battery.color;
    base.battChgText = base.battChg;
    base.battChgPower = base.battChg;
    base.battChgTrack = mixHex(base.battChg, base.cardBg, trackWeight);
    base.pillChgBg = mixHex(base.battChg, base.cardBg, pillWeight);
  }
  if (config.nodes.battery.discharge_color) {
    base.battDis = config.nodes.battery.discharge_color;
    base.battDisTrack = mixHex(base.battDis, base.cardBg, trackWeight);
    base.pillDisBg = mixHex(base.battDis, base.cardBg, pillWeight);
  }

  return base;
}

export interface OuterSurfaceStyle {
  background: string;
  border: string;
  divider: string;
  haCardBackgroundOverride: string;
  haCardBorderOverride: string;
}

export function resolveOuterSurface(
  config: Pick<
    NormalizedConfig,
    | 'theme'
    | 'transparent_background'
    | 'background_color'
    | 'background_color_dark'
    | 'background_color_light'
    | 'border_color'
    | 'border_color_dark'
    | 'border_color_light'
  >,
  palette: Pick<FlowPalette, 'isLight' | 'pageBg' | 'cardBorder'>,
): OuterSurfaceStyle {
  if (config.transparent_background) {
    return {
      background: 'transparent',
      border: 'none',
      divider: palette.cardBorder,
      haCardBackgroundOverride: 'transparent',
      haCardBorderOverride: 'transparent',
    };
  }

  const hasCustomPageBg = Boolean(
    palette.isLight
      ? config.background_color_light || config.background_color
      : config.background_color_dark || config.background_color,
  );
  const hasCustomBorder = Boolean(
    palette.isLight
      ? config.border_color_light || config.border_color
      : config.border_color_dark || config.border_color,
  );

  const followHaVars = config.theme === 'auto';
  const background =
    followHaVars && !hasCustomPageBg
      ? `var(--ha-card-background, var(--card-background-color, ${palette.pageBg}))`
      : palette.pageBg;
  const borderColor =
    followHaVars && !hasCustomBorder
      ? `var(--ha-card-border-color, var(--divider-color, ${palette.cardBorder}))`
      : palette.cardBorder;

  return {
    background,
    border: `1px solid ${borderColor}`,
    divider: borderColor,
    haCardBackgroundOverride: followHaVars && !hasCustomPageBg ? '' : palette.pageBg,
    haCardBorderOverride: followHaVars && !hasCustomBorder ? '' : palette.cardBorder,
  };
}

export function computeHomeMixSegments(
  homeWatts: number,
  solarToHome: number,
  batteryToHome: number,
  gridToHome: number,
  minFlowWatts: number,
  gridImportThreshold: number,
  palette: FlowPalette,
): HomeMixBarSegment[] {
  if (homeWatts <= 5) {
    return [];
  }

  let wPv = Math.round((solarToHome / homeWatts) * HOME_MIX_TRACK_WIDTH);
  let wBatt = Math.round((batteryToHome / homeWatts) * HOME_MIX_TRACK_WIDTH);
  let wGrid = Math.round((gridToHome / homeWatts) * HOME_MIX_TRACK_WIDTH);

  if (solarToHome <= 15) {
    wPv = 0;
  } else if (wPv < 6) {
    wPv = 6;
  }

  if (batteryToHome <= 15) {
    wBatt = 0;
  } else if (wBatt < 6) {
    wBatt = 6;
  }

  if (gridToHome <= gridImportThreshold) {
    wGrid = 0;
  } else if (wGrid < 6) {
    wGrid = 6;
  }

  if (solarToHome > minFlowWatts && wPv < 6) wPv = 6;
  if (batteryToHome > minFlowWatts && wBatt < 6) wBatt = 6;

  const activeCount = (wPv > 0 ? 1 : 0) + (wBatt > 0 ? 1 : 0) + (wGrid > 0 ? 1 : 0);
  const available = HOME_MIX_TRACK_WIDTH - (activeCount > 1 ? (activeCount - 1) * 2 : 0);
  const sum = wPv + wBatt + wGrid;

  if (sum > available && sum > 0) {
    wPv = wPv > 0 ? Math.max(6, Math.floor((wPv * available) / sum)) : 0;
    wBatt = wBatt > 0 ? Math.max(6, Math.floor((wBatt * available) / sum)) : 0;
    wGrid = wGrid > 0 ? Math.max(6, Math.floor((wGrid * available) / sum)) : 0;
    const over = wPv + wBatt + wGrid - available;
    if (over > 0) {
      if (wGrid >= wPv && wGrid >= wBatt) {
        wGrid = Math.max(6, wGrid - over);
      } else if (wBatt >= wPv && wBatt >= wGrid) {
        wBatt = Math.max(6, wBatt - over);
      } else {
        wPv = Math.max(6, wPv - over);
      }
    }
  }

  const adjustedSum = wPv + wBatt + wGrid;
  if (adjustedSum > 0 && adjustedSum < available) {
    const diff = available - adjustedSum;
    if (wPv >= wBatt && wPv >= wGrid && wPv > 0) {
      wPv += diff;
    } else if (wBatt >= wPv && wBatt >= wGrid && wBatt > 0) {
      wBatt += diff;
    } else if (wGrid > 0) {
      wGrid += diff;
    }
  }

  const segments: HomeMixBarSegment[] = [];
  let cursor = 0;
  const pushSegment = (kind: HomeMixBarSegment['kind'], width: number, color: string) => {
    if (width <= 0) return;
    segments.push({ kind, x: cursor, width, color });
    cursor += width + 2;
  };

  pushSegment('pv', wPv, palette.pv);
  pushSegment('batt', wBatt, palette.battDis);
  pushSegment('grid', wGrid, palette.gridIn);

  return segments;
}

export function formatHoursDuration(hours: number): string {
  const totalMins = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  if (h <= 0) {
    return `${m}m`;
  }
  if (m === 0) {
    return `${h}h`;
  }
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

export function formatEndClock(
  hours: number,
  now: Date,
  isIt: boolean,
  mode: 'charge' | 'discharge' = 'discharge',
): string {
  if (!Number.isFinite(hours) || hours > 48 || hours <= 0.02 || Number.isNaN(now.getTime())) {
    return '';
  }
  const endDate = new Date(now.getTime() + Math.round(hours * 3600) * 1000);
  const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const endDay = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();
  const dayDiff = Math.round((endDay - startDay) / 86_400_000);
  const hh = String(endDate.getHours()).padStart(2, '0');
  const mm = String(endDate.getMinutes()).padStart(2, '0');

  if (dayDiff <= 0) {
    const prefix =
      mode === 'charge' ? (isIt ? 'Piena' : 'Full') : isIt ? 'Fine' : 'End';
    return `${prefix} ~${hh}:${mm}`;
  }
  if (dayDiff === 1) {
    return `${isIt ? 'Domani' : 'Tomorrow'} ~${hh}:${mm}`;
  }
  return `+${dayDiff}${isIt ? 'g' : 'd'} ~${hh}:${mm}`;
}

interface BatteryForecastResult {
  title: string;
  main: string;
  sub: string;
}

function parseAutonomySensorHours(
  raw: string,
  unitAttr: unknown,
): { isHours: boolean; hours: number } {
  const lower = raw.toLowerCase();
  const hhmm = lower.match(/^(\d{1,3}):([0-5]\d)$/);
  if (hhmm) {
    return {
      isHours: true,
      hours: Number.parseInt(hhmm[1], 10) + Number.parseInt(hhmm[2], 10) / 60,
    };
  }

  const normalized = lower.replace(',', '.');
  const match = normalized.match(/^([+-]?\d+(?:\.\d+)?)\s*([a-z]*)$/);
  if (!match) {
    return { isHours: false, hours: 0 };
  }
  const num = Number.parseFloat(match[1]);
  if (!Number.isFinite(num)) {
    return { isHours: false, hours: 0 };
  }

  const suffix =
    match[2] ||
    (typeof unitAttr === 'string' ? unitAttr.trim().toLowerCase() : '');

  if (
    suffix === '' ||
    suffix === 'h' ||
    suffix === 'hr' ||
    suffix === 'hrs' ||
    suffix === 'hour' ||
    suffix === 'hours' ||
    suffix === 'ora' ||
    suffix === 'ore'
  ) {
    return { isHours: true, hours: num };
  }
  if (
    suffix === 'm' ||
    suffix === 'min' ||
    suffix === 'mins' ||
    suffix === 'minute' ||
    suffix === 'minutes' ||
    suffix === 'minuto' ||
    suffix === 'minuti'
  ) {
    return { isHours: true, hours: num / 60 };
  }
  if (
    suffix === 's' ||
    suffix === 'sec' ||
    suffix === 'secs' ||
    suffix === 'second' ||
    suffix === 'seconds' ||
    suffix === 'secondo' ||
    suffix === 'secondi'
  ) {
    return { isHours: true, hours: num / 3600 };
  }
  if (
    suffix === 'd' ||
    suffix === 'day' ||
    suffix === 'days' ||
    suffix === 'g' ||
    suffix === 'giorno' ||
    suffix === 'giorni'
  ) {
    return { isHours: true, hours: num * 24 };
  }

  return { isHours: false, hours: 0 };
}

function computeCapacityForecast(
  batteryMode: BatteryMode,
  batterySocPercent: number | null,
  battSigned: number,
  capacityKwh: number,
  minFlowWatts: number,
  now: Date,
  isIt: boolean,
): BatteryForecastResult {
  const defaultTitle = isIt ? 'AUTONOMIA' : 'AUTONOMY';
  if (batterySocPercent === null) {
    return {
      title: defaultTitle,
      main: '--',
      sub: isIt ? 'In attesa dato' : 'Waiting data',
    };
  }

  if (batteryMode === 'charge' && battSigned > minFlowWatts) {
    const missingKwh = ((100 - batterySocPercent) / 100) * capacityKwh;
    const hours = missingKwh / (battSigned / 1000);
    if (hours <= 0.02) {
      return {
        title: isIt ? 'FINE CARICA' : 'FULL IN',
        main: isIt ? 'Piena' : 'Full',
        sub: '100%',
      };
    }
    return {
      title: isIt ? 'FINE CARICA' : 'FULL IN',
      main: hours > 99 ? '> 99h' : formatHoursDuration(hours),
      sub:
        formatEndClock(hours, now, isIt, 'charge') ||
        (isIt ? 'Carica attiva' : 'Charging'),
    };
  }

  if (batteryMode === 'discharge' && Math.abs(battSigned) > minFlowWatts) {
    const remainingKwh = (batterySocPercent / 100) * capacityKwh;
    const hours = remainingKwh / (Math.abs(battSigned) / 1000);
    if (hours <= 0.02) {
      return {
        title: defaultTitle,
        main: '0m',
        sub: isIt ? 'Batteria scarica' : 'Battery empty',
      };
    }
    return {
      title: defaultTitle,
      main: hours > 99 ? '> 99h' : formatHoursDuration(hours),
      sub:
        formatEndClock(hours, now, isIt, 'discharge') ||
        (isIt ? 'Consumo minimo' : 'Minimal load'),
    };
  }

  return {
    title: defaultTitle,
    main: batterySocPercent >= 95 ? '> 24h' : '--',
    sub: isIt ? 'Standby' : 'Standby',
  };
}

function computeBatteryForecast(
  hass: HomeAssistant | undefined,
  config: NormalizedConfig,
  isDemo: boolean,
  batteryMode: BatteryMode,
  batterySocPercent: number | null,
  battSigned: number,
  now: Date,
): BatteryForecastResult {
  const isIt = config.language === 'it';
  const defaultTitle = isIt ? 'AUTONOMIA' : 'AUTONOMY';

  if (isDemo) {
    if (batteryMode === 'charge') {
      const demoHours = 1.25;
      return {
        title: isIt ? 'FINE CARICA' : 'FULL IN',
        main: formatHoursDuration(demoHours),
        sub: formatEndClock(demoHours, now, isIt, 'charge') || (isIt ? 'Carica attiva' : 'Charging'),
      };
    }
    if (batteryMode === 'discharge' && batterySocPercent !== null && Math.abs(battSigned) > 0) {
      const demoHours = Math.min(48, ((batterySocPercent / 100) * 5000) / Math.abs(battSigned));
      return {
        title: defaultTitle,
        main: formatHoursDuration(demoHours),
        sub: formatEndClock(demoHours, now, isIt, 'discharge') || (isIt ? 'Modalità demo' : 'Demo mode'),
      };
    }
    return {
      title: defaultTitle,
      main: '> 24h',
      sub: 'Standby',
    };
  }

  const autonomyEntityId = config.entities.battery_autonomy;
  if (autonomyEntityId) {
    const entity = hass?.states[autonomyEntityId];
    const raw = entity?.state?.trim() ?? '';
    const lower = raw.toLowerCase();

    if (
      !entity ||
      !raw ||
      lower === 'unavailable' ||
      lower === 'unknown' ||
      lower === 'none' ||
      lower === 'nan'
    ) {
      if (config.battery_capacity_kwh > 0) {
        return computeCapacityForecast(
          batteryMode,
          batterySocPercent,
          battSigned,
          config.battery_capacity_kwh,
          config.min_flow_watts,
          now,
          isIt,
        );
      }
      return {
        title: defaultTitle,
        main: '--',
        sub:
          batteryMode === 'charge'
            ? isIt
              ? 'Carica attiva'
              : 'Charging'
            : batteryMode === 'idle'
              ? 'Standby'
              : isIt
                ? 'In attesa dato'
                : 'Waiting data',
      };
    }

    const parsed = parseAutonomySensorHours(raw, entity.attributes?.unit_of_measurement);
    if (parsed.isHours) {
      if (parsed.hours <= 0.02) {
        if (batteryMode === 'charge') {
          return {
            title: defaultTitle,
            main: isIt ? 'In carica' : 'Charging',
            sub: isIt ? 'Carica attiva' : 'Charging',
          };
        }
        return {
          title: defaultTitle,
          main: '0m',
          sub: isIt ? 'Batteria scarica' : 'Battery empty',
        };
      }
      if (parsed.hours > 99) {
        return {
          title: defaultTitle,
          main: '> 99h',
          sub:
            batteryMode === 'charge'
              ? isIt
                ? 'Carica attiva'
                : 'Charging'
              : isIt
                ? 'Consumo minimo'
                : 'Minimal load',
        };
      }
      return {
        title: defaultTitle,
        main: formatHoursDuration(parsed.hours),
        sub:
          batteryMode === 'charge'
            ? isIt
              ? 'Carica attiva'
              : 'Charging'
            : formatEndClock(parsed.hours, now, isIt, 'discharge') ||
              (isIt ? 'Consumo minimo' : 'Minimal load'),
      };
    }

    return {
      title: defaultTitle,
      main: raw,
      sub:
        batteryMode === 'charge'
          ? isIt
            ? 'Carica attiva'
            : 'Charging'
          : isIt
            ? 'Previsione HA'
            : 'HA forecast',
    };
  }

  if (config.battery_capacity_kwh > 0) {
    return computeCapacityForecast(
      batteryMode,
      batterySocPercent,
      battSigned,
      config.battery_capacity_kwh,
      config.min_flow_watts,
      now,
      isIt,
    );
  }

  return {
    title: defaultTitle,
    main: '--',
    sub:
      batteryMode === 'charge'
        ? isIt
          ? 'Carica attiva'
          : 'Charging'
        : batteryMode === 'idle'
          ? 'Standby'
          : isIt
            ? 'Nessun sensore'
            : 'No sensor',
  };
}

export function computeFlowState(
  hass: HomeAssistant | undefined,
  config: NormalizedConfig,
  palette: FlowPalette,
  now: Date = new Date(),
): ComputedFlowState {
  const isDemo = config.demo_mode || !hasAnyConfiguredEntity(config);
  const isIt = config.language === 'it';

  let solarWatts: number | null;
  let inverterWatts: number | null;
  let grossHomeWatts: number | null;
  let gridSignedWatts: number | null;
  let batterySignedWatts: number | null;
  let batterySocPercent: number | null;

  if (isDemo) {
    solarWatts = config.show_solar ? DEMO_SNAPSHOT.pvWatts : 0;
    inverterWatts = config.show_losses ? DEMO_SNAPSHOT.lossesWatts : 0;
    grossHomeWatts = DEMO_SNAPSHOT.homeWatts;
    gridSignedWatts = DEMO_SNAPSHOT.gridSignedWatts;
    batterySignedWatts = config.show_battery ? DEMO_SNAPSHOT.batterySignedWatts : 0;
    batterySocPercent = config.show_battery ? DEMO_SNAPSHOT.batterySocPercent : null;
  } else {
    const rawPv = config.show_solar ? parseEntityWatts(hass, config.entities.pv_power) : 0;
    const rawGrid = parseEntityWatts(hass, config.entities.grid_power);
    const rawBattery = config.show_battery
      ? parseEntityWatts(hass, config.entities.battery_power)
      : 0;
    const rawLoad = parseEntityWatts(hass, config.entities.load_power);
    const rawSoc = config.show_battery
      ? parseEntityPercent(hass, config.entities.battery_soc)
      : null;
    const rawLosses =
      config.show_losses && config.entities.inverter_losses
        ? parseEntityWatts(hass, config.entities.inverter_losses)
        : 0;

    solarWatts = rawPv !== null ? Math.max(0, rawPv) : null;
    grossHomeWatts = rawLoad !== null ? Math.max(0, rawLoad) : null;
    inverterWatts = rawLosses !== null ? Math.max(0, rawLosses) : null;
    gridSignedWatts = rawGrid !== null ? rawGrid * (config.invert_grid ? -1 : 1) : null;
    batterySignedWatts =
      rawBattery !== null ? rawBattery * (config.invert_battery ? -1 : 1) : null;
    batterySocPercent = rawSoc;
  }

  // Compute extra individual loads (0..2)
  const extraLoads: ComputedIndividualLoad[] = [];
  let subtractedFromHome = 0;

  for (const item of config.individual) {
    let rawExtra: number | null;
    if (isDemo) {
      rawExtra = DEFAULT_EXTRA_LOADS[item.index].demoWatts;
    } else if (item.entity) {
      const parsed = parseEntityWatts(hass, item.entity);
      rawExtra = parsed !== null ? Math.max(0, item.invert_sign ? -parsed : parsed) : null;
    } else {
      rawExtra = null;
    }

    const extraW = rawExtra ?? 0;
    const active = extraW > item.threshold;

    // Only hide if show_zero is false AND the value is effectively zero (or unconfigured)
    if (!item.show_zero && extraW <= item.threshold && !isDemo) {
      continue;
    }
    if (!isDemo && !item.entity) {
      continue;
    }

    if (item.subtract_from_home && rawExtra !== null) {
      subtractedFromHome += extraW;
    }

    const segmentKey: ExtraFlowSegmentKey =
      extraLoads.length === 0 ? 'home_extra_0' : 'home_extra_1';

    const trackColor = mixHex(item.color, palette.cardBg, palette.isLight ? 0.45 : 0.32);
    const pillBg = mixHex(item.color, palette.cardBg, palette.isLight ? 0.16 : 0.22);

    const secondaryText = item.secondary_entity
      ? formatEntitySecondary(hass, item.secondary_entity)
      : '';

    const homeDenominator = grossHomeWatts ?? 0;
    const sharePct =
      !secondaryText && item.show_home_percent && homeDenominator > 20 && rawExtra !== null
        ? `${Math.min(100, Math.round((extraW / homeDenominator) * 100))}%`
        : '';

    const fillRatio =
      item.max_power > 0
        ? clamp(extraW / item.max_power, 0, 1)
        : active
          ? 1
          : 0;

    extraLoads.push({
      index: item.index,
      segmentKey,
      config: item,
      watts: rawExtra,
      active,
      valueLabel: formatWatts(rawExtra, config.power_format, config.power_decimals),
      badgeLabel: secondaryText || sharePct,
      fillRatio,
      accentColor: item.color,
      trackColor,
      pillBg,
      pillText: item.color,
    });
  }

  const displayHomeWatts =
    grossHomeWatts !== null ? Math.max(0, grossHomeWatts - subtractedFromHome) : null;

  const pv = solarWatts ?? 0;
  const routingHome = grossHomeWatts ?? 0;
  const gridSigned = gridSignedWatts ?? 0;
  const battSigned = batterySignedWatts ?? 0;
  const losses = inverterWatts ?? 0;

  // Exact routing formulas from sensors/homeassistant.yml
  const gridImport = gridSigned > 0 ? gridSigned : 0;
  const gridExport = gridSigned < 0 ? -gridSigned : 0;
  const battCharge = battSigned > 0 ? battSigned : 0;
  const battDischarge = battSigned < 0 ? -battSigned : 0;

  const solarToHome = Math.min(pv, routingHome);
  const solarToBattery = config.show_battery
    ? Math.min(Math.max(0, pv - solarToHome), battCharge)
    : 0;
  const solarToGrid = Math.min(Math.max(0, pv - solarToHome - solarToBattery), gridExport);
  const batteryToHome = config.show_battery
    ? Math.min(Math.max(0, routingHome - solarToHome), battDischarge)
    : 0;
  const gridToHome = Math.min(
    Math.max(0, routingHome - solarToHome - batteryToHome),
    gridImport,
  );
  const gridToBattery = config.show_battery
    ? Math.min(Math.max(0, battCharge - solarToBattery), Math.max(0, gridImport - gridToHome))
    : 0;
  const homeToLosses = config.show_losses ? losses : 0;

  const extra0Flow = extraLoads[0]?.watts ?? 0;
  const extra1Flow = extraLoads[1]?.watts ?? 0;

  const flows: Record<FlowSegmentKey, number> = {
    pv_home: solarToHome,
    pv_grid: solarToGrid,
    pv_batt: solarToBattery,
    grid_home: gridToHome,
    grid_batt: gridToBattery,
    batt_home: batteryToHome,
    home_losses: homeToLosses,
    home_extra_0: extra0Flow,
    home_extra_1: extra1Flow,
  };

  const minW = config.min_flow_watts;
  const gridThreshold = config.grid_import_threshold;

  const activeTracks: Record<FlowSegmentKey, boolean> = {
    pv_home: config.show_solar && solarToHome > minW,
    pv_grid: config.show_solar && solarToGrid > minW,
    pv_batt: config.show_solar && config.show_battery && solarToBattery > minW,
    grid_home: gridToHome > gridThreshold,
    grid_batt: config.show_battery && gridToBattery > gridThreshold,
    batt_home: config.show_battery && batteryToHome > minW,
    home_losses: config.show_losses && homeToLosses > INVERTER_DEADBAND_WATTS,
    home_extra_0: Boolean(extraLoads[0]?.active),
    home_extra_1: Boolean(extraLoads[1]?.active),
  };

  const gridMode: GridMode =
    gridSigned > gridThreshold ? 'import' : gridSigned < -minW ? 'export' : 'idle';

  const batteryMode: BatteryMode =
    battSigned > minW ? 'charge' : battSigned < -minW ? 'discharge' : 'idle';

  const gridPillLabel =
    gridMode === 'import'
      ? isIt
        ? 'PRELEVA'
        : 'IMPORT'
      : gridMode === 'export'
        ? isIt
          ? 'IMMETTE'
          : 'EXPORT'
        : isIt
          ? 'NEUTRA'
          : 'IDLE';

  const batteryStateLabel =
    batteryMode === 'charge'
      ? isIt
        ? 'CARICA'
        : 'CHARGING'
      : batteryMode === 'discharge'
        ? isIt
          ? 'SCARICA'
          : 'DISCHARGE'
        : isIt
          ? 'STANDBY'
          : 'IDLE';

  const batteryLow =
    batterySocPercent !== null && batterySocPercent <= BATTERY_LOW_SOC_THRESHOLD;
  const batteryForecast = computeBatteryForecast(
    hass,
    config,
    isDemo,
    batteryMode,
    batterySocPercent,
    battSigned,
    now,
  );

  const batteryPowerLabel =
    batterySignedWatts === null
      ? '-- W'
      : batteryMode === 'charge'
        ? formatSignedWatts(Math.abs(battSigned), config.power_format, config.power_decimals)
        : batteryMode === 'discharge'
          ? formatSignedWatts(-Math.abs(battSigned), config.power_format, config.power_decimals)
          : formatWatts(0, config.power_format, config.power_decimals);

  const homeMixSegments = computeHomeMixSegments(
    routingHome,
    solarToHome,
    batteryToHome,
    gridToHome,
    minW,
    gridThreshold,
    palette,
  );

  return {
    isDemo,
    pvActive: config.show_solar && pv > minW,
    lossesActive: config.show_losses && losses > INVERTER_DEADBAND_WATTS,
    gridMode,
    batteryMode,
    solarWatts,
    inverterWatts,
    homeWatts: displayHomeWatts,
    gridSignedWatts,
    batterySignedWatts,
    batterySocPercent,
    solarLabel: formatWatts(solarWatts, config.power_format, config.power_decimals),
    lossesLabel: formatWatts(inverterWatts, config.power_format, config.power_decimals),
    homeLabel: formatWatts(displayHomeWatts, config.power_format, config.power_decimals),
    gridLabel:
      gridSignedWatts === null
        ? '-- W'
        : formatWatts(Math.abs(gridSignedWatts), config.power_format, config.power_decimals),
    gridPillLabel,
    batterySocLabel: formatPercent(batterySocPercent),
    batteryPowerLabel,
    batteryStateLabel,
    batteryLow,
    batteryForecastTitle: batteryForecast.title,
    batteryForecastMain: batteryForecast.main,
    batteryForecastSub: batteryForecast.sub,
    flows,
    activeTracks,
    homeMixSegments,
    extraLoads,
  };
}

export interface LayoutPlan {
  viewBoxHeight: number;
  segments: FlowSegmentGeometry[];
  extraBoxes: CardBoxGeometry[];
}

export function buildLayoutPlan(
  config: NormalizedConfig,
  palette: FlowPalette,
  extraLoads: ComputedIndividualLoad[],
  flowMeta?: Pick<ComputedFlowState, 'batteryMode' | 'batteryLow'>,
): LayoutPlan {
  const isLowDischarge =
    !config.nodes.battery.discharge_color &&
    flowMeta?.batteryMode === 'discharge' &&
    Boolean(flowMeta.batteryLow);

  const coreMeta: Record<CoreFlowSegmentKey, { trackColor: string; pillColor: string }> = {
    pv_home: { trackColor: palette.pvTrack, pillColor: palette.pv },
    pv_grid: { trackColor: palette.gridOutTrack, pillColor: palette.gridOut },
    pv_batt: { trackColor: palette.battChgTrack, pillColor: palette.battChg },
    grid_home: { trackColor: palette.gridInTrack, pillColor: palette.gridIn },
    grid_batt: { trackColor: palette.gridBattTrack, pillColor: palette.gridBattPill },
    batt_home: isLowDischarge
      ? { trackColor: palette.battLowTrack, pillColor: palette.battLow }
      : { trackColor: palette.battDisTrack, pillColor: palette.battDis },
    home_losses: { trackColor: palette.lossesTrack, pillColor: palette.losses },
  };

  const segments: FlowSegmentGeometry[] = [];

  const pushCore = (key: CoreFlowSegmentKey) => {
    const base = CORE_SEGMENT_MAP[key];
    const meta = coreMeta[key];
    segments.push({
      ...base,
      trackColor: meta.trackColor,
      pillColor: meta.pillColor,
    });
  };

  if (config.show_solar) {
    pushCore('pv_home');
    pushCore('pv_grid');
  }
  if (config.show_solar && config.show_battery) {
    pushCore('pv_batt');
  }
  pushCore('grid_home');
  if (config.show_battery) {
    pushCore('grid_batt');
    pushCore('batt_home');
  }
  if (config.show_losses) {
    pushCore('home_losses');
  }

  const extraBoxes: CardBoxGeometry[] = [];
  const count = extraLoads.length;

  if (count === 0) {
    return {
      viewBoxHeight: config.show_battery
        ? SVG_HEIGHT_BASE
        : CARD_BOXES.home.y + CARD_BOXES.home.height + 14,
      segments,
      extraBoxes,
    };
  }

  const extraY = config.show_battery ? 446 : 302;
  const viewBoxHeight = config.show_battery ? SVG_HEIGHT_EXTENDED : SVG_HEIGHT_BASE;
  const homeBottomY = CARD_BOXES.home.y + CARD_BOXES.home.height; // 264
  const routeRightOfFullBattery = config.show_battery && config.battery_width === 452;

  if (count === 1) {
    const box: CardBoxGeometry = {
      x: 156,
      y: extraY,
      width: 168,
      height: 106,
      radius: config.card_radius,
    };
    extraBoxes.push(box);
    const turnY = extraY - 19;
    const points = routeRightOfFullBattery
      ? [
          { x: 466, y: 234 },
          { x: 474, y: 234 },
          { x: 474, y: turnY },
          { x: 240, y: turnY },
          { x: 240, y: extraY },
        ]
      : [
          { x: 397, y: homeBottomY },
          { x: 397, y: turnY },
          { x: 240, y: turnY },
          { x: 240, y: extraY },
        ];
    segments.push({
      key: 'home_extra_0',
      points,
      pillLong: 18,
      pillShort: 6,
      scale: 700,
      initialPhase: 0.45,
      rounded: true,
      trackColor: extraLoads[0].trackColor,
      pillColor: extraLoads[0].accentColor,
    });
  } else {
    const box0: CardBoxGeometry = {
      x: 14,
      y: extraY,
      width: 216,
      height: 106,
      radius: config.card_radius,
    };
    const box1: CardBoxGeometry = {
      x: 250,
      y: extraY,
      width: 216,
      height: 106,
      radius: config.card_radius,
    };
    extraBoxes.push(box0, box1);

    const turnY0 = extraY - 25;
    const turnY1 = extraY - 13;

    segments.push({
      key: 'home_extra_0',
      points: routeRightOfFullBattery
        ? [
            { x: 466, y: 224 },
            { x: 473, y: 224 },
            { x: 473, y: turnY0 },
            { x: 122, y: turnY0 },
            { x: 122, y: extraY },
          ]
        : [
            { x: 386, y: homeBottomY },
            { x: 386, y: turnY0 },
            { x: 122, y: turnY0 },
            { x: 122, y: extraY },
          ],
      pillLong: 18,
      pillShort: 6,
      scale: 700,
      initialPhase: 0.45,
      rounded: true,
      trackColor: extraLoads[0].trackColor,
      pillColor: extraLoads[0].accentColor,
    });

    segments.push({
      key: 'home_extra_1',
      points: routeRightOfFullBattery
        ? [
            { x: 466, y: 244 },
            { x: 476, y: 244 },
            { x: 476, y: turnY1 },
            { x: 358, y: turnY1 },
            { x: 358, y: extraY },
          ]
        : [
            { x: 408, y: homeBottomY },
            { x: 408, y: turnY1 },
            { x: 358, y: turnY1 },
            { x: 358, y: extraY },
          ],
      pillLong: 18,
      pillShort: 6,
      scale: 700,
      initialPhase: 0.55,
      rounded: true,
      trackColor: extraLoads[1].trackColor,
      pillColor: extraLoads[1].accentColor,
    });
  }

  return {
    viewBoxHeight,
    segments,
    extraBoxes,
  };
}

export function polylineLength(points: readonly Point2D[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return total;
}

export function stepPillPhase(
  phase: number,
  active: boolean,
  watts: number,
  segment: FlowSegmentGeometry,
  dtSeconds: number,
  speedMultiplier = 1,
): number {
  if (!active || !Number.isFinite(watts) || dtSeconds <= 0) {
    return phase;
  }
  const totalLen = polylineLength(segment.points);
  if (totalLen <= 0) {
    return phase;
  }
  const pxPerTick = clamp(watts / segment.scale, MIN_PX_PER_TICK, MAX_PX_PER_TICK);
  const pxPerSecond = (pxPerTick / ESP32_TICK_SECONDS) * speedMultiplier;
  let next = (phase + (pxPerSecond * dtSeconds) / totalLen) % 1;
  if (next < 0) {
    next += 1;
  }
  return next;
}

export interface PillRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function pillRectAtPhase(segment: FlowSegmentGeometry, phase: number): PillRect {
  const pts = segment.points;
  const totalLen = polylineLength(pts);
  const target = clamp(phase, 0, 1) * totalLen;

  let covered = 0;
  let cx = pts[0].x;
  let cy = pts[0].y;
  let isVertical = false;

  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const segLen = Math.hypot(dx, dy);
    if (segLen <= 0) continue;

    if (covered + segLen >= target || i === pts.length - 1) {
      const t = clamp((target - covered) / segLen, 0, 1);
      cx = a.x + dx * t;
      cy = a.y + dy * t;
      isVertical = Math.abs(dy) > Math.abs(dx);
      break;
    }
    covered += segLen;
  }

  const width = isVertical ? segment.pillShort : segment.pillLong;
  const height = isVertical ? segment.pillLong : segment.pillShort;

  return {
    x: cx - width / 2,
    y: cy - height / 2,
    width,
    height,
  };
}
