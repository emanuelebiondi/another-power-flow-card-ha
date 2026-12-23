import { describe, expect, it } from 'vitest';
import {
  DARK_PALETTE,
  ESP32_TICK_SECONDS,
  FLOW_SEGMENTS,
  FLOW_SEGMENT_MAP,
  LIGHT_PALETTE,
  MAX_STEP_PER_TICK,
  MIN_STEP_PER_TICK,
  NODE_GEOMETRY,
} from '../src/constants';
import {
  computeFlowState,
  dotCoordinatesAtPhase,
  formatDirectionWatts,
  formatPercent,
  formatWatts,
  hasAnyConfiguredEntity,
  normalizeConfig,
  parseEntityPercent,
  parseEntityWatts,
  resolvePalette,
  stepPhase,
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

describe('normalizeConfig & entity aliases', () => {
  it('supports nested entities and flat ESPHome aliases', () => {
    const nested = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
      },
      invert_grid: true,
    });
    expect(nested.entities.pv_power).toBe('sensor.pv');
    expect(nested.entities.grid_power).toBe('sensor.grid');
    expect(nested.invert_grid).toBe(true);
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

  it('defaults to ESP32 formatting, theme auto, and 20W min threshold', () => {
    const cfg = normalizeConfig(undefined);
    expect(cfg.theme).toBe('auto');
    expect(cfg.arrow_style).toBe('ascii');
    expect(cfg.power_format).toBe('watts');
    expect(cfg.min_flow_watts).toBe(20);
    expect(cfg.animate_dots).toBe(true);
    expect(hasAnyConfiguredEntity(cfg)).toBe(false);
  });
});

describe('entity parsing & unit conversion', () => {
  it('converts kW and MW to watts and handles unavailable states', () => {
    const hass = makeHass({
      'sensor.pv_kw': { state: '2.45', unit: 'kW' },
      'sensor.grid_mw': { state: '0.0012', unit: 'MW' },
      'sensor.comma_w': { state: '512,6', unit: 'W' },
      'sensor.bad': { state: 'unavailable', unit: 'W' },
      'sensor.unk': { state: 'unknown', unit: 'W' },
    });

    expect(parseEntityWatts(hass, 'sensor.pv_kw')).toBeCloseTo(2450, 5);
    expect(parseEntityWatts(hass, 'sensor.grid_mw')).toBeCloseTo(1200, 5);
    expect(parseEntityWatts(hass, 'sensor.comma_w')).toBeCloseTo(512.6, 5);
    expect(parseEntityWatts(hass, 'sensor.bad')).toBeNull();
    expect(parseEntityWatts(hass, 'sensor.unk')).toBeNull();
  });

  it('clamps battery SOC between 0 and 100', () => {
    const hass = makeHass({
      'sensor.soc_high': { state: '104' },
      'sensor.soc_low': { state: '-5' },
      'sensor.soc_ok': { state: '68.4' },
    });
    expect(parseEntityPercent(hass, 'sensor.soc_high')).toBe(100);
    expect(parseEntityPercent(hass, 'sensor.soc_low')).toBe(0);
    expect(parseEntityPercent(hass, 'sensor.soc_ok')).toBeCloseTo(68.4, 5);
  });
});

describe('formatting parity with ESP32 ui_base.yaml', () => {
  it('formats watts, percents, and ASCII/Unicode direction labels', () => {
    expect(formatWatts(null, 'watts')).toBe('-- W');
    expect(formatWatts(850.4, 'watts')).toBe('850 W');
    expect(formatWatts(1850, 'auto_kw')).toBe('1.85 kW');
    expect(formatPercent(68.4)).toBe('68 %');
    expect(formatPercent(null)).toBe('-- %');

    expect(formatDirectionWatts(50, 'grid', 'ascii', 'watts')).toBe('-> 50 W');
    expect(formatDirectionWatts(-320, 'grid', 'ascii', 'watts')).toBe('<- 320 W');
    expect(formatDirectionWatts(180, 'battery', 'ascii', 'watts')).toBe('v 180 W');
    expect(formatDirectionWatts(-240, 'battery', 'ascii', 'watts')).toBe('^ 240 W');

    expect(formatDirectionWatts(50, 'grid', 'unicode', 'watts')).toBe('→ 50 W');
    expect(formatDirectionWatts(-240, 'battery', 'unicode', 'watts')).toBe('↑ 240 W');
  });
});

describe('ESP32 flow calculations (ui_base.yaml lines 509-522)', () => {
  it('routes solar surplus to battery, grid export, home, and inverter losses', () => {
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
      'sensor.pv': { state: '2500' },
      'sensor.grid': { state: '-900' }, // exporting 900W
      'sensor.soc': { state: '74' },
      'sensor.batt': { state: '700' }, // charging 700W
      'sensor.load': { state: '820' },
      'sensor.losses': { state: '80' },
    });

    const res = computeFlowState(hass, cfg);
    expect(res.isDemo).toBe(false);
    expect(res.flows.solar_grid).toBe(900);
    expect(res.flows.grid_home).toBe(0);
    expect(res.flows.solar_battery).toBe(700);
    expect(res.flows.battery_home).toBe(0);
    // solar_to_home = clamp(2500 - 900 - 700, 0, 820) = 820
    expect(res.flows.solar_home).toBe(820);
    expect(res.flows.home_inverter).toBe(80);
    expect(res.gridLabel).toBe('<- 900 W');
    expect(res.batteryPowerLabel).toBe('v 700 W');
  });

  it('respects 15W deadband for grid/battery, 5W deadband for inverter, and sign inversion', () => {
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
      invert_grid: true,
      invert_battery: true,
    });
    const hass = makeHass({
      'sensor.pv': { state: '0' },
      'sensor.grid': { state: '-400' }, // inverted -> +400 importing
      'sensor.soc': { state: '45' },
      'sensor.batt': { state: '250' }, // inverted -> -250 discharging
      'sensor.load': { state: '650' },
      'sensor.losses': { state: '4' }, // <= 5W deadband -> 0
    });

    const res = computeFlowState(hass, cfg);
    expect(res.flows.grid_home).toBe(400);
    expect(res.flows.solar_grid).toBe(0);
    expect(res.flows.battery_home).toBe(250);
    expect(res.flows.solar_battery).toBe(0);
    expect(res.flows.solar_home).toBe(0);
    expect(res.flows.home_inverter).toBe(0);
    expect(res.gridLabel).toBe('-> 400 W');
    expect(res.batteryPowerLabel).toBe('^ 250 W');

    // Inside 15W deadband -> 0 flow
    const quietHass = makeHass({
      'sensor.pv': { state: '0' },
      'sensor.grid': { state: '15' },
      'sensor.soc': { state: '45' },
      'sensor.batt': { state: '-15' },
      'sensor.load': { state: '15' },
    });
    const quietRes = computeFlowState(quietHass, cfg);
    expect(quietRes.flows.grid_home).toBe(0);
    expect(quietRes.flows.solar_grid).toBe(0);
    expect(quietRes.flows.solar_battery).toBe(0);
    expect(quietRes.flows.battery_home).toBe(0);
  });

  it('activates demo mode automatically only when no entity is configured', () => {
    const emptyCfg = normalizeConfig({ type: 'custom:another-power-flow-card-ha' });
    const demoState = computeFlowState(undefined, emptyCfg);
    expect(demoState.isDemo).toBe(true);
    expect(demoState.flows.solar_home).toBeGreaterThan(0);

    const partialCfg = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: { pv_power: 'sensor.missing' },
    });
    const liveMissingState = computeFlowState(makeHass({}), partialCfg);
    expect(liveMissingState.isDemo).toBe(false);
    expect(liveMissingState.solarLabel).toBe('-- W');
  });
});

describe('phase speed & geometry', () => {
  it('advances dot phase at exact ESP32 rate (0.035..0.18 per 220ms tick)', () => {
    expect(stepPhase(0.1, 19, 3200, ESP32_TICK_SECONDS).active).toBe(false);

    const slow = stepPhase(0.0, 20, 3200, ESP32_TICK_SECONDS);
    expect(slow.active).toBe(true);
    expect(slow.phase).toBeCloseTo(MIN_STEP_PER_TICK, 6);

    const fast = stepPhase(0.0, 5000, 450, ESP32_TICK_SECONDS);
    expect(fast.active).toBe(true);
    expect(fast.phase).toBeCloseTo(MAX_STEP_PER_TICK, 6);

    const mid = stepPhase(0.0, 1600, 3200, ESP32_TICK_SECONDS * 2);
    // 1600 / 3200 = 0.5 -> clamped to 0.18 per tick * 2 ticks = 0.36
    expect(mid.phase).toBeCloseTo(0.36, 6);
  });

  it('matches exact page_solar.yaml coordinates for circles, lines, and dot travel', () => {
    expect(NODE_GEOMETRY.solar).toMatchObject({ cx: 240, cy: 66, r: 36.5, strokeWidth: 3 });
    expect(NODE_GEOMETRY.inverter).toMatchObject({ cx: 386, cy: 66, r: 36.5, strokeWidth: 3 });
    expect(NODE_GEOMETRY.grid).toMatchObject({ cx: 70, cy: 190, r: 40.5, strokeWidth: 3 });
    expect(NODE_GEOMETRY.home).toMatchObject({ cx: 387, cy: 185, r: 37, strokeWidth: 4 });
    expect(NODE_GEOMETRY.battery).toMatchObject({ cx: 240, cy: 310, r: 40.5, strokeWidth: 3 });

    expect(FLOW_SEGMENTS).toHaveLength(6);
    expect(dotCoordinatesAtPhase(FLOW_SEGMENT_MAP.solar_grid, 0)).toEqual({ x: 209, y: 88 });
    expect(dotCoordinatesAtPhase(FLOW_SEGMENT_MAP.solar_grid, 1)).toEqual({ x: 104, y: 165 });
    expect(dotCoordinatesAtPhase(FLOW_SEGMENT_MAP.home_inverter, 0)).toEqual({ x: 386, y: 146 });
    expect(dotCoordinatesAtPhase(FLOW_SEGMENT_MAP.home_inverter, 1)).toEqual({ x: 386, y: 104 });
    expect(FLOW_SEGMENT_MAP.home_inverter.dotRadius).toBe(4);
  });
});

describe('theme palette resolution', () => {
  it('resolves exact dark and light ESP32 palettes', () => {
    const hassLight = makeHass({}, false);
    const hassDark = makeHass({}, true);

    expect(resolvePalette(hassLight, normalizeConfig({ theme: 'auto' }))).toEqual(LIGHT_PALETTE);
    expect(resolvePalette(hassDark, normalizeConfig({ theme: 'auto' }))).toEqual(DARK_PALETTE);
    expect(resolvePalette(hassLight, normalizeConfig({ theme: 'dark' }))).toEqual(DARK_PALETTE);
    expect(resolvePalette(hassDark, normalizeConfig({ theme: 'light' }))).toEqual(LIGHT_PALETTE);
  });
});
