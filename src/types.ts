export type ThemeMode = 'auto' | 'dark' | 'light';
export type ArrowStyle = 'ascii' | 'unicode';
export type PowerFormat = 'watts' | 'auto_kw';

export type FlowSegmentKey =
  | 'solar_grid'
  | 'grid_home'
  | 'solar_battery'
  | 'solar_home'
  | 'battery_home'
  | 'home_inverter';

export type NodeKey = 'solar' | 'inverter' | 'grid' | 'home' | 'battery';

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
  invert_grid?: boolean;
  invert_battery?: boolean;
  grid_import_sign?: number | string;
  battery_charge_sign?: number | string;
  min_flow_watts?: number;
  animate_dots?: boolean;
  arrow_style?: ArrowStyle;
  power_format?: PowerFormat;
  demo_mode?: boolean;
  transparent_background?: boolean;
}

export interface NormalizedConfig {
  title: string;
  entities: Required<EntitiesConfig>;
  theme: ThemeMode;
  invert_grid: boolean;
  invert_battery: boolean;
  min_flow_watts: number;
  animate_dots: boolean;
  arrow_style: ArrowStyle;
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

export interface FlowSegmentGeometry {
  key: FlowSegmentKey;
  lineX1: number;
  lineY1: number;
  lineX2: number;
  lineY2: number;
  dotStartX: number;
  dotStartY: number;
  dotEndX: number;
  dotEndY: number;
  color: string;
  dotRadius: number;
  scale: number;
  initialPhase: number;
}

export interface NodeCircleGeometry {
  key: NodeKey;
  cx: number;
  cy: number;
  r: number;
  strokeWidth: number;
  strokeColor: string;
}

export interface FlowPalette {
  isLight: boolean;
  screenBg: string;
  cardBorder: string;
  circleBg: string;
  primaryText: string;
  mutedText: string;
  gridTextAndIcon: string;
  batteryTextAndIcon: string;
  homeIcon: string;
  inverterIcon: string;
  solarIcon: string;
}

export interface ComputedFlowState {
  isDemo: boolean;
  solarWatts: number | null;
  inverterWatts: number | null;
  homeWatts: number | null;
  gridSignedWatts: number | null;
  batterySignedWatts: number | null;
  batterySocPercent: number | null;
  solarLabel: string;
  inverterLabel: string;
  homeLabel: string;
  gridLabel: string;
  batterySocLabel: string;
  batteryPowerLabel: string;
  flows: Record<FlowSegmentKey, number>;
}
