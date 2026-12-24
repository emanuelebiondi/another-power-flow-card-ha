import type {
  BatteryWidth,
  CardBoxGeometry,
  CoreFlowSegmentKey,
  FlowPalette,
  FlowSegmentGeometry,
} from './types';

export const CARD_TAG = 'another-power-flow-card-ha';
export const EDITOR_TAG = 'another-power-flow-card-ha-editor';
export const CARD_VERSION = '2.2.0';

export const SVG_WIDTH = 480;
export const SVG_HEIGHT_BASE = 422;
export const SVG_HEIGHT_EXTENDED = 566;

export const DEFAULT_MIN_FLOW_WATTS = 20;
export const DEFAULT_GRID_IMPORT_THRESHOLD_WATTS = 100;
export const INVERTER_DEADBAND_WATTS = 5;
export const DEFAULT_CARD_RADIUS = 20;
export const DEFAULT_OUTER_RADIUS = 20;
export const DEFAULT_BATTERY_WIDTH: BatteryWidth = 168;
export const BATTERY_LOW_SOC_THRESHOLD = 20;

// animations.yml runs at 60ms interval with step clamped [1..6] px per tick
export const ESP32_TICK_SECONDS = 0.06;
export const MIN_PX_PER_TICK = 1;
export const MAX_PX_PER_TICK = 6;

export const HOME_MIX_TRACK_WIDTH = 106;

export const MAX_INDIVIDUAL_LOADS = 2;

export const DEFAULT_EXTRA_LOADS = [
  {
    name_it: 'AUTO EV',
    name_en: 'EV CHARGER',
    icon: 'mdi:car-electric',
    color: '#EC4899',
    demoWatts: 1840,
  },
  {
    name_it: 'POMPA CAL.',
    name_en: 'HEAT PUMP',
    icon: 'mdi:heat-pump',
    color: '#F97316',
    demoWatts: 620,
  },
] as const;

export const CARD_BOXES: Record<'pv' | 'losses' | 'grid' | 'home' | 'battery', CardBoxGeometry> = {
  pv: { x: 171, y: 14, width: 138, height: 106, radius: 20 },
  losses: { x: 328, y: 14, width: 138, height: 106, radius: 20 },
  grid: { x: 14, y: 158, width: 138, height: 106, radius: 20 },
  home: { x: 328, y: 158, width: 138, height: 106, radius: 20 },
  battery: { x: 156, y: 302, width: 168, height: 106, radius: 22 },
};

export const BATTERY_BOX_BY_WIDTH: Record<BatteryWidth, CardBoxGeometry> = {
  168: { x: 156, y: 302, width: 168, height: 106, radius: 22 },
  272: { x: 104, y: 302, width: 272, height: 106, radius: 22 },
  354: { x: 14, y: 302, width: 354, height: 106, radius: 22 },
  452: { x: 14, y: 302, width: 452, height: 106, radius: 22 },
};

export const CORE_SEGMENT_GEOMETRIES: readonly Omit<
  FlowSegmentGeometry,
  'trackColor' | 'pillColor'
>[] = [
  {
    key: 'pv_home',
    points: [
      { x: 260, y: 120 },
      { x: 260, y: 189 },
      { x: 328, y: 189 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.65,
    rounded: true,
  },
  {
    key: 'pv_grid',
    points: [
      { x: 220, y: 120 },
      { x: 220, y: 189 },
      { x: 152, y: 189 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.72,
    rounded: true,
  },
  {
    key: 'pv_batt',
    points: [
      { x: 240, y: 120 },
      { x: 240, y: 302 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.5,
    rounded: false,
  },
  {
    key: 'grid_home',
    points: [
      { x: 152, y: 211 },
      { x: 328, y: 211 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.3,
    rounded: false,
  },
  {
    key: 'grid_batt',
    points: [
      { x: 152, y: 233 },
      { x: 220, y: 233 },
      { x: 220, y: 302 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.35,
    rounded: true,
  },
  {
    key: 'batt_home',
    points: [
      { x: 260, y: 302 },
      { x: 260, y: 233 },
      { x: 328, y: 233 },
    ],
    pillLong: 18,
    pillShort: 6,
    scale: 700,
    initialPhase: 0.7,
    rounded: true,
  },
  {
    key: 'home_losses',
    points: [
      { x: 397, y: 158 },
      { x: 397, y: 120 },
    ],
    pillLong: 16,
    pillShort: 6,
    scale: 180,
    initialPhase: 0.5,
    rounded: false,
  },
];

export const CORE_SEGMENT_MAP: Record<
  CoreFlowSegmentKey,
  Omit<FlowSegmentGeometry, 'trackColor' | 'pillColor'>
> = CORE_SEGMENT_GEOMETRIES.reduce(
  (acc, seg) => {
    acc[seg.key as CoreFlowSegmentKey] = seg;
    return acc;
  },
  {} as Record<CoreFlowSegmentKey, Omit<FlowSegmentGeometry, 'trackColor' | 'pillColor'>>,
);

export const DARK_PALETTE: FlowPalette = {
  isLight: false,
  pageBg: '#1C1C1C',
  cardBg: '#242424',
  cardBorder: '#363636',
  textPrimary: '#E1E1E1',
  textMuted: '#9B9B9B',
  trackIdle: '#2F2F2F',
  barTrack: '#2F2F2F',
  wellBg: '#0C1117',
  pv: '#F59E0B',
  pvTrack: '#5B3D0E',
  losses: '#A3E635',
  lossesTrack: '#3A4F14',
  home: '#10B981',
  gridIn: '#38BDF8',
  gridInTrack: '#103F5C',
  pillInBg: '#0E2E42',
  gridOut: '#A855F7',
  gridOutTrack: '#432066',
  pillOutBg: '#321B4B',
  gridBattPill: '#E1E1E1',
  gridBattTrack: '#454545',
  battChg: '#10B981',
  battChgText: '#34D399',
  battChgPower: '#34D399',
  battChgTrack: '#0E4B38',
  pillChgBg: '#0F3325',
  battDis: '#22D3EE',
  battDisTrack: '#0E4A5A',
  pillDisBg: '#103538',
  battLow: '#F59E0B',
  battLowText: '#FFB300',
  battLowTrack: '#5B3D0E',
  pillLowBg: '#2D2314',
  battIdleBar: '#38BDF8',
  pillIdleBg: '#2E2E2E',
};

export const LIGHT_PALETTE: FlowPalette = {
  isLight: true,
  pageBg: '#FFFFFF',
  cardBg: '#F8FAFC',
  cardBorder: '#CBD5E1',
  textPrimary: '#0F172A',
  textMuted: '#64748B',
  trackIdle: '#E2E8F0',
  barTrack: '#E2E8F0',
  wellBg: '#E2E8F0',
  pv: '#D97706',
  pvTrack: '#FCD34D',
  losses: '#65A30D',
  lossesTrack: '#BEF264',
  home: '#059669',
  gridIn: '#0284C7',
  gridInTrack: '#7DD3FC',
  pillInBg: '#E0F2FE',
  gridOut: '#7C3AED',
  gridOutTrack: '#C4B5FD',
  pillOutBg: '#EDE9FE',
  gridBattPill: '#475569',
  gridBattTrack: '#94A3B8',
  battChg: '#059669',
  battChgText: '#15803D',
  battChgPower: '#059669',
  battChgTrack: '#6EE7B7',
  pillChgBg: '#DCFCE7',
  battDis: '#0891B2',
  battDisTrack: '#67E8F9',
  pillDisBg: '#CFFAFE',
  battLow: '#D97706',
  battLowText: '#B45309',
  battLowTrack: '#FDE68A',
  pillLowBg: '#FEF3C7',
  battIdleBar: '#0284C7',
  pillIdleBg: '#E2E8F0',
};

export const DEMO_SNAPSHOT = {
  pvWatts: 3420,
  lossesWatts: 55,
  homeWatts: 780,
  gridSignedWatts: -1340,
  batterySignedWatts: 1245,
  batterySocPercent: 82,
} as const;
