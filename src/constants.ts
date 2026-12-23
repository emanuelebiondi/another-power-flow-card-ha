import type {
  FlowPalette,
  FlowSegmentGeometry,
  FlowSegmentKey,
  NodeCircleGeometry,
  NodeKey,
} from './types';

export const CARD_TAG = 'another-power-flow-card-ha';
export const EDITOR_TAG = 'another-power-flow-card-ha-editor';
export const CARD_VERSION = '1.0.0';

// Preserves the 480x380 ESP32 coordinate space while giving symmetrical vertical breathing room
export const SVG_VIEWBOX = '0 -10 480 376';

export const GRID_DEADBAND_WATTS = 15;
export const BATTERY_DEADBAND_WATTS = 15;
export const INVERTER_DEADBAND_WATTS = 5;
export const DEFAULT_MIN_FLOW_WATTS = 20;

export const ESP32_TICK_SECONDS = 0.22;
export const MIN_STEP_PER_TICK = 0.035;
export const MAX_STEP_PER_TICK = 0.18;

export const NODE_GEOMETRY: Record<NodeKey, NodeCircleGeometry> = {
  // x: 202, y: 28, 76x76, border_width: 3
  solar: {
    key: 'solar',
    cx: 240,
    cy: 66,
    r: 36.5,
    strokeWidth: 3,
    strokeColor: '#FFA000',
  },
  // x: 348, y: 28, 76x76, border_width: 3
  inverter: {
    key: 'inverter',
    cx: 386,
    cy: 66,
    r: 36.5,
    strokeWidth: 3,
    strokeColor: '#C7CC58',
  },
  // x: 28, y: 148, 84x84, border_width: 3
  grid: {
    key: 'grid',
    cx: 70,
    cy: 190,
    r: 40.5,
    strokeWidth: 3,
    strokeColor: '#4AA3FF',
  },
  // x: 348, y: 146, 78x78, border_width: 4
  home: {
    key: 'home',
    cx: 387,
    cy: 185,
    r: 37,
    strokeWidth: 4,
    strokeColor: '#FFA000',
  },
  // x: 198, y: 268, 84x84, border_width: 3
  battery: {
    key: 'battery',
    cx: 240,
    cy: 310,
    r: 40.5,
    strokeWidth: 3,
    strokeColor: '#49D3D1',
  },
};

export const FLOW_SEGMENTS: readonly FlowSegmentGeometry[] = [
  {
    key: 'solar_grid',
    lineX1: 104,
    lineY1: 165,
    lineX2: 209,
    lineY2: 88,
    dotStartX: 209,
    dotStartY: 88,
    dotEndX: 104,
    dotEndY: 165,
    color: '#9B7BF0',
    dotRadius: 5,
    scale: 3200,
    initialPhase: 0.06,
  },
  {
    key: 'grid_home',
    lineX1: 112,
    lineY1: 188,
    lineX2: 348,
    lineY2: 188,
    dotStartX: 112,
    dotStartY: 188,
    dotEndX: 348,
    dotEndY: 188,
    color: '#4AA3FF',
    dotRadius: 5,
    scale: 3200,
    initialPhase: 0.1,
  },
  {
    key: 'solar_battery',
    lineX1: 240,
    lineY1: 104,
    lineX2: 240,
    lineY2: 272,
    dotStartX: 240,
    dotStartY: 104,
    dotEndX: 240,
    dotEndY: 272,
    color: '#A23D67',
    dotRadius: 5,
    scale: 2400,
    initialPhase: 0.08,
  },
  {
    key: 'solar_home',
    lineX1: 270,
    lineY1: 90,
    lineX2: 357,
    lineY2: 161,
    dotStartX: 270,
    dotStartY: 90,
    dotEndX: 357,
    dotEndY: 161,
    color: '#FFA000',
    dotRadius: 5,
    scale: 3200,
    initialPhase: 0.12,
  },
  {
    key: 'battery_home',
    lineX1: 270,
    lineY1: 286,
    lineX2: 357,
    lineY2: 215,
    dotStartX: 270,
    dotStartY: 286,
    dotEndX: 357,
    dotEndY: 215,
    color: '#49D3D1',
    dotRadius: 5,
    scale: 2400,
    initialPhase: 0.1,
  },
  {
    key: 'home_inverter',
    lineX1: 386,
    lineY1: 104,
    lineX2: 386,
    lineY2: 146,
    dotStartX: 386,
    dotStartY: 146,
    dotEndX: 386,
    dotEndY: 104,
    color: '#C7CC58',
    dotRadius: 4,
    scale: 450,
    initialPhase: 0.25,
  },
] as const;

export const FLOW_SEGMENT_MAP: Record<FlowSegmentKey, FlowSegmentGeometry> =
  FLOW_SEGMENTS.reduce(
    (acc, seg) => {
      acc[seg.key] = seg;
      return acc;
    },
    {} as Record<FlowSegmentKey, FlowSegmentGeometry>,
  );

export const DARK_PALETTE: FlowPalette = {
  isLight: false,
  screenBg: '#101418',
  cardBorder: '#263240',
  circleBg: '#1A1A1A',
  primaryText: '#F1F5F9',
  mutedText: '#8B98A8',
  gridTextAndIcon: '#4AA3FF',
  batteryTextAndIcon: '#49D3D1',
  homeIcon: '#FF8A4C',
  inverterIcon: '#C7CC58',
  solarIcon: '#FFA000',
};

export const LIGHT_PALETTE: FlowPalette = {
  isLight: true,
  screenBg: '#F1F5F9',
  cardBorder: '#DCE3EC',
  circleBg: '#FFFFFF',
  primaryText: '#0F172A',
  mutedText: '#64748B',
  gridTextAndIcon: '#2563EB',
  batteryTextAndIcon: '#0891B2',
  homeIcon: '#EA580C',
  inverterIcon: '#848A18',
  solarIcon: '#FFA000',
};

export const DEMO_SNAPSHOT = {
  pvWatts: 1850,
  inverterWatts: 78,
  homeWatts: 620,
  gridSignedWatts: -840, // exporting to show solar->grid purple dot too
  batterySignedWatts: 312, // charging to show solar->battery magenta dot too
  batterySocPercent: 68,
} as const;
