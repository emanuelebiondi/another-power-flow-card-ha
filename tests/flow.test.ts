import { describe, expect, it } from 'vitest';
import {
  CARD_BOXES,
  CORE_SEGMENT_MAP,
  DARK_PALETTE,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  ESP32_TICK_SECONDS,
  HOME_MIX_TRACK_WIDTH,
  LIGHT_PALETTE,
  SVG_HEIGHT_BASE,
  SVG_HEIGHT_EXTENDED,
} from '../src/constants';
import {
  buildLayoutPlan,
  computeFlowState,
  computeHomeMixSegments,
  formatPercent,
  formatSignedWatts,
  formatWatts,
  getBatteryBox,
  hasAnyConfiguredEntity,
  hexToRgbTuple,
  mixHex,
  normalizeColor,
  normalizeConfig,
  parseBatteryWidth,
  parseEntityPercent,
  parseEntityWatts,
  pillRectAtPhase,
  polylineLength,
  resolveOuterSurface,
  resolvePalette,
  stepPillPhase,
} from '../src/flow';
import type { HomeAssistant } from '../src/types';

function makeHass(
  states: Record<string, { state: string; unit?: string }>,
  darkMode?: boolean,
): HomeAssistant {
  const mapped: HomeAssistant['states'] = {};
  for (const [id, item] of Object.entries(states)) {
    mapped[id] = {
      entity_id: id,
      state: item.state,
      attributes: item.unit ? { unit_of_measurement: item.unit } : {},
    };
  }
  return {
    states: mapped,
    themes: typeof darkMode === 'boolean' ? { darkMode } : undefined,
  };
}

describe('normalizeConfig & color helpers', () => {
  it('supports nested entities, flat ESPHome aliases, RGB tuples, and max 2 individual loads', () => {
    const nested = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
      },
      individual: [
        { entity: 'sensor.wallbox', name: 'Wallbox', color: [236, 72, 153] },
        { entity: 'sensor.hp', name: 'Pompa Calore', color: '#f97316' },
        { entity: 'sensor.ignored_third', name: 'Ignored' },
      ],
      invert_grid: true,
    });
    expect(nested.entities.pv_power).toBe('sensor.pv');
    expect(nested.entities.grid_power).toBe('sensor.grid');
    expect(nested.invert_grid).toBe(true);
    expect(nested.individual).toHaveLength(2);
    expect(nested.individual[0].color).toBe('#EC4899');
    expect(nested.individual[1].color).toBe('#F97316');
    expect(hasAnyConfiguredEntity(nested)).toBe(true);

    const flat = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      pv_power_entity: 'sensor.inverter_pv_power',
      grid_import_sign: '-1.0',
      battery_charge_sign: -1,
    });
    expect(flat.entities.pv_power).toBe('sensor.inverter_pv_power');
    expect(flat.invert_grid).toBe(true);
    expect(flat.invert_battery).toBe(true);
  });

  it('normalizes 3-digit hex, RGB tuples, and mixes track tint colors', () => {
    expect(normalizeColor('#abc')).toBe('#AABBCC');
    expect(normalizeColor([16, 185, 129])).toBe('#10B981');
    expect(hexToRgbTuple('#10B981')).toEqual([16, 185, 129]);
    const mixed = mixHex('#EC4899', '#131924', 0.32);
    expect(mixed).toMatch(/^#[0-9A-F]{6}$/);
  });

  it('defaults to Italian restyled labels and 100W grid import threshold', () => {
    const cfg = normalizeConfig(undefined);
    expect(cfg.theme).toBe('auto');
    expect(cfg.language).toBe('it');
    expect(cfg.power_format).toBe('watts');
    expect(cfg.min_flow_watts).toBe(DEFAULT_MIN_FLOW_WATTS);
    expect(cfg.grid_import_threshold).toBe(DEFAULT_GRID_IMPORT_THRESHOLD_WATTS);
    expect(cfg.animate_dots).toBe(true);
    expect(cfg.show_solar).toBe(true);
    expect(cfg.show_losses).toBe(true);
    expect(cfg.show_battery).toBe(true);
    expect(hasAnyConfiguredEntity(cfg)).toBe(false);
  });
});

describe('entity parsing & formatting', () => {
  it('converts kW and MW to watts and handles unavailable states', () => {
    const hass = makeHass({
      'sensor.pv_kw': { state: '3.42', unit: 'kW' },
      'sensor.grid_mw': { state: '0.00134', unit: 'MW' },
      'sensor.comma_w': { state: '512,6', unit: 'W' },
      'sensor.bad': { state: 'unavailable', unit: 'W' },
      'sensor.unk': { state: 'unknown', unit: 'W' },
    });

    expect(parseEntityWatts(hass, 'sensor.pv_kw')).toBeCloseTo(3420, 5);
    expect(parseEntityWatts(hass, 'sensor.grid_mw')).toBeCloseTo(1340, 5);
    expect(parseEntityWatts(hass, 'sensor.comma_w')).toBeCloseTo(512.6, 5);
    expect(parseEntityWatts(hass, 'sensor.bad')).toBeNull();
    expect(parseEntityWatts(hass, 'sensor.unk')).toBeNull();
  });

  it('clamps battery SOC and formats watts, signed watts, and percent', () => {
    const hass = makeHass({
      'sensor.soc_high': { state: '104' },
      'sensor.soc_low': { state: '-5' },
      'sensor.soc_ok': { state: '82.4' },
    });
    expect(parseEntityPercent(hass, 'sensor.soc_high')).toBe(100);
    expect(parseEntityPercent(hass, 'sensor.soc_low')).toBe(0);
    expect(parseEntityPercent(hass, 'sensor.soc_ok')).toBeCloseTo(82.4, 5);

    expect(formatWatts(null, 'watts')).toBe('-- W');
    expect(formatWatts(3420, 'watts')).toBe('3420 W');
    expect(formatWatts(3420, 'auto_kw')).toBe('3.42 kW');
    expect(formatWatts(3420, 'kw', 1)).toBe('3.4 kW');
    expect(formatSignedWatts(1245, 'watts')).toBe('+1245 W');
    expect(formatSignedWatts(-880, 'watts')).toBe('-880 W');
    expect(formatSignedWatts(0, 'watts')).toBe('0 W');
    expect(formatPercent(82.4)).toBe('82%');
    expect(formatPercent(null)).toBe('--%');
  });
});

describe('restyled flow routing, home mix bar, and extra individual loads', () => {
  it('routes daytime surplus + home mix 100% solar', () => {
    const cfg = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        load_power: 'sensor.load',
        inverter_losses: 'sensor.losses',
      },
    });
    const hass = makeHass({
      'sensor.pv': { state: '3420' },
      'sensor.grid': { state: '-1340' },
      'sensor.soc': { state: '82' },
      'sensor.batt': { state: '1245' },
      'sensor.load': { state: '780' },
      'sensor.losses': { state: '55' },
    });

    const res = computeFlowState(hass, cfg, DARK_PALETTE);
    expect(res.isDemo).toBe(false);
    expect(res.pvActive).toBe(true);
    expect(res.lossesActive).toBe(true);
    expect(res.gridMode).toBe('export');
    expect(res.gridPillLabel).toBe('IMMETTE');
    expect(res.batteryMode).toBe('charge');
    expect(res.batteryStateLabel).toBe('CARICA');
    expect(res.batteryPowerLabel).toBe('+1245 W');
    expect(res.batterySocLabel).toBe('82%');

    expect(res.flows.pv_home).toBe(780);
    expect(res.flows.pv_batt).toBe(1245);
    expect(res.flows.pv_grid).toBe(1340);
    expect(res.flows.home_losses).toBe(55);

    expect(res.homeMixSegments).toEqual([
      { kind: 'pv', x: 0, width: HOME_MIX_TRACK_WIDTH, color: DARK_PALETTE.pv },
    ]);
  });

  it('computes 2 extra individual loads with home subtraction, secondary entity, and max_power fill', () => {
    const cfg = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        load_power: 'sensor.load',
      },
      individual: [
        {
          entity: 'sensor.ev',
          name: 'AUTO EV',
          icon: 'mdi:car-electric',
          color: '#EC4899',
          max_power: 7400,
          subtract_from_home: true,
        },
        {
          entity: 'sensor.hp',
          name: 'POMPA CAL.',
          icon: 'mdi:heat-pump',
          color: '#F97316',
          secondary_entity: 'sensor.hp_temp',
          show_home_percent: true,
        },
      ],
    });

    const hass = makeHass({
      'sensor.pv': { state: '4000' },
      'sensor.grid': { state: '0' },
      'sensor.soc': { state: '80' },
      'sensor.batt': { state: '200' },
      'sensor.load': { state: '3700' }, // gross includes 2200W EV + 600W HP
      'sensor.ev': { state: '2200' },
      'sensor.hp': { state: '600' },
      'sensor.hp_temp': { state: '21.5', unit: '°C' },
    });

    const res = computeFlowState(hass, cfg, DARK_PALETTE);
    // Home display subtracted 2200W (EV) -> 3700 - 2200 = 1500W
    expect(res.homeWatts).toBe(1500);
    expect(res.homeLabel).toBe('1500 W');
    // Gross demand 3700W still used for routing solar_to_home (3700), leaving 300W for battery
    expect(res.flows.pv_home).toBe(3700);
    expect(res.flows.pv_batt).toBe(200);

    expect(res.extraLoads).toHaveLength(2);
    expect(res.extraLoads[0].active).toBe(true);
    expect(res.extraLoads[0].valueLabel).toBe('2200 W');
    expect(res.extraLoads[0].badgeLabel).toBe('59%'); // 2200/3700
    expect(res.extraLoads[0].fillRatio).toBeCloseTo(2200 / 7400, 4);

    expect(res.extraLoads[1].active).toBe(true);
    expect(res.extraLoads[1].badgeLabel).toBe('21.5 °C');
    expect(res.activeTracks.home_extra_0).toBe(true);
    expect(res.activeTracks.home_extra_1).toBe(true);

    const plan = buildLayoutPlan(cfg, DARK_PALETTE, res.extraLoads);
    expect(plan.viewBoxHeight).toBe(SVG_HEIGHT_EXTENDED);
    expect(plan.extraBoxes).toHaveLength(2);
    expect(plan.extraBoxes[0]).toMatchObject({ x: 14, y: 446, width: 216, height: 106 });
    expect(plan.extraBoxes[1]).toMatchObject({ x: 250, y: 446, width: 216, height: 106 });
  });

  it('hides inactive extra load when show_zero is false and shifts row up when show_battery is false', () => {
    const cfg = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      show_battery: false,
      show_losses: false,
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        load_power: 'sensor.load',
      },
      individual: [
        { entity: 'sensor.ev', name: 'EV', show_zero: false },
        { entity: 'sensor.hp', name: 'HP', show_zero: true },
      ],
    });
    const hass = makeHass({
      'sensor.pv': { state: '1500' },
      'sensor.grid': { state: '0' },
      'sensor.load': { state: '900' },
      'sensor.ev': { state: '0' }, // hidden because show_zero: false
      'sensor.hp': { state: '500' }, // only 1 visible -> centered at y=302
    });

    const res = computeFlowState(hass, cfg, DARK_PALETTE);
    expect(res.extraLoads).toHaveLength(1);
    expect(res.extraLoads[0].config.name).toBe('HP');

    const plan = buildLayoutPlan(cfg, DARK_PALETTE, res.extraLoads);
    expect(plan.viewBoxHeight).toBe(SVG_HEIGHT_BASE);
    expect(plan.extraBoxes).toHaveLength(1);
    expect(plan.extraBoxes[0]).toMatchObject({ x: 156, y: 302, width: 168, height: 106 });
    expect(plan.segments.some((s) => s.key === 'pv_batt')).toBe(false);
    expect(plan.segments.some((s) => s.key === 'home_losses')).toBe(false);

    const compactPlan = buildLayoutPlan(cfg, DARK_PALETTE, []);
    expect(compactPlan.viewBoxHeight).toBe(278);
  });

  it('handles min segment stretch in home mix bar cleanly', () => {
    const segs = computeHomeMixSegments(1000, 30, 30, 940, 20, 100, LIGHT_PALETTE);
    expect(segs).toHaveLength(3);
    const totalW = segs.reduce((acc, s) => acc + s.width, 0);
    expect(totalW).toBe(102);
    expect(segs[0].width).toBeGreaterThanOrEqual(6);
    expect(segs[1].width).toBeGreaterThanOrEqual(6);
  });
});

describe('orthogonal track geometry & pill orientation', () => {
  it('matches exact page_dashboard.yml card boxes and 7 core tracks', () => {
    expect(CARD_BOXES.pv).toEqual({ x: 171, y: 14, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.losses).toEqual({ x: 328, y: 14, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.grid).toEqual({ x: 14, y: 158, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.home).toEqual({ x: 328, y: 158, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.battery).toEqual({ x: 156, y: 302, width: 168, height: 106, radius: 22 });

    expect(polylineLength(CORE_SEGMENT_MAP.pv_home.points)).toBe(69 + 68);
  });

  it('switches pill orientation and applies flow_speed multiplier', () => {
    const pvHome = { ...CORE_SEGMENT_MAP.pv_home, trackColor: '#000', pillColor: '#fff' };
    const verticalLeg = pillRectAtPhase(pvHome, 0.25);
    expect(verticalLeg.width).toBe(6);
    expect(verticalLeg.height).toBe(18);

    const horizontalLeg = pillRectAtPhase(pvHome, 0.75);
    expect(horizontalLeg.width).toBe(18);
    expect(horizontalLeg.height).toBe(6);

    const next = stepPillPhase(0, true, 1400, pvHome, ESP32_TICK_SECONDS, 2);
    expect(next).toBeCloseTo(4 / 137, 6);
  });
});

describe('theme palette & custom node colors', () => {
  it('resolves dark/light palettes and derives harmonious track colors from custom node overrides', () => {
    const hassLight = makeHass({}, false);
    const hassDark = makeHass({}, true);

    expect(resolvePalette(hassLight, normalizeConfig({ theme: 'auto' }))).toEqual(LIGHT_PALETTE);
    expect(LIGHT_PALETTE.pageBg).toBe('#FFFFFF');
    expect(resolvePalette(hassDark, normalizeConfig({ theme: 'auto' }))).toEqual(DARK_PALETTE);
    expect(DARK_PALETTE.pageBg).toBe('#1C1C1C');
    expect(DARK_PALETTE.cardBg).toBe('#242424');
    expect(DARK_PALETTE.textPrimary).toBe('#E1E1E1');
    expect(DARK_PALETTE.textMuted).toBe('#9B9B9B');

    const customCfg = normalizeConfig({
      theme: 'dark',
      nodes: {
        pv: { color: [250, 204, 21] },
      },
    });
    const customPal = resolvePalette(hassDark, customCfg);
    expect(customPal.pv).toBe('#FACC15');
    expect(customPal.pvTrack).not.toBe(DARK_PALETTE.pvTrack);
  });

  it('scopes dark/light background overrides per theme and auto-adjusts text contrast', () => {
    const hassLight = makeHass({}, false);
    const hassDark = makeHass({}, true);

    const scopedCfg = normalizeConfig({
      theme: 'auto',
      background_color_dark: '#05070B',
      card_background_color_dark: '#111827',
      border_color_dark: '#1F2937',
      background_color_light: '#F8FAFC',
      card_background_color_light: '#FFFFFF',
      border_color_light: '#E2E8F0',
    });

    const darkRes = resolvePalette(hassDark, scopedCfg);
    expect(darkRes.isLight).toBe(false);
    expect(darkRes.pageBg).toBe('#05070B');
    expect(darkRes.cardBg).toBe('#111827');
    expect(darkRes.cardBorder).toBe('#1F2937');

    const lightRes = resolvePalette(hassLight, scopedCfg);
    expect(lightRes.isLight).toBe(true);
    expect(lightRes.pageBg).toBe('#F8FAFC');
    expect(lightRes.cardBg).toBe('#FFFFFF');
    expect(lightRes.cardBorder).toBe('#E2E8F0');

    // Global light card background in dark mode must flip textPrimary to dark for legibility
    const reversedContrast = resolvePalette(
      hassDark,
      normalizeConfig({ theme: 'dark', card_background_color: '#FFFFFF' }),
    );
    expect(reversedContrast.textPrimary).toBe(LIGHT_PALETTE.textPrimary);

    // Outer surface inherits HA theme variables in auto mode, and forces palette hex in explicit modes
    const autoSurface = resolveOuterSurface(normalizeConfig({ theme: 'auto' }), DARK_PALETTE);
    expect(autoSurface.background).toContain('var(--ha-card-background');
    expect(autoSurface.background).toContain('#1C1C1C');
    expect(autoSurface.haCardBackgroundOverride).toBe('');

    const forcedDarkSurface = resolveOuterSurface(normalizeConfig({ theme: 'dark' }), DARK_PALETTE);
    expect(forcedDarkSurface.background).toBe('#1C1C1C');
    expect(forcedDarkSurface.haCardBackgroundOverride).toBe('#1C1C1C');
  });
});

describe('battery widths, extra routing & autonomy forecast', () => {
  it('normalizes all four battery widths and computes exact SVG boxes', () => {
    expect(parseBatteryWidth(undefined)).toBe(168);
    expect(parseBatteryWidth('compact')).toBe(168);
    expect(parseBatteryWidth('centered')).toBe(272);
    expect(parseBatteryWidth('272')).toBe(272);
    expect(parseBatteryWidth('left')).toBe(354);
    expect(parseBatteryWidth(354)).toBe(354);
    expect(parseBatteryWidth('full')).toBe(452);
    expect(parseBatteryWidth(452)).toBe(452);

    expect(getBatteryBox(168)).toEqual({ x: 156, y: 302, width: 168, height: 106, radius: 22 });
    expect(getBatteryBox(272)).toEqual({ x: 104, y: 302, width: 272, height: 106, radius: 22 });
    expect(getBatteryBox(354)).toEqual({ x: 14, y: 302, width: 354, height: 106, radius: 22 });
    expect(getBatteryBox(452)).toEqual({ x: 14, y: 302, width: 452, height: 106, radius: 22 });

    const flat = normalizeConfig({
      battery_autonomy_entity: 'sensor.batt_auton',
      battery_width: 'left',
      battery_capacity_kwh: 15,
    });
    expect(flat.entities.battery_autonomy).toBe('sensor.batt_auton');
    expect(flat.battery_width).toBe(354);
    expect(flat.battery_capacity_kwh).toBe(15);
  });

  it('routes extra loads around the right side only when battery_width is 452', () => {
    const baseCfg = {
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        load_power: 'sensor.load',
      },
      individual: [
        { entity: 'sensor.ev', name: 'EV' },
        { entity: 'sensor.hp', name: 'HP' },
      ],
    };
    const hass = makeHass({
      'sensor.pv': { state: '3000' },
      'sensor.grid': { state: '0' },
      'sensor.soc': { state: '50' },
      'sensor.batt': { state: '-500' },
      'sensor.load': { state: '3500' },
      'sensor.ev': { state: '2200' },
      'sensor.hp': { state: '800' },
    });

    const cfg354 = normalizeConfig({ ...baseCfg, battery_width: 354 });
    const flow354 = computeFlowState(hass, cfg354, DARK_PALETTE);
    const plan354 = buildLayoutPlan(cfg354, DARK_PALETTE, flow354.extraLoads, flow354);
    const extra0_354 = plan354.segments.find((s) => s.key === 'home_extra_0');
    expect(extra0_354?.points[0]).toEqual({ x: 386, y: 264 });

    const cfg452 = normalizeConfig({ ...baseCfg, battery_width: 452 });
    const flow452 = computeFlowState(hass, cfg452, DARK_PALETTE);
    const plan452 = buildLayoutPlan(cfg452, DARK_PALETTE, flow452.extraLoads, flow452);
    const extra0_452 = plan452.segments.find((s) => s.key === 'home_extra_0');
    const extra1_452 = plan452.segments.find((s) => s.key === 'home_extra_1');
    expect(extra0_452?.points[0]).toEqual({ x: 466, y: 224 });
    expect(extra0_452?.points[1]).toEqual({ x: 473, y: 224 });
    expect(extra1_452?.points[0]).toEqual({ x: 466, y: 244 });
    expect(extra1_452?.points[1]).toEqual({ x: 476, y: 244 });
  });

  it('computes autonomy forecast from sensor, capacity fallback, and low battery state', () => {
    const fixedNow = new Date(2026, 11, 24, 14, 15, 0);
    const cfg = normalizeConfig({
      battery_width: 272,
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        battery_autonomy: 'sensor.auton',
        load_power: 'sensor.load',
      },
    });

    // Discharging with numeric hours sensor (6.67h = 6h 40m -> 14:15 + 6h40m = 20:55)
    const hassDis = makeHass({
      'sensor.pv': { state: '200' },
      'sensor.grid': { state: '0' },
      'sensor.soc': { state: '36' },
      'sensor.batt': { state: '-500' },
      'sensor.auton': { state: '6.67', unit: 'h' },
      'sensor.load': { state: '700' },
    });
    const flowDis = computeFlowState(hassDis, cfg, DARK_PALETTE, fixedNow);
    expect(flowDis.batteryLow).toBe(false);
    expect(flowDis.batteryForecastTitle).toBe('AUTONOMIA');
    expect(flowDis.batteryForecastMain).toBe('6h 40m');
    expect(flowDis.batteryForecastSub).toBe('Fine ~20:55');

    // Low battery discharge (SOC <= 20%) turns batt_home track amber
    const hassLow = makeHass({
      'sensor.pv': { state: '180' },
      'sensor.grid': { state: '290' },
      'sensor.soc': { state: '18' },
      'sensor.batt': { state: '-420' },
      'sensor.auton': { state: '42', unit: 'min' },
      'sensor.load': { state: '890' },
    });
    const flowLow = computeFlowState(hassLow, cfg, DARK_PALETTE, fixedNow);
    expect(flowLow.batteryLow).toBe(true);
    expect(flowLow.batteryForecastMain).toBe('42m');
    expect(flowLow.batteryForecastSub).toBe('Fine ~14:57');
    const lowPlan = buildLayoutPlan(cfg, DARK_PALETTE, flowLow.extraLoads, flowLow);
    const battHomeSeg = lowPlan.segments.find((s) => s.key === 'batt_home');
    expect(battHomeSeg?.trackColor).toBe(DARK_PALETTE.battLowTrack);
    expect(battHomeSeg?.pillColor).toBe(DARK_PALETTE.battLow);

    // Capacity fallback without autonomy sensor (10 kWh, 80% SOC, +2000 W charge -> 2 kWh / 2 kW = 1h)
    const capCfg = normalizeConfig({
      language: 'en',
      battery_width: 354,
      battery_capacity_kwh: 10,
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        load_power: 'sensor.load',
      },
    });
    const hassCapChg = makeHass({
      'sensor.pv': { state: '3000' },
      'sensor.grid': { state: '0' },
      'sensor.soc': { state: '80' },
      'sensor.batt': { state: '2000' },
      'sensor.load': { state: '1000' },
    });
    const flowCap = computeFlowState(hassCapChg, capCfg, LIGHT_PALETTE, fixedNow);
    expect(flowCap.batteryForecastTitle).toBe('FULL IN');
    expect(flowCap.batteryForecastMain).toBe('1h');
    expect(flowCap.batteryForecastSub).toBe('Full ~15:15');
  });
});
