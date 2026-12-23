import { describe, expect, it } from 'vitest';
import {
  CARD_BOXES,
  DARK_PALETTE,
  DEFAULT_GRID_IMPORT_THRESHOLD_WATTS,
  DEFAULT_MIN_FLOW_WATTS,
  ESP32_TICK_SECONDS,
  FLOW_SEGMENTS,
  FLOW_SEGMENT_MAP,
  HOME_MIX_TRACK_WIDTH,
  LIGHT_PALETTE,
} from '../src/constants';
import {
  computeFlowState,
  computeHomeMixSegments,
  formatClockParts,
  formatPercent,
  formatSignedWatts,
  formatWatts,
  hasAnyConfiguredEntity,
  normalizeConfig,
  parseEntityPercent,
  parseEntityWatts,
  pillRectAtPhase,
  polylineLength,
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

  it('defaults to Italian restyled labels, clock visible, and 100W grid import threshold', () => {
    const cfg = normalizeConfig(undefined);
    expect(cfg.theme).toBe('auto');
    expect(cfg.language).toBe('it');
    expect(cfg.show_clock).toBe(true);
    expect(cfg.power_format).toBe('watts');
    expect(cfg.min_flow_watts).toBe(DEFAULT_MIN_FLOW_WATTS);
    expect(cfg.grid_import_threshold).toBe(DEFAULT_GRID_IMPORT_THRESHOLD_WATTS);
    expect(cfg.animate_dots).toBe(true);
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

  it('clamps battery SOC and formats watts, signed watts, percent, and clock', () => {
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
    expect(formatSignedWatts(1245, 'watts')).toBe('+1245 W');
    expect(formatSignedWatts(-880, 'watts')).toBe('-880 W');
    expect(formatSignedWatts(0, 'watts')).toBe('0 W');
    expect(formatPercent(82.4)).toBe('82%');
    expect(formatPercent(null)).toBe('--%');

    const sampleDate = new Date(2026, 11, 22, 12, 15);
    expect(formatClockParts(sampleDate, 'it')).toEqual({ time: '12:15', date: 'Mar 22/12' });
    expect(formatClockParts(sampleDate, 'en')).toEqual({ time: '12:15', date: 'Tue 22/12' });
  });
});

describe('restyled flow routing & source-mix bar (sensors/homeassistant.yml + animations.yml)', () => {
  it('routes daytime surplus (solar -> home, battery, grid export) + home mix 100% solar', () => {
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
    expect(res.flows.grid_home).toBe(0);
    expect(res.flows.grid_batt).toBe(0);
    expect(res.flows.batt_home).toBe(0);
    expect(res.flows.home_losses).toBe(55);

    expect(res.activeTracks).toEqual({
      pv_home: true,
      pv_grid: true,
      pv_batt: true,
      grid_home: false,
      grid_batt: false,
      batt_home: false,
      home_losses: true,
    });

    expect(res.homeMixSegments).toEqual([
      { kind: 'pv', x: 0, width: HOME_MIX_TRACK_WIDTH, color: DARK_PALETTE.pv },
    ]);
  });

  it('routes evening discharge + grid import >100W and splits home mix bar proportionally', () => {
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
      'sensor.pv': { state: '0' },
      'sensor.grid': { state: '240' },
      'sensor.soc': { state: '54' },
      'sensor.batt': { state: '-880' },
      'sensor.load': { state: '1120' },
      'sensor.losses': { state: '32' },
    });

    const res = computeFlowState(hass, cfg, DARK_PALETTE);
    expect(res.pvActive).toBe(false);
    expect(res.gridMode).toBe('import');
    expect(res.gridPillLabel).toBe('PRELEVA');
    expect(res.batteryMode).toBe('discharge');
    expect(res.batteryStateLabel).toBe('SCARICA');
    expect(res.batteryPowerLabel).toBe('-880 W');

    expect(res.activeTracks.pv_home).toBe(false);
    expect(res.activeTracks.batt_home).toBe(true);
    expect(res.activeTracks.grid_home).toBe(true);
    expect(res.activeTracks.home_losses).toBe(true);

    // Total width 106 minus 2px gap = 104px across battery (880/1120) and grid (240/1120)
    expect(res.homeMixSegments).toHaveLength(2);
    expect(res.homeMixSegments[0].kind).toBe('batt');
    expect(res.homeMixSegments[1].kind).toBe('grid');
    expect(res.homeMixSegments[0].width + res.homeMixSegments[1].width).toBe(104);
    expect(res.homeMixSegments[1].x).toBe(res.homeMixSegments[0].width + 2);
  });

  it('respects grid_import_threshold, grid_to_battery, and sign inversion', () => {
    const cfg = normalizeConfig({
      type: 'custom:another-power-flow-card-ha',
      entities: {
        pv_power: 'sensor.pv',
        grid_power: 'sensor.grid',
        battery_soc: 'sensor.soc',
        battery_power: 'sensor.batt',
        load_power: 'sensor.load',
      },
      invert_battery: true,
      grid_import_threshold: 100,
    });

    // Grid import = 80W <= 100W threshold -> NEUTRA & grid_home track inactive
    const lowImport = makeHass({
      'sensor.pv': { state: '0' },
      'sensor.grid': { state: '80' },
      'sensor.soc': { state: '50' },
      'sensor.batt': { state: '0' },
      'sensor.load': { state: '80' },
    });
    const lowRes = computeFlowState(lowImport, cfg, DARK_PALETTE);
    expect(lowRes.gridMode).toBe('idle');
    expect(lowRes.gridPillLabel).toBe('NEUTRA');
    expect(lowRes.activeTracks.grid_home).toBe(false);

    // Inverted battery charging from grid (raw -500 -> +500 charge), grid +700, home 200
    const gridCharge = makeHass({
      'sensor.pv': { state: '0' },
      'sensor.grid': { state: '700' },
      'sensor.soc': { state: '30' },
      'sensor.batt': { state: '-500' },
      'sensor.load': { state: '200' },
    });
    const gcRes = computeFlowState(gridCharge, cfg, DARK_PALETTE);
    expect(gcRes.flows.grid_home).toBe(200);
    expect(gcRes.flows.grid_batt).toBe(500);
    expect(gcRes.activeTracks.grid_home).toBe(true);
    expect(gcRes.activeTracks.grid_batt).toBe(true);
  });

  it('handles min segment stretch in home mix bar cleanly', () => {
    const segs = computeHomeMixSegments(1000, 30, 30, 940, 20, 100, LIGHT_PALETTE);
    expect(segs).toHaveLength(3);
    // 3 segments -> two 2px gaps -> 106 - 4 = 102px total filled width
    const totalW = segs.reduce((acc, s) => acc + s.width, 0);
    expect(totalW).toBe(102);
    expect(segs[0].width).toBeGreaterThanOrEqual(6);
    expect(segs[1].width).toBeGreaterThanOrEqual(6);
  });
});

describe('orthogonal track geometry & pill orientation', () => {
  it('matches exact page_dashboard.yml card boxes and 7 flow tracks', () => {
    expect(CARD_BOXES.clock).toEqual({ x: 14, y: 14, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.pv).toEqual({ x: 171, y: 14, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.losses).toEqual({ x: 328, y: 14, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.grid).toEqual({ x: 14, y: 158, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.home).toEqual({ x: 328, y: 158, width: 138, height: 106, radius: 20 });
    expect(CARD_BOXES.battery).toEqual({ x: 156, y: 302, width: 168, height: 106, radius: 22 });

    expect(FLOW_SEGMENTS).toHaveLength(7);
    expect(polylineLength(FLOW_SEGMENT_MAP.pv_home.points)).toBe(69 + 68);
  });

  it('switches pill orientation between vertical (6x18) and horizontal (18x6) along L-shaped paths', () => {
    const pvHome = FLOW_SEGMENT_MAP.pv_home; // vertical (260,120->189) then horizontal (260->328,189)
    const verticalLeg = pillRectAtPhase(pvHome, 0.25);
    expect(verticalLeg.width).toBe(6);
    expect(verticalLeg.height).toBe(18);

    const horizontalLeg = pillRectAtPhase(pvHome, 0.75);
    expect(horizontalLeg.width).toBe(18);
    expect(horizontalLeg.height).toBe(6);

    const next = stepPillPhase(0, true, 1400, pvHome, ESP32_TICK_SECONDS);
    // 1400 / 700 = 2 px per 60ms tick / 137px totalLen
    expect(next).toBeCloseTo(2 / 137, 6);
  });
});

describe('theme palette resolution', () => {
  it('resolves exact restyled dark and light palettes', () => {
    const hassLight = makeHass({}, false);
    const hassDark = makeHass({}, true);

    expect(resolvePalette(hassLight, normalizeConfig({ theme: 'auto' }))).toEqual(LIGHT_PALETTE);
    expect(resolvePalette(hassDark, normalizeConfig({ theme: 'auto' }))).toEqual(DARK_PALETTE);
    expect(resolvePalette(hassLight, normalizeConfig({ theme: 'dark' }))).toEqual(DARK_PALETTE);
    expect(resolvePalette(hassDark, normalizeConfig({ theme: 'light' }))).toEqual(LIGHT_PALETTE);
  });
});
