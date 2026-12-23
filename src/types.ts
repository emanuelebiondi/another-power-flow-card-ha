export type ThemeMode = 'auto' | 'dark' | 'light';
export type PowerFormat = 'watts' | 'auto_kw';
export type CardLanguage = 'it' | 'en';

export type FlowSegmentKey =
  | 'pv_home'
  | 'pv_grid'
  | 'pv_batt'
  | 'grid_home'
  | 'grid_batt'
  | 'batt_home'
  | 'home_losses';

export type NodeKey = 'pv' | 'losses' | 'grid' | 'home' | 'battery';

export interface EntitiesConfig {
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  load_power?: string;
  inverter_losses?: string;
}

export interface AnotherPowerFlowCardConfig {
  type: string;
  title?: string;
  entities?: EntitiesConfig;
  // Flat entity aliases (supported for convenience / ESPHome copy-paste)
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  load_power?: string;
  inverter_losses?: string;
  pv_power_entity?: string;
  grid_power_entity?: string;
  battery_soc_entity?: string;
  battery_power_entity?: string;
  load_power_entity?: string;
  inverter_losses_entity?: string;
  // Behavior & styling
  theme?: ThemeMode;
  language?: CardLanguage;
  show_clock?: boolean;
  invert_grid?: boolean;
  invert_battery?: boolean;
  grid_import_sign?: number | string;
  battery_charge_sign?: number | string;
  grid_import_threshold?: number;
  min_flow_watts?: number;
  animate_dots?: boolean;
  power_format?: PowerFormat;
  demo_mode?: boolean;
  transparent_background?: boolean;
}

export interface NormalizedConfig {
  title: string;
  entities: Required<EntitiesConfig>;
  theme: ThemeMode;
  language: CardLanguage;
  show_clock: boolean;
  invert_grid: boolean;
  invert_battery: boolean;
  grid_import_threshold: number;
  min_flow_watts: number;
  animate_dots: boolean;
  power_format: PowerFormat;
  demo_mode: boolean;
  transparent_background: boolean;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: {
    friendly_name?: string;
    unit_of_measurement?: string;
    [key: string]: unknown;
  };
}

export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  themes?: {
    darkMode?: boolean;
    [key: string]: unknown;
  };
  localize?: (key: string, ...args: unknown[]) => string;
  language?: string;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface FlowSegmentGeometry {
  key: FlowSegmentKey;
  points: readonly Point2D[];
  pillLong: number;
  pillShort: number;
  scale: number;
  initialPhase: number;
  rounded: boolean;
}

export interface FlowPalette {
  isLight: boolean;
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textMuted: string;
  trackIdle: string;
  barTrack: string;
  haOk: string;
  haOff: string;
  pv: string;
  pvTrack: string;
  losses: string;
  lossesTrack: string;
  home: string;
  gridIn: string;
  gridInTrack: string;
  pillInBg: string;
  gridOut: string;
  gridOutTrack: string;
  pillOutBg: string;
  gridBattPill: string;
  gridBattTrack: string;
  battChg: string;
  battChgText: string;
  battChgPower: string;
  battChgTrack: string;
  pillChgBg: string;
  battDis: string;
  battDisTrack: string;
  pillDisBg: string;
  battIdleBar: string;
  pillIdleBg: string;
}

export interface HomeMixBarSegment {
  kind: 'pv' | 'batt' | 'grid';
  x: number;
  width: number;
  color: string;
}

export type GridMode = 'import' | 'export' | 'idle';
export type BatteryMode = 'charge' | 'discharge' | 'idle';

export interface ComputedFlowState {
  isDemo: boolean;
  haConnected: boolean;
  pvActive: boolean;
  lossesActive: boolean;
  gridMode: GridMode;
  batteryMode: BatteryMode;
  solarWatts: number | null;
  inverterWatts: number | null;
  homeWatts: number | null;
  gridSignedWatts: number | null;
  batterySignedWatts: number | null;
  batterySocPercent: number | null;
  solarLabel: string;
  lossesLabel: string;
  homeLabel: string;
  gridLabel: string;
  gridPillLabel: string;
  batterySocLabel: string;
  batteryPowerLabel: string;
  batteryStateLabel: string;
  flows: Record<FlowSegmentKey, number>;
  activeTracks: Record<FlowSegmentKey, boolean>;
  homeMixSegments: HomeMixBarSegment[];
}
