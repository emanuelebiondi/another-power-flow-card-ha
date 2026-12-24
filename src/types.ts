export type ThemeMode = 'auto' | 'dark' | 'light';
export type PowerFormat = 'watts' | 'auto_kw' | 'kw';
export type CardLanguage = 'it' | 'en';
export type BatteryWidth = 168 | 272 | 354 | 452;
export type ColorValue = string | [number, number, number];

export type CoreFlowSegmentKey =
  | 'pv_home'
  | 'pv_grid'
  | 'pv_batt'
  | 'grid_home'
  | 'grid_batt'
  | 'batt_home'
  | 'home_losses';

export type ExtraFlowSegmentKey = 'home_extra_0' | 'home_extra_1';
export type FlowSegmentKey = CoreFlowSegmentKey | ExtraFlowSegmentKey;

export type NodeKey = 'pv' | 'losses' | 'grid' | 'home' | 'battery';

export interface EntitiesConfig {
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  battery_autonomy?: string;
  load_power?: string;
  inverter_losses?: string;
}

export interface IndividualLoadConfig {
  entity?: string;
  name?: string;
  icon?: string;
  color?: ColorValue;
  secondary_entity?: string;
  max_power?: number;
  threshold?: number;
  show_zero?: boolean;
  show_home_percent?: boolean;
  subtract_from_home?: boolean;
  invert_sign?: boolean;
}

export interface NodeCustomization {
  name?: string;
  icon?: string;
  color?: ColorValue;
}

export interface GridNodeCustomization extends NodeCustomization {
  export_color?: ColorValue;
}

export interface BatteryNodeCustomization extends NodeCustomization {
  discharge_color?: ColorValue;
}

export interface NodesCustomizationConfig {
  pv?: NodeCustomization;
  losses?: NodeCustomization;
  grid?: GridNodeCustomization;
  home?: NodeCustomization;
  battery?: BatteryNodeCustomization;
}

export interface AnotherPowerFlowCardConfig {
  type: string;
  title?: string;
  entities?: EntitiesConfig;
  individual?: IndividualLoadConfig[];
  nodes?: NodesCustomizationConfig;
  // Flat entity aliases (supported for convenience / ESPHome copy-paste)
  pv_power?: string;
  grid_power?: string;
  battery_soc?: string;
  battery_power?: string;
  battery_autonomy?: string;
  load_power?: string;
  inverter_losses?: string;
  pv_power_entity?: string;
  grid_power_entity?: string;
  battery_soc_entity?: string;
  battery_power_entity?: string;
  battery_autonomy_entity?: string;
  load_power_entity?: string;
  inverter_losses_entity?: string;
  // Visibility & customization
  show_solar?: boolean;
  show_losses?: boolean;
  show_battery?: boolean;
  battery_width?: BatteryWidth | 'compact' | 'centered' | 'left' | 'full' | '168' | '272' | '354' | '452';
  battery_capacity_kwh?: number;
  show_home_mix_bar?: boolean;
  show_battery_bar?: boolean;
  show_status_pills?: boolean;
  theme?: ThemeMode;
  language?: CardLanguage;
  invert_grid?: boolean;
  invert_battery?: boolean;
  grid_import_sign?: number | string;
  battery_charge_sign?: number | string;
  grid_import_threshold?: number;
  min_flow_watts?: number;
  animate_dots?: boolean;
  flow_speed?: number;
  power_format?: PowerFormat;
  power_decimals?: 0 | 1 | 2;
  card_radius?: number;
  outer_radius?: number;
  transparent_background?: boolean;
  background_color?: ColorValue;
  card_background_color?: ColorValue;
  border_color?: ColorValue;
  background_color_dark?: ColorValue;
  card_background_color_dark?: ColorValue;
  border_color_dark?: ColorValue;
  background_color_light?: ColorValue;
  card_background_color_light?: ColorValue;
  border_color_light?: ColorValue;
  demo_mode?: boolean;
}

export interface NormalizedIndividualLoad {
  index: 0 | 1;
  entity: string;
  name: string;
  icon: string;
  color: string;
  secondary_entity: string;
  max_power: number;
  threshold: number;
  show_zero: boolean;
  show_home_percent: boolean;
  subtract_from_home: boolean;
  invert_sign: boolean;
}

export interface NormalizedNodesCustomization {
  pv: { name: string; icon: string; color: string };
  losses: { name: string; icon: string; color: string };
  grid: { name: string; icon: string; color: string; export_color: string };
  home: { name: string; icon: string; color: string };
  battery: { name: string; icon: string; color: string; discharge_color: string };
}

export interface NormalizedConfig {
  title: string;
  entities: Required<EntitiesConfig>;
  individual: NormalizedIndividualLoad[];
  nodes: NormalizedNodesCustomization;
  show_solar: boolean;
  show_losses: boolean;
  show_battery: boolean;
  battery_width: BatteryWidth;
  battery_capacity_kwh: number;
  show_home_mix_bar: boolean;
  show_battery_bar: boolean;
  show_status_pills: boolean;
  theme: ThemeMode;
  language: CardLanguage;
  invert_grid: boolean;
  invert_battery: boolean;
  grid_import_threshold: number;
  min_flow_watts: number;
  animate_dots: boolean;
  flow_speed: number;
  power_format: PowerFormat;
  power_decimals: 0 | 1 | 2;
  card_radius: number;
  outer_radius: number;
  transparent_background: boolean;
  background_color: string;
  card_background_color: string;
  border_color: string;
  background_color_dark: string;
  card_background_color_dark: string;
  border_color_dark: string;
  background_color_light: string;
  card_background_color_light: string;
  border_color_light: string;
  demo_mode: boolean;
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

export interface CardBoxGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
}

export interface FlowSegmentGeometry {
  key: FlowSegmentKey;
  points: readonly Point2D[];
  pillLong: number;
  pillShort: number;
  scale: number;
  initialPhase: number;
  rounded: boolean;
  trackColor: string;
  pillColor: string;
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
  wellBg: string;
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
  battLow: string;
  battLowText: string;
  battLowTrack: string;
  pillLowBg: string;
  battIdleBar: string;
  pillIdleBg: string;
}

export interface HomeMixBarSegment {
  kind: 'pv' | 'batt' | 'grid';
  x: number;
  width: number;
  color: string;
}

export interface ComputedIndividualLoad {
  index: 0 | 1;
  segmentKey: ExtraFlowSegmentKey;
  config: NormalizedIndividualLoad;
  watts: number | null;
  active: boolean;
  valueLabel: string;
  badgeLabel: string;
  fillRatio: number | null;
  accentColor: string;
  trackColor: string;
  pillBg: string;
  pillText: string;
}

export type GridMode = 'import' | 'export' | 'idle';
export type BatteryMode = 'charge' | 'discharge' | 'idle';

export interface ComputedFlowState {
  isDemo: boolean;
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
  batteryLow: boolean;
  batteryForecastTitle: string;
  batteryForecastMain: string;
  batteryForecastSub: string;
  flows: Record<FlowSegmentKey, number>;
  activeTracks: Record<FlowSegmentKey, boolean>;
  homeMixSegments: HomeMixBarSegment[];
  extraLoads: ComputedIndividualLoad[];
}
