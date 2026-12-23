import {
  DARK_PALETTE,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  DEMO_SNAPSHOT,
  ESP32_TICK_SECONDS,
  HOME_MIX_TRACK_WIDTH,
  INVERTER_DEADBAND_WATTS,
  LIGHT_PALETTE,
  MAX_PX_PER_TICK,
  MIN_PX_PER_TICK,
} from './constants';
import type {
  AnotherPowerFlowCardConfig,
  BatteryMode,
  CardLanguage,
  ComputedFlowState,
  FlowPalette,
  FlowSegmentGeometry,
  FlowSegmentKey,
  GridMode,
  HomeAssistant,
  HomeMixBarSegment,
  NormalizedConfig,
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

function isValidPowerFormat(value: unknown): value is PowerFormat {
  return value === 'watts' || value === 'auto_kw';
}

function isValidLanguage(value: unknown): value is CardLanguage {
  return value === 'it' || value === 'en';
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

  const gridThreshold =
    typeof cfg.grid_import_threshold === 'number' &&
    Number.isFinite(cfg.grid_import_threshold) &&
    cfg.grid_import_threshold >= 0
      ? cfg.grid_import_threshold
      : DEFAULT_GRID_IMPORT_THRESHOLD_WATTS;

  return {
    title: typeof cfg.title === 'string' ? cfg.title.trim() : '',
    entities,
    theme: isValidThemeMode(cfg.theme) ? cfg.theme : 'auto',
    language: isValidLanguage(cfg.language) ? cfg.language : 'it',
    show_clock: cfg.show_clock !== false,
    invert_grid: Boolean(cfg.invert_grid) || parseSign(cfg.grid_import_sign) < 0,
    invert_battery: Boolean(cfg.invert_battery) || parseSign(cfg.battery_charge_sign) < 0,
    grid_import_threshold: gridThreshold,
    min_flow_watts: minFlow,
    animate_dots: cfg.animate_dots !== false,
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

export function formatSignedWatts(watts: number | null, format: PowerFormat): string {
  if (watts === null || !Number.isFinite(watts)) {
    return '-- W';
  }
  const rounded = Math.round(watts);
  if (rounded === 0) {
    return '0 W';
  }
  const absFormatted = formatWatts(Math.abs(watts), format);
  return rounded > 0 ? `+${absFormatted}` : `-${absFormatted}`;
}

export function formatPercent(percent: number | null): string {
  if (percent === null || !Number.isFinite(percent)) {
    return '--%';
  }
  return `${Math.round(clamp(percent, 0, 100))}%`;
}

export function formatClockParts(
  date: Date,
  language: CardLanguage,
): { time: string; date: string } {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  const weekdaysIt = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dow = (language === 'it' ? weekdaysIt : weekdaysEn)[date.getDay()];
  return {
    time: `${hh}:${mm}`,
    date: `${dow} ${dd}/${mo}`,
  };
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

  // Fallback if minFlowWatts > 15 and rounding produced 0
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

export function computeFlowState(
  hass: HomeAssistant | undefined,
  config: NormalizedConfig,
  palette: FlowPalette,
): ComputedFlowState {
  const isDemo = config.demo_mode || !hasAnyConfiguredEntity(config);
  const haConnected = Boolean(hass && Object.keys(hass.states).length > 0) || isDemo;
  const isIt = config.language === 'it';

  let solarWatts: number | null;
  let inverterWatts: number | null;
  let homeWatts: number | null;
  let gridSignedWatts: number | null;
  let batterySignedWatts: number | null;
  let batterySocPercent: number | null;

  if (isDemo) {
    solarWatts = DEMO_SNAPSHOT.pvWatts;
    inverterWatts = DEMO_SNAPSHOT.lossesWatts;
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

  // Exact routing formulas from sensors/homeassistant.yml
  const gridImport = gridSigned > 0 ? gridSigned : 0;
  const gridExport = gridSigned < 0 ? -gridSigned : 0;
  const battCharge = battSigned > 0 ? battSigned : 0;
  const battDischarge = battSigned < 0 ? -battSigned : 0;

  const solarToHome = Math.min(pv, home);
  const solarToBattery = Math.min(Math.max(0, pv - solarToHome), battCharge);
  const solarToGrid = Math.min(Math.max(0, pv - solarToHome - solarToBattery), gridExport);
  const batteryToHome = Math.min(Math.max(0, home - solarToHome), battDischarge);
  const gridToHome = Math.min(Math.max(0, home - solarToHome - batteryToHome), gridImport);
  const gridToBattery = Math.min(
    Math.max(0, battCharge - solarToBattery),
    Math.max(0, gridImport - gridToHome),
  );
  const homeToLosses = losses;

  const flows: Record<FlowSegmentKey, number> = {
    pv_home: solarToHome,
    pv_grid: solarToGrid,
    pv_batt: solarToBattery,
    grid_home: gridToHome,
    grid_batt: gridToBattery,
    batt_home: batteryToHome,
    home_losses: homeToLosses,
  };

  const minW = config.min_flow_watts;
  const gridThreshold = config.grid_import_threshold;

  const activeTracks: Record<FlowSegmentKey, boolean> = {
    pv_home: solarToHome > minW,
    pv_grid: solarToGrid > minW,
    pv_batt: solarToBattery > minW,
    grid_home: gridToHome > gridThreshold,
    grid_batt: gridToBattery > gridThreshold,
    batt_home: batteryToHome > minW,
    home_losses: homeToLosses > INVERTER_DEADBAND_WATTS,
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
        : 'IDLE';

  const batteryPowerLabel =
    batterySignedWatts === null
      ? '-- W'
      : batteryMode === 'charge'
        ? formatSignedWatts(Math.abs(battSigned), config.power_format)
        : batteryMode === 'discharge'
          ? formatSignedWatts(-Math.abs(battSigned), config.power_format)
          : '0 W';

  const homeMixSegments = computeHomeMixSegments(
    home,
    solarToHome,
    batteryToHome,
    gridToHome,
    minW,
    gridThreshold,
    palette,
  );

  return {
    isDemo,
    haConnected,
    pvActive: pv > minW,
    lossesActive: losses > INVERTER_DEADBAND_WATTS,
    gridMode,
    batteryMode,
    solarWatts,
    inverterWatts,
    homeWatts,
    gridSignedWatts,
    batterySignedWatts,
    batterySocPercent,
    solarLabel: formatWatts(solarWatts, config.power_format),
    lossesLabel: formatWatts(inverterWatts, config.power_format),
    homeLabel: formatWatts(homeWatts, config.power_format),
    gridLabel:
      gridSignedWatts === null
        ? '-- W'
        : formatWatts(Math.abs(gridSignedWatts), config.power_format),
    gridPillLabel,
    batterySocLabel: formatPercent(batterySocPercent),
    batteryPowerLabel,
    batteryStateLabel,
    flows,
    activeTracks,
    homeMixSegments,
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
): number {
  if (!active || !Number.isFinite(watts) || dtSeconds <= 0) {
    return phase;
  }
  const totalLen = polylineLength(segment.points);
  if (totalLen <= 0) {
    return phase;
  }
  const pxPerTick = clamp(watts / segment.scale, MIN_PX_PER_TICK, MAX_PX_PER_TICK);
  const pxPerSecond = pxPerTick / ESP32_TICK_SECONDS;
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
