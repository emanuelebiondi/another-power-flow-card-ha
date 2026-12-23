import { svg, type TemplateResult } from 'lit';

export type MdiIconKey =
  | 'pv'
  | 'losses'
  | 'grid'
  | 'home'
  | 'battery'
  | 'arrow_right'
  | 'arrow_left';

// Exact Material Design Icons 24x24 paths matching fonts.yml glyphs
const MDI_PATHS: Record<MdiIconKey, string> = {
  // mdi:solar-power (\U000F0A72)
  pv: 'M4,2H6V5H4V2M1,7H3V9H1V7M9,7H7V9H9V7M4.5,6A2.5,2.5 0 0,0 2,8.5A2.5,2.5 0 0,0 4.5,11A2.5,2.5 0 0,0 7,8.5A2.5,2.5 0 0,0 4.5,6M1.5,13L3,11.5L1.6,10.1L0.2,11.6L1.5,13M7.4,13L8.8,11.6L7.4,10.2L6,11.6L7.4,13M10.7,4L9.3,2.6L7.9,4L9.3,5.4L10.7,4M2,13.5H13.1L15,17H0.1L2,13.5M14.1,12H22L19.4,22H16.6L14.1,12M15.4,18H20.6L21.1,20H14.9L15.4,18M14.7,14H21.3L21.7,16H14.3L14.7,14Z',
  // mdi:sine-wave (\U000F095B)
  losses:
    'M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20,12.07 20,12H22C22,12.37 21.94,21 16.5,21Z',
  // mdi:transmission-tower (\U000F0D3E)
  grid: 'M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H9.38L8.08,15H4.1L2.82,17.55L4.61,18.44L5.34,17H7.55L6.25,22H8.31L8.55,21.11L12,18.21L15.45,21.1L15.69,22H17.75L16.45,17H18.67L19.4,18.45L21.18,17.56L19.9,15H15.92L14.62,10H17.38L18.11,11.45L19.89,10.56L18.62,8M10.17,10H13.83L14.23,11.5L12,13.57L9.77,11.5L10.17,10M9.33,13.34L11.2,15H8.9L9.33,13.34M12.8,15L14.67,13.34L15.1,15H12.8M11,17L9,18.68L9.45,17H11M14.55,17L15,18.68L13,17H14.55Z',
  // mdi:home (\U000F02DC)
  home: 'M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z',
  // mdi:battery-high (\U000F12A3)
  battery:
    'M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4M15,16H9V19H15V16M15,7H9V10H15V7M15,11.5H9V14.5H15V11.5Z',
  // mdi:arrow-right (\U000F0054)
  arrow_right: 'M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z',
  // mdi:arrow-left (\U000F004D)
  arrow_left: 'M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z',
};

export function renderMdiIcon(
  icon: MdiIconKey,
  x: number,
  y: number,
  size: number,
  color: string,
): TemplateResult {
  const scale = size / 24;
  return svg`
    <g transform=${`translate(${x}, ${y}) scale(${scale.toFixed(4)})`} pointer-events="none">
      <path d=${MDI_PATHS[icon]} fill=${color} />
    </g>
  `;
}
