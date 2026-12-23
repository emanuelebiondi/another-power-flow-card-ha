import { svg, type TemplateResult } from 'lit';
import type { FlowPalette } from './types';

/**
 * Renders the 5 outer ESP32 icons in exact page_solar.yaml coordinates:
 * - Sun: x=228, y=2, 24x24 geometric circle + 8 rays
 * - Grid pylon: x=59, y=238, 22x22 4-line transmission tower
 * - Inverter: x=377, y=4, FontAwesome \uF021 (sync/conversion arrows)
 * - Home: x=377, y=230, FontAwesome \uF015 (house)
 * - Battery: x=164, y=300, FontAwesome \uF240 (horizontal full battery)
 */
export function renderOuterIcons(palette: FlowPalette): TemplateResult {
  return svg`
    <g class="flow-outer-icons" pointer-events="none">
      <!-- Solar minimal sun icon (page_solar.yaml x:228 y:2 w:24 h:24) -->
      <g>
        <circle cx="240" cy="14" r="5" fill=${palette.solarIcon} />
        <line x1="240" y1="4" x2="240" y2="7" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="240" y1="21" x2="240" y2="24" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="230" y1="14" x2="233" y2="14" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="247" y1="14" x2="250" y2="14" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="232" y1="6" x2="234" y2="8" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="246" y1="8" x2="248" y2="6" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="232" y1="22" x2="234" y2="20" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="246" y1="20" x2="248" y2="22" stroke=${palette.solarIcon} stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Inverter conversion icon (page_solar.yaml x:377 y:4 \uF021 montserrat_18) -->
      <g transform="translate(377, 4) scale(0.75)">
        <path
          d="M 4.8 10.2 A 7.5 7.5 0 0 1 17.8 7.4"
          fill="none"
          stroke=${palette.inverterIcon}
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <polygon points="19.8,4.0 19.8,9.8 14.0,9.8" fill=${palette.inverterIcon} />
        <path
          d="M 19.2 13.8 A 7.5 7.5 0 0 1 6.2 16.6"
          fill="none"
          stroke=${palette.inverterIcon}
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <polygon points="4.2,20.0 4.2,14.2 10.0,14.2" fill=${palette.inverterIcon} />
      </g>

      <!-- Grid minimal pylon icon (page_solar.yaml x:59 y:238 w:22 h:22) -->
      <g>
        <line x1="70" y1="239" x2="64" y2="258" stroke=${palette.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="70" y1="239" x2="76" y2="258" stroke=${palette.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="62" y1="245" x2="78" y2="245" stroke=${palette.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="64" y1="251" x2="76" y2="251" stroke=${palette.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Home icon (page_solar.yaml x:377 y:230 \uF015 montserrat_20) -->
      <g transform="translate(377, 230) scale(0.833333)">
        <path
          fill=${palette.homeIcon}
          fill-rule="evenodd"
          d="M 12 2.2 L 1.6 11.2 L 4.3 11.2 L 4.3 21.0 L 19.7 21.0 L 19.7 11.2 L 22.4 11.2 L 18.2 7.55 L 18.2 3.8 L 15.6 3.8 L 15.6 5.3 Z M 9.7 21.0 L 9.7 14.3 L 14.3 14.3 L 14.3 21.0 Z"
        />
      </g>

      <!-- Battery icon (page_solar.yaml x:164 y:300 \uF240 montserrat_20) -->
      <g transform="translate(164, 300)">
        <rect
          x="1"
          y="3"
          width="20"
          height="14"
          rx="2.5"
          fill="none"
          stroke=${palette.batteryTextAndIcon}
          stroke-width="2"
        />
        <rect x="21.5" y="7" width="2.5" height="6" rx="1" fill=${palette.batteryTextAndIcon} />
        <rect x="4" y="6" width="14" height="8" rx="1.5" fill=${palette.batteryTextAndIcon} />
      </g>
    </g>
  `;
}
