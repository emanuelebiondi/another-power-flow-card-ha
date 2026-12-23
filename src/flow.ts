import {
  BATTERY_DEADBAND_WATTS,
  DARK_PALETTE,
  DEFAULT_MIN_FLOW_WATTS,
  DEMO_SNAPSHOT,
  ESP32_TICK_SECONDS,
  GRID_DEADBAND_WATTS,
  INVERTER_DEADBAND_WATTS,
  LIGHT_PALETTE,
  MAX_STEP_PER_TICK,
  MIN_STEP_PER_TICK,
} from './constants';
import type {
  AnotherPowerFlowCardConfig,
  ArrowStyle,
  ComputedFlowState,
  FlowPalette,
  FlowSegmentGeometry,
  FlowSegmentKey,
  HomeAssistant,
  NormalizedConfig,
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

function pickEntity(...candidates: Array<string | undefined>): string {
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

function isValidArrowStyle(value: unknown): value is ArrowStyle {
  return value === 'ascii' || value === 'unicode';
}

function isValidPowerFormat(value: unknown): value is PowerFormat {
  return value === 'watts' || value === 'auto_kw';
}

export function normalizeConfig(
  raw: Partial<AnotherPowerFlowCardConfig> | undefined,
): NormalizedConfig {
  const cfg = raw ?? {};
  const nested = cfg.entities ?? {};

  const entities = {
    pv_power: pickEntity(nested.pv_power, cfg.pv_power, cfg.pv_power_entity),
    grid_power: pickEntity(nested.grid_power, cfg.grid_power, cfg.grid_power_entity),
    battery_soc: pickEntity(nested.battery_soc, cfg.battery_soc, cfg.battery_soc_entity),
    battery_power: pickEntity(nested.battery_power, cfg.battery_power, cfg.battery_power_entity),
    load_power: pickEntity(nested.load_power, cfg.load_power, cfg.load_power_entity),
    inverter_losses: pickEntity(
      nested.inverter_losses,
      cfg.inverter_losses,
      cfg.inverter_losses_entity,
    ),
  };

  const minFlow =
    typeof cfg.min_flow_watts === 'number' &&
    Number.isFinite(cfg.min_flow_watts) &&
    cfg.min_flow_watts >= 0
      ? cfg.min_flow_watts
      : DEFAULT_MIN_FLOW_WATTS;

  return {
    title: typeof cfg.title === 'string' ? cfg.title.trim() : '',
    entities,
    theme: isValidThemeMode(cfg.theme) ? cfg.theme : 'auto',
    invert_grid: Boolean(cfg.invert_grid) || parseSign(cfg.grid_import_sign) < 0,
    invert_battery: Boolean(cfg.invert_battery) || parseSign(cfg.battery_charge_sign) < 0,
    min_flow_watts: minFlow,
    animate_dots: cfg.animate_dots !== false,
    arrow_style: isValidArrowStyle(cfg.arrow_style) ? cfg.arrow_style : 'ascii',
    power_format: isValidPowerFormat(cfg.power_format) ? cfg.power_format : 'watts',
    demo_mode: Boolean(cfg.demo_mode),
    transparent_background: Boolean(cfg.transparent_background),
  };
}

export function hasAnyConfiguredEntity(config: NormalizedConfig): boolean {
  return Object.values(config.entities).some((entityId) => entityId.length > 0);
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

export function formatWatts(watts: number | null, format: PowerFormat): string {
  if (watts === null || !Number.isFinite(watts)) {
    return '-- W';
  }
  const clean = Math.abs(watts) < 0.5 ? 0 : watts;
  if (format === 'auto_kw' && Math.abs(clean) >= 1000) {
    return `${(clean / 1000).toFixed(2)} kW`;
  }
  return `${Math.round(clean)} W`;
}

export function formatDirectionWatts(
  signedWatts: number | null,
  axis: 'grid' | 'battery',
  arrowStyle: ArrowStyle,
  format: PowerFormat,
): string {
  if (signedWatts === null || !Number.isFinite(signedWatts)) {
    return '-- W';
  }
  const isPositive = signedWatts >= 0;
  const arrow =
    axis === 'grid'
      ? arrowStyle === 'unicode'
        ? isPositive
          ? '→'
          : '←'
        : isPositive
          ? '->'
          : '<-'
      : arrowStyle === 'unicode'
        ? isPositive
          ? '↓'
          : '↑'
        : isPositive
          ? 'v'
          : '^';

  return `${arrow} ${formatWatts(Math.abs(signedWatts), format)}`;
}

export function formatPercent(percent: number | null): string {
  if (percent === null || !Number.isFinite(percent)) {
    return '-- %';
  }
  return `${Math.round(clamp(percent, 0, 100))} %`;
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
  return isLight ? LIGHT_PALETTE : DARK_PALETTE;
}

export function computeFlowState(
  hass: HomeAssistant | undefined,
  config: NormalizedConfig,
): ComputedFlowState {
  const isDemo = config.demo_mode || !hasAnyConfiguredEntity(config);

  let solarWatts: number | null;
  let inverterWatts: number | null;
  let homeWatts: number | null;
  let gridSignedWatts: number | null;
  let batterySignedWatts: number | null;
  let batterySocPercent: number | null;

  if (isDemo) {
    solarWatts = DEMO_SNAPSHOT.pvWatts;
    inverterWatts = DEMO_SNAPSHOT.inverterWatts;
    homeWatts = DEMO_SNAPSHOT.homeWatts;
    gridSignedWatts = DEMO_SNAPSHOT.gridSignedWatts;
    batterySignedWatts = DEMO_SNAPSHOT.batterySignedWatts;
    batterySocPercent = DEMO_SNAPSHOT.batterySocPercent;
  } else {
    const rawPv = parseEntityWatts(hass, config.entities.pv_power);
    const rawGrid = parseEntityWatts(hass, config.entities.grid_power);
    const rawBattery = parseEntityWatts(hass, config.entities.battery_power);
    const rawLoad = parseEntityWatts(hass, config.entities.load_power);
    const rawSoc = parseEntityPercent(hass, config.entities.battery_soc);
    const rawLosses = config.entities.inverter_losses
      ? parseEntityWatts(hass, config.entities.inverter_losses)
      : 0;

    solarWatts = rawPv !== null ? Math.max(0, rawPv) : null;
    homeWatts = rawLoad !== null ? Math.max(0, rawLoad) : null;
    inverterWatts = rawLosses !== null ? Math.max(0, rawLosses) : null;
    gridSignedWatts = rawGrid !== null ? rawGrid * (config.invert_grid ? -1 : 1) : null;
    batterySignedWatts = rawBattery !== null ? rawBattery * (config.invert_battery ? -1 : 1) : null;
    batterySocPercent = rawSoc;
  }

  const pv = solarWatts ?? 0;
  const home = homeWatts ?? 0;
  const gridSigned = gridSignedWatts ?? 0;
  const battSigned = batterySignedWatts ?? 0;
  const losses = inverterWatts ?? 0;

  // Exact flow rules from ui_base.yaml lines 509-522
  const gridToHome = gridSigned > GRID_DEADBAND_WATTS ? gridSigned : 0;
  const solarToGrid = gridSigned < -GRID_DEADBAND_WATTS ? -gridSigned : 0;
  const solarToBattery = battSigned > BATTERY_DEADBAND_WATTS ? battSigned : 0;
  const batteryToHome = battSigned < -BATTERY_DEADBAND_WATTS ? -battSigned : 0;
  const solarToHome = clamp(pv - solarToGrid - solarToBattery, 0, home);
  const homeToInverter = losses > INVERTER_DEADBAND_WATTS ? losses : 0;

  const flows: Record<FlowSegmentKey, number> = {
    solar_grid: solarToGrid,
    grid_home: gridToHome,
    solar_battery: solarToBattery,
    solar_home: solarToHome,
    battery_home: batteryToHome,
    home_inverter: homeToInverter,
  };

  return {
    isDemo,
    solarWatts,
    inverterWatts,
    homeWatts,
    gridSignedWatts,
    batterySignedWatts,
    batterySocPercent,
    solarLabel: formatWatts(solarWatts, config.power_format),
    inverterLabel: formatWatts(inverterWatts, config.power_format),
    homeLabel: formatWatts(homeWatts, config.power_format),
    gridLabel: formatDirectionWatts(
      gridSignedWatts,
      'grid',
      config.arrow_style,
      config.power_format,
    ),
    batterySocLabel: formatPercent(batterySocPercent),
    batteryPowerLabel: formatDirectionWatts(
      batterySignedWatts,
      'battery',
      config.arrow_style,
      config.power_format,
    ),
    flows,
  };
}

export function stepPhase(
  phase: number,
  watts: number,
  scale: number,
  dtSeconds: number,
  minFlowWatts = DEFAULT_MIN_FLOW_WATTS,
): { active: boolean; phase: number } {
  if (!Number.isFinite(watts) || watts < minFlowWatts) {
    return { active: false, phase };
  }
  const stepPerTick = clamp(watts / scale, MIN_STEP_PER_TICK, MAX_STEP_PER_TICK);
  const delta = stepPerTick * (Math.max(0, dtSeconds) / ESP32_TICK_SECONDS);
  let next = (phase + delta) % 1;
  if (next < 0) {
    next += 1;
  }
  return { active: true, phase: next };
}

export function dotCoordinatesAtPhase(
  segment: FlowSegmentGeometry,
  phase: number,
): { x: number; y: number } {
  const t = clamp(phase, 0, 1);
  return {
    x: segment.dotStartX + (segment.dotEndX - segment.dotStartX) * t,
    y: segment.dotStartY + (segment.dotEndY - segment.dotStartY) * t,
  };
}
