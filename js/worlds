    // =========================================================================
    // 4. 10 HORIZON WORLDS, ARCHITECTURE & ARTICULATED CREATURES
    // =========================================================================
    const HORIZON_WORLDS = [
      {
        id: 'mount_olympus',
        name: 'Mount Olympus',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #101A36 0%, #263E6E 30%, #7C92B8 52%, #F0D28C 72%, #5A4A3A 88%, #1D1712 100%)',
        skyTop: '#325288', skyMid: '#F3D692', skyBot: '#FFF7DE',
        scene: `
          <defs>
            <linearGradient id="olympSplitSky" x1="0" y1="0" x2="1" y2="0.45">
              <stop offset="0%" stop-color="#141C3A"/>
              <stop offset="38%" stop-color="#2D3E6B"/>
              <stop offset="62%" stop-color="#D9A85B"/>
              <stop offset="100%" stop-color="#FFE699"/>
            </linearGradient>
            <linearGradient id="olympMarble" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#FFFDF7"/>
              <stop offset="55%" stop-color="#EFE7D5"/>
              <stop offset="100%" stop-color="#C8BCA4"/>
            </linearGradient>
            <linearGradient id="olympGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="55%" stop-color="#D9A74A"/>
              <stop offset="100%" stop-color="#8C6232"/>
            </linearGradient>
            <linearGradient id="olympWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="50%" stop-color="#0284C7"/>
              <stop offset="100%" stop-color="#0C4A6E"/>
            </linearGradient>
            <linearGradient id="olympSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#7DD3FC"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
          </defs>

          <!-- Dramatic split sky: Angry storm on left, radiant golden sunshine on right -->
          <rect x="430" y="68" width="340" height="232" fill="url(#olympSplitSky)"/>

          <!-- Radiant sun & diagonal golden sunbeams on the right -->
          <circle cx="718" cy="108" r="64" fill="#FEF08A" opacity="0.22"/>
          <circle cx="718" cy="108" r="36" fill="#FFFBEB" opacity="0.58"/>
          <circle cx="718" cy="108" r="19" fill="#FFFFFF" opacity="0.9"/>
          <g fill="#FEF3C7" opacity="0.22">
            <polygon points="718,108 618,248 648,248"/>
            <polygon points="718,108 672,248 706,248"/>
            <polygon points="718,108 564,218 584,234"/>
          </g>

          <!-- Angry brooding storm clouds on the left -->
          <g>
            <path d="M430,72 L584,72 Q594,92 574,104 Q556,118 526,112 Q498,124 468,116 Q442,126 430,114 Z" fill="#1E293B"/>
            <path d="M430,96 Q456,82 486,92 Q514,76 546,94 Q572,88 586,106 Q574,126 544,124 Q514,134 484,126 Q452,136 430,122 Z" fill="#334155" stroke="#0F172A" stroke-width="1.6"/>
            <path d="M442,102 Q470,90 502,98 Q530,88 558,104" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
            <!-- Purple-blue electric storm underglow -->
            <ellipse cx="496" cy="126" rx="54" ry="16" fill="#60A5FA" opacity="0.24"/>
          </g>

          <!-- Beaming thunderbolts striking down from the storm clouds -->
          <g stroke-linecap="round" stroke-linejoin="round" fill="none">
            <!-- Main bolt left -->
            <polyline points="468,118 454,146 472,150 450,186 464,190 444,226" stroke="#93C5FD" stroke-width="6.5" opacity="0.45"/>
            <polyline points="468,118 454,146 472,150 450,186 464,190 444,226" stroke="#FEF08A" stroke-width="2.8"/>
            <!-- Secondary bolt beaming toward Zeus -->
            <polyline points="528,116 516,138 530,141 514,166" stroke="#FDE047" stroke-width="5" opacity="0.4"/>
            <polyline points="528,116 516,138 530,141 514,166" stroke="#FFFFFF" stroke-width="2"/>
            <!-- Distant jagged fork -->
            <polyline points="562,110 554,128 564,132 552,150" stroke="#93C5FD" stroke-width="2" opacity="0.75"/>
          </g>

          <!-- Distant sunlit & storm-lit Olympus peaks -->
          <polygon points="430,270 486,158 544,218 600,104 656,214 714,152 770,240 770,270" fill="#8BA4C7" opacity="0.9"/>
          <polygon points="600,104 656,214 600,214" fill="#FDE68A" opacity="0.32"/>
          <polygon points="600,104 544,218 600,218" fill="#334155" opacity="0.42"/>
          <polygon points="600,104 630,162 608,152 600,164 590,152 570,166" fill="#FFFFFF"/>

          <!-- Billowing clouds along the mountain ridge -->
          <path d="M430,188 Q466,164 508,178 Q552,156 600,174 Q648,154 694,176 Q734,162 770,180 L770,260 L430,260 Z" fill="#F8FAFC" opacity="0.78"/>

          <!-- Crashing Poseidon ocean waves rolling in from the right side -->
          <g id="olympus-side-waves">
            <path d="M640,252 Q674,216 706,228 Q722,196 756,204 Q766,192 770,190 L770,262 L636,262 Z" fill="url(#olympWave)" stroke="#0369A1" stroke-width="1.5"/>
            <!-- Curled crest & white sea foam -->
            <path d="M666,232 Q686,210 704,224 Q716,196 746,202 Q758,206 750,216 Q736,210 724,220" fill="none" stroke="#E0F2FE" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M642,248 Q668,236 694,244 Q724,228 766,238" fill="none" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
            <!-- Flying sea spray droplets -->
            <circle cx="696" cy="206" r="2.2" fill="#FFFFFF" opacity="0.9"/>
            <circle cx="712" cy="190" r="1.8" fill="#E0F2FE" opacity="0.85"/>
            <circle cx="680" cy="214" r="1.5" fill="#FFFFFF" opacity="0.8"/>
            <circle cx="736" cy="186" r="2.4" fill="#FFFFFF" opacity="0.9"/>
          </g>

          <!-- Temple stepped base & fluted columns -->
          <rect x="444" y="246" width="312" height="10" fill="url(#olympMarble)" stroke="#7A6A52" stroke-width="1.2"/>
          <rect x="456" y="236" width="288" height="10" fill="#F8F3E8" stroke="#7A6A52" stroke-width="1.2"/>
          <g fill="#E2D9C6" opacity="0.72">
            <rect x="502" y="192" width="8" height="44"/>
            <rect x="572" y="192" width="8" height="44"/>
            <rect x="620" y="192" width="8" height="44"/>
            <rect x="690" y="192" width="8" height="44"/>
          </g>
          <g>
            <rect x="462" y="190" width="16" height="46" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <line x1="467" y1="192" x2="467" y2="234" stroke="#B5A68E" stroke-width="1"/>
            <line x1="473" y1="192" x2="473" y2="234" stroke="#B5A68E" stroke-width="1"/>
            <rect x="459" y="186" width="22" height="5" rx="1.5" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="1"/>
            <rect x="722" y="190" width="16" height="46" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <line x1="727" y1="192" x2="727" y2="234" stroke="#B5A68E" stroke-width="1"/>
            <line x1="733" y1="192" x2="733" y2="234" stroke="#B5A68E" stroke-width="1"/>
            <rect x="719" y="186" width="22" height="5" rx="1.5" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="1"/>
          </g>
          <!-- Ornate triangular pediment -->
          <polygon points="444,188 600,142 756,188" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="468,183 600,149 732,183" fill="#4A3B2C" stroke="#8C6232" stroke-width="1"/>
          <circle cx="600" cy="170" r="8.5" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="1.2"/>

          <!-- STATUE 1: ZEUS (King of the Gods) -->
          <g id="statue-zeus" transform="translate(0, -6)">
            <ellipse cx="526" cy="244" rx="22" ry="4" fill="#3A2E20" opacity="0.35"/>
            <rect x="506" y="220" width="40" height="22" rx="2" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.5"/>
            <rect x="502" y="238" width="48" height="5" rx="1" fill="#D5C8B2" stroke="#6B5C45" stroke-width="1.2"/>
            <rect x="503" y="216" width="46" height="5" rx="1" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="1.2"/>
            <text x="526" y="234" text-anchor="middle" font-size="7" font-family="serif" font-weight="bold" fill="#8C6232" letter-spacing="1">ZEUS</text>
            <path d="M510,186 Q504,202 508,216 L542,216 Q544,202 538,186 Z" fill="#E6DEC9" stroke="#6B5C45" stroke-width="1.3"/>
            <path d="M513,184 Q526,180 539,184 L535,204 L517,204 Z" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <path d="M513,186 L534,204 L539,204 L519,183 Z" fill="#D9A74A" stroke="#6B4D23" stroke-width="0.9"/>
            <path d="M516,202 L536,202 L540,216 L512,216 Z" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.3"/>
            <path d="M521,203 L519,215 M527,203 L527,215 M533,203 L534,215" stroke="#9C8C72" stroke-width="1" stroke-linecap="round"/>
            <path d="M513,186 Q506,196 512,204" fill="none" stroke="#6B5C45" stroke-width="5.2" stroke-linecap="round"/>
            <path d="M513,186 Q506,196 512,204" fill="none" stroke="#F8F3E8" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M538,186 L548,176" fill="none" stroke="#6B5C45" stroke-width="5.4" stroke-linecap="round"/>
            <path d="M538,186 L548,176" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
            <polyline points="544,186 556,170 549,168 564,148" fill="none" stroke="#FEF08A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
            <polyline points="544,186 556,170 549,168 564,148" fill="none" stroke="#FACC15" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="526" cy="172" r="8.5" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <path d="M517,171 Q514,179 518,183 M535,171 Q538,179 534,183" fill="none" stroke="#CFC3AC" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M519,174 Q521,185 526,187 Q531,185 533,174 Q526,178 519,174 Z" fill="#EFE7D5" stroke="#6B5C45" stroke-width="1.2"/>
            <path d="M521,170 L524.5,171 M531,170 L527.5,171" stroke="#6B5C45" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M517,168 Q526,161 535,168" fill="none" stroke="#D9A74A" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M520,165 L521,161 M526,163 L526,159 M532,165 L531,161" stroke="#FDE68A" stroke-width="1.4" stroke-linecap="round"/>
          </g>

          <!-- STATUE 2: POSEIDON (Lord of the Sea) -->
          <g id="statue-poseidon" transform="translate(0, -6)">
            <ellipse cx="674" cy="244" rx="22" ry="4" fill="#3A2E20" opacity="0.35"/>
            <rect x="654" y="220" width="40" height="22" rx="2" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.5"/>
            <rect x="650" y="238" width="48" height="5" rx="1" fill="#D5C8B2" stroke="#6B5C45" stroke-width="1.2"/>
            <rect x="651" y="216" width="46" height="5" rx="1" fill="url(#olympSea)" stroke="#0369A1" stroke-width="1.2"/>
            <text x="674" y="234" text-anchor="middle" font-size="5.8" font-family="serif" font-weight="bold" fill="#0369A1" letter-spacing="0.4">POSEIDON</text>
            <path d="M658,186 Q652,202 654,216 L692,216 Q694,202 688,186 Z" fill="#0EA5E9" opacity="0.9" stroke="#0369A1" stroke-width="1.3"/>
            <path d="M661,184 Q674,180 687,184 L683,204 L665,204 Z" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <path d="M687,186 L666,204 L661,204 L681,183 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="0.9"/>
            <path d="M664,202 L684,202 L688,216 L660,216 Z" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.3"/>
            <path d="M669,203 L667,215 M675,203 L675,215 M681,203 L682,215" stroke="#9C8C72" stroke-width="1" stroke-linecap="round"/>
            <path d="M661,186 L651,192" fill="none" stroke="#6B5C45" stroke-width="5.2" stroke-linecap="round"/>
            <path d="M661,186 L651,192" fill="none" stroke="#FFFDF7" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M687,186 Q694,195 688,203" fill="none" stroke="#6B5C45" stroke-width="5.2" stroke-linecap="round"/>
            <path d="M687,186 Q694,195 688,203" fill="none" stroke="#F8F3E8" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="650" y1="168" x2="650" y2="240" stroke="#6B4D23" stroke-width="4.2" stroke-linecap="round"/>
            <line x1="650" y1="168" x2="650" y2="240" stroke="url(#olympGold)" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M641,170 Q650,178 659,170" fill="none" stroke="#FDE68A" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="641" y1="170" x2="641" y2="156" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="650" y1="173" x2="650" y2="150" stroke="#FEF08A" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="659" y1="170" x2="659" y2="156" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="674" cy="172" r="8.5" fill="url(#olympMarble)" stroke="#6B5C45" stroke-width="1.4"/>
            <path d="M665,171 Q662,179 666,183 M683,171 Q686,179 682,183" fill="none" stroke="#BAE6FD" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M667,174 Q669,185 674,187 Q679,185 681,174 Q674,178 667,174 Z" fill="#EFE7D5" stroke="#6B5C45" stroke-width="1.2"/>
            <path d="M669,170 L672.5,171 M679,170 L675.5,171" stroke="#0369A1" stroke-width="1.2" stroke-linecap="round"/>
            <polygon points="666,167 668,160 671,165 674,157 677,165 680,160 682,167" fill="url(#olympGold)" stroke="#6B4D23" stroke-width="1"/>
          </g>
        `
      },
      {
        id: 'arctic_tundra',
        name: 'Arctic Tundra',
        weatherId: 'blizzard',
        bg: 'linear-gradient(180deg, #061322 0%, #0E2B44 30%, #1F5B78 55%, #A7DBF0 74%, #356B85 88%, #0E2230 100%)',
        skyTop: '#0B2038', skyMid: '#3C8AA8', skyBot: '#E6F7FF',
        scene: `
          <defs>
            <linearGradient id="tundraSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#061629"/>
              <stop offset="48%" stop-color="#133F5E"/>
              <stop offset="82%" stop-color="#6CB8D6"/>
              <stop offset="100%" stop-color="#E6F7FF"/>
            </linearGradient>
            <linearGradient id="auroraGrad1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#34D399" stop-opacity="0"/>
              <stop offset="30%" stop-color="#2DD4BF" stop-opacity="0.72"/>
              <stop offset="68%" stop-color="#A855F7" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="auroraGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#A855F7" stop-opacity="0"/>
              <stop offset="40%" stop-color="#4ADE80" stop-opacity="0.65"/>
              <stop offset="78%" stop-color="#38BDF8" stop-opacity="0.55"/>
              <stop offset="100%" stop-color="#2DD4BF" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="tundraGlacier" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="50%" stop-color="#CFEAF7"/>
              <stop offset="100%" stop-color="#6FA7C4"/>
            </linearGradient>
          </defs>

          <!-- Deep arctic twilight sky & crisp stars -->
          <rect x="430" y="68" width="340" height="232" fill="url(#tundraSky)"/>
          <g fill="#E0F2FE" opacity="0.85">
            <circle cx="462" cy="84" r="1.4"/><circle cx="518" cy="78" r="1.8"/><circle cx="578" cy="88" r="1.2"/>
            <circle cx="648" cy="80" r="1.6"/><circle cx="712" cy="92" r="1.3"/><circle cx="746" cy="76" r="1.7"/>
          </g>

          <!-- Dancing Northern Lights (Aurora Borealis) -->
          <g class="biome-aurora">
            <path d="M432,126 Q492,82 558,108 Q624,134 692,90 Q736,74 770,98 L770,136 Q724,114 676,134 Q612,160 546,132 Q488,112 432,150 Z" fill="url(#auroraGrad1)"/>
            <path d="M440,104 Q516,68 594,96 Q664,122 764,78 L764,104 Q662,140 588,114 Q514,88 440,122 Z" fill="url(#auroraGrad2)" opacity="0.8"/>
          </g>

          <!-- Pale arctic crescent moon -->
          <circle cx="722" cy="112" r="16" fill="#F0F9FF" opacity="0.9"/>
          <circle cx="729" cy="108" r="14" fill="#103652"/>

          <!-- Layered jagged glacier peaks with shaded blue crevices -->
          <polygon points="430,272 486,160 538,224 600,124 662,216 716,154 770,236 770,272" fill="url(#tundraGlacier)"/>
          <!-- Shaded glacier facets -->
          <polygon points="600,124 662,216 600,224" fill="#6AA1BE" opacity="0.58"/>
          <polygon points="486,160 538,224 494,224" fill="#7AB0CC" opacity="0.52"/>
          <polygon points="716,154 770,236 716,236" fill="#6AA1BE" opacity="0.55"/>
          <!-- Crisp sunlit snowcaps -->
          <polygon points="600,124 624,168 606,160 598,172 588,162 576,174" fill="#FFFFFF"/>
          <polygon points="486,160 506,192 490,186 472,196" fill="#FFFFFF"/>
          <polygon points="716,154 736,188 718,182 700,192" fill="#FFFFFF"/>

          <!-- Distant snow-dusted pine ridge -->
          <g fill="#1E4A63" stroke="#0F2C3D" stroke-width="1">
            <polygon points="452,238 462,208 472,238"/><polygon points="468,240 479,202 490,240"/>
            <polygon points="486,242 495,214 504,242"/><polygon points="692,240 702,210 712,240"/>
            <polygon points="708,242 720,204 732,242"/><polygon points="728,242 738,214 748,242"/>
          </g>
          <g fill="#FFFFFF" opacity="0.9">
            <polygon points="462,208 467,220 457,220"/><polygon points="479,202 485,216 473,216"/>
            <polygon points="702,210 707,222 697,222"/><polygon points="720,204 726,218 714,218"/>
          </g>

          <!-- Half-frozen winding arctic river & rolling snowdrifts -->
          <path d="M430,242 Q508,228 584,242 Q668,256 770,238 L770,282 L430,282 Z" fill="#DFF4FD"/>
          <path d="M568,238 Q610,246 588,262 Q562,276 636,282 L678,282 Q616,272 628,258 Q640,244 594,238 Z" fill="#38BDF8" opacity="0.65"/>
          <path d="M582,246 Q604,252 592,262" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.8"/>

          <!-- Wind-blown horizontal snow gust streaks -->
          <g stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.45">
            <line x1="448" y1="186" x2="508" y2="180"/>
            <line x1="638" y1="196" x2="718" y2="190"/>
            <line x1="518" y1="226" x2="578" y2="222"/>
          </g>
        `
      },
      {
        id: 'ice_citadel',
        name: 'Ice Citadel',
        weatherId: 'snow',
        bg: 'linear-gradient(180deg, #061624 0%, #0E314A 36%, #24688A 58%, #8FD6F0 74%, #1F516B 88%, #091824 100%)',
        skyTop: '#0C2B42', skyMid: '#3C93B8', skyBot: '#E6F9FF',
        scene: `
          <defs>
            <linearGradient id="citadelSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#071B2E"/>
              <stop offset="52%" stop-color="#1A5478"/>
              <stop offset="100%" stop-color="#C8F0FF"/>
            </linearGradient>
            <linearGradient id="iceSpireLight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#E0F7FF"/>
              <stop offset="52%" stop-color="#7DD3FC"/>
              <stop offset="100%" stop-color="#1E6A8F"/>
            </linearGradient>
            <linearGradient id="iceSpireDark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#7DD3FC"/>
              <stop offset="100%" stop-color="#0C4A6E"/>
            </linearGradient>
          </defs>

          <!-- Glacial sky & giant pale-blue halo moon (ice sundog) -->
          <rect x="430" y="68" width="340" height="232" fill="url(#citadelSky)"/>
          <circle cx="600" cy="134" r="64" fill="none" stroke="#BAE6FD" stroke-width="2" opacity="0.4"/>
          <circle cx="600" cy="134" r="46" fill="#E0F7FF" opacity="0.2"/>
          <circle cx="600" cy="134" r="24" fill="#F0FDFF" opacity="0.88"/>
          <!-- Sundog horizontal light flares -->
          <ellipse cx="536" cy="134" rx="8" ry="3" fill="#E0F7FF" opacity="0.65"/>
          <ellipse cx="664" cy="134" rx="8" ry="3" fill="#E0F7FF" opacity="0.65"/>

          <!-- Sheer glacial mountain backdrop -->
          <polygon points="430,276 488,164 552,232 600,136 648,232 712,164 770,276" fill="#236485" opacity="0.85"/>

          <!-- TOWERING CRYSTAL-SPIRED ICE FORTRESS -->
          <g stroke="#0C4A6E" stroke-width="1.4" stroke-linejoin="round">
            <!-- Left & Right outer fortress towers -->
            <polygon points="468,266 476,174 492,138 508,174 516,266" fill="url(#iceSpireDark)"/>
            <polygon points="684,266 692,174 708,138 724,174 732,266" fill="url(#iceSpireDark)"/>
            <!-- Mid-tier crystalline battlements & bridge -->
            <rect x="514" y="204" width="172" height="62" fill="#1A5878"/>
            <polygon points="514,204 526,188 538,204 550,188 562,204 638,204 650,188 662,204 674,188 686,204" fill="#7DD3FC"/>
            <!-- Secondary flanking spires -->
            <polygon points="528,266 538,158 552,118 566,158 574,266" fill="url(#iceSpireLight)"/>
            <polygon points="626,266 634,158 648,118 662,158 672,266" fill="url(#iceSpireLight)"/>
            <!-- Grand Central Crystal Cathedral Spire -->
            <polygon points="564,266 574,144 600,82 626,144 636,266" fill="url(#iceSpireLight)"/>
            <!-- Sharp crystal facet ridge highlight -->
            <polygon points="600,82 600,266 564,266 574,144" fill="#FFFFFF" opacity="0.28"/>
            <!-- Glowing cyan frosted cathedral windows -->
            <path d="M590,196 Q600,174 610,196 L610,226 L590,226 Z" fill="#67E8F9" stroke="#CFFAFE" stroke-width="1.5"/>
            <path d="M593,152 Q600,138 607,152 L607,168 L593,168 Z" fill="#A5F3FC" stroke="#FFFFFF" stroke-width="1"/>
            <path d="M546,192 Q552,180 558,192 L558,212 L546,212 Z" fill="#67E8F9"/>
            <path d="M642,192 Q648,180 654,192 L654,212 L642,212 Z" fill="#67E8F9"/>
            <path d="M487,196 Q492,186 497,196 L497,214 L487,214 Z" fill="#67E8F9"/>
            <path d="M703,196 Q708,186 713,196 L713,214 L703,214 Z" fill="#67E8F9"/>
            <!-- Grand arched glowing citadel gate -->
            <path d="M582,266 L582,240 Q600,224 618,240 L618,266 Z" fill="#22D3EE" stroke="#E0F7FF" stroke-width="1.8"/>
          </g>

          <!-- Sparkling diamond-dust glints off the ice spires -->
          <g fill="#FFFFFF">
            <path class="biome-ice-glint" style="animation-delay:0s;" d="M600,76 L602,82 L608,84 L602,86 L600,92 L598,86 L592,84 L598,82 Z"/>
            <path class="biome-ice-glint" style="animation-delay:0.8s;" d="M552,112 L554,117 L559,119 L554,121 L552,126 L550,121 L545,119 L550,117 Z"/>
            <path class="biome-ice-glint" style="animation-delay:1.5s;" d="M648,112 L650,117 L655,119 L650,121 L648,126 L646,121 L641,119 L646,117 Z"/>
          </g>
        `
      },
      {
        id: 'jungle_temple',
        name: 'Emerald Sanctum',
        weatherId: 'rain',
        bg: 'linear-gradient(180deg, #091711 0%, #153024 32%, #345940 53%, #B88B44 69%, #332215 84%, #120C08 100%)',
        skyTop: '#2E5C48', skyMid: '#DFAF5C', skyBot: '#FFF3C4',
        scene: `
          <defs>
            <linearGradient id="jungleSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#224D3C"/>
              <stop offset="48%" stop-color="#C9984A"/>
              <stop offset="100%" stop-color="#FFF2C2"/>
            </linearGradient>
            <linearGradient id="templeStone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#4A5D4B"/>
              <stop offset="55%" stop-color="#2F4232"/>
              <stop offset="100%" stop-color="#1B2A1E"/>
            </linearGradient>
            <linearGradient id="jungleFall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#A7F3D0"/>
              <stop offset="50%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#E0F7FF"/>
            </linearGradient>
          </defs>

          <!-- Golden-hour jungle sky & warm sunbeams -->
          <rect x="430" y="68" width="340" height="232" fill="url(#jungleSky)"/>
          <circle cx="600" cy="126" r="56" fill="#FEF08A" opacity="0.34"/>
          <circle cx="600" cy="126" r="28" fill="#FFFBEB" opacity="0.65"/>
          <g fill="#FEF3C7" opacity="0.18">
            <polygon points="600,126 478,264 516,264"/>
            <polygon points="600,126 576,264 624,264"/>
            <polygon points="600,126 684,264 722,264"/>
          </g>

          <!-- Distant misty volcanic jungle ridges -->
          <path d="M430,218 Q494,164 558,194 Q616,154 684,188 Q730,166 770,192 L770,276 L430,276 Z" fill="#2A4A3A" opacity="0.72"/>

          <!-- STEPPED MAYAN / AZTEC EMERALD PYRAMID -->
          <g stroke="#142418" stroke-width="1.4" stroke-linejoin="round">
            <rect x="488" y="226" width="224" height="36" fill="url(#templeStone)"/>
            <rect x="512" y="200" width="176" height="26" fill="url(#templeStone)"/>
            <rect x="536" y="176" width="128" height="24" fill="url(#templeStone)"/>
            <rect x="558" y="154" width="84" height="22" fill="url(#templeStone)"/>
            <!-- Summit shrine & glowing emerald altar -->
            <rect x="574" y="132" width="52" height="22" fill="#283C2C"/>
            <polygon points="568,132 600,116 632,132" fill="#D9A74A" stroke="#6B4D23" stroke-width="1.4"/>
            <rect x="590" y="138" width="20" height="16" rx="2" fill="#10B981" opacity="0.88"/>
            <circle cx="600" cy="146" r="5" fill="#A7F3D0"/>
            <!-- Central stone staircase -->
            <polygon points="582,262 590,154 610,154 618,262" fill="#526352"/>
            <g stroke="#243326" stroke-width="1.2">
              <line x1="589" y1="168" x2="611" y2="168"/><line x1="588" y1="184" x2="612" y2="184"/>
              <line x1="586" y1="202" x2="614" y2="202"/><line x1="584" y1="222" x2="616" y2="222"/>
              <line x1="583" y1="242" x2="617" y2="242"/>
            </g>
          </g>

          <!-- TWIN CASCADING TURQUOISE WATERFALLS POURING DOWN TERRACES -->
          <g>
            <rect x="542" y="178" width="14" height="84" rx="3" fill="url(#jungleFall)" opacity="0.88"/>
            <rect x="644" y="178" width="14" height="84" rx="3" fill="url(#jungleFall)" opacity="0.88"/>
            <line class="biome-waterfall" x1="549" y1="178" x2="549" y2="262" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 8"/>
            <line class="biome-waterfall" x1="651" y1="178" x2="651" y2="262" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 8"/>
            <!-- Shimmering waterfall splash mist at base -->
            <ellipse cx="549" cy="258" rx="20" ry="7" fill="#E0F7FF" opacity="0.72"/>
            <ellipse cx="651" cy="258" rx="20" ry="7" fill="#E0F7FF" opacity="0.72"/>
          </g>

          <!-- Lush layered jungle canopy silhouettes framing the sides -->
          <g fill="#163022" stroke="#0C1F15" stroke-width="1.2">
            <path d="M430,276 L430,170 Q456,162 474,186 Q492,178 504,204 Q520,214 516,276 Z"/>
            <path d="M770,276 L770,170 Q744,162 726,186 Q708,178 696,204 Q680,214 684,276 Z"/>
          </g>
          <!-- Hanging moss & emerald canopy leaves at top -->
          <path d="M430,68 L770,68 L770,92 Q732,108 696,86 Q652,102 608,82 Q556,104 510,84 Q468,106 430,88 Z" fill="#132B1E" opacity="0.92"/>
        `
      },
      {
        id: 'evil_castle',
        name: 'Crimson Keep',
        weatherId: 'ash',
        bg: 'linear-gradient(180deg, #0B040B 0%, #240B1A 34%, #5C1726 56%, #B03528 73%, #220B10 89%, #090406 100%)',
        skyTop: '#240919', skyMid: '#9E2626', skyBot: '#FF8A4C',
        scene: `
          <defs>
            <linearGradient id="keepSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#190714"/>
              <stop offset="46%" stop-color="#7A1A26"/>
              <stop offset="80%" stop-color="#D94E2A"/>
              <stop offset="100%" stop-color="#FFB169"/>
            </linearGradient>
            <linearGradient id="keepStone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2E1522"/>
              <stop offset="55%" stop-color="#1E0C16"/>
              <stop offset="100%" stop-color="#11060C"/>
            </linearGradient>
          </defs>

          <!-- Fiery crimson-ember sunset sky & brooding storm clouds -->
          <rect x="430" y="68" width="340" height="232" fill="url(#keepSky)"/>
          <circle cx="678" cy="124" r="46" fill="#FF9A5C" opacity="0.22"/>
          <circle cx="678" cy="124" r="26" fill="#FFE6C7" opacity="0.48"/>
          <path d="M430,118 Q478,96 534,114 Q594,94 654,112 Q718,92 770,114 L770,138 Q710,122 648,134 Q578,120 510,136 Q466,124 430,136 Z" fill="#3B1020" opacity="0.72"/>

          <!-- Distant jagged volcanic crags behind the fortress -->
          <polygon points="430,270 478,186 522,230 572,172 628,224 684,168 738,226 770,190 770,270" fill="#2A0C18" opacity="0.75"/>

          <!-- TOWERING GOTHIC CRIMSON KEEP CITADEL -->
          <g stroke="#0A0307" stroke-width="1.4" stroke-linejoin="round">
            <!-- Outer curtain walls & battlements -->
            <path d="M446,272 L446,164 L462,164 L462,152 L476,152 L476,164 L524,164 L524,186 L676,186 L676,160 L724,160 L724,148 L738,148 L738,160 L754,160 L754,272 Z" fill="url(#keepStone)"/>
            <!-- Left Gothic spire tower -->
            <rect x="466" y="130" width="38" height="142" fill="url(#keepStone)"/>
            <polygon points="460,130 485,84 510,130" fill="#180812"/>
            <!-- Center-left belfry spire -->
            <rect x="548" y="114" width="44" height="158" fill="url(#keepStone)"/>
            <polygon points="540,114 570,68 600,114" fill="#180812"/>
            <!-- Main Dark-Lord Grand Keep Spire (tallest right-center) -->
            <rect x="632" y="102" width="54" height="170" fill="url(#keepStone)"/>
            <polygon points="624,102 659,68 694,102" fill="#14060F"/>
            <!-- Flying buttresses connecting the keep towers -->
            <path d="M504,174 Q526,156 548,168 L548,180 Q526,170 504,186 Z" fill="#26101B"/>
            <path d="M592,166 Q612,148 632,160 L632,172 Q612,162 592,178 Z" fill="#26101B"/>
            <!-- Glowing crimson/amber Gothic stained-glass lancet windows -->
            <path d="M562,148 Q570,130 578,148 L578,174 L562,174 Z" fill="#FF6B35" stroke="#FDE047" stroke-width="1"/>
            <path d="M648,136 Q659,114 670,136 L670,168 L648,168 Z" fill="#FF4500" stroke="#FDE047" stroke-width="1.2"/>
            <line x1="659" y1="122" x2="659" y2="168" stroke="#180812" stroke-width="1.4"/>
            <line x1="648" y1="148" x2="670" y2="148" stroke="#180812" stroke-width="1.4"/>
            <path d="M479,158 Q485,146 491,158 L491,176 L479,176 Z" fill="#FF6B35"/>
            <path d="M726,184 Q732,172 738,184 L738,202 L726,202 Z" fill="#FF6B35"/>
            <!-- Grand arched portcullis gate glowing with furnace light -->
            <path d="M582,272 L582,222 Q600,202 618,222 L618,272 Z" fill="#B91C1C" stroke="#450A0A" stroke-width="1.6"/>
            <path d="M591,214 L591,272 M600,210 L600,272 M609,214 L609,272 M582,236 L618,236 M582,254 L618,254" stroke="#14060F" stroke-width="1.6"/>
            <!-- Fluttering torn crimson war banners -->
            <path d="M485,84 L506,90 L498,96 L508,101 L485,99 Z" fill="#DC2626"/>
            <path d="M570,68 L592,75 L584,81 L594,86 L570,84 Z" fill="#DC2626"/>
            <path d="M659,68 L684,74 L675,81 L686,86 L659,84 Z" fill="#EF4444"/>
          </g>

          <!-- Floating ember sparks rising over the keep -->
          <g fill="#FDE047" opacity="0.82">
            <circle cx="496" cy="142" r="1.8"/><circle cx="534" cy="118" r="1.4"/><circle cx="614" cy="126" r="2"/>
            <circle cx="708" cy="148" r="1.6"/><circle cx="628" cy="176" r="1.5"/>
          </g>
        `
      },
      {
        id: 'star_sky',
        name: 'Astral Vault',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #030612 0%, #0C1536 36%, #243166 60%, #64589E 78%, #1A1530 92%, #070510 100%)',
        skyTop: '#080D26', skyMid: '#374285', skyBot: '#B8CEFF',
        scene: `
          <defs>
            <linearGradient id="astralSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#05081C"/>
              <stop offset="48%" stop-color="#1A245C"/>
              <stop offset="82%" stop-color="#534A8F"/>
              <stop offset="100%" stop-color="#A8C4FF"/>
            </linearGradient>
            <radialGradient id="nebulaA" cx="32%" cy="38%" r="48%">
              <stop offset="0%" stop-color="#A855F7" stop-opacity="0.52"/>
              <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#05081C" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="nebulaB" cx="72%" cy="46%" r="44%">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.45"/>
              <stop offset="60%" stop-color="#818CF8" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="#05081C" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="planetGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#E0F2FE"/>
              <stop offset="50%" stop-color="#818CF8"/>
              <stop offset="100%" stop-color="#1E1B4B"/>
            </linearGradient>
          </defs>

          <!-- Deep-space cosmic nebula sky -->
          <rect x="430" y="68" width="340" height="232" fill="url(#astralSky)"/>
          <rect x="430" y="68" width="340" height="232" fill="url(#nebulaA)"/>
          <rect x="430" y="68" width="340" height="232" fill="url(#nebulaB)"/>

          <!-- Constellations with faint golden starlight connecting lines -->
          <g stroke="#FDE68A" stroke-width="0.9" opacity="0.45">
            <polyline points="456,102 486,88 518,106 502,128 468,124" fill="none"/>
            <polyline points="676,92 708,82 738,104 722,126" fill="none"/>
          </g>
          <g fill="#FFFFFF">
            <circle cx="456" cy="102" r="2"/><circle cx="486" cy="88" r="2.4"/><circle cx="518" cy="106" r="1.8"/>
            <circle cx="502" cy="128" r="1.6"/><circle cx="468" cy="124" r="1.5"/>
            <circle cx="676" cy="92" r="2.2"/><circle cx="708" cy="82" r="2.5"/><circle cx="738" cy="104" r="1.8"/>
            <circle cx="722" cy="126" r="1.6"/><circle cx="564" cy="86" r="1.4"/><circle cx="634" cy="96" r="1.6"/>
            <circle cx="752" cy="84" r="1.3"/><circle cx="444" cy="82" r="1.4"/>
          </g>

          <!-- Ringed celestial planet (upper right-center) -->
          <g transform="translate(696, 134) rotate(-18)">
            <ellipse cx="0" cy="0" rx="34" ry="8" fill="none" stroke="#C4B5FD" stroke-width="3.2" opacity="0.72"/>
            <circle cx="0" cy="0" r="15" fill="url(#planetGrad)" stroke="#312E81" stroke-width="1.2"/>
            <path d="M-34,0 A34,8 0 0,0 34,0" fill="none" stroke="#E0E7FF" stroke-width="2.5" opacity="0.88"/>
          </g>

          <!-- GIANT FLOATING GOLDEN CELESTIAL ASTROLABE / ARMILLARY SPHERE -->
          <g transform="translate(600, 152)">
            <circle cx="0" cy="0" r="46" fill="#6366F1" opacity="0.18"/>
            <ellipse cx="0" cy="0" rx="54" ry="15" fill="none" stroke="#FDE68A" stroke-width="2.2" opacity="0.85"/>
            <ellipse cx="0" cy="0" rx="54" ry="15" transform="rotate(34)" fill="none" stroke="#93C5FD" stroke-width="1.8" opacity="0.78"/>
            <ellipse cx="0" cy="0" rx="54" ry="15" transform="rotate(-34)" fill="none" stroke="#FDE68A" stroke-width="1.8" opacity="0.78"/>
            <circle cx="0" cy="0" r="32" fill="none" stroke="#E8C574" stroke-width="2.2"/>
            <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#D97706" stroke-width="1.5"/>
            <circle cx="0" cy="0" r="5" fill="#FFFFFF"/>
            <!-- Orbiting tiny star beads -->
            <circle cx="-54" cy="0" r="3" fill="#FFFFFF"/>
            <circle cx="54" cy="0" r="3" fill="#FDE047"/>
            <circle cx="0" cy="-32" r="2.6" fill="#93C5FD"/>
          </g>

          <!-- Crystalline star-peaks & observatory horizon silhouette -->
          <polygon points="430,274 484,182 544,234 600,178 656,232 716,176 770,240 770,274" fill="#182352" stroke="#4F6DC4" stroke-width="1.2"/>
          <polygon points="484,182 508,224 484,214 464,226" fill="#60A5FA" opacity="0.35"/>
          <polygon points="716,176 738,218 716,208 696,220" fill="#A78BFA" opacity="0.35"/>
          <!-- Glowing crystal spires rising from the peaks -->
          <polygon points="526,262 536,208 546,262" fill="#818CF8" stroke="#E0E7FF" stroke-width="1.1"/>
          <polygon points="654,262 664,204 674,262" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1.1"/>
        `
      },
      {
        id: 'blood_moon',
        name: 'Sanguine Crypt',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #0D0409 0%, #2A0A14 38%, #631222 60%, #A62230 74%, #280910 90%, #0C0306 100%)',
        skyTop: '#290711', skyMid: '#8F1929', skyBot: '#FF706B',
        scene: `
          <defs>
            <linearGradient id="bloodSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1E050C"/>
              <stop offset="52%" stop-color="#7A1322"/>
              <stop offset="100%" stop-color="#E64B52"/>
            </linearGradient>
            <radialGradient id="bloodMoonGrad" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stop-color="#FF6B6B"/>
              <stop offset="58%" stop-color="#C91D2E"/>
              <stop offset="100%" stop-color="#6B0A17"/>
            </radialGradient>
          </defs>

          <!-- Crimson nocturnal sky -->
          <rect x="430" y="68" width="340" height="232" fill="url(#bloodSky)"/>

          <!-- ENORMOUS CRATERED BLOOD MOON -->
          <circle cx="600" cy="144" r="68" fill="#EF4444" opacity="0.18"/>
          <circle cx="600" cy="144" r="54" fill="url(#bloodMoonGrad)" stroke="#FF8A8A" stroke-width="1.4" opacity="0.96"/>
          <!-- Realistic stylized moon craters & dark maria -->
          <g fill="#5C0A16" opacity="0.45">
            <circle cx="580" cy="128" r="11"/><circle cx="622" cy="134" r="14"/>
            <circle cx="596" cy="162" r="9"/><circle cx="614" cy="116" r="6"/>
            <circle cx="572" cy="152" r="5"/><circle cx="630" cy="156" r="7"/>
          </g>
          <!-- Wispy dark clouds drifting across the Blood Moon -->
          <path d="M440,148 Q500,136 558,148 Q614,158 676,144 Q726,134 766,146" fill="none" stroke="#2A0711" stroke-width="7" stroke-linecap="round" opacity="0.55"/>

          <!-- Dead gnarled oak trees reaching toward the Blood Moon -->
          <g stroke="#14040A" stroke-linecap="round" fill="none">
            <path d="M454,264 Q462,216 456,174 M458,208 Q476,192 486,172 M456,192 Q442,174 434,158 M460,180 Q474,160 478,142" stroke-width="5"/>
            <path d="M476,192 L492,184 M442,174 L434,168 M474,160 L488,150" stroke-width="2.2"/>
            <path d="M746,264 Q738,216 744,172 M742,204 Q722,188 712,168 M744,188 Q758,170 766,154 M740,178 Q726,158 722,140" stroke-width="5"/>
            <path d="M722,188 L706,180 M758,170 L766,164 M726,158 L712,148" stroke-width="2.2"/>
          </g>

          <!-- Ruined Gothic Mausoleum & Tilted Weathered Tombstones -->
          <g fill="#1A070E" stroke="#4C101E" stroke-width="1.3" stroke-linejoin="round">
            <!-- Central ruined crypt mausoleum -->
            <rect x="564" y="204" width="72" height="58"/>
            <polygon points="556,204 600,176 644,204"/>
            <path d="M588,262 L588,224 Q600,210 612,224 L612,262 Z" fill="#450A14"/>
            <line x1="600" y1="164" x2="600" y2="180" stroke="#881337" stroke-width="2.4"/>
            <line x1="593" y1="170" x2="607" y2="170" stroke="#881337" stroke-width="2.4"/>
            <!-- Tilted tombstones & stone crosses -->
            <path d="M482,264 L486,226 Q496,216 506,226 L502,264 Z"/>
            <path d="M522,264 L520,232 Q530,224 540,232 L542,264 Z"/>
            <path d="M660,264 L664,228 Q674,220 684,228 L680,264 Z"/>
            <path d="M698,264 L695,230 Q705,222 715,230 L718,264 Z"/>
            <path d="M530,212 L530,234 M523,220 L537,220" stroke="#4C101E" stroke-width="2.4"/>
            <path d="M674,210 L674,232 M667,218 L681,218" stroke="#4C101E" stroke-width="2.4"/>
          </g>

          <!-- Swirling crimson graveyard fog bank -->
          <path d="M430,256 Q486,238 544,252 Q602,266 660,248 Q718,236 770,254 L770,282 L430,282 Z" fill="#9F1239" opacity="0.34"/>
        `
      },
      {
        id: 'golden_fields',
        name: 'Amber Steppe',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #1E324A 0%, #5A6B78 28%, #C98B44 54%, #F0C265 72%, #7D531E 88%, #36200B 100%)',
        skyTop: '#4A6B82', skyMid: '#F2B863', skyBot: '#FFF5CC',
        scene: `
          <defs>
            <linearGradient id="steppeSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#365A75"/>
              <stop offset="45%" stop-color="#D98B48"/>
              <stop offset="82%" stop-color="#F7CA6D"/>
              <stop offset="100%" stop-color="#FFF5CC"/>
            </linearGradient>
            <linearGradient id="steppeHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#D4943A"/>
              <stop offset="100%" stop-color="#784714"/>
            </linearGradient>
          </defs>

          <!-- Warm golden-hour savannah sky & giant low sun -->
          <rect x="430" y="68" width="340" height="232" fill="url(#steppeSky)"/>
          <circle cx="600" cy="170" r="64" fill="#FEF08A" opacity="0.24"/>
          <circle cx="600" cy="170" r="38" fill="#FFFBEB" opacity="0.62"/>
          <circle cx="600" cy="170" r="22" fill="#FFFFFF" opacity="0.88"/>
          <!-- Warm painted sunset clouds -->
          <path d="M438,112 Q472,98 508,110 Q536,102 558,116 Q522,124 476,122 Z" fill="#FDE68A" opacity="0.48"/>
          <path d="M642,104 Q682,90 726,104 Q752,98 768,112 Q726,120 676,116 Z" fill="#FDE68A" opacity="0.45"/>

          <!-- Distant flat-topped savannah mesas & rolling golden hills -->
          <path d="M430,240 L468,204 L526,204 L554,238 L644,234 L676,198 L732,198 L770,236 L770,278 L430,278 Z" fill="#B5752D" opacity="0.72"/>
          <path d="M430,244 Q514,220 600,238 Q686,254 770,230 L770,282 L430,282 Z" fill="url(#steppeHill)"/>

          <!-- Ancient crumbling sandstone sun-obelisk & ruin arch -->
          <g fill="#7C4D1E" stroke="#3B2108" stroke-width="1.4" stroke-linejoin="round">
            <polygon points="484,254 491,182 499,170 507,182 514,254"/>
            <polygon points="499,170 507,182 499,184 491,182" fill="#FDE68A"/>
            <rect x="650" y="210" width="12" height="44"/>
            <rect x="690" y="214" width="12" height="40"/>
            <path d="M644,210 L706,210 L700,200 L650,200 Z" fill="#9A6024"/>
          </g>

          <!-- Iconic silhouetted flat-topped Acacia trees -->
          <g fill="#361E0A">
            <!-- Left Acacia -->
            <path d="M542,248 Q544,224 536,204 M542,226 Q554,214 560,204" stroke="#361E0A" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M512,204 Q536,190 574,198 Q582,206 566,208 Q538,210 512,204 Z"/>
            <path d="M524,196 Q544,186 566,194 Z" fill="#4A2B10"/>
            <!-- Right Acacia -->
            <path d="M726,246 Q724,222 732,200 M725,222 Q712,212 706,202" stroke="#361E0A" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M686,202 Q714,188 756,196 Q764,204 746,206 Q714,208 686,202 Z"/>
          </g>

          <!-- Golden waving grass silhouette along horizon -->
          <path d="M430,260 Q470,248 516,258 Q574,246 632,258 Q696,244 770,256 L770,282 L430,282 Z" fill="#925A1B" opacity="0.65"/>
        `
      },
      {
        id: 'lava_cavern',
        name: 'Magma Caldera',
        weatherId: 'ash',
        bg: 'linear-gradient(180deg, #120605 0%, #330E09 34%, #821E0C 56%, #E05812 74%, #521606 88%, #160603 100%)',
        skyTop: '#360A06', skyMid: '#B8320C', skyBot: '#FFD166',
        scene: `
          <defs>
            <linearGradient id="calderaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#210604"/>
              <stop offset="46%" stop-color="#8A1E0A"/>
              <stop offset="82%" stop-color="#E85D0C"/>
              <stop offset="100%" stop-color="#FFD166"/>
            </linearGradient>
            <linearGradient id="lavaFlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="45%" stop-color="#FF7B00"/>
              <stop offset="100%" stop-color="#DC2626"/>
            </linearGradient>
          </defs>

          <!-- Blazing volcanic sky & billowing dark ash plumes -->
          <rect x="430" y="68" width="340" height="232" fill="url(#calderaSky)"/>
          <path d="M566,136 Q532,102 558,76 Q600,62 642,78 Q668,104 634,136 Z" fill="#290D0A" opacity="0.72"/>
          <path d="M582,138 Q568,106 600,90 Q632,106 618,138 Z" fill="#FF6B35" opacity="0.45"/>

          <!-- Erupting magma arcs & flying lava bombs -->
          <g fill="none" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round" opacity="0.85">
            <path d="M594,142 Q564,98 536,126"/>
            <path d="M606,142 Q638,94 666,124"/>
          </g>
          <g fill="#FEF08A">
            <circle cx="536" cy="126" r="2.8"/><circle cx="666" cy="124" r="2.8"/>
            <circle cx="576" cy="96" r="2"/><circle cx="628" cy="92" r="2.2"/>
          </g>

          <!-- Jagged obsidian caldera ridges & central erupting volcano -->
          <polygon points="430,276 482,174 538,224 584,140 616,140 662,224 718,170 770,256 770,276" fill="#240A06" stroke="#0F0402" stroke-width="1.6"/>
          <!-- Glowing molten lava rivers pouring down the volcano -->
          <path d="M590,140 Q598,176 582,212 Q572,238 564,268 L586,268 Q594,236 602,208 Q610,236 618,268 L636,268 Q628,232 614,198 Q604,168 610,140 Z" fill="url(#lavaFlow)"/>
          <!-- Side lava waterfalls cascading off basalt cliffs -->
          <rect x="478" y="196" width="10" height="72" rx="3" fill="url(#lavaFlow)" opacity="0.9"/>
          <rect x="712" y="192" width="10" height="76" rx="3" fill="url(#lavaFlow)" opacity="0.9"/>
          <line class="biome-waterfall" x1="483" y1="196" x2="483" y2="268" stroke="#FEF9C3" stroke-width="2" stroke-dasharray="9 7"/>
          <line class="biome-waterfall" x1="717" y1="192" x2="717" y2="268" stroke="#FEF9C3" stroke-width="2" stroke-dasharray="9 7"/>

          <!-- Glowing molten caldera lake at horizon base -->
          <rect x="430" y="254" width="340" height="28" fill="url(#lavaFlow)" opacity="0.88"/>
          <ellipse cx="600" cy="264" rx="54" ry="7" fill="#FEF08A" opacity="0.62"/>
        `
      },
      {
        id: 'coral_abyss',
        name: 'Abyssal Trench',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #02141C 0%, #06303E 36%, #0D616E 60%, #24A3A1 76%, #093038 90%, #020E14 100%)',
        skyTop: '#08414F', skyMid: '#1D9496', skyBot: '#A8F5EC',
        scene: `
          <defs>
            <linearGradient id="abyssSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#052E3B"/>
              <stop offset="48%" stop-color="#0F6B75"/>
              <stop offset="84%" stop-color="#2BB5AD"/>
              <stop offset="100%" stop-color="#9BF2E8"/>
            </linearGradient>
          </defs>

          <!-- Deep turquoise ocean water & rippled water surface glow -->
          <rect x="430" y="68" width="340" height="232" fill="url(#abyssSky)"/>
          <path d="M430,78 Q484,68 538,78 Q600,88 662,76 Q718,68 770,78 L770,68 L430,68 Z" fill="#CCFBF1" opacity="0.5"/>

          <!-- Shimmering underwater god-ray light shafts -->
          <g fill="#E6FFFA" opacity="0.16">
            <polygon points="484,68 524,68 576,280 512,280"/>
            <polygon points="568,68 616,68 656,280 584,280"/>
            <polygon points="654,68 690,68 742,280 688,280"/>
          </g>

          <!-- Distant Sunken Atlantean Temple Ruins & Broken Archways -->
          <g fill="#0D4F5C" stroke="#2DD4BF" stroke-width="1.1" opacity="0.78">
            <rect x="546" y="176" width="14" height="84"/>
            <rect x="582" y="164" width="14" height="96"/>
            <rect x="618" y="172" width="14" height="88"/>
            <rect x="652" y="192" width="14" height="68"/>
            <path d="M538,176 L640,164 L636,154 L542,166 Z"/>
            <circle cx="600" cy="198" r="14" fill="none" stroke="#5EEAD4" stroke-width="2" opacity="0.65"/>
          </g>

          <!-- Swaying underwater kelp ribbons -->
          <g fill="none" stroke="#10B981" stroke-width="5" stroke-linecap="round" opacity="0.72">
            <path d="M452,272 Q442,232 456,196 Q466,166 452,140"/>
            <path d="M468,272 Q478,236 466,204 Q456,178 468,154" stroke="#34D399" stroke-width="3.5"/>
            <path d="M744,272 Q754,232 740,196 Q730,166 744,140"/>
            <path d="M728,272 Q718,236 730,204 Q740,178 728,154" stroke="#34D399" stroke-width="3.5"/>
          </g>

          <!-- Vibrant layered branching coral reefs (pink, coral-orange, violet) -->
          <g stroke="#082F38" stroke-width="1.4" stroke-linejoin="round">
            <path d="M430,276 L430,214 Q450,196 462,226 Q474,186 492,216 Q504,202 518,236 Q532,228 544,276 Z" fill="#F472B6"/>
            <path d="M446,276 Q468,224 488,244 Q504,218 526,276 Z" fill="#FB923C"/>
            <path d="M770,276 L770,210 Q750,192 736,224 Q722,184 704,218 Q690,204 676,240 Q662,232 652,276 Z" fill="#C084FC"/>
            <path d="M754,276 Q732,222 712,244 Q696,216 674,276 Z" fill="#FB7185"/>
          </g>

          <!-- Rising translucent pearl air bubbles -->
          <g fill="#E0F7FF" stroke="#FFFFFF" stroke-width="1" opacity="0.72">
            <circle cx="496" cy="186" r="4.5"/><circle cx="504" cy="164" r="3"/><circle cx="492" cy="144" r="2.2"/>
            <circle cx="696" cy="176" r="5"/><circle cx="706" cy="152" r="3.2"/><circle cx="694" cy="130" r="2"/>
            <circle cx="600" cy="222" r="3.5"/><circle cx="606" cy="198" r="2.2"/>
          </g>
        `
      }
    ];

    const WORLD_WALL_THEMES = {
      mount_olympus: {
        bgL: 'linear-gradient(100deg, #4B4033 0%, #9E8F78 46%, #E8DEC8 90%, #FFF7E2 100%)',
        bgR: 'linear-gradient(260deg, #4B4033 0%, #9E8F78 46%, #E8DEC8 90%, #FFF7E2 100%)',
        pattern: 'repeating-linear-gradient(to right, transparent 0px, transparent 22px, rgba(90,74,58,0.22) 22px, rgba(90,74,58,0.22) 25px), repeating-linear-gradient(to bottom, transparent 0px, transparent 54px, rgba(74,58,42,0.34) 54px, rgba(74,58,42,0.34) 57px)',
        border: '#E8C574',
        glow: 'rgba(253, 230, 138, 0.34)'
      },
      arctic_tundra: {
        bgL: 'linear-gradient(100deg, #0E2538 0%, #245573 48%, #7AC2DE 90%, #DDF4FF 100%)',
        bgR: 'linear-gradient(260deg, #0E2538 0%, #245573 48%, #7AC2DE 90%, #DDF4FF 100%)',
        pattern: 'repeating-linear-gradient(135deg, transparent 0px, transparent 36px, rgba(224,247,255,0.16) 36px, rgba(224,247,255,0.16) 39px), repeating-linear-gradient(to bottom, transparent 0px, transparent 48px, rgba(8,28,44,0.42) 48px, rgba(8,28,44,0.42) 51px)',
        border: '#A5F3FC',
        glow: 'rgba(125, 211, 252, 0.36)'
      },
      ice_citadel: {
        bgL: 'linear-gradient(100deg, #071928 0%, #154A6B 46%, #45A6CC 88%, #CFFAFE 100%)',
        bgR: 'linear-gradient(260deg, #071928 0%, #154A6B 46%, #45A6CC 88%, #CFFAFE 100%)',
        pattern: 'repeating-linear-gradient(60deg, transparent 0px, transparent 34px, rgba(165,243,252,0.18) 34px, rgba(165,243,252,0.18) 36px), repeating-linear-gradient(120deg, transparent 0px, transparent 34px, rgba(6,24,38,0.38) 34px, rgba(6,24,38,0.38) 36px)',
        border: '#67E8F9',
        glow: 'rgba(103, 232, 249, 0.44)'
      },
      jungle_temple: {
        bgL: 'linear-gradient(100deg, #121E16 0%, #2B4231 48%, #4F6346 88%, #7A8558 100%)',
        bgR: 'linear-gradient(260deg, #121E16 0%, #2B4231 48%, #4F6346 88%, #7A8558 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 46px, rgba(12,24,15,0.52) 46px, rgba(12,24,15,0.52) 50px), repeating-linear-gradient(to right, transparent 0px, transparent 58px, rgba(52,211,153,0.1) 58px, rgba(52,211,153,0.1) 60px)',
        border: '#34D399',
        glow: 'rgba(52, 211, 153, 0.34)'
      },
      evil_castle: {
        bgL: 'linear-gradient(100deg, #0C0509 0%, #26101B 50%, #4A1926 88%, #7A2323 100%)',
        bgR: 'linear-gradient(260deg, #0C0509 0%, #26101B 50%, #4A1926 88%, #7A2323 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 42px, rgba(8,2,6,0.62) 42px, rgba(8,2,6,0.62) 46px), repeating-linear-gradient(to right, transparent 0px, transparent 64px, rgba(255,107,53,0.12) 64px, rgba(255,107,53,0.12) 66px)',
        border: '#FF6B35',
        glow: 'rgba(255, 107, 53, 0.4)'
      },
      star_sky: {
        bgL: 'linear-gradient(100deg, #06091A 0%, #16204A 50%, #2E3D7A 88%, #5B6BC0 100%)',
        bgR: 'linear-gradient(260deg, #06091A 0%, #16204A 50%, #2E3D7A 88%, #5B6BC0 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 52px, rgba(253,230,138,0.16) 52px, rgba(253,230,138,0.16) 54px), repeating-linear-gradient(135deg, transparent 0px, transparent 48px, rgba(147,197,253,0.1) 48px, rgba(147,197,253,0.1) 50px)',
        border: '#FDE68A',
        glow: 'rgba(147, 197, 253, 0.38)'
      },
      blood_moon: {
        bgL: 'linear-gradient(100deg, #100408 0%, #2E0C16 50%, #5C1524 88%, #8F1E2F 100%)',
        bgR: 'linear-gradient(260deg, #100408 0%, #2E0C16 50%, #5C1524 88%, #8F1E2F 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 44px, rgba(12,2,6,0.62) 44px, rgba(12,2,6,0.62) 48px)',
        border: '#FB7185',
        glow: 'rgba(244, 63, 94, 0.4)'
      },
      golden_fields: {
        bgL: 'linear-gradient(100deg, #2D1B0A 0%, #6E491E 50%, #B88236 88%, #E6B964 100%)',
        bgR: 'linear-gradient(260deg, #2D1B0A 0%, #6E491E 50%, #B88236 88%, #E6B964 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 48px, rgba(44,24,8,0.44) 48px, rgba(44,24,8,0.44) 51px)',
        border: '#FDE68A',
        glow: 'rgba(250, 204, 21, 0.34)'
      },
      lava_cavern: {
        bgL: 'linear-gradient(100deg, #120604 0%, #2E100A 52%, #5C1C0E 88%, #9A2E10 100%)',
        bgR: 'linear-gradient(260deg, #120604 0%, #2E100A 52%, #5C1C0E 88%, #9A2E10 100%)',
        pattern: 'repeating-linear-gradient(125deg, transparent 0px, transparent 44px, rgba(255,107,0,0.28) 44px, rgba(255,107,0,0.28) 47px), repeating-linear-gradient(to bottom, transparent 0px, transparent 50px, rgba(10,3,2,0.65) 50px, rgba(10,3,2,0.65) 54px)',
        border: '#FF7B00',
        glow: 'rgba(255, 123, 0, 0.45)'
      },
      coral_abyss: {
        bgL: 'linear-gradient(100deg, #041920 0%, #0D4B57 50%, #1A7F87 88%, #48C7C0 100%)',
        bgR: 'linear-gradient(260deg, #041920 0%, #0D4B57 50%, #1A7F87 88%, #48C7C0 100%)',
        pattern: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 48px, rgba(4,24,30,0.46) 48px, rgba(4,24,30,0.46) 51px), repeating-linear-gradient(to right, transparent 0px, transparent 54px, rgba(108,240,220,0.14) 54px, rgba(108,240,220,0.14) 56px)',
        border: '#6CF0DC',
        glow: 'rgba(108, 240, 220, 0.4)'
      }
    };

    const WALL_MATERIALS = [
      { bg: 'linear-gradient(108deg, rgba(168,100,56,0.96) 0%, rgba(102,62,36,0.97) 52%, rgba(44,28,18,0.99) 100%)', border: '#E8C574' },
      { bg: 'linear-gradient(108deg, rgba(72,34,46,0.97) 0%, rgba(40,18,28,0.98) 55%, rgba(18,8,14,0.99) 100%)', border: '#FF6B6B' },
      { bg: 'linear-gradient(108deg, rgba(58,82,112,0.96) 0%, rgba(32,48,72,0.98) 55%, rgba(14,22,36,0.99) 100%)', border: '#93C5FD' },
      { bg: 'linear-gradient(108deg, rgba(122,74,38,0.96) 0%, rgba(78,44,22,0.98) 55%, rgba(36,19,10,0.99) 100%)', border: '#F7D154' }
    ];

    const LIGHT_PRESETS = [
      { ray: 'rgba(255, 232, 168, 0.36)', glow: 'rgba(212, 162, 76, 0.14)' },
      { ray: 'rgba(255, 168, 130, 0.34)', glow: 'rgba(224, 90, 20, 0.14)' },
      { ray: 'rgba(186, 230, 253, 0.34)', glow: 'rgba(56, 189, 248, 0.14)' }
    ];

    const PARTICLE_SETS = [
      { colors: ['#FFE8A3', '#E8C574', '#58B382'] },
      { colors: ['#FF7B00', '#FFD166', '#FF4500'] },
      { colors: ['#A5F3FC', '#E0F7FF', '#6CF0DC'] },
      { colors: ['#F472B6', '#C4B5FD', '#FFE8A3'] }
    ];

    const WEATHER_OVERLAYS = [
      { id: 'clear', name: 'Clear', cls: '' },
      { id: 'rain', name: 'Mist Rain', cls: 'weather-rain' },
      { id: 'snow', name: 'Drift Snow', cls: 'weather-snow' },
      { id: 'blizzard', name: 'Blizzard', cls: 'weather-blizzard' },
      { id: 'ash', name: 'Ember Ash', cls: 'weather-ash' }
    ];

    let activeParticleColors = PARTICLE_SETS[0].colors;

    function makeTerrainUri(svgInner) {
      const full = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'>${svgInner}</svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(full)}")`;
    }

    const WORLD_TERRAINS = {
      mount_olympus: {
        base: '#9C8A70', glow: '#FDE68A', mist: 'rgba(255, 244, 206, 0.32)',
        img: `${makeTerrainUri(`
          <rect x='4' y='4' width='112' height='72' rx='5' fill='#EDE4D3' fill-opacity='0.34' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='124' y='4' width='112' height='72' rx='5' fill='#DFD2BC' fill-opacity='0.28' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='64' y='84' width='112' height='72' rx='5' fill='#F3ECE0' fill-opacity='0.32' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='-56' y='84' width='112' height='72' rx='5' fill='#E5D9C4' fill-opacity='0.28' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='184' y='84' width='112' height='72' rx='5' fill='#E5D9C4' fill-opacity='0.28' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='4' y='164' width='112' height='72' rx='5' fill='#DFD2BC' fill-opacity='0.3' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <rect x='124' y='164' width='112' height='72' rx='5' fill='#EDE4D3' fill-opacity='0.34' stroke='#6B5A44' stroke-opacity='0.38' stroke-width='2.5'/>
          <path d='M22,26 Q48,34 78,24 M156,196 Q182,188 214,202 M94,116 Q120,126 144,112' stroke='#FFFFFF' stroke-opacity='0.22' stroke-width='2' fill='none'/>
        `)}, ${makeTerrainUri(`
          <ellipse cx='54' cy='62' rx='7' ry='3' transform='rotate(-24 54 62)' fill='#D9A74A' fill-opacity='0.48'/>
          <ellipse cx='188' cy='144' rx='6' ry='2.6' transform='rotate(28 188 144)' fill='#84CC16' fill-opacity='0.34'/>
          <ellipse cx='116' cy='212' rx='6.5' ry='2.8' transform='rotate(-15 116 212)' fill='#D9A74A' fill-opacity='0.44'/>
          <circle cx='34' cy='186' r='3' fill='#5C4B36' fill-opacity='0.32'/>
          <circle cx='206' cy='42' r='2.5' fill='#5C4B36' fill-opacity='0.3'/>
        `)}, linear-gradient(to bottom, rgba(255, 242, 204, 0.36) 0%, #A99577 44%, #473A2B 100%)`
      },
      arctic_tundra: {
        base: '#B8DFF2', glow: '#FFFFFF', mist: 'rgba(186, 238, 255, 0.34)',
        img: `${makeTerrainUri(`
          <ellipse cx='62' cy='52' rx='54' ry='18' fill='#FFFFFF' fill-opacity='0.52'/>
          <ellipse cx='182' cy='158' rx='58' ry='20' fill='#FFFFFF' fill-opacity='0.48'/>
          <ellipse cx='96' cy='214' rx='46' ry='14' fill='#E0F4FF' fill-opacity='0.45'/>
          <polygon points='30,136 48,126 62,138 46,148' fill='#4C748C' fill-opacity='0.42'/>
          <polygon points='172,56 192,48 202,62 182,68' fill='#4C748C' fill-opacity='0.38'/>
        `)}, ${makeTerrainUri(`
          <g fill='#6BA5C4' fill-opacity='0.42'>
            <ellipse cx='92' cy='68' rx='7' ry='5'/><circle cx='85' cy='61' r='2.4'/><circle cx='92' cy='59' r='2.4'/><circle cx='99' cy='61' r='2.4'/>
            <ellipse cx='146' cy='148' rx='7' ry='5'/><circle cx='139' cy='141' r='2.4'/><circle cx='146' cy='139' r='2.4'/><circle cx='153' cy='141' r='2.4'/>
          </g>
          <polygon points='46,196 52,188 58,196 52,204' fill='#E0F7FF' fill-opacity='0.7'/>
          <polygon points='198,108 203,101 208,108 203,115' fill='#FFFFFF' fill-opacity='0.65'/>
        `)}, linear-gradient(to bottom, rgba(224, 247, 255, 0.52) 0%, #86C0DC 46%, #285B75 100%)`
      },
      ice_citadel: {
        base: '#194A66', glow: '#67E8F9', mist: 'rgba(130, 232, 255, 0.28)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='108' height='108' rx='4' fill='#67E8F9' fill-opacity='0.14' stroke='#BAE6FD' stroke-opacity='0.38' stroke-width='2.2'/>
          <rect x='126' y='6' width='108' height='108' rx='4' fill='#E0F7FF' fill-opacity='0.1' stroke='#BAE6FD' stroke-opacity='0.38' stroke-width='2.2'/>
          <rect x='6' y='126' width='108' height='108' rx='4' fill='#E0F7FF' fill-opacity='0.1' stroke='#BAE6FD' stroke-opacity='0.38' stroke-width='2.2'/>
          <rect x='126' y='126' width='108' height='108' rx='4' fill='#67E8F9' fill-opacity='0.14' stroke='#BAE6FD' stroke-opacity='0.38' stroke-width='2.2'/>
          <path d='M24,18 L52,54 L36,96 M148,140 L182,172 L166,216 L204,228' stroke='#67E8F9' stroke-opacity='0.58' stroke-width='2' fill='none'/>
        `)}, ${makeTerrainUri(`
          <polygon points='18,18 58,18 28,48' fill='#FFFFFF' fill-opacity='0.18'/>
          <polygon points='140,140 184,140 152,172' fill='#FFFFFF' fill-opacity='0.15'/>
          <circle cx='88' cy='82' r='3' fill='#E0F7FF' fill-opacity='0.5'/>
          <circle cx='196' cy='62' r='2.4' fill='#FFFFFF' fill-opacity='0.6'/>
          <circle cx='66' cy='188' r='2.8' fill='#A5F3FC' fill-opacity='0.55'/>
        `)}, linear-gradient(to bottom, rgba(165, 238, 255, 0.36) 0%, #1B5470 46%, #091F2E 100%)`
      },
      jungle_temple: {
        base: '#3A2E20', glow: '#6EE7B7', mist: 'rgba(186, 214, 146, 0.24)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='106' height='68' rx='8' fill='#52483A' fill-opacity='0.44' stroke='#1F3826' stroke-opacity='0.62' stroke-width='3'/>
          <rect x='124' y='6' width='108' height='68' rx='8' fill='#463D31' fill-opacity='0.42' stroke='#1F3826' stroke-opacity='0.62' stroke-width='3'/>
          <rect x='64' y='86' width='110' height='68' rx='8' fill='#574D3E' fill-opacity='0.42' stroke='#1F3826' stroke-opacity='0.62' stroke-width='3'/>
          <rect x='6' y='166' width='106' height='68' rx='8' fill='#463D31' fill-opacity='0.44' stroke='#1F3826' stroke-opacity='0.62' stroke-width='3'/>
          <rect x='124' y='166' width='108' height='68' rx='8' fill='#52483A' fill-opacity='0.42' stroke='#1F3826' stroke-opacity='0.62' stroke-width='3'/>
          <ellipse cx='168' cy='116' rx='32' ry='14' fill='#38BDF8' fill-opacity='0.22' stroke='#A7F3D0' stroke-opacity='0.26' stroke-width='1.5'/>
        `)}, ${makeTerrainUri(`
          <ellipse cx='54' cy='76' rx='22' ry='9' fill='#2E6F4E' fill-opacity='0.52'/>
          <ellipse cx='192' cy='162' rx='24' ry='10' fill='#2E6F4E' fill-opacity='0.48'/>
          <path d='M36,192 Q48,180 62,188 Q50,198 36,192 Z' fill='#4ADE80' fill-opacity='0.42'/>
          <path d='M174,42 Q188,32 200,42 Q186,50 174,42 Z' fill='#4ADE80' fill-opacity='0.38'/>
        `)}, linear-gradient(to bottom, rgba(226, 198, 128, 0.28) 0%, #3E3323 48%, #16110B 100%)`
      },
      evil_castle: {
        base: '#1A0B0E', glow: '#FF6B35', mist: 'rgba(196, 42, 42, 0.24)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='108' height='70' rx='5' fill='#2B131B' fill-opacity='0.62' stroke='#FF4500' stroke-opacity='0.44' stroke-width='2.4'/>
          <rect x='126' y='6' width='108' height='70' rx='5' fill='#220E15' fill-opacity='0.64' stroke='#0E0508' stroke-opacity='0.75' stroke-width='2.6'/>
          <rect x='66' y='86' width='108' height='70' rx='5' fill='#281119' fill-opacity='0.62' stroke='#FF3B14' stroke-opacity='0.42' stroke-width='2.2'/>
          <rect x='6' y='166' width='108' height='70' rx='5' fill='#220E15' fill-opacity='0.64' stroke='#0E0508' stroke-opacity='0.75' stroke-width='2.6'/>
          <rect x='126' y='166' width='108' height='70' rx='5' fill='#2B131B' fill-opacity='0.62' stroke='#FF4500' stroke-opacity='0.44' stroke-width='2.4'/>
          <path d='M22,76 L58,112 L42,158 M182,76 L154,126 L196,166' stroke='#FF5500' stroke-opacity='0.68' stroke-width='2.4' fill='none'/>
        `)}, ${makeTerrainUri(`
          <circle cx='58' cy='112' r='10' fill='#FF5500' fill-opacity='0.22'/>
          <circle cx='184' cy='52' r='3' fill='#FCA5A5' fill-opacity='0.35'/>
          <circle cx='96' cy='204' r='2.5' fill='#FDE047' fill-opacity='0.4'/>
        `)}, linear-gradient(to bottom, rgba(168, 28, 28, 0.35) 0%, #1F0B0F 48%, #0B0507 100%)`
      },
      star_sky: {
        base: '#080C1F', glow: '#93C5FD', mist: 'rgba(130, 168, 255, 0.24)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='108' height='108' rx='4' fill='#141C42' fill-opacity='0.52' stroke='#60A5FA' stroke-opacity='0.28' stroke-width='1.8'/>
          <rect x='126' y='6' width='108' height='108' rx='4' fill='#1B2352' fill-opacity='0.48' stroke='#A78BFA' stroke-opacity='0.28' stroke-width='1.8'/>
          <rect x='6' y='126' width='108' height='108' rx='4' fill='#1B2352' fill-opacity='0.48' stroke='#A78BFA' stroke-opacity='0.28' stroke-width='1.8'/>
          <rect x='126' y='126' width='108' height='108' rx='4' fill='#141C42' fill-opacity='0.52' stroke='#60A5FA' stroke-opacity='0.28' stroke-width='1.8'/>
          <polyline points='28,36 74,64 52,102' stroke='#FDE68A' stroke-opacity='0.32' stroke-width='1.2' fill='none'/>
          <polyline points='154,148 198,176 176,214' stroke='#93C5FD' stroke-opacity='0.32' stroke-width='1.2' fill='none'/>
        `)}, ${makeTerrainUri(`
          <circle cx='28' cy='36' r='2.2' fill='#FFFFFF' fill-opacity='0.9'/>
          <circle cx='74' cy='64' r='1.8' fill='#FDE68A' fill-opacity='0.85'/>
          <circle cx='178' cy='48' r='2.3' fill='#E9D5FF' fill-opacity='0.85'/>
          <circle cx='198' cy='176' r='2.2' fill='#93C5FD' fill-opacity='0.9'/>
          <ellipse cx='120' cy='116' rx='62' ry='24' fill='#6366F1' fill-opacity='0.14'/>
        `)}, linear-gradient(to bottom, rgba(46, 68, 138, 0.45) 0%, #0A1026 52%, #030510 100%)`
      },
      blood_moon: {
        base: '#240A11', glow: '#FB7185', mist: 'rgba(190, 35, 58, 0.26)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='108' height='70' rx='6' fill='#38131E' fill-opacity='0.58' stroke='#140408' stroke-opacity='0.8' stroke-width='2.8'/>
          <rect x='126' y='6' width='108' height='70' rx='6' fill='#2E0E18' fill-opacity='0.58' stroke='#140408' stroke-opacity='0.8' stroke-width='2.8'/>
          <rect x='66' y='86' width='108' height='70' rx='6' fill='#3D1522' fill-opacity='0.54' stroke='#140408' stroke-opacity='0.8' stroke-width='2.8'/>
          <rect x='6' y='166' width='108' height='70' rx='6' fill='#2E0E18' fill-opacity='0.58' stroke='#140408' stroke-opacity='0.8' stroke-width='2.8'/>
          <rect x='126' y='166' width='108' height='70' rx='6' fill='#38131E' fill-opacity='0.58' stroke='#140408' stroke-opacity='0.8' stroke-width='2.8'/>
          <path d='M36,44 L62,56 L54,72 M172,188 L194,206' stroke='#881337' stroke-opacity='0.55' stroke-width='1.8' fill='none'/>
        `)}, ${makeTerrainUri(`
          <ellipse cx='96' cy='112' rx='48' ry='16' fill='#BE123C' fill-opacity='0.18'/>
          <ellipse cx='186' cy='58' rx='6' ry='2.6' transform='rotate(-26 186 58)' fill='#9F1239' fill-opacity='0.55'/>
          <ellipse cx='54' cy='198' rx='6' ry='2.6' transform='rotate(24 54 198)' fill='#881337' fill-opacity='0.55'/>
        `)}, linear-gradient(to bottom, rgba(190, 35, 58, 0.34) 0%, #2C0B14 46%, #100307 100%)`
      },
      golden_fields: {
        base: '#755320', glow: '#FDE68A', mist: 'rgba(247, 206, 122, 0.28)',
        img: `${makeTerrainUri(`
          <rect x='6' y='6' width='106' height='68' rx='9' fill='#B5853B' fill-opacity='0.44' stroke='#543813' stroke-opacity='0.45' stroke-width='2.6'/>
          <rect x='124' y='6' width='108' height='68' rx='9' fill='#C49345' fill-opacity='0.4' stroke='#543813' stroke-opacity='0.45' stroke-width='2.6'/>
          <rect x='64' y='86' width='110' height='68' rx='9' fill='#A6772E' fill-opacity='0.42' stroke='#543813' stroke-opacity='0.45' stroke-width='2.6'/>
          <rect x='6' y='166' width='106' height='68' rx='9' fill='#C49345' fill-opacity='0.4' stroke='#543813' stroke-opacity='0.45' stroke-width='2.6'/>
          <rect x='124' y='166' width='108' height='68' rx='9' fill='#B5853B' fill-opacity='0.44' stroke='#543813' stroke-opacity='0.45' stroke-width='2.6'/>
        `)}, ${makeTerrainUri(`
          <path d='M32,78 L28,62 M36,78 L38,60 M40,78 L46,66' stroke='#EAB308' stroke-opacity='0.65' stroke-width='2.4' stroke-linecap='round' fill='none'/>
          <path d='M188,162 L184,146 M192,162 L194,144 M196,162 L202,150' stroke='#FACC15' stroke-opacity='0.62' stroke-width='2.4' stroke-linecap='round' fill='none'/>
          <circle cx='88' cy='196' r='3.5' fill='#543813' fill-opacity='0.38'/>
          <circle cx='164' cy='44' r='3' fill='#FDE68A' fill-opacity='0.35'/>
        `)}, linear-gradient(to bottom, rgba(255, 224, 148, 0.38) 0%, #8C6326 45%, #3B260C 100%)`
      },
      lava_cavern: {
        base: '#2B0D06', glow: '#FF8C00', mist: 'rgba(255, 115, 24, 0.28)',
        img: `${makeTerrainUri(`
          <rect x='0' y='0' width='240' height='240' fill='#FF5500' fill-opacity='0.52'/>
          <polygon points='10,8 106,8 116,58 98,108 16,108 4,58' fill='#210B07' stroke='#FF9E00' stroke-opacity='0.72' stroke-width='3'/>
          <polygon points='130,8 228,8 236,58 220,108 138,108 122,58' fill='#1B0805' stroke='#FF7B00' stroke-opacity='0.72' stroke-width='3'/>
          <polygon points='70,124 168,124 178,176 160,228 76,228 62,176' fill='#240C08' stroke='#FF9E00' stroke-opacity='0.75' stroke-width='3'/>
          <polygon points='-50,124 48,124 56,176 40,228 -42,228' fill='#1B0805' stroke='#FF7B00' stroke-opacity='0.7' stroke-width='3'/>
          <polygon points='190,124 288,124 280,228 198,228 184,176' fill='#1B0805' stroke='#FF7B00' stroke-opacity='0.7' stroke-width='3'/>
        `)}, ${makeTerrainUri(`
          <circle cx='120' cy='116' r='8' fill='#FEF08A' fill-opacity='0.55'/>
          <circle cx='58' cy='118' r='5' fill='#FDE047' fill-opacity='0.5'/>
          <circle cx='182' cy='232' r='6' fill='#FEF08A' fill-opacity='0.5'/>
        `)}, linear-gradient(to bottom, rgba(255, 120, 24, 0.42) 0%, #3A1107 46%, #140502 100%)`
      },
      coral_abyss: {
        base: '#0B4952', glow: '#6CF0DC', mist: 'rgba(108, 240, 220, 0.24)',
        img: `${makeTerrainUri(`
          <path d='M0,44 Q60,26 120,46 T240,40' stroke='#5EEAD4' stroke-opacity='0.34' stroke-width='3.5' fill='none'/>
          <path d='M0,128 Q60,110 120,132 T240,124' stroke='#99F6E4' stroke-opacity='0.3' stroke-width='3' fill='none'/>
          <path d='M0,206 Q60,188 120,210 T240,202' stroke='#5EEAD4' stroke-opacity='0.32' stroke-width='3.5' fill='none'/>
          <rect x='36' y='58' width='68' height='46' rx='6' fill='#146B75' fill-opacity='0.48' stroke='#5EEAD4' stroke-opacity='0.35' stroke-width='2'/>
          <rect x='140' y='142' width='68' height='46' rx='6' fill='#146B75' fill-opacity='0.48' stroke='#5EEAD4' stroke-opacity='0.35' stroke-width='2'/>
        `)}, ${makeTerrainUri(`
          <polygon points='176,68 180,56 184,68 196,68 186,75 190,87 180,80 170,87 174,75 164,68' fill='#FB7185' fill-opacity='0.65'/>
          <ellipse cx='64' cy='168' rx='9' ry='6' fill='#FDE68A' fill-opacity='0.52'/>
          <circle cx='120' cy='96' r='3.5' fill='#CCFBF1' fill-opacity='0.55'/>
          <circle cx='44' cy='218' r='4' fill='#F472B6' fill-opacity='0.52'/>
        `)}, linear-gradient(to bottom, rgba(110, 242, 224, 0.36) 0%, #0E5B66 48%, #042126 100%)`
      }
    };

    const WORLD_BACKDROPS = {
      mount_olympus: 'assets/biome-mount_olympus.jpg',
      arctic_tundra: 'assets/biome-arctic_tundra.jpg',
      ice_citadel: 'assets/biome-ice_citadel.jpg',
      jungle_temple: 'assets/biome-jungle_temple.jpg',
      evil_castle: 'assets/biome-evil_castle.jpg',
      star_sky: 'assets/biome-star_sky.jpg',
      blood_moon: 'assets/biome-blood_moon.jpg',
      golden_fields: 'assets/biome-golden_fields.jpg',
      lava_cavern: 'assets/biome-lava_cavern.jpg',
      coral_abyss: 'assets/biome-coral_abyss.jpg'
    };

    const WORLD_ARCHITECTURES = {
      mount_olympus: { svg: `
        <!-- Left & right grand fluted marble temple columns -->
        <g>
          <polygon points="362,318 378,66 436,66 452,318" fill="#EFE7D5" stroke="#6B5C45" stroke-width="2.5"/>
          <line x1="392" y1="74" x2="380" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <line x1="408" y1="74" x2="404" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <line x1="424" y1="74" x2="428" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <!-- Ionic volute capital left -->
          <rect x="366" y="58" width="80" height="14" rx="4" fill="#D9A74A" stroke="#6B4D23" stroke-width="2"/>
          <circle cx="372" cy="68" r="8" fill="#FDE68A" stroke="#6B4D23" stroke-width="2"/>
          <circle cx="440" cy="68" r="8" fill="#FDE68A" stroke="#6B4D23" stroke-width="2"/>
          <!-- Stepped column base left -->
          <rect x="352" y="302" width="110" height="16" rx="2" fill="#DED2BC" stroke="#6B5C45" stroke-width="2"/>

          <polygon points="748,318 764,66 822,66 838,318" fill="#EFE7D5" stroke="#6B5C45" stroke-width="2.5"/>
          <line x1="776" y1="74" x2="772" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <line x1="792" y1="74" x2="796" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <line x1="808" y1="74" x2="820" y2="306" stroke="#C8BCA4" stroke-width="3"/>
          <!-- Ionic volute capital right -->
          <rect x="754" y="58" width="80" height="14" rx="4" fill="#D9A74A" stroke="#6B4D23" stroke-width="2"/>
          <circle cx="760" cy="68" r="8" fill="#FDE68A" stroke="#6B4D23" stroke-width="2"/>
          <circle cx="828" cy="68" r="8" fill="#FDE68A" stroke="#6B4D23" stroke-width="2"/>
          <!-- Stepped column base right -->
          <rect x="738" y="302" width="110" height="16" rx="2" fill="#DED2BC" stroke="#6B5C45" stroke-width="2"/>
        </g>

        <!-- Grand temple pediment header with Greek meander trim -->
        <polygon points="348,66 600,20 852,66" fill="#E8C574" stroke="#6B4D23" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="396,60 600,28 804,60" fill="#5A4A3A" stroke="#8C6232" stroke-width="1.5"/>
        <rect x="358" y="64" width="484" height="10" fill="#D9A74A" stroke="#6B4D23" stroke-width="1.8"/>
        <!-- Greek key gold accent dots -->
        <g fill="#FEF08A" opacity="0.85">
          <rect x="380" y="67" width="12" height="4" rx="1"/><rect x="410" y="67" width="12" height="4" rx="1"/>
          <rect x="440" y="67" width="12" height="4" rx="1"/><rect x="748" y="67" width="12" height="4" rx="1"/>
          <rect x="778" y="67" width="12" height="4" rx="1"/><rect x="808" y="67" width="12" height="4" rx="1"/>
        </g>

        <!-- Greek Terracotta Amphorae / Painted Pots (Left side by Zeus's column) -->
        <g id="olympus-pots-left">
          <!-- Tall painted amphora -->
          <ellipse cx="340" cy="316" rx="22" ry="5" fill="#1F160E" opacity="0.45"/>
          <path d="M332,262 L348,262 L345,274 Q360,282 356,300 Q352,314 340,316 Q328,314 324,300 Q320,282 335,274 Z" fill="#C2592A" stroke="#431407" stroke-width="2"/>
          <!-- Amphora handles -->
          <path d="M333,268 Q318,272 325,286 M347,268 Q362,272 355,286" fill="none" stroke="#9A3412" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Black-figure decorative band -->
          <path d="M324,290 Q340,294 356,290 L355,299 Q340,303 325,299 Z" fill="#1C1917"/>
          <path d="M328,295 L333,292 L338,296 L343,292 L348,296 L353,293" fill="none" stroke="#FDBA74" stroke-width="1.4"/>
          <ellipse cx="340" cy="262" rx="10" ry="3" fill="#EA580C" stroke="#431407" stroke-width="1.6"/>
          <!-- Small leaning clay jug beside it -->
          <path d="M368,286 L378,286 L376,294 Q386,299 384,310 Q381,316 373,316 Q365,316 362,310 Q360,299 370,294 Z" fill="#D97736" stroke="#431407" stroke-width="1.8"/>
          <path d="M363,304 L383,304" stroke="#1C1917" stroke-width="2.5"/>
        </g>

        <!-- Greek Terracotta Amphorae & Crashing Sea-Foam Wave (Right side by Poseidon's column) -->
        <g id="olympus-pots-right">
          <!-- Crashing ocean wave curling past the right temple pillar -->
          <path d="M812,318 Q840,264 878,276 Q896,238 946,246 L946,318 Z" fill="#0284C7" opacity="0.82" stroke="#0369A1" stroke-width="2"/>
          <path d="M824,292 Q852,262 878,274 Q898,242 934,250" fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round"/>
          <!-- Wide painted Greek urn / krater -->
          <ellipse cx="854" cy="316" rx="22" ry="5" fill="#1F160E" opacity="0.45"/>
          <path d="M842,268 L866,268 L862,280 Q876,288 872,304 Q868,315 854,316 Q840,315 836,304 Q832,288 846,280 Z" fill="#C2592A" stroke="#431407" stroke-width="2"/>
          <path d="M844,274 Q830,278 836,292 M864,274 Q878,278 872,292" fill="none" stroke="#9A3412" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M836,294 Q854,298 872,294 L870,303 Q854,307 838,303 Z" fill="#1C1917"/>
          <path d="M840,298 Q845,294 850,298 T860,298 T868,298" fill="none" stroke="#38BDF8" stroke-width="1.6"/>
          <ellipse cx="854" cy="268" rx="13" ry="3.5" fill="#EA580C" stroke="#431407" stroke-width="1.6"/>
          <!-- Fallen broken marble column drum -->
          <ellipse cx="820" cy="312" rx="14" ry="7" fill="#E6DEC9" stroke="#6B5C45" stroke-width="1.6"/>
          <ellipse cx="820" cy="310" rx="10" ry="4" fill="#F8F3E8" stroke="#9C8C72" stroke-width="1"/>
        </g>
      ` },
      arctic_tundra: { svg: `
        <!-- Left & right snow-draped jagged glacier boulders -->
        <g stroke="#3E6C85" stroke-width="2.2" stroke-linejoin="round">
          <polygon points="326,318 358,154 404,96 446,164 468,318" fill="#A6D4EA"/>
          <polygon points="404,96 446,164 402,158 378,176 358,154" fill="#FFFFFF"/>
          <polygon points="874,318 842,154 796,96 754,164 732,318" fill="#A6D4EA"/>
          <polygon points="796,96 842,154 818,174 794,158 754,164" fill="#FFFFFF"/>
        </g>
        <!-- Frosted snow-laden arctic pine trees -->
        <g stroke="#102C3D" stroke-width="1.8" stroke-linejoin="round">
          <rect x="336" y="256" width="12" height="62" fill="#4A3222"/>
          <polygon points="296,262 342,196 388,262" fill="#1B4D5E"/>
          <polygon points="304,224 342,164 380,224" fill="#236073"/>
          <polygon points="314,190 342,140 370,190" fill="#2B7287"/>
          <polygon points="342,140 358,168 342,162 326,168" fill="#FFFFFF" stroke="none"/>

          <rect x="852" y="256" width="12" height="62" fill="#4A3222"/>
          <polygon points="812,262 858,196 904,262" fill="#1B4D5E"/>
          <polygon points="820,224 858,164 896,224" fill="#236073"/>
          <polygon points="830,190 858,140 886,190" fill="#2B7287"/>
          <polygon points="858,140 874,168 858,162 842,168" fill="#FFFFFF" stroke="none"/>
        </g>
        <!-- Weathered wooden expedition signpost & warm frozen lantern (left) -->
        <g>
          <rect x="444" y="232" width="9" height="86" rx="2" fill="#5C3D26" stroke="#24150B" stroke-width="1.8"/>
          <polygon points="426,244 470,238 478,248 470,256 426,256" fill="#7C5232" stroke="#24150B" stroke-width="1.6"/>
          <path d="M428,244 Q450,236 472,240" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Hanging glowing expedition lantern -->
          <circle cx="468" cy="272" r="14" fill="#FDE047" opacity="0.28"/>
          <rect x="462" y="264" width="12" height="16" rx="3" fill="#FEF08A" stroke="#78350F" stroke-width="1.8"/>
          <line x1="468" y1="256" x2="468" y2="264" stroke="#24150B" stroke-width="2"/>
        </g>
        <!-- Half-buried snowdrifts at base -->
        <path d="M310,318 Q390,290 478,318 Z" fill="#E6F7FF" opacity="0.9"/>
        <path d="M722,318 Q810,290 890,318 Z" fill="#E6F7FF" opacity="0.9"/>
      ` },
      ice_citadel: { svg: `
        <!-- Grand faceted crystalline ice pillars framing the corridor -->
        <g stroke="#0C4A6E" stroke-width="2.2" stroke-linejoin="round">
          <polygon points="354,318 378,56 412,32 444,62 460,318" fill="#1F6A8C"/>
          <polygon points="378,56 412,32 414,318 354,318" fill="#7DD3FC" opacity="0.58"/>
          <polygon points="384,64 404,46 402,290 368,290" fill="#E0F7FF" opacity="0.34" stroke="none"/>

          <polygon points="846,318 822,56 788,32 756,62 740,318" fill="#1F6A8C"/>
          <polygon points="822,56 788,32 786,318 846,318" fill="#7DD3FC" opacity="0.58"/>
          <polygon points="816,64 796,46 798,290 832,290" fill="#E0F7FF" opacity="0.34" stroke="none"/>
        </g>
        <!-- Razor-sharp hanging stalactite icicles bridging the top arch -->
        <g fill="#BAE6FD" stroke="#0369A1" stroke-width="1.6" stroke-linejoin="round">
          <polygon points="396,54 804,54 792,68 408,68" fill="#38BDF8"/>
          <polygon points="432,68 446,118 460,68"/>
          <polygon points="468,68 478,100 488,68"/>
          <polygon points="512,68 524,112 536,68"/>
          <polygon points="586,68 600,126 614,68" fill="#E0F7FF"/>
          <polygon points="664,68 676,112 688,68"/>
          <polygon points="712,68 722,100 732,68"/>
          <polygon points="740,68 754,118 768,68"/>
        </g>
        <!-- Frosted Guardian Wolf Ice Sculptures flanking column bases -->
        <g fill="#CFFAFE" stroke="#0369A1" stroke-width="1.8" stroke-linejoin="round">
          <!-- Left ice wolf statue -->
          <rect x="330" y="294" width="52" height="24" rx="2" fill="#164E63"/>
          <path d="M342,294 L344,264 L356,246 L362,234 L366,244 L374,242 L372,254 L382,258 L374,268 L372,294 Z"/>
          <circle cx="367" cy="252" r="2" fill="#22D3EE" stroke="none"/>
          <!-- Right ice wolf statue -->
          <rect x="818" y="294" width="52" height="24" rx="2" fill="#164E63"/>
          <path d="M858,294 L856,264 L844,246 L838,234 L834,244 L826,242 L828,254 L818,258 L826,268 L828,294 Z"/>
          <circle cx="833" cy="252" r="2" fill="#22D3EE" stroke="none"/>
        </g>
      ` },
      jungle_temple: { svg: `
        <polygon points="0,0 445,0 445,305 0,400" fill="url(#cliffLeftGrad)"/>
        <polygon points="1200,0 755,0 755,305 1200,400" fill="url(#cliffRightGrad)"/>
        <!-- Carved ancient temple archway -->
        <path d="M364,318 L364,34 L836,34 L836,318 L738,318 L738,160 Q600,72 462,160 L462,318 Z" fill="url(#archStoneGrad)" stroke="#140D08" stroke-width="3"/>
        <!-- Glowing emerald carved runes on both pillars -->
        <g fill="none" stroke="#34D399" stroke-width="2.4" stroke-linecap="round" opacity="0.82">
          <path d="M398,112 L416,112 L407,128 L416,144 L398,144"/>
          <path d="M402,174 L414,174 L408,196 M398,186 L418,186"/>
          <path d="M784,112 L802,112 L793,128 L802,144 L784,144"/>
          <path d="M786,174 L798,174 L792,196 M782,186 L802,186"/>
        </g>
        <!-- Hanging jungle vines & lush monstera leaves draping over the arch -->
        <g stroke="#0D2618" stroke-width="1.6" stroke-linejoin="round">
          <path d="M454,48 Q444,104 468,154 Q456,192 472,226" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M746,48 Q756,104 732,154 Q744,192 728,226" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="458" cy="112" rx="14" ry="7" transform="rotate(-24 458 112)" fill="#16A34A"/>
          <ellipse cx="470" cy="158" rx="16" ry="8" transform="rotate(22 470 158)" fill="#22C55E"/>
          <ellipse cx="742" cy="112" rx="14" ry="7" transform="rotate(24 742 112)" fill="#16A34A"/>
          <ellipse cx="730" cy="158" rx="16" ry="8" transform="rotate(-22 730 158)" fill="#22C55E"/>
          <!-- Lush top-corner fern fronds -->
          <path d="M364,52 Q408,24 466,64 Q422,74 364,86 Z" fill="#15803D"/>
          <path d="M836,52 Q792,24 734,64 Q778,74 836,86 Z" fill="#15803D"/>
        </g>
        <!-- Glowing Golden Idol Totems perched at the column bases -->
        <g stroke="#451A03" stroke-width="1.8" stroke-linejoin="round">
          <!-- Left golden idol -->
          <rect x="352" y="256" width="44" height="62" rx="6" fill="#D9A74A"/>
          <rect x="358" y="264" width="32" height="14" rx="2" fill="#B45309"/>
          <circle cx="366" cy="271" r="3.5" fill="#34D399"/>
          <circle cx="382" cy="271" r="3.5" fill="#34D399"/>
          <rect x="362" y="286" width="24" height="10" rx="2" fill="#78350F"/>
          <path d="M366,286 L366,296 M374,286 L374,296 M382,286 L382,296" stroke="#FEF08A" stroke-width="1.8"/>
          <!-- Right golden idol -->
          <rect x="804" y="256" width="44" height="62" rx="6" fill="#D9A74A"/>
          <rect x="810" y="264" width="32" height="14" rx="2" fill="#B45309"/>
          <circle cx="818" cy="271" r="3.5" fill="#34D399"/>
          <circle cx="834" cy="271" r="3.5" fill="#34D399"/>
          <rect x="814" y="286" width="24" height="10" rx="2" fill="#78350F"/>
          <path d="M818,286 L818,296 M826,286 L826,296 M834,286 L834,296" stroke="#FEF08A" stroke-width="1.8"/>
        </g>
      ` },
      evil_castle: { svg: `
        <polygon points="0,0 455,0 455,310 0,410" fill="#16080F"/>
        <polygon points="1200,0 745,0 745,310 1200,410" fill="#16080F"/>
        <!-- Heavy battlemented obsidian-stone Gothic archway -->
        <path d="M350,320 L350,18 L406,18 L406,56 L444,56 L444,12 L496,12 L496,62 L704,62 L704,12 L756,12 L756,56 L794,56 L794,18 L850,18 L850,320 L740,320 L740,164 Q600,52 460,164 L460,320 Z" fill="#26101B" stroke="#0B0408" stroke-width="3"/>
        <!-- Carved brick mortar lines -->
        <g stroke="#14070D" stroke-width="1.6" opacity="0.75">
          <line x1="352" y1="110" x2="458" y2="110"/><line x1="352" y1="168" x2="458" y2="168"/><line x1="352" y1="226" x2="458" y2="226"/>
          <line x1="742" y1="110" x2="848" y2="110"/><line x1="742" y1="168" x2="848" y2="168"/><line x1="742" y1="226" x2="848" y2="226"/>
        </g>
        <!-- Hanging rusted iron chains from the top arch -->
        <g stroke="#52525B" stroke-width="3" stroke-dasharray="6 4" fill="none">
          <line x1="478" y1="92" x2="478" y2="166"/>
          <line x1="722" y1="92" x2="722" y2="166"/>
        </g>
        <circle cx="478" cy="172" r="5" fill="#3F3F46" stroke="#18181B" stroke-width="1.5"/>
        <circle cx="722" cy="172" r="5" fill="#3F3F46" stroke="#18181B" stroke-width="1.5"/>
        <!-- Perched Stone Gargoyles with glowing ember eyes flanking the archway -->
        <g fill="#3B1D2B" stroke="#0E050A" stroke-width="1.8" stroke-linejoin="round">
          <!-- Left Gargoyle -->
          <path d="M366,262 L352,238 L374,244 L388,228 L398,246 L420,236 L414,262 L418,296 L372,296 Z"/>
          <circle cx="390" cy="252" r="2.6" fill="#FF4500" stroke="none"/>
          <circle cx="400" cy="252" r="2.6" fill="#FF4500" stroke="none"/>
          <!-- Right Gargoyle -->
          <path d="M834,262 L848,238 L826,244 L812,228 L802,246 L780,236 L786,262 L782,296 L828,296 Z"/>
          <circle cx="810" cy="252" r="2.6" fill="#FF4500" stroke="none"/>
          <circle cx="800" cy="252" r="2.6" fill="#FF4500" stroke="none"/>
        </g>
        <!-- Crimson-gold iron wall sconces -->
        <g>
          <path d="M446,192 L462,192 L457,208 L451,208 Z" fill="#52525B" stroke="#18181B" stroke-width="1.4"/>
          <path class="torch-flame" d="M448,192 Q454,170 460,192 Z" fill="#FF4500"/>
          <path d="M738,192 L754,192 L749,208 L743,208 Z" fill="#52525B" stroke="#18181B" stroke-width="1.4"/>
          <path class="torch-flame" d="M740,192 Q746,170 752,192 Z" fill="#FF4500"/>
        </g>
      ` },
      star_sky: { svg: `
        <!-- Sleek midnight-blue marble observatory pillars -->
        <g stroke="#60A5FA" stroke-width="2" stroke-linejoin="round">
          <path d="M352,318 L382,58 L444,58 L468,318 Z" fill="#101836"/>
          <path d="M848,318 L818,58 L756,58 L732,318 Z" fill="#101836"/>
          <!-- Curved brass celestial arch bridging top -->
          <path d="M376,62 Q600,14 824,62 L818,74 Q600,30 382,74 Z" fill="#D9A74A" stroke="#6B4D23" stroke-width="1.8"/>
          <circle cx="600" cy="40" r="10" fill="#FEF08A" stroke="#784B14" stroke-width="1.8"/>
        </g>
        <!-- Glowing golden zodiac & star runes inlaid along both pillars -->
        <g fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" opacity="0.88">
          <circle cx="412" cy="126" r="10"/><line x1="412" y1="112" x2="412" y2="140"/><line x1="398" y1="126" x2="426" y2="126"/>
          <path d="M402,174 L412,162 L422,174 L412,192 Z"/>
          <circle cx="412" cy="232" r="8"/><path d="M402,244 Q412,236 422,244"/>

          <circle cx="788" cy="126" r="10"/><line x1="788" y1="112" x2="788" y2="140"/><line x1="774" y1="126" x2="802" y2="126"/>
          <path d="M778,174 L788,162 L798,174 L788,192 Z"/>
          <circle cx="788" cy="232" r="8"/><path d="M778,244 Q788,236 798,244"/>
        </g>
        <!-- Floating luminous crystal orbs orbiting column capitals -->
        <g>
          <circle cx="412" cy="44" r="18" fill="#60A5FA" opacity="0.22"/>
          <circle cx="412" cy="44" r="10" fill="#BAE6FD" stroke="#FDE68A" stroke-width="1.6"/>
          <ellipse cx="412" cy="44" rx="22" ry="6" transform="rotate(-18 412 44)" fill="none" stroke="#FDE68A" stroke-width="1.6"/>

          <circle cx="788" cy="44" r="18" fill="#A78BFA" opacity="0.22"/>
          <circle cx="788" cy="44" r="10" fill="#DDD6FE" stroke="#FDE68A" stroke-width="1.6"/>
          <ellipse cx="788" cy="44" rx="22" ry="6" transform="rotate(18 788 44)" fill="none" stroke="#FDE68A" stroke-width="1.6"/>
        </g>
      ` },
      blood_moon: { svg: `
        <!-- Crumbling crypt stone pillars with inlaid skulls -->
        <g stroke="#5C1322" stroke-width="2.2" stroke-linejoin="round">
          <rect x="366" y="48" width="52" height="270" fill="#1C0C14"/>
          <rect x="358" y="42" width="68" height="14" rx="2" fill="#2E111E"/>
          <rect x="782" y="48" width="52" height="270" fill="#1C0C14"/>
          <rect x="774" y="42" width="68" height="14" rx="2" fill="#2E111E"/>
        </g>
        <!-- Wrought-iron spiked cemetery gates & gothic top scroll -->
        <g stroke="#0F050A" stroke-width="3" fill="none">
          <path d="M418,86 Q600,42 782,86"/>
          <path d="M418,100 Q600,56 782,100" stroke-width="2"/>
          <!-- Spiked wrought-iron side railings -->
          <line x1="336" y1="154" x2="336" y2="318"/><line x1="352" y1="146" x2="352" y2="318"/>
          <line x1="848" y1="146" x2="848" y2="318"/><line x1="864" y1="154" x2="864" y2="318"/>
          <line x1="324" y1="186" x2="366" y2="186"/><line x1="834" y1="186" x2="876" y2="186"/>
        </g>
        <!-- Hanging cobwebs in arch corners -->
        <g stroke="#E2E8F0" stroke-width="1" opacity="0.34" fill="none">
          <path d="M418,96 L464,132 M418,96 L444,148 M418,120 Q438,118 452,126 M418,136 Q432,134 442,140"/>
          <path d="M782,96 L736,132 M782,96 L756,148 M782,120 Q762,118 748,126 M782,136 Q768,134 758,140"/>
        </g>
        <!-- Carved crypt skulls inlaid on pillars -->
        <g fill="#D6D3D1" stroke="#290D16" stroke-width="1.4">
          <circle cx="392" cy="116" r="10"/><rect x="386" y="123" width="12" height="6" rx="1"/>
          <circle cx="388" cy="115" r="2.5" fill="#1C0C14"/><circle cx="396" cy="115" r="2.5" fill="#1C0C14"/>

          <circle cx="808" cy="116" r="10"/><rect x="802" y="123" width="12" height="6" rx="1"/>
          <circle cx="804" cy="115" r="2.5" fill="#1C0C14"/><circle cx="812" cy="115" r="2.5" fill="#1C0C14"/>
        </g>
        <!-- Spectral violet-crimson hanging crypt lanterns -->
        <g>
          <circle cx="436" cy="176" r="20" fill="#F43F5E" opacity="0.28"/>
          <rect x="428" y="164" width="16" height="24" rx="4" fill="#FDA4AF" stroke="#4C0519" stroke-width="2"/>
          <line x1="436" y1="146" x2="436" y2="164" stroke="#1C0C14" stroke-width="2.5"/>

          <circle cx="764" cy="176" r="20" fill="#F43F5E" opacity="0.28"/>
          <rect x="756" y="164" width="16" height="24" rx="4" fill="#FDA4AF" stroke="#4C0519" stroke-width="2"/>
          <line x1="764" y1="146" x2="764" y2="164" stroke="#1C0C14" stroke-width="2.5"/>
        </g>
      ` },
      golden_fields: { svg: `
        <!-- Weathered sandstone savannah monoliths with carved golden sun-discs -->
        <g stroke="#3B2108" stroke-width="2.4" stroke-linejoin="round">
          <polygon points="356,318 378,66 436,66 456,318" fill="#8A602B"/>
          <polygon points="744,318 764,66 822,66 844,318" fill="#8A602B"/>
          <!-- Sun-carved capital blocks -->
          <rect x="366" y="54" width="80" height="16" rx="3" fill="#C49345"/>
          <rect x="754" y="54" width="80" height="16" rx="3" fill="#C49345"/>
          <circle cx="406" cy="126" r="14" fill="#FDE68A" stroke="#784B14" stroke-width="2"/>
          <circle cx="794" cy="126" r="14" fill="#FDE68A" stroke="#784B14" stroke-width="2"/>
        </g>
        <!-- Carved tribal chevron reliefs -->
        <g stroke="#FDE68A" stroke-width="2" fill="none" opacity="0.65">
          <polyline points="388,168 406,154 424,168"/><polyline points="388,190 406,176 424,190"/>
          <polyline points="776,168 794,154 812,168"/><polyline points="776,190 794,176 812,190"/>
        </g>
        <!-- Tall swaying golden savannah grass tufts at pillar bases -->
        <g fill="#D9A74A" stroke="#5C3A12" stroke-width="1.4" stroke-linejoin="round">
          <path d="M326,318 Q334,264 352,256 Q346,288 356,318 Z"/>
          <path d="M348,318 Q364,258 380,264 Q370,294 378,318 Z" fill="#FACC15"/>
          <path d="M874,318 Q866,264 848,256 Q854,288 844,318 Z"/>
          <path d="M852,318 Q836,258 820,264 Q830,294 822,318 Z" fill="#FACC15"/>
        </g>
      ` },
      lava_cavern: { svg: `
        <!-- Jagged charred basalt cavern arch with glowing orange magma veins -->
        <path d="M332,320 Q412,34 600,24 Q788,34 868,320 L758,320 Q720,118 600,104 Q480,118 442,320 Z" fill="#240B07" stroke="#0E0402" stroke-width="3"/>
        <!-- Pulsing magma veins cracked into the basalt arch -->
        <g fill="none" stroke="#FF6B35" stroke-width="2.6" stroke-linecap="round" opacity="0.88">
          <path d="M382,254 L412,216 L396,172 L434,132"/>
          <path d="M818,254 L788,216 L804,172 L766,132"/>
          <path d="M518,74 L548,96 L584,82" stroke="#FDE047" stroke-width="2"/>
          <path d="M682,74 L652,96 L616,82" stroke="#FDE047" stroke-width="2"/>
        </g>
        <!-- Hanging volcanic stalactites -->
        <g fill="#1A0704" stroke="#FF5500" stroke-width="1.3" stroke-linejoin="round">
          <polygon points="486,102 498,148 510,102"/>
          <polygon points="586,96 600,152 614,96"/>
          <polygon points="690,102 702,148 714,102"/>
        </g>
        <!-- Bubbling lava pools flanking the cavern bases -->
        <g>
          <ellipse cx="384" cy="314" rx="44" ry="10" fill="#FF6B00" stroke="#7C2D12" stroke-width="2"/>
          <circle cx="372" cy="308" r="5" fill="#FEF08A"/>
          <circle cx="398" cy="312" r="3.5" fill="#FDE047"/>
          <ellipse cx="816" cy="314" rx="44" ry="10" fill="#FF6B00" stroke="#7C2D12" stroke-width="2"/>
          <circle cx="828" cy="308" r="5" fill="#FEF08A"/>
          <circle cx="802" cy="312" r="3.5" fill="#FDE047"/>
        </g>
      ` },
      coral_abyss: { svg: `
        <!-- Barnacle-encrusted sunken ocean stone arch -->
        <path d="M362,318 C362,110 472,42 600,42 C728,42 838,110 838,318 L758,318 C758,158 694,96 600,96 C506,96 442,158 442,318 Z" fill="#0F4C57" stroke="#2DD4BF" stroke-width="2.4" opacity="0.92"/>
        <!-- Vibrant coral clusters & glowing bioluminescent sea anemones clinging to arch -->
        <g stroke="#062930" stroke-width="1.6" stroke-linejoin="round">
          <path d="M368,210 Q342,188 358,168 Q376,184 388,162 Q404,186 414,214 Z" fill="#F472B6"/>
          <path d="M832,210 Q858,188 842,168 Q824,184 812,162 Q796,186 786,214 Z" fill="#FB923C"/>
          <!-- Giant clam shells with glowing pearls at column bases -->
          <path d="M342,316 Q368,284 398,316 Z" fill="#C084FC"/>
          <circle cx="370" cy="306" r="7" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="2"/>
          <path d="M802,316 Q832,284 858,316 Z" fill="#C084FC"/>
          <circle cx="830" cy="306" r="7" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="2"/>
        </g>
        <!-- Glowing cyan bioluminescent polyps along the top arch -->
        <g fill="#67E8F9" opacity="0.88">
          <circle cx="486" cy="84" r="4"/><circle cx="534" cy="64" r="4.5"/>
          <circle cx="600" cy="56" r="5.5"/><circle cx="666" cy="64" r="4.5"/><circle cx="714" cy="84" r="4"/>
        </g>
      ` }
    };

    const WORLD_CREATURE_PROFILES = {
      mount_olympus: { mode: 'fly', kind: 'bird' },
      arctic_tundra: { mode: 'polar_bear', kind: 'bear' },
      ice_citadel: { mode: 'polar_bear', kind: 'bear' },
      jungle_temple: { mode: 'fly', kind: 'bird' },
      evil_castle: { mode: 'fly', kind: 'bat' },
      star_sky: { mode: 'fly', kind: 'fly' },
      blood_moon: { mode: 'fly', kind: 'fly' },
      golden_fields: { mode: 'run', kind: 'lion' },
      lava_cavern: { mode: 'fly', kind: 'drake' },
      coral_abyss: { mode: 'swim', kind: 'fish' }
    };

    const ARCTIC_WORLD_IDS = new Set(['arctic_tundra', 'ice_citadel']);
    const MYTHIC_WORLD_IDS = new Set(['mount_olympus', 'jungle_temple', 'evil_castle', 'star_sky', 'blood_moon']);
    const POLAR_BEAR_SPAWN_CHANCE = 0.14;
    const GRIFFIN_SPAWN_CHANCE = 0.08;
    const BALD_EAGLE_SPAWN_CHANCE = 0.15;
    const MIXED_TYPES_CHANCE = 0.22;

    const CREATURE_THREAT_SCALE = {
      bear: 2.65,
      griffin: 2.25,
      eagle: 1.95,
      lion: 1.78,
      guard: 1.45,
      drake: 1.52,
      bat: 0.92,
      bird: 0.82,
      fish: 0.62,
      fly: 0.42
    };

    let creatureAnimId = null;
    let creatureEntities = [];
    let creatureLastTs = 0;
    let creaturesPaused = false;
    let fleeAllCreatures = false;

    function clearCreatureSplats() {
      const layer = document.getElementById('creature-splat-layer');
      if (layer) layer.innerHTML = '';
    }

    function setCreaturesPaused(paused) {
      creaturesPaused = paused;
      const layer = document.getElementById('creatures-layer');
      if (layer) layer.classList.toggle('creatures-paused', paused);
      if (paused && typeof stopAmbientAnimalSounds === 'function') {
        stopAmbientAnimalSounds();
      }
    }

    function createCreatureSvg(kind, idx, opts = {}) {
      if (kind === 'bear') {
        const menacing = !!opts.menacing;
        if (menacing) {
          return `
            <div class="creature-sprite-wrap" style="width:154px;height:167px;">
              <div class="creature-ground-shadow" style="width:84%;height:17px;bottom:-5px;"></div>
              <img src="assets/creatures/bear_menacing.png" alt="" class="creature-sprite-img sprite-bear-menace" style="width:154px;height:167px;" draggable="false" decoding="async" />
            </div>`;
        }
        return `
          <div class="creature-sprite-wrap" style="width:174px;height:101px;">
            <div class="creature-ground-shadow" style="width:88%;height:16px;bottom:-5px;"></div>
            <div class="rig-bear" style="width:174px;height:101px;">
              <div class="rig-bear-chassis">
                <img src="assets/creatures/rigged/bear_leg_br.png" alt="" class="bear-layer-leg-br" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/bear_leg_fr.png" alt="" class="bear-layer-leg-fr" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/bear_torso.png" alt="" class="bear-layer-torso" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/bear_leg_bl.png" alt="" class="bear-layer-leg-bl" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/bear_leg_fl.png" alt="" class="bear-layer-leg-fl" draggable="false" decoding="async" />
              </div>
            </div>
          </div>`;
      }
      if (kind === 'eagle') {
        return `
          <div class="creature-rig rig-eagle" style="width:146px;height:125px;">
            <img src="assets/creatures/rigged/eagle_wing_far.png" alt="" class="rig-wing-far" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/eagle_body.png" alt="" class="rig-body" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/eagle_wing_near.png" alt="" class="rig-wing-near" draggable="false" decoding="async" />
          </div>`;
      }
      if (kind === 'griffin') {
        return `
          <div class="creature-rig rig-griffin griffin-aura" style="width:144px;height:142px;">
            <img src="assets/creatures/rigged/griffin_wing_far.png" alt="" class="rig-wing-far" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/griffin_body.png" alt="" class="rig-body" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/griffin_wing_near.png" alt="" class="rig-wing-near" draggable="false" decoding="async" />
          </div>`;
      }
      if (kind === 'guard') {
        return `
          <div class="creature-sprite-wrap" style="width:96px;height:106px;">
            <div class="creature-ground-shadow" style="width:72%;height:14px;bottom:-4px;"></div>
            <div class="rig-guard" style="width:96px;height:106px;">
              <div class="rig-guard-chassis">
                <img src="assets/creatures/rigged/guard_cape.png" alt="" class="guard-layer-cape" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/guard_leg_back.png" alt="" class="guard-layer-leg-back" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/guard_spear_arm.png" alt="" class="guard-layer-spear-arm" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/guard_leg_front.png" alt="" class="guard-layer-leg-front" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/guard_torso.png" alt="" class="guard-layer-torso" draggable="false" decoding="async" />
              </div>
            </div>
          </div>`;
      }
      if (kind === 'lion') {
        return `
          <div class="creature-sprite-wrap" style="width:154px;height:80px;">
            <div class="creature-ground-shadow lion-ground-shadow" style="width:86%;height:15px;bottom:-5px;"></div>
            <div class="rig-lion" style="width:154px;height:80px;">
              <div class="rig-lion-chassis">
                <img src="assets/creatures/rigged/lion_tail.png" alt="" class="lion-layer-tail" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/lion_leg_br.png" alt="" class="lion-layer-leg-br" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/lion_leg_fr.png" alt="" class="lion-layer-leg-fr" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/lion_torso.png" alt="" class="lion-layer-torso" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/lion_leg_bl.png" alt="" class="lion-layer-leg-bl" draggable="false" decoding="async" />
                <img src="assets/creatures/rigged/lion_leg_fl.png" alt="" class="lion-layer-leg-fl" draggable="false" decoding="async" />
              </div>
            </div>
          </div>`;
      }
      if (kind === 'fish') {
        const hueShifts = [0, 34, -26, 148];
        const hue = hueShifts[idx % hueShifts.length];
        const filterStyle = hue ? `filter:hue-rotate(${hue}deg);` : '';
        return `
          <div class="creature-sprite-wrap">
            <img src="assets/creatures/fish.png" alt="" class="creature-sprite-img sprite-fish-swim" style="width:96px;${filterStyle}" draggable="false" decoding="async" />
          </div>`;
      }
      if (kind === 'bat') {
        return `
          <div class="creature-rig rig-bat" style="width:108px;height:63px;">
            <img src="assets/creatures/rigged/bat_wing_far.png" alt="" class="rig-wing-far" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/bat_body.png" alt="" class="rig-body" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/bat_wing_near.png" alt="" class="rig-wing-near" draggable="false" decoding="async" />
          </div>`;
      }
      if (kind === 'drake') {
        return `
          <div class="creature-rig rig-drake" style="width:142px;height:107px;">
            <img src="assets/creatures/rigged/drake_wing_far.png" alt="" class="rig-wing-far" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/drake_body.png" alt="" class="rig-body" draggable="false" decoding="async" />
            <img src="assets/creatures/rigged/drake_wing_near.png" alt="" class="rig-wing-near" draggable="false" decoding="async" />
          </div>`;
      }
      if (kind === 'fly') {
        return `
          <svg width="38" height="28" viewBox="0 0 44 32">
            <ellipse class="svg-wing-l" cx="15" cy="10" rx="9" ry="5" fill="#E2E8F0" opacity="0.72"/>
            <ellipse class="svg-wing-r" cx="29" cy="10" rx="9" ry="5" fill="#E2E8F0" opacity="0.72"/>
            <ellipse cx="22" cy="18" rx="9" ry="6" fill="#1F2937"/>
          </svg>`;
      }
      return `
        <svg width="78" height="50" viewBox="0 0 88 56">
          <!-- Far sweeping wing -->
          <g class="eagle-wing-far">
            <path d="M46,28 C54,14 66,8 80,10 Q72,20 62,28 Z" fill="#CBD5E1" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>
          </g>
          <!-- Fanned tail -->
          <path class="eagle-tail-fan" d="M28,31 L10,27 L14,34 L10,39 L28,36 Z" fill="#E2E8F0" stroke="#475569" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Sleek bird body & head -->
          <path d="M26,33 C32,22 52,20 66,28 C60,38 38,40 26,33 Z" fill="#FFFFFF" stroke="#475569" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M36,35 Q48,38 60,32" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
          <!-- Beak & eye -->
          <polygon points="65,26 76,29 65,32" fill="#F59E0B" stroke="#92400E" stroke-width="1.3" stroke-linejoin="round"/>
          <circle cx="60" cy="27.5" r="2" fill="#0F172A"/>
          <circle cx="60.6" cy="27" r="0.7" fill="#FFFFFF"/>
          <!-- Near sweeping feathered wing -->
          <g class="eagle-wing-near">
            <path d="M44,30 C36,14 22,8 8,12 Q18,24 32,32 Z" fill="#F8FAFC" stroke="#475569" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M40,29 L16,16 M38,31 L22,24" stroke="#94A3B8" stroke-width="1.2" opacity="0.7"/>
          </g>
        </svg>`;
    }

    function spawnCreatureEscapeSplats() {
      const layer = document.getElementById('creature-splat-layer');
      const cLayer = document.getElementById('creatures-layer');
      if (!layer || !creatureEntities.length) return;
      layer.innerHTML = '';

      const w = cLayer ? cLayer.clientWidth || 960 : 960;
      const h = cLayer ? cLayer.clientHeight || 420 : 420;
      const toned = splatIntensity === 'toned';
      let maxWeight = 0;

      creatureEntities.slice(0, 8).forEach((e, idx) => {
        const kind = e.kind || 'bird';
        const rawX = e.isGround ? e.x : (e.x + 48);
        const rawY = e.isGround ? ((e.footY || e.y) - (e.boxH || 90) * (e.scale || 1) * 0.45) : (e.y + 34);
        const cx = Math.max(80, Math.min(w - 80, rawX));
        const cy = Math.max(70, Math.min(h - 54, rawY));

        let tier = 'medium';
        if (kind === 'fly') tier = 'tiny';
        else if (kind === 'fish') tier = 'aquatic';
        else if (kind === 'bear' || kind === 'griffin' || kind === 'lion') tier = 'large';

        const palette = {
          tiny:    { main: '#2B2523', accent: '#524944', ring: 'rgba(148,163,184,0.45)', size: 42, weight: 0.5 },
          aquatic: { main: '#147A8A', accent: '#BAE6FD', ring: 'rgba(56,189,248,0.62)',  size: 72, weight: 1.0 },
          medium:  { main: kind === 'eagle' ? '#6B4E35' : '#475569', accent: '#FDE68A', ring: 'rgba(248,250,252,0.52)', size: 88, weight: 1.4 },
          large:   kind === 'bear'
            ? { main: '#64748B', accent: '#E0F2FE', ring: 'rgba(186,230,253,0.75)', size: 142, weight: 2.6 }
            : kind === 'griffin'
              ? { main: '#7C2D12', accent: '#FACC15', ring: 'rgba(250,204,21,0.75)',  size: 146, weight: 2.8 }
              : { main: '#78350F', accent: '#F59E0B', ring: 'rgba(251,191,36,0.68)',  size: 126, weight: 2.2 }
        }[tier];

        maxWeight = Math.max(maxWeight, palette.weight);

        const ring = document.createElement('div');
        ring.className = 'creature-impact-ring';
        ring.style.left = `${cx}px`;
        ring.style.top = `${cy}px`;
        ring.style.width = `${palette.size * 0.9}px`;
        ring.style.height = `${palette.size * 0.55}px`;
        ring.style.setProperty('--ring-color', palette.ring);
        layer.appendChild(ring);

        const decal = document.createElement('div');
        decal.className = 'creature-splat-decal';
        decal.style.left = `${cx}px`;
        decal.style.top = `${cy}px`;
        decal.style.width = `${palette.size}px`;
        decal.style.height = `${Math.round(palette.size * 0.72)}px`;
        decal.style.setProperty('--srot', `${((idx * 47) % 60) - 30}deg`);
        if (toned) decal.style.opacity = '0.68';

        if (tier === 'tiny') {
          decal.innerHTML = `<svg viewBox="0 0 80 60" class="w-full h-full"><circle cx="40" cy="30" r="8" fill="${palette.main}"/><circle cx="24" cy="22" r="4" fill="${palette.accent}"/><circle cx="56" cy="38" r="5" fill="${palette.main}"/><circle cx="48" cy="18" r="3" fill="${palette.accent}"/></svg>`;
        } else if (tier === 'aquatic') {
          decal.innerHTML = `<svg viewBox="0 0 120 84" class="w-full h-full"><path d="M22,48 Q48,20 82,36 Q104,48 92,64 Q64,74 34,62 Z" fill="${palette.main}" opacity="0.88"/><circle cx="38" cy="32" r="5" fill="${palette.accent}" opacity="0.8"/><circle cx="78" cy="28" r="4" fill="${palette.accent}" opacity="0.72"/><circle cx="94" cy="54" r="6" fill="${palette.accent}" opacity="0.65"/></svg>`;
        } else if (tier === 'medium') {
          decal.innerHTML = `<svg viewBox="0 0 140 100" class="w-full h-full"><ellipse cx="70" cy="56" rx="44" ry="22" fill="${palette.main}" opacity="0.84"/><path d="M36,44 L22,28 M98,40 L116,28 M52,70 L42,84 M92,68 L106,82" stroke="${palette.accent}" stroke-width="5" stroke-linecap="round" opacity="0.78"/></svg>`;
        } else {
          decal.innerHTML = `<svg viewBox="0 0 200 140" class="w-full h-full"><path d="M24,78 Q56,34 108,46 Q164,52 178,86 Q150,118 96,112 Q46,118 24,78 Z" fill="${palette.main}" opacity="0.88"/><path d="M44,54 L26,34 M142,48 L168,26 M78,96 L64,122 M126,94 L148,120" stroke="${palette.accent}" stroke-width="6" stroke-linecap="round" opacity="0.75"/></svg>`;
        }

        layer.appendChild(decal);

        if (e.el) {
          e.el.style.transition = 'opacity 0.22s ease-out';
          e.el.style.opacity = '0.18';
        }
      });

      sfxCreatureCrush(maxWeight || 1);
    }

    // Organic Free-Soaring Bird AI: smooth circular thermals, mid-air turnarounds,
    // dramatic swoop dives down, climbs up, and natural off-screen exits & re-entries!
    function pickNextBirdManeuver(f, w, h, x, y) {
      f.maneuversDone = (f.maneuversDone || 0) + 1;
      // After 2-4 in-sky maneuvers, let the bird soar cleanly off-screen then re-enter fresh
      if (f.maneuversDone >= f.maxManeuvers) {
        f.state = 'exit';
        f.timer = 4.0;
        const exitRight = Math.cos(f.angle) >= 0;
        f.targetAngle = exitRight ? ((Math.random() - 0.5) * 0.28) : (Math.PI + (Math.random() - 0.5) * 0.28);
        f.targetSpeed = f.baseSpeed * 1.12;
        return;
      }

      const tooHigh = y < h * 0.14;
      const tooLow = y > h * 0.36;
      const nearLeft = x < w * 0.22;
      const nearRight = x > w * 0.78;

      const roll = Math.random();
      if (tooHigh && roll < 0.65) {
        // Dramatic dive down from high altitude!
        f.state = 'dive';
        f.timer = 1.15 + Math.random() * 0.95;
        const goRight = nearLeft ? true : (nearRight ? false : (Math.cos(f.angle) >= 0));
        f.targetAngle = goRight ? (0.42 + Math.random() * 0.22) : (Math.PI - (0.42 + Math.random() * 0.22));
        f.targetSpeed = f.baseSpeed * 1.38;
      } else if (tooLow && roll < 0.72) {
        // Graceful swoop climb back up!
        f.state = 'climb';
        f.timer = 1.2 + Math.random() * 1.0;
        const goRight = nearLeft ? true : (nearRight ? false : (Math.cos(f.angle) >= 0));
        f.targetAngle = goRight ? -(0.40 + Math.random() * 0.22) : (Math.PI + (0.40 + Math.random() * 0.22));
        f.targetSpeed = f.baseSpeed * 0.86;
      } else if (roll < 0.38) {
        // Wide circular thermal loop!
        f.state = 'circle';
        f.timer = 2.4 + Math.random() * 2.1;
        f.turnRate = (Math.random() < 0.5 ? 1 : -1) * (0.95 + Math.random() * 0.55);
        f.targetSpeed = f.baseSpeed * (0.94 + Math.random() * 0.16);
      } else if (roll < 0.62) {
        // Mid-air sweeping turnaround (banks smoothly 180° back across the sky!)
        f.state = 'turnaround';
        f.timer = 1.6 + Math.random() * 0.9;
        f.turnRate = (y > h * 0.26 ? -1 : 1) * (Math.cos(f.angle) >= 0 ? 1 : -1) * (1.55 + Math.random() * 0.45);
        f.targetSpeed = f.baseSpeed * 0.96;
      } else if (roll < 0.82) {
        // Predatory swoop dive down
        f.state = 'dive';
        f.timer = 1.05 + Math.random() * 0.85;
        const goRight = nearLeft ? true : (nearRight ? false : (Math.cos(f.angle) >= 0));
        f.targetAngle = goRight ? (0.36 + Math.random() * 0.22) : (Math.PI - (0.36 + Math.random() * 0.22));
        f.targetSpeed = f.baseSpeed * 1.35;
      } else {
        // Thermal climb up
        f.state = 'climb';
        f.timer = 1.1 + Math.random() * 0.85;
        const goRight = nearLeft ? true : (nearRight ? false : (Math.cos(f.angle) >= 0));
        f.targetAngle = goRight ? -(0.34 + Math.random() * 0.22) : (Math.PI + (0.34 + Math.random() * 0.22));
        f.targetSpeed = f.baseSpeed * 0.88;
      }
    }

    function initFlightPass(e, w, h, spawnInside = false) {
      const margin = e.kind === 'bird' ? 150 : 240;
      const isLarge = e.kind === 'eagle' || e.kind === 'griffin' || e.kind === 'drake';
      const baseSpeed = isLarge ? (150 + Math.random() * 55) : (125 + Math.random() * 50);
      const fromLeft = Math.random() < 0.5;
      const startX = spawnInside
        ? w * (0.14 + Math.random() * 0.72)
        : (fromLeft ? -margin : (w + margin));
      const startY = h * (0.09 + Math.random() * 0.26);
      const startAngle = fromLeft
        ? ((Math.random() - 0.5) * 0.42)
        : (Math.PI + (Math.random() - 0.5) * 0.42);

      e.flight = {
        state: 'enter',
        angle: startAngle,
        targetAngle: startAngle,
        turnRate: 0,
        speed: baseSpeed,
        baseSpeed,
        targetSpeed: baseSpeed,
        timer: spawnInside ? (0.35 + Math.random() * 0.6) : (1.1 + Math.random() * 0.7),
        maneuversDone: 0,
        maxManeuvers: 3 + Math.floor(Math.random() * 3),
        cooldown: 0
      };
      e.x = startX;
      e.y = startY;
      e.facing = Math.cos(startAngle) >= 0 ? 1 : -1;
    }

    function wrapAngleDiff(target, current) {
      let d = (target - current) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function stepBirdFlight(e, w, h, dt) {
      if (!e.flight) initFlightPass(e, w, h, false);
      const f = e.flight;
      const margin = e.kind === 'bird' ? 160 : 250;

      if (f.cooldown > 0) {
        f.cooldown -= dt;
        if (f.cooldown <= 0) initFlightPass(e, w, h, false);
        return;
      }

      f.timer -= dt;
      if (f.timer <= 0 && f.state !== 'exit') {
        pickNextBirdManeuver(f, w, h, e.x, e.y);
      }

      // Apply organic turning based on maneuver state
      if (f.state === 'circle' || f.state === 'turnaround') {
        f.angle += f.turnRate * dt;
        // Gently pull back inside vertical sky bounds while circling so birds stay framed in the sky
        const vyNow = Math.sin(f.angle);
        if (e.y < h * 0.06 && vyNow < 0) f.angle += (Math.cos(f.angle) >= 0 ? 1 : -1) * 2.2 * dt;
        if (e.y > h * 0.44 && vyNow > 0) f.angle -= (Math.cos(f.angle) >= 0 ? 1 : -1) * 2.2 * dt;
      } else {
        const diff = wrapAngleDiff(f.targetAngle, f.angle);
        const maxTurn = (f.state === 'dive' || f.state === 'climb') ? 2.4 : 1.8;
        f.angle += Math.max(-maxTurn * dt, Math.min(maxTurn * dt, diff * 2.6 * dt));
      }

      // Soft sky ceiling/floor pull-up safety during dives & climbs
      if (f.state !== 'exit') {
        const vyDir = Math.sin(f.angle);
        if (e.y > h * 0.43 && vyDir > 0.12) {
          // Smoothly pull out of dive into a soaring climb!
          f.state = 'climb';
          f.timer = 1.1 + Math.random() * 0.8;
          const goRight = Math.cos(f.angle) >= 0;
          f.targetAngle = goRight ? -0.38 : (Math.PI + 0.38);
          f.targetSpeed = f.baseSpeed * 0.92;
        } else if (e.y < h * 0.05 && vyDir < -0.12) {
          // Smoothly level off or swoop down from the top!
          f.state = 'dive';
          f.timer = 1.0 + Math.random() * 0.8;
          const goRight = Math.cos(f.angle) >= 0;
          f.targetAngle = goRight ? 0.36 : (Math.PI - 0.36);
          f.targetSpeed = f.baseSpeed * 1.28;
        }
        // Soft horizontal edge bank-back if not exiting yet
        if (e.x < w * 0.06 && Math.cos(f.angle) < -0.25 && f.state !== 'enter') {
          f.state = 'circle';
          f.timer = 1.5;
          f.turnRate = (e.y > h * 0.24 ? 1 : -1) * 1.55;
        } else if (e.x > w * 0.94 && Math.cos(f.angle) > 0.25 && f.state !== 'enter') {
          f.state = 'circle';
          f.timer = 1.5;
          f.turnRate = (e.y > h * 0.24 ? -1 : 1) * 1.55;
        }
      }

      // Gravity-assisted airspeed smoothing (faster in dives, slower in climbs)
      const gravityMult = 1.0 + Math.sin(f.angle) * 0.22;
      const desiredSpd = Math.max(90, f.targetSpeed * gravityMult);
      f.speed += (desiredSpd - f.speed) * Math.min(1, dt * 3.0);

      // Horizontal ellipsis compression during vertical loops makes circular soaring feel spacious & natural
      const vx = Math.cos(f.angle) * f.speed;
      const vy = Math.sin(f.angle) * f.speed * 0.58;
      e.x += vx * dt;
      e.y += vy * dt;

      if (Math.abs(vx) > 12) {
        e.facing = vx >= 0 ? 1 : -1;
      }

      // Detect clean off-screen exit -> brief pause -> fresh re-entry!
      const exited = (e.x > w + margin && vx > 0) || (e.x < -margin && vx < 0) || e.y < -150 || e.y > h + 120;
      if (exited && f.state !== 'enter') {
        f.cooldown = 0.35 + Math.random() * 1.05;
      }
    }

    function getGroundCreatureBox(kind, bearPose) {
      if (kind === 'bear') {
        return bearPose === 'menacing' ? { w: 154, h: 167 } : { w: 174, h: 101 };
      }
      if (kind === 'lion') return { w: 154, h: 80 };
      if (kind === 'guard') return { w: 96, h: 106 };
      return { w: 120, h: 90 };
    }

    function getStageGroundBand(layer) {
      const h = layer ? (layer.clientHeight || window.innerHeight || 720) : (window.innerHeight || 720);
      let jaggerFeetY = null;
      const runnerWrap = document.getElementById('runner-wrap');
      if (layer && runnerWrap) {
        const lRect = layer.getBoundingClientRect();
        const rRect = runnerWrap.getBoundingClientRect();
        if (lRect.height > 80 && rRect.height > 40) {
          // Jagger's boot soles & planted contact shadow sit at y=94.5 in viewBox="0 0 88 104" (~90.9% down)
          jaggerFeetY = (rRect.top - lRect.top) + rRect.height * 0.909;
        }
      }
      if (jaggerFeetY === null || !Number.isFinite(jaggerFeetY)) {
        const deck = document.getElementById('floating-answer-deck');
        const trayH = (deck && deck.offsetHeight > 40) ? (deck.offsetHeight + 12) : 215;
        jaggerFeetY = h - trayH - 39;
      }
      // Keep every paw/boot strictly on the walkable foreground floor plane alongside Jagger
      const minY = Math.max(h * 0.65, jaggerFeetY - 22);
      const maxY = Math.min(h - 46, jaggerFeetY + 14);
      const safeMin = Math.min(minY, maxY);
      const safeMax = Math.max(minY, maxY);
      const clampedFeet = Math.max(safeMin, Math.min(safeMax, jaggerFeetY));
      return { feetY: clampedFeet, minY: safeMin, maxY: safeMax };
    }

    function reanchorGroundCreatures() {
      const layer = document.getElementById('creatures-layer');
      if (!layer || !creatureEntities.length) return;
      const w = layer.clientWidth || 960;
      const band = getStageGroundBand(layer);
      for (const e of creatureEntities) {
        if (!e.isGround) continue;
        const depthT = typeof e.depthT === 'number' ? e.depthT : 0.55;
        e.footY = band.minY + (band.maxY - band.minY) * depthT;
        e.y = e.footY;
        e.homeY = e.footY;
        if (e.role === 'bear' && e.bearPose === 'menacing') {
          e.homeX = e.onLeftFlank ? w * 0.17 : w * 0.83;
          e.x = e.homeX;
        }
      }
    }

    function stepCreatures(ts) {
      if (!creatureLastTs) creatureLastTs = ts;
      const dt = Math.min(0.05, (ts - creatureLastTs) / 1000);
      creatureLastTs = ts;

      const layer = document.getElementById('creatures-layer');
      const w = layer ? layer.clientWidth || 960 : 960;
      const h = layer ? layer.clientHeight || 420 : 420;
      const groundBand = getStageGroundBand(layer);

      if (!creaturesPaused) {
        for (const e of creatureEntities) {
          const prevX = e.x;
          const prevY = e.y;
          e.phase += dt * 1.85 * e.speed;

          const isSoarer = e.kind === 'eagle' || e.kind === 'griffin' || e.kind === 'drake' || e.kind === 'bird';

          if (e.isGround) {
            const depthT = typeof e.depthT === 'number' ? e.depthT : 0.55;
            e.footY = groundBand.minY + (groundBand.maxY - groundBand.minY) * depthT;
            e.y = e.footY;
          }

          if (fleeAllCreatures) {
            e.fleeVx = (e.fleeVx || 340) + dt * 420;
            e.x += e.fleeVx * dt;
            e.facing = 1;
          } else if (e.role === 'bear' && e.bearPose === 'menacing') {
            // Subtle organic weight shift while roaring upright on the foreground snow/ice floor
            e.x = e.homeX + Math.sin(e.phase * 0.38) * 2.2 + Math.sin(e.phase * 0.91 + 1.1) * 1.1;
          } else if (e.role === 'bear') {
            // Heavy, weighted 4-beat prowl planted firmly along the snow/ice floor plane
            const cadence = 0.88 + 0.16 * Math.sin(e.phase * 2.1);
            e.x += e.vx * 0.46 * cadence * e.facing * dt;
            if (e.facing === 1 && e.x > w + 280) { e.facing = -1; e.x = w + 260; }
            if (e.facing === -1 && e.x < -280) { e.facing = 1; e.x = -260; }
          } else if (e.role === 'run') {
            // Athletic gallop surge for lion & measured cadence for marching guard along the floor plane
            const baseMult = e.kind === 'lion' ? 1.05 : 0.54;
            const strideSurge = e.kind === 'lion'
              ? (0.84 + 0.28 * Math.sin(e.phase * 3.1))
              : (0.92 + 0.12 * Math.sin(e.phase * 2.4));
            e.x += e.vx * baseMult * strideSurge * e.facing * dt;
            if (e.facing === 1 && e.x > w + 240) { e.facing = -1; e.x = w + 220; }
            if (e.facing === -1 && e.x < -240) { e.facing = 1; e.x = -220; }
          } else if (isSoarer) {
            stepBirdFlight(e, w, h, dt);
          } else if (e.role === 'swim') {
            // Natural burst-and-coast fish propulsion (tail kick -> smooth glide -> next kick)
            e.burstTimer = (e.burstTimer || 0) - dt;
            if (e.burstTimer <= 0) {
              e.burstVel = 1.48 + Math.random() * 0.28;
              e.burstTimer = 1.15 + Math.random() * 0.95;
            }
            e.burstVel = 0.42 + ((e.burstVel || 0.8) - 0.42) * Math.exp(-dt * 2.4);
            e.x += e.vx * 0.68 * e.burstVel * e.facing * dt;
            e.y = e.homeY + Math.sin(e.phase * 0.56) * 10 + Math.sin(e.phase * 1.24 + 0.9) * 4;
            if (e.facing === 1 && e.x > w + 160) { e.facing = -1; e.x = w + 140; }
            if (e.facing === -1 && e.x < -180) { e.facing = 1; e.x = -160; }
          } else if (e.kind === 'bat') {
            // Erratic darting & fluttering nocturnal bat flight
            const dartBurst = 0.76 + 0.52 * Math.max(0, Math.sin(e.phase * 1.35 + 0.7));
            e.x += e.vx * 1.04 * dartBurst * e.facing * dt;
            e.y = e.homeY + Math.sin(e.phase * 1.45) * 16 + Math.sin(e.phase * 3.4 + 1.8) * 7.5;
            if (e.facing === 1 && e.x > w + 240) {
              e.facing = -1; e.x = w + 220; e.homeY = h * (0.10 + Math.random() * 0.28);
            }
            if (e.facing === -1 && e.x < -280) {
              e.facing = 1; e.x = -260; e.homeY = h * (0.10 + Math.random() * 0.28);
            }
          } else {
            // Tiny ambient fly drift
            e.x += e.vx * 0.65 * e.facing * dt;
            e.y = e.homeY + Math.sin(e.phase * 1.2) * 12;
            if (e.facing === 1 && e.x > w + 120) { e.facing = -1; e.x = w + 100; }
            if (e.facing === -1 && e.x < -120) { e.facing = 1; e.x = -100; }
          }

          if (e.isGround) {
            // Bottom-center foot anchor: paws/boots stay locked to (e.x, e.footY) at every scale & facing!
            const tx = e.x - e.boxW * 0.5;
            const ty = e.footY - e.boxH;
            e.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scaleX(${(e.facing * e.scale).toFixed(3)}) scaleY(${e.scale.toFixed(3)})`;
          } else {
            // Smoothed velocity-aligned natural banking for flyers & swimmers (expressive dives & climbs!)
            let targetTilt = 0;
            const isAirOrSwim = isSoarer || e.role === 'fly' || e.role === 'swim';
            if (isAirOrSwim && dt > 0.001) {
              const dx = Math.abs(e.x - prevX);
              const dy = e.y - prevY;
              if (dx > 0.04 || Math.abs(dy) > 0.04) {
                const rawAngle = Math.atan2(dy, Math.max(0.25, dx)) * (180 / Math.PI);
                targetTilt = Math.max(-26, Math.min(26, rawAngle * 0.82));
              }
            }
            e.tilt = (e.tilt || 0) + (targetTilt - (e.tilt || 0)) * Math.min(1, dt * 7.0);
            e.el.style.transform = `translate3d(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px, 0) scaleX(${e.facing * e.scale}) scaleY(${e.scale}) rotate(${e.tilt.toFixed(1)}deg)`;
          }
        }
      }

      creatureAnimId = requestAnimationFrame(stepCreatures);
    }

    function renderWorldCreatures(worldId, rng) {
      if (creatureAnimId) { cancelAnimationFrame(creatureAnimId); creatureAnimId = null; }
      creatureEntities = [];
      fleeAllCreatures = false;
      setCreaturesPaused(false);
      clearCreatureSplats();

      const layer = document.getElementById('creatures-layer');
      if (!layer) return;
      layer.innerHTML = '';

      const profile = WORLD_CREATURE_PROFILES[worldId] || WORLD_CREATURE_PROFILES.jungle_temple;
      const isArctic = ARCTIC_WORLD_IDS.has(worldId);
      const isMythic = MYTHIC_WORLD_IDS.has(worldId);

      const countRoll = rng();
      let count = countRoll < 0.16 ? 0
        : countRoll < 0.44 ? 1
        : countRoll < 0.66 ? 2
        : countRoll < 0.82 ? 3
        : countRoll < 0.91 ? 4
        : countRoll < 0.96 ? 5 : 6;

      const isUnderwater = worldId === 'coral_abyss';
      const isLava = worldId === 'lava_cavern';
      const allowMixedTypes = count >= 2 && !isUnderwater && rng() < MIXED_TYPES_CHANCE;
      const secondaryPool = isArctic
        ? ['bird', 'bear']
        : isLava
          ? ['drake', 'bat', 'fly']
          : worldId === 'jungle_temple'
            ? ['bird', 'lion', 'guard', 'fly']
            : isMythic
              ? ['bird', 'bat', 'guard', 'fly']
              : ['bird', 'lion', 'fly'];

      const w = layer.clientWidth || 960;
      const h = layer.clientHeight || 420;
      const groundBand = getStageGroundBand(layer);
      const spawnPolarBear = isArctic && rng() < POLAR_BEAR_SPAWN_CHANCE;
      let polarBearsSpawned = 0;

      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'creature-node';
        let role = profile.mode;
        let cKind = profile.kind;
        let bearPose = 'running';

        if (allowMixedTypes && i > 0 && rng() < 0.55) {
          cKind = secondaryPool[Math.floor(rng() * secondaryPool.length)];
          if (cKind === 'bear' && !isArctic) cKind = 'lion';
          if (cKind === 'bear' && polarBearsSpawned >= 1) cKind = 'bird';
          role = cKind === 'bear' ? 'bear' : (cKind === 'lion' || cKind === 'guard') ? 'run' : cKind === 'fish' ? 'swim' : 'fly';
          if (cKind === 'bear') {
            bearPose = rng() < 0.5 ? 'menacing' : 'running';
            polarBearsSpawned++;
          }
        } else if (isArctic && spawnPolarBear && polarBearsSpawned < 1) {
          role = 'bear';
          cKind = 'bear';
          bearPose = rng() < 0.65 ? 'menacing' : 'running';
          polarBearsSpawned++;
        } else if (isArctic) {
          role = 'fly';
          cKind = 'bird';
        }

        const isGround = role === 'run' || role === 'bear';
        const isSwim = role === 'swim';
        if (isGround) el.classList.add('creature-ground-node');
        if (cKind === 'bear') el.classList.add('creature-apex-bear');
        if (cKind === 'griffin') el.classList.add('creature-apex-griffin');
        if (cKind === 'eagle') el.classList.add('creature-apex-eagle');

        el.innerHTML = createCreatureSvg(cKind, i, { menacing: bearPose === 'menacing' });
        layer.appendChild(el);

        const onLeftFlank = rng() < 0.5;
        const homeX = role === 'bear' && bearPose === 'menacing'
          ? (onLeftFlank ? w * 0.17 : w * 0.83)
          : (80 + rng() * Math.max(120, w - 160));

        const depthT = role === 'bear'
          ? (bearPose === 'menacing' ? 0.72 : 0.55)
          : (0.18 + rng() * 0.72);
        const footY = groundBand.minY + (groundBand.maxY - groundBand.minY) * depthT;
        const homeY = isGround
          ? footY
          : isSwim
            ? h * (0.36 + rng() * 0.22)
            : h * (0.10 + rng() * 0.26);

        const box = getGroundCreatureBox(cKind, bearPose);
        const threatScale = CREATURE_THREAT_SCALE[cKind] || 1.0;
        const depthPerspective = isGround ? (0.91 + depthT * 0.13) : (0.92 + rng() * 0.18);
        const finalScale = cKind === 'bear'
          ? (bearPose === 'menacing' ? 1.46 : 1.62)
          : threatScale * depthPerspective;

        if (isGround) {
          el.style.zIndex = String(12 + Math.round(depthT * 5));
        }

        const vx = role === 'bear' ? (105 + rng() * 55) : (role === 'run' ? 120 + rng() * 95 : 46 + rng() * 68);
        // Sync CSS leg stride duration to actual ground speed so paws/boots never ice-skate!
        if (cKind === 'lion') {
          const strideDur = Math.max(0.46, Math.min(0.66, 92 / vx));
          el.style.setProperty('--stride-dur', `${strideDur.toFixed(2)}s`);
        } else if (cKind === 'bear' && bearPose !== 'menacing') {
          const strideDur = Math.max(0.90, Math.min(1.26, 142 / vx));
          el.style.setProperty('--stride-dur', `${strideDur.toFixed(2)}s`);
        } else if (cKind === 'guard') {
          const strideDur = Math.max(0.64, Math.min(0.88, 124 / vx));
          el.style.setProperty('--stride-dur', `${strideDur.toFixed(2)}s`);
        }

        creatureEntities.push({
          el, role, kind: cKind, bearPose,
          isGround,
          onLeftFlank,
          depthT,
          boxW: box.w,
          boxH: box.h,
          footY,
          x: (role === 'run' || (role === 'bear' && bearPose === 'running')) ? (rng() * w) : homeX,
          y: homeY,
          homeX, homeY,
          vx,
          fleeVx: 0,
          tilt: 0,
          burstTimer: 0.4 + rng() * 1.1,
          burstVel: 0.85,
          phase: rng() * Math.PI * 2,
          speed: role === 'bear' && bearPose === 'menacing' ? 0.65 : (0.75 + rng() * 0.85),
          facing: (role === 'bear' && bearPose === 'menacing') ? (onLeftFlank ? 1 : -1) : (rng() < 0.5 ? -1 : 1),
          scale: finalScale
        });
      }

      const activeEagleCount = () => creatureEntities.filter(e => e.role === 'eagle').length;
      if (!isUnderwater && activeEagleCount() < 1 && rng() < BALD_EAGLE_SPAWN_CHANCE) {
        const eagleEl = document.createElement('div');
        eagleEl.className = 'creature-node creature-apex-eagle';
        eagleEl.dataset.creatureRole = 'eagle';
        eagleEl.style.zIndex = '14';
        eagleEl.innerHTML = createCreatureSvg('eagle', 0);
        layer.appendChild(eagleEl);
        creatureEntities.push({
          el: eagleEl, role: 'eagle', kind: 'eagle', bearPose: null,
          x: w * 0.5, y: h * 0.22, homeX: w * 0.5, homeY: h * 0.22,
          vx: 110, fleeVx: 0, phase: rng() * Math.PI * 2, speed: 1.05, facing: 1, scale: CREATURE_THREAT_SCALE.eagle
        });
      }

      if (isMythic && rng() < GRIFFIN_SPAWN_CHANCE) {
        const griffinEl = document.createElement('div');
        griffinEl.className = 'creature-node creature-apex-griffin';
        griffinEl.dataset.creatureRole = 'griffin';
        griffinEl.style.zIndex = '15';
        griffinEl.innerHTML = createCreatureSvg('griffin', 0);
        layer.appendChild(griffinEl);
        creatureEntities.push({
          el: griffinEl, role: 'griffin', kind: 'griffin', bearPose: null,
          x: w * 0.5, y: h * 0.20, homeX: w * 0.5, homeY: h * 0.20,
          vx: 125, fleeVx: 0, phase: rng() * Math.PI * 2, speed: 1.18, facing: 1, scale: CREATURE_THREAT_SCALE.griffin
        });
      }

      creatureEntities.forEach((ent, idx) => {
        if (ent.kind === 'eagle' || ent.kind === 'griffin' || ent.kind === 'drake' || ent.kind === 'bird') {
          initFlightPass(ent, w, h, idx === 0);
        }
      });

      creatureLastTs = 0;
      creatureAnimId = requestAnimationFrame(stepCreatures);
      if (creatureEntities.length && typeof startAmbientAnimalSounds === 'function') {
        startAmbientAnimalSounds();
      } else if (typeof stopAmbientAnimalSounds === 'function') {
        stopAmbientAnimalSounds();
      }
    }

    // Shuffled 10-world deck so EVERY biome has strictly equal 1/10 odds with zero unfair repeat streaks!
    let worldDeck = [];
    let lastDeckMode = '';
    let runWorlds = [];

    function pickWorldForRound(rng) {
      if (mode !== lastDeckMode || worldDeck.length === 0) {
        lastDeckMode = mode;
        worldDeck = HORIZON_WORLDS.slice();
        for (let i = worldDeck.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          const tmp = worldDeck[i];
          worldDeck[i] = worldDeck[j];
          worldDeck[j] = tmp;
        }
      }
      return worldDeck.pop();
    }

    function planRunWorlds(count) {
      runWorlds = [];
      for (let i = 0; i < count; i++) {
        const seedKey = mode === 'daily' ? `${activeDayKey}-r${i}` : `${Date.now()}-${i}-${Math.random()}`;
        const rng = mulberry32(hashDateString(seedKey));
        runWorlds.push(pickWorldForRound(rng));
      }
    }

    // Cartographic coordinates for all 10 biomes on the 900x520 Living Continent Map
    // Pins sit right at the foot of each illustrated biome landmark so both art & labels shine!
    const MAP_BIOME_COORDS = {
      arctic_tundra:  { x: 178, y: 122, labelDy: 20, labelAnchor: 'middle' },
      star_sky:       { x: 446, y: 108, labelDy: 20, labelAnchor: 'middle' },
      ice_citadel:    { x: 712, y: 122, labelDy: 20, labelAnchor: 'middle' },
      mount_olympus:  { x: 205, y: 248, labelDy: 20, labelAnchor: 'middle' },
      golden_fields:  { x: 428, y: 254, labelDy: 20, labelAnchor: 'middle' },
      evil_castle:    { x: 684, y: 244, labelDy: 20, labelAnchor: 'middle' },
      jungle_temple:  { x: 216, y: 386, labelDy: 20, labelAnchor: 'middle' },
      blood_moon:     { x: 458, y: 390, labelDy: 20, labelAnchor: 'middle' },
      lava_cavern:    { x: 702, y: 386, labelDy: 21, labelAnchor: 'middle' },
      coral_abyss:    { x: 334, y: 450, labelDy: 19, labelAnchor: 'middle' }
    };

    let isMapTransitioning = false;
    let mapAnimRafId = null;
    let mapHideTimerId = null;
    let mapFadeTimerId = null;

    function cancelMapTransition() {
      isMapTransitioning = false;
      if (mapAnimRafId) { cancelAnimationFrame(mapAnimRafId); mapAnimRafId = null; }
      if (mapHideTimerId) { clearTimeout(mapHideTimerId); mapHideTimerId = null; }
      if (mapFadeTimerId) { clearTimeout(mapFadeTimerId); mapFadeTimerId = null; }
      const overlay = document.getElementById('expedition-map-overlay');
      if (overlay) {
        overlay.classList.remove('map-visible', 'map-leaving');
        overlay.classList.add('hidden');
      }
    }

    function getMapCurveControlPoint(p1, p2) {
      const mx = (p1.x + p2.x) * 0.5;
      const my = (p1.y + p2.y) * 0.5;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 1;
      // Gentle perpendicular arc, clamped inside the map frame
      const arcAmt = Math.min(72, Math.max(26, dist * 0.22));
      const nx = -dy / dist;
      const ny = dx / dist;
      // Prefer arching upward/inward slightly for visual balance
      const sign = ny > 0.35 ? -1 : 1;
      const cx = Math.max(70, Math.min(830, mx + nx * arcAmt * sign));
      const cy = Math.max(55, Math.min(465, my + ny * arcAmt * sign));
      return { cx, cy };
    }

    function buildQuadPathD(p1, p2) {
      const { cx, cy } = getMapCurveControlPoint(p1, p2);
      return { d: `M ${p1.x},${p1.y} Q ${cx},${cy} ${p2.x},${p2.y}`, cx, cy };
    }

    function playMapTransition(fromIdx, toIdx, onComplete) {
      const overlay = document.getElementById('expedition-map-overlay');
      const fromWorld = runWorlds[fromIdx];
      const toWorld = runWorlds[toIdx];
      if (!overlay || !fromWorld || !toWorld) {
        if (typeof onComplete === 'function') onComplete();
        return;
      }

      cancelMapTransition();
      isMapTransitioning = true;

      // Preload next biome's painted backdrop immediately so there is zero flash on reveal
      const nextBackdrop = WORLD_BACKDROPS[toWorld.id];
      if (nextBackdrop) {
        const pre = new Image();
        pre.src = nextBackdrop;
      }

      const pFrom = MAP_BIOME_COORDS[fromWorld.id] || { x: 205, y: 234 };
      const pTo = MAP_BIOME_COORDS[toWorld.id] || { x: 424, y: 242 };

      // Update header banner
      const legLbl = document.getElementById('map-leg-label');
      const fromLbl = document.getElementById('map-from-name');
      const toLbl = document.getElementById('map-to-name');
      if (legLbl) legLbl.textContent = `Expedition Leg ${toIdx + 1} of ${rounds.length}`;
      if (fromLbl) fromLbl.textContent = fromWorld.name;
      if (toLbl) {
        toLbl.textContent = toWorld.name;
        toLbl.classList.remove('map-dest-landed');
      }

      // 1. Render previously completed expedition legs in faded crimson ink
      const pastGroup = document.getElementById('map-past-trails');
      if (pastGroup) {
        let pastHtml = '';
        for (let i = 0; i < fromIdx; i++) {
          const wA = runWorlds[i];
          const wB = runWorlds[i + 1];
          if (!wA || !wB) continue;
          const cA = MAP_BIOME_COORDS[wA.id];
          const cB = MAP_BIOME_COORDS[wB.id];
          if (!cA || !cB) continue;
          const { d } = buildQuadPathD(cA, cB);
          pastHtml += `<path d="${d}" fill="none" stroke="#8B1A1A" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="7 7" opacity="0.48"/>`;
        }
        pastGroup.innerHTML = pastHtml;
      }

      // 2. Render all 10 biome pins & cartographic labels
      const pinsGroup = document.getElementById('map-pins-layer');
      if (pinsGroup) {
        const visitedStatus = new Map();
        for (let i = 0; i <= fromIdx; i++) {
          const w = runWorlds[i];
          if (w) visitedStatus.set(w.id, results[i] ? (results[i].hit ? 'hit' : 'miss') : 'visited');
        }

        let pinsHtml = '';
        HORIZON_WORLDS.forEach(w => {
          const pt = MAP_BIOME_COORDS[w.id];
          if (!pt) return;
          const isFrom = w.id === fromWorld.id;
          const isTo = w.id === toWorld.id;
          const status = visitedStatus.get(w.id);

          let pinFill = '#E9D5AA';
          let pinStroke = '#5C3B1E';
          let pinR = 5.5;
          let labelFill = '#5C3B1E';
          let labelOpacity = '0.72';
          let labelSize = '10.5';
          let fontWeight = '700';

          if (status === 'hit') {
            pinFill = '#2E6F4E';
            pinStroke = '#173A28';
            pinR = 7;
            labelOpacity = '0.92';
          } else if (status === 'miss') {
            pinFill = '#991B1B';
            pinStroke = '#450A0A';
            pinR = 7;
            labelOpacity = '0.92';
          }
          if (isFrom) {
            pinR = 8;
            labelFill = '#3A1E0A';
            labelOpacity = '1';
            labelSize = '11.5';
            fontWeight = '900';
          }
          if (isTo) {
            pinFill = '#DC2626';
            pinStroke = '#450A0A';
            pinR = 8.5;
            labelFill = '#8B1A1A';
            labelOpacity = '1';
            labelSize = '12.5';
            fontWeight = '900';
          }

          pinsHtml += `<g class="map-pin" data-world="${w.id}">`;
          if (isTo) {
            pinsHtml += `<circle cx="${pt.x}" cy="${pt.y}" r="14" fill="#DC2626" opacity="0.16"/>`;
          }
          pinsHtml += `<circle cx="${pt.x}" cy="${pt.y}" r="${pinR}" fill="${pinFill}" stroke="${pinStroke}" stroke-width="2"/>`;
          if (status === 'hit') {
            pinsHtml += `<path d="M${pt.x - 3},${pt.y} L${pt.x - 0.5},${pt.y + 2.6} L${pt.x + 3.5},${pt.y - 2.6}" fill="none" stroke="#F6EFE2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
          } else if (status === 'miss') {
            pinsHtml += `<path d="M${pt.x - 2.6},${pt.y - 2.6} L${pt.x + 2.6},${pt.y + 2.6} M${pt.x + 2.6},${pt.y - 2.6} L${pt.x - 2.6},${pt.y + 2.6}" fill="none" stroke="#FDE68A" stroke-width="1.6" stroke-linecap="round"/>`;
          } else if (isTo) {
            pinsHtml += `<circle cx="${pt.x}" cy="${pt.y}" r="2.8" fill="#FDE68A"/>`;
          }
          // Crisp parchment halo behind hand-lettered label for clean legibility over textured paper
          const ly = pt.y + pt.labelDy;
          pinsHtml += `<text x="${pt.x}" y="${ly}" text-anchor="${pt.labelAnchor}" font-family="Fredoka, sans-serif" font-size="${labelSize}" font-weight="${fontWeight}" stroke="#FAF0D7" stroke-width="3.8" paint-order="stroke" fill="${labelFill}" opacity="${labelOpacity}">${w.name}</text>`;
          pinsHtml += `</g>`;
        });
        pinsGroup.innerHTML = pinsHtml;
      }

      // 3. Configure the active quadratic Bezier trail + reveal mask
      const { d: activeD, cx, cy } = buildQuadPathD(pFrom, pTo);
      const maskPath = document.getElementById('map-active-mask-path');
      const dashPath = document.getElementById('map-active-trail-dashes');
      const glowPath = document.getElementById('map-active-trail-glow');
      if (dashPath) dashPath.setAttribute('d', activeD);
      if (glowPath) glowPath.setAttribute('d', activeD);

      let pathLen = 300;
      if (maskPath) {
        maskPath.setAttribute('d', activeD);
        try { pathLen = maskPath.getTotalLength() || 300; } catch (e) {}
        maskPath.style.strokeDasharray = `${pathLen + 4}`;
        maskPath.style.strokeDashoffset = `${pathLen + 4}`;
      }

      // Reset arrival ripple ring
      const ring = document.getElementById('map-arrival-ring');
      if (ring) {
        ring.setAttribute('cx', pTo.x);
        ring.setAttribute('cy', pTo.y);
        ring.classList.remove('map-arrival-pop');
        ring.setAttribute('opacity', '0');
      }

      // Position Jagger's hat at start pin
      const hatGroup = document.getElementById('map-jagger-hat');
      const hatBody = document.getElementById('map-hat-body');
      const hatShadow = document.getElementById('map-hat-shadow');
      if (hatGroup) hatGroup.setAttribute('transform', `translate(${pFrom.x}, ${pFrom.y - 14})`);
      if (hatBody) hatBody.setAttribute('transform', 'translate(0, 0) rotate(0)');
      if (hatShadow) { hatShadow.setAttribute('rx', '14'); hatShadow.setAttribute('opacity', '0.35'); }

      // Show overlay with smooth pop-in
      overlay.classList.remove('hidden', 'map-leaving');
      void overlay.offsetWidth;
      overlay.classList.add('map-visible');

      if (typeof sfxMapTransition === 'function') sfxMapTransition();

      // Compute compass target bearing toward destination
      const bearingDeg = (Math.atan2(pTo.y - pFrom.y, pTo.x - pFrom.x) * 180 / Math.PI) + 90;
      const totalSpinDeg = 540 + bearingDeg;
      const compassNeedle = document.getElementById('map-compass-needle');

      const startTime = performance.now();
      const delayMs = 260;   // Unfurl beat so parchment & starting pin register cleanly
      const travelMs = 1120; // Unhurried 3-hop expedition arc across the continent
      let landed = false;

      const stepMap = (now) => {
        if (!isMapTransitioning) return;
        const elapsed = now - startTime;
        const rawT = Math.max(0, Math.min(1, (elapsed - delayMs) / travelMs));
        // Smooth cubic ease-in-out
        const eased = rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

        // Reveal red dotted trail via mask
        if (maskPath) {
          maskPath.style.strokeDashoffset = `${(pathLen + 4) * (1 - eased)}`;
        }

        // Evaluate point on quadratic Bezier B(eased)
        const inv = 1 - eased;
        const hx = inv * inv * pFrom.x + 2 * inv * eased * cx + eased * eased * pTo.x;
        const hy = inv * inv * pFrom.y + 2 * inv * eased * cy + eased * eased * pTo.y;

        // Playful 3-hop bounce arc + jaunty tilt
        const hopHeight = Math.abs(Math.sin(rawT * Math.PI * 3)) * 22 * (1 - rawT * 0.15);
        const tiltDir = pTo.x >= pFrom.x ? 1 : -1;
        const tiltDeg = Math.sin(rawT * Math.PI * 6) * 11 * tiltDir * (1 - rawT * 0.4);

        if (hatGroup) {
          hatGroup.setAttribute('transform', `translate(${hx.toFixed(1)}, ${(hy - 14).toFixed(1)})`);
        }
        if (hatBody) {
          hatBody.setAttribute('transform', `translate(0, ${(-hopHeight).toFixed(1)}) rotate(${tiltDeg.toFixed(1)})`);
        }
        if (hatShadow) {
          const shadowScale = Math.max(0.55, 1 - hopHeight / 42);
          hatShadow.setAttribute('rx', (14 * shadowScale).toFixed(1));
          hatShadow.setAttribute('opacity', (0.38 * shadowScale).toFixed(2));
        }

        // Spin compass rose needle and settle on destination bearing
        if (compassNeedle) {
          const compassEase = 1 - Math.pow(1 - Math.min(1, elapsed / (delayMs + travelMs + 130)), 3);
          compassNeedle.setAttribute('transform', `rotate(${(totalSpinDeg * compassEase).toFixed(1)})`);
        }

        if (rawT < 1) {
          mapAnimRafId = requestAnimationFrame(stepMap);
        } else if (!landed) {
          landed = true;
          mapAnimRafId = null;
          if (hatBody) hatBody.setAttribute('transform', 'translate(0, 0) rotate(0)');
          if (ring) {
            ring.setAttribute('opacity', '1');
            ring.classList.add('map-arrival-pop');
          }
          if (toLbl) toLbl.classList.add('map-dest-landed');

          // Hold cleanly on arrival (~450ms) so the destination pin & ripple breathe, then lift parchment (~290ms)
          mapFadeTimerId = setTimeout(() => {
            if (!isMapTransitioning) return;
            overlay.classList.remove('map-visible');
            overlay.classList.add('map-leaving');
            mapHideTimerId = setTimeout(() => {
              isMapTransitioning = false;
              overlay.classList.remove('map-leaving');
              overlay.classList.add('hidden');
              if (typeof onComplete === 'function') onComplete();
            }, 290);
          }, 450);
        }
      };

      mapAnimRafId = requestAnimationFrame(stepMap);
    }

    function applyRandomCorridor() {
      const seedKey = mode === 'daily' ? `${activeDayKey}-r${rIdx}` : `${Date.now()}-${Math.random()}`;
      const rng = mulberry32(hashDateString(seedKey));
      const pick = arr => arr[Math.floor(rng() * arr.length)];

      const world = runWorlds[rIdx] || pickWorldForRound(rng);
      const wall = WORLD_WALL_THEMES[world.id] || pick(WALL_MATERIALS);
      const light = pick(LIGHT_PRESETS);
      const particles = pick(PARTICLE_SETS);
      const weather = world.weatherId
        ? (WEATHER_OVERLAYS.find(w => w.id === world.weatherId) || WEATHER_OVERLAYS[0])
        : pick(WEATHER_OVERLAYS);

      const corridor = document.getElementById('corridor');
      if (corridor) corridor.style.background = world.bg;

      const backdropImg = document.getElementById('biome-backdrop-img');
      const paintedSrc = WORLD_BACKDROPS[world.id];
      if (backdropImg && corridor) {
        if (paintedSrc) {
          backdropImg.src = paintedSrc;
          backdropImg.style.objectPosition = 'center 42%';
          backdropImg.classList.remove('hidden');
          corridor.classList.add('corridor-painted');
        } else {
          backdropImg.classList.add('hidden');
          corridor.classList.remove('corridor-painted');
        }
      }

      const svg = document.getElementById('horizon-svg');
      if (svg) {
        const stops = svg.querySelectorAll('#skyExitGrad stop');
        if (stops[0]) stops[0].setAttribute('stop-color', world.skyTop);
        if (stops[1]) stops[1].setAttribute('stop-color', world.skyMid);
        if (stops[2]) stops[2].setAttribute('stop-color', world.skyBot);
        const dyn = svg.querySelector('#dynamic-world-layer');
        if (dyn) dyn.innerHTML = world.scene;
        const arch = svg.querySelector('#dynamic-arch-layer');
        const archSpec = WORLD_ARCHITECTURES[world.id] || WORLD_ARCHITECTURES.jungle_temple;
        if (arch) arch.innerHTML = archSpec.svg;
      }

      const wL = document.getElementById('wall-left');
      const wR = document.getElementById('wall-right');
      const wPattern = wall.pattern || 'repeating-linear-gradient(to bottom, transparent 0px, transparent 44px, rgba(20,13,8,0.44) 44px, rgba(20,13,8,0.44) 47px)';
      if (wL) {
        wL.style.backgroundImage = `${wPattern}, ${wall.bgL || wall.bg}`;
        wL.style.borderRightColor = wall.border;
        wL.style.setProperty('--rune-color', wall.border);
        wL.style.setProperty('--wall-glow', wall.glow || 'rgba(232, 197, 116, 0.28)');
      }
      if (wR) {
        wR.style.backgroundImage = `${wPattern}, ${wall.bgR || wall.bg}`;
        wR.style.borderLeftColor = wall.border;
        wR.style.setProperty('--rune-color', wall.border);
        wR.style.setProperty('--wall-glow', wall.glow || 'rgba(232, 197, 116, 0.28)');
      }

      const terrain = WORLD_TERRAINS[world.id] || WORLD_TERRAINS.jungle_temple;
      const flr = document.getElementById('floor-scroll');
      if (flr) {
        flr.style.backgroundColor = terrain.base;
        flr.style.backgroundImage = terrain.img;
      }

      const contactGlow = document.getElementById('runner-contact-glow');
      if (contactGlow) contactGlow.setAttribute('fill', terrain.glow);

      const hMist = document.getElementById('horizon-mist');
      if (hMist) hMist.style.background = `linear-gradient(180deg, transparent 0%, ${terrain.mist} 50%, transparent 100%)`;

      document.querySelectorAll('.temple-godray').forEach(ray => {
        ray.style.background = `linear-gradient(180deg, ${light.ray} 0%, ${light.glow} 55%, transparent 100%)`;
      });

      const wLayer = document.getElementById('weather-overlay');
      if (wLayer) wLayer.className = `weather-layer ${weather.cls}`;

      activeParticleColors = particles.colors;
      seedFireflies();
      renderWorldCreatures(world.id, rng);
      if (typeof renderForegroundParallax === 'function') {
        renderForegroundParallax(world.id);
      }
      if (typeof startFootstepTrails === 'function') {
        startFootstepTrails(world.id);
      }

      const badge = document.getElementById('corridor-biome-badge');
      if (badge) badge.textContent = world.name;

      // Skin the 20 answer tiles to match the active biome
      const clueGrid = document.getElementById('clue-grid');
      if (clueGrid) clueGrid.dataset.biome = world.id;

      // Apply symmetrical chiseled bas-relief stone murals to #wall-left and #wall-right
      if (typeof renderWallBasReliefMurals === 'function') {
        renderWallBasReliefMurals(world.id);
      }

      // Apply biome environmental effects + Dynamic Jagger Fate System (Swagger vs. Progressive Damage)
      const rSvg = document.getElementById('runner-svg');
      const fxCold = document.getElementById('runner-fx-cold');
      const fxSpooky = document.getElementById('runner-fx-spooky');
      const fxWater = document.getElementById('runner-fx-underwater');
      const fxRain = document.getElementById('runner-fx-rain');
      const fxSweat = document.getElementById('sweat-drops');
      const fxSkis = document.getElementById('runner-fx-skis');
      const fxSwagger = document.getElementById('runner-fx-swagger');
      const fxCast = document.getElementById('runner-fx-cast');
      const fxCrutch = document.getElementById('runner-fx-crutch');
      const fxDmgBand = document.getElementById('runner-dmg-bandages');
      const fxDmgHeavy = document.getElementById('runner-dmg-heavy');
      const legL = document.getElementById('runner-leg-l');
      const legR = document.getElementById('runner-leg-r');
      const armL = document.getElementById('runner-arm-l');
      const armR = document.getElementById('runner-arm-r');

      const crushesSoFar = (typeof results !== 'undefined' && Array.isArray(results))
        ? results.filter(r => !r.hit).length
        : 0;
      const hitsSoFar = (typeof results !== 'undefined' && Array.isArray(results))
        ? results.filter(r => r.hit).length
        : 0;
      let winStreak = 0;
      if (typeof results !== 'undefined' && Array.isArray(results)) {
        for (let i = results.length - 1; i >= 0; i--) {
          if (results[i].hit) winStreak++;
          else break;
        }
      }
      const isSwagger = crushesSoFar <= 1 && (winStreak >= 2 || hitsSoFar >= 3);

      const isCold = world.id === 'arctic_tundra' || world.id === 'ice_citadel';
      const isSkiing = isCold && crushesSoFar < 3 && rng() < (1 / 3);
      const isHot = world.id === 'golden_fields' || world.id === 'lava_cavern';
      const isSpooky = world.id === 'evil_castle' || world.id === 'blood_moon';
      const isUnderwater = world.id === 'coral_abyss';
      const isRain = world.id === 'jungle_temple';

      if (rSvg) {
        rSvg.classList.remove(
          'runner-env-cold', 'runner-env-hot', 'runner-env-scared', 'runner-env-underwater',
          'runner-env-skiing', 'runner-env-swimming',
          'runner-mood-swagger', 'runner-dmg-limp', 'runner-dmg-oneleg', 'runner-dmg-destroyed'
        );
        if (isCold) rSvg.classList.add('runner-env-cold');
        else if (isHot) rSvg.classList.add('runner-env-hot');
        else if (isSpooky && !isSwagger) rSvg.classList.add('runner-env-scared');
        else if (isUnderwater) rSvg.classList.add('runner-env-underwater', 'runner-env-swimming');

        if (isSkiing) rSvg.classList.add('runner-env-skiing');
        if (isSwagger && !isSkiing && !isUnderwater) rSvg.classList.add('runner-mood-swagger');

        if (crushesSoFar >= 4) rSvg.classList.add('runner-dmg-destroyed');
        else if (crushesSoFar === 3) rSvg.classList.add('runner-dmg-oneleg');
        else if (crushesSoFar === 2) rSvg.classList.add('runner-dmg-limp');
      }

      if (fxCold) fxCold.classList.toggle('hidden', !isCold);
      if (fxSkis) fxSkis.classList.toggle('hidden', !isSkiing);
      if (fxSpooky) fxSpooky.classList.toggle('hidden', !(isSpooky && !isSwagger));
      if (fxWater) fxWater.classList.toggle('hidden', !isUnderwater);
      if (fxRain) fxRain.classList.toggle('hidden', !isRain);
      if (fxSweat) fxSweat.classList.toggle('hidden', !isHot);
      if (fxSwagger) fxSwagger.classList.toggle('hidden', !isSwagger);

      // Progressive Fate Limb & Bandage Visibility (scaled for 5-round runs!):
      // 1 crush: torso bandage | 2 crushes: plaster leg cast | 3 crushes: right leg missing + crutch
      // 4 crushes: completely destroyed (both legs + arms wrapped/gone, dizzy battered torso!)
      if (fxDmgBand) fxDmgBand.classList.toggle('hidden', crushesSoFar < 1);
      if (fxCast) fxCast.classList.toggle('hidden', crushesSoFar !== 2);
      if (fxCrutch) fxCrutch.classList.toggle('hidden', crushesSoFar !== 3);
      if (fxDmgHeavy) fxDmgHeavy.classList.toggle('hidden', crushesSoFar < 4);
      if (legR) legR.classList.toggle('hidden', crushesSoFar >= 3);
      if (armL) armL.classList.toggle('hidden', crushesSoFar >= 4);
      if (legL) legL.classList.toggle('hidden', crushesSoFar >= 4);
      if (armR) armR.classList.toggle('hidden', crushesSoFar >= 4);

      // Tint footstep dust puffs to match the biome floor (snow, water splash, ash, sand)
      const dustColor = isCold ? '#E0F7FF' : isUnderwater ? '#99F6E4' : (world.id === 'lava_cavern' || world.id === 'evil_castle') ? '#FCA5A5' : isRain ? '#A7F3D0' : '#F3E8D2';
      document.querySelectorAll('.runner-dust-l, .runner-dust-r').forEach(d => d.setAttribute('fill', dustColor));

      // Switch dynamic background music to match the biome (or upbeat Swagger groove!)
      if (typeof setMusicBiome === 'function') {
        setMusicBiome(world.id, isSwagger);
      }

      // Trigger fitting Jagger voice line for the corridor situation (safe no-op until .mp3 is placed in assets/voices/)
      if (typeof playVoiceLine === 'function') {
        const hasBear = typeof creatureEntities !== 'undefined' && creatureEntities.some(c => c.kind === 'bear');
        const hasOddBeast = typeof creatureEntities !== 'undefined' && creatureEntities.some(c => c.kind === 'griffin' || c.kind === 'drake');
        if (crushesSoFar === 3) {
          playVoiceLine('no_legs', { cooldown: 1500 });
        } else if (crushesSoFar >= 4) {
          playVoiceLine('krillions', { cooldown: 1500 });
        } else if (isSwagger) {
          playVoiceLine('swagger', { cooldown: 2000 });
        } else if (hasBear) {
          playVoiceLine('polar_bear', { cooldown: 2000 });
        } else if (world.id === 'mount_olympus') {
          playVoiceLine('olympus', { cooldown: 2000 });
        } else if (isSpooky) {
          playVoiceLine('spooky', { cooldown: 2000 });
        } else if (hasOddBeast) {
          playVoiceLine('odd_beast', { cooldown: 2000 });
        } else if (typeof rIdx !== 'undefined' && rIdx === 0) {
          playVoiceLine('real_jagger', { cooldown: 1500 });
        }
      }
    }

    // =========================================================================
    // 4B. WHIP-FAST FOREGROUND FRAMING (TRUE 3D PARALLAX DEPTH PER BIOME)
    // =========================================================================
    function renderForegroundParallax(worldId) {
      const layer = document.getElementById('foreground-parallax-layer');
      if (!layer) return;
      layer.classList.remove('fg-turbo', 'fg-slowmo', 'fg-paused');

      // Reusable SVG silhouette builders for each biome's foreground camera-lens framing
      const vineCornerL = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L165,0 C138,24 102,34 86,68 C74,94 64,126 38,162 C26,120 34,82 18,52 L0,88 Z" fill="#0B130D"/>
          <path d="M98,0 C94,38 112,68 104,118" fill="none" stroke="#0B130D" stroke-width="5" stroke-linecap="round"/>
          <path d="M136,0 C142,32 132,64 144,98" fill="none" stroke="#0B130D" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M98,38 Q122,30 128,48 Q108,52 98,38 Z M106,74 Q82,66 76,84 Q96,88 106,74 Z M138,44 Q162,38 164,56 Q146,58 138,44 Z M48,74 Q74,64 82,84 Q60,92 48,74 Z" fill="#132217" stroke="#070C08" stroke-width="1.4"/>
        </svg>`;
      const vineCornerR = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 180" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L165,0 C138,24 102,34 86,68 C74,94 64,126 38,162 C26,120 34,82 18,52 L0,88 Z" fill="#0B130D"/>
          <path d="M98,0 C94,38 112,68 104,118" fill="none" stroke="#0B130D" stroke-width="5" stroke-linecap="round"/>
          <path d="M136,0 C142,32 132,64 144,98" fill="none" stroke="#0B130D" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M98,38 Q122,30 128,48 Q108,52 98,38 Z M106,74 Q82,66 76,84 Q96,88 106,74 Z M138,44 Q162,38 164,56 Q146,58 138,44 Z M48,74 Q74,64 82,84 Q60,92 48,74 Z" fill="#132217" stroke="#070C08" stroke-width="1.4"/>
        </svg>`;
      const vineWhip = `
        <svg class="w-20 sm:w-24 h-auto" viewBox="0 0 96 220" xmlns="http://www.w3.org/2000/svg">
          <path d="M46,0 C38,48 58,92 44,146 C36,176 48,200 40,218" fill="none" stroke="#0A120C" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M45,36 Q76,26 84,48 Q60,56 45,36 Z M46,86 Q16,74 10,98 Q34,106 46,86 Z M46,136 Q78,128 84,150 Q58,158 46,136 Z M42,178 Q18,170 14,190 Q32,196 42,178 Z" fill="#101D13" stroke="#060B07" stroke-width="1.5"/>
        </svg>`;

      const icicleCornerL = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 212,0 186,28 174,10 150,58 136,16 106,92 86,22 54,132 34,44 12,110 0,74" fill="#0B1926" stroke="#050D14" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="54,132 58,28 72,22" fill="#7DD3FC" opacity="0.28"/>
          <polygon points="106,92 108,18 122,16" fill="#BAE6FD" opacity="0.25"/>
          <polygon points="150,58 152,12 164,10" fill="#E0F2FE" opacity="0.22"/>
          <path d="M0,0 L212,0 L204,12 Q160,18 118,14 Q62,22 0,16 Z" fill="#183247"/>
        </svg>`;
      const icicleCornerR = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 220 150" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 212,0 186,28 174,10 150,58 136,16 106,92 86,22 54,132 34,44 12,110 0,74" fill="#0B1926" stroke="#050D14" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="54,132 58,28 72,22" fill="#7DD3FC" opacity="0.28"/>
          <polygon points="106,92 108,18 122,16" fill="#BAE6FD" opacity="0.25"/>
          <polygon points="150,58 152,12 164,10" fill="#E0F2FE" opacity="0.22"/>
          <path d="M0,0 L212,0 L204,12 Q160,18 118,14 Q62,22 0,16 Z" fill="#183247"/>
        </svg>`;
      const icicleWhip = `
        <svg class="w-20 sm:w-24 h-auto" viewBox="0 0 96 190" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12,0 84,0 72,58 58,18 46,180 34,26 20,96" fill="#0C1C2B" stroke="#050D14" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="46,180 48,14 58,18" fill="#BAE6FD" opacity="0.32"/>
        </svg>`;

      const chainSvg = `
        <svg class="w-12 sm:w-14 h-auto" viewBox="0 0 56 230" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#0F0A0B" stroke-width="6.5">
            <rect x="17" y="2" width="22" height="34" rx="11"/>
            <rect x="21" y="28" width="14" height="34" rx="7"/>
            <rect x="17" y="54" width="22" height="34" rx="11"/>
            <rect x="21" y="80" width="14" height="34" rx="7"/>
            <rect x="17" y="106" width="22" height="34" rx="11"/>
            <rect x="21" y="132" width="14" height="34" rx="7"/>
            <rect x="17" y="158" width="22" height="34" rx="11"/>
          </g>
          <g fill="none" stroke="#4A2520" stroke-width="2" opacity="0.72">
            <rect x="19" y="4" width="18" height="30" rx="9"/>
            <rect x="19" y="56" width="18" height="30" rx="9"/>
            <rect x="19" y="108" width="18" height="30" rx="9"/>
            <rect x="19" y="160" width="18" height="30" rx="9"/>
          </g>
          <!-- Heavy Iron Shackle Ring at Bottom -->
          <circle cx="28" cy="204" r="14" fill="none" stroke="#0F0A0B" stroke-width="6"/>
          <circle cx="28" cy="204" r="14" fill="none" stroke="#5C2D24" stroke-width="1.8" opacity="0.65"/>
        </svg>`;

      const volcanicCornerL = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 220 148" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 216,0 182,36 164,16 132,76 112,26 78,118 52,48 24,136 0,88" fill="#130A08" stroke="#070303" stroke-width="2" stroke-linejoin="round"/>
          <polyline points="24,136 52,48 78,118 112,26 132,76 164,16 182,36" fill="none" stroke="#F97316" stroke-width="2" opacity="0.48"/>
        </svg>`;
      const volcanicCornerR = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 220 148" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 216,0 182,36 164,16 132,76 112,26 78,118 52,48 24,136 0,88" fill="#130A08" stroke="#070303" stroke-width="2" stroke-linejoin="round"/>
          <polyline points="24,136 52,48 78,118 112,26 132,76 164,16 182,36" fill="none" stroke="#F97316" stroke-width="2" opacity="0.48"/>
        </svg>`;
      const volcanicWhip = `
        <svg class="w-20 sm:w-24 h-auto" viewBox="0 0 96 180" xmlns="http://www.w3.org/2000/svg">
          <polygon points="10,0 86,0 68,66 56,22 44,172 30,36 16,86" fill="#140907" stroke="#070303" stroke-width="2"/>
          <polyline points="16,86 30,36 44,172 56,22" fill="none" stroke="#FB923C" stroke-width="1.8" opacity="0.45"/>
        </svg>`;

      const olympusCornerL = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L185,0 L166,24 L36,24 L26,144 L0,144 Z" fill="#151310" stroke="#090806" stroke-width="2"/>
          <path d="M40,24 Q96,62 152,24" fill="none" stroke="#1F1A12" stroke-width="7" stroke-linecap="round"/>
          <path d="M40,24 Q96,62 152,24" fill="none" stroke="#D4A24C" stroke-width="1.6" stroke-dasharray="6 5" opacity="0.5"/>
        </svg>`;
      const olympusCornerR = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 150" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L185,0 L166,24 L36,24 L26,144 L0,144 Z" fill="#151310" stroke="#090806" stroke-width="2"/>
          <path d="M40,24 Q96,62 152,24" fill="none" stroke="#1F1A12" stroke-width="7" stroke-linecap="round"/>
          <path d="M40,24 Q96,62 152,24" fill="none" stroke="#D4A24C" stroke-width="1.6" stroke-dasharray="6 5" opacity="0.5"/>
        </svg>`;
      const olympusWhip = `
        <svg class="w-16 sm:w-20 h-auto" viewBox="0 0 80 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="0" width="40" height="220" fill="#14120F" stroke="#080705" stroke-width="2"/>
          <line x1="32" y1="0" x2="32" y2="220" stroke="#D4A24C" stroke-width="1.4" opacity="0.22"/>
          <line x1="48" y1="0" x2="48" y2="220" stroke="#D4A24C" stroke-width="1.4" opacity="0.22"/>
        </svg>`;

      const cryptCornerL = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 210 165" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L160,0 C124,22 96,42 64,62 L92,84 L52,78 C36,104 22,130 12,162 L0,162 Z" fill="#11080B"/>
          <path d="M126,0 Q138,44 176,58 M96,18 Q128,44 148,76" fill="none" stroke="#11080B" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M0,18 Q48,46 86,20 M0,48 Q38,68 62,42" fill="none" stroke="#FDA4AF" stroke-width="1" opacity="0.25"/>
        </svg>`;
      const cryptCornerR = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 210 165" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L160,0 C124,22 96,42 64,62 L92,84 L52,78 C36,104 22,130 12,162 L0,162 Z" fill="#11080B"/>
          <path d="M126,0 Q138,44 176,58 M96,18 Q128,44 148,76" fill="none" stroke="#11080B" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M0,18 Q48,46 86,20 M0,48 Q38,68 62,42" fill="none" stroke="#FDA4AF" stroke-width="1" opacity="0.25"/>
        </svg>`;
      const cryptWhip = `
        <svg class="w-20 sm:w-24 h-auto" viewBox="0 0 96 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M46,0 L42,68 L74,98 M42,68 L18,116 M42,68 L48,188 L30,164" fill="none" stroke="#11070A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;

      const kelpCornerL = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 175" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L164,0 C138,24 106,46 116,84 C88,72 72,96 76,134 C46,118 28,142 18,172 L0,172 Z" fill="#06191E"/>
          <path d="M84,0 Q66,44 86,88 Q104,126 78,162" fill="none" stroke="#08242B" stroke-width="6" stroke-linecap="round"/>
          <circle cx="52" cy="48" r="4" fill="#5EEAD4" opacity="0.28"/>
          <circle cx="112" cy="34" r="3" fill="#99F6E4" opacity="0.25"/>
        </svg>`;
      const kelpCornerR = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 175" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L164,0 C138,24 106,46 116,84 C88,72 72,96 76,134 C46,118 28,142 18,172 L0,172 Z" fill="#06191E"/>
          <path d="M84,0 Q66,44 86,88 Q104,126 78,162" fill="none" stroke="#08242B" stroke-width="6" stroke-linecap="round"/>
          <circle cx="52" cy="48" r="4" fill="#5EEAD4" opacity="0.28"/>
          <circle cx="112" cy="34" r="3" fill="#99F6E4" opacity="0.25"/>
        </svg>`;
      const kelpWhip = `
        <svg class="w-18 sm:w-22 h-auto" viewBox="0 0 88 210" xmlns="http://www.w3.org/2000/svg">
          <path d="M44,0 C24,42 64,84 36,132 C22,160 54,186 40,208" fill="none" stroke="#05181D" stroke-width="7" stroke-linecap="round"/>
          <path d="M42,42 Q74,36 78,56 Q56,62 42,42 Z M44,108 Q14,100 10,122 Q32,126 44,108 Z" fill="#0A272E"/>
        </svg>`;

      const astralCornerL = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 155" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L170,0 A155,155 0 0,1 0,152 Z" fill="#0A0B1B" opacity="0.88"/>
          <path d="M12,146 A138,138 0 0,0 152,10" fill="none" stroke="#818CF8" stroke-width="2" stroke-dasharray="8 6" opacity="0.5"/>
          <circle cx="48" cy="44" r="3" fill="#FEF08A" opacity="0.7"/>
          <circle cx="96" cy="24" r="2.2" fill="#E0E7FF" opacity="0.65"/>
        </svg>`;
      const astralCornerR = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 155" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L170,0 A155,155 0 0,1 0,152 Z" fill="#0A0B1B" opacity="0.88"/>
          <path d="M12,146 A138,138 0 0,0 152,10" fill="none" stroke="#818CF8" stroke-width="2" stroke-dasharray="8 6" opacity="0.5"/>
          <circle cx="48" cy="44" r="3" fill="#FEF08A" opacity="0.7"/>
          <circle cx="96" cy="24" r="2.2" fill="#E0E7FF" opacity="0.65"/>
        </svg>`;

      const steppeCornerL = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 210 155" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L176,0 C138,18 98,26 68,54 C42,78 24,112 12,150 L0,150 Z" fill="#18110A"/>
          <path d="M72,20 Q126,28 164,52 M56,42 Q104,54 134,82" fill="none" stroke="#18110A" stroke-width="4" stroke-linecap="round"/>
        </svg>`;
      const steppeCornerR = `
        <svg class="w-44 sm:w-56 h-auto" viewBox="0 0 210 155" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L176,0 C138,18 98,26 68,54 C42,78 24,112 12,150 L0,150 Z" fill="#18110A"/>
          <path d="M72,20 Q126,28 164,52 M56,42 Q104,54 134,82" fill="none" stroke="#18110A" stroke-width="4" stroke-linecap="round"/>
        </svg>`;

      const keepCornerL = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 155" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L184,0 L172,22 L152,22 L152,12 L132,12 L132,26 L98,26 Q56,42 36,84 L26,148 L0,148 Z" fill="#12090B" stroke="#070304" stroke-width="2" stroke-linejoin="round"/>
          <path d="M36,84 Q56,42 98,26" fill="none" stroke="#991B1B" stroke-width="1.8" opacity="0.45"/>
        </svg>`;
      const keepCornerR = `
        <svg class="w-40 sm:w-52 h-auto" viewBox="0 0 200 155" style="transform:scaleX(-1);" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L184,0 L172,22 L152,22 L152,12 L132,12 L132,26 L98,26 Q56,42 36,84 L26,148 L0,148 Z" fill="#12090B" stroke="#070304" stroke-width="2" stroke-linejoin="round"/>
          <path d="M36,84 Q56,42 98,26" fill="none" stroke="#991B1B" stroke-width="1.8" opacity="0.45"/>
        </svg>`;

      let html = `<div class="fg-lens-vignette"></div>`;

      if (worldId === 'jungle_temple') {
        html += `
          <div class="fg-corner fg-corner-left">${vineCornerL}</div>
          <div class="fg-corner fg-corner-right">${vineCornerR}</div>`;
      } else if (worldId === 'arctic_tundra' || worldId === 'ice_citadel') {
        html += `
          <div class="fg-corner fg-corner-left">${icicleCornerL}</div>
          <div class="fg-corner fg-corner-right">${icicleCornerR}</div>`;
      } else if (worldId === 'evil_castle') {
        html += `
          <div class="fg-corner fg-corner-left">${keepCornerL}</div>
          <div class="fg-corner fg-corner-right">${keepCornerR}</div>`;
      } else if (worldId === 'lava_cavern') {
        html += `
          <div class="fg-corner fg-corner-left">${volcanicCornerL}</div>
          <div class="fg-corner fg-corner-right">${volcanicCornerR}</div>`;
      } else if (worldId === 'mount_olympus') {
        html += `
          <div class="fg-corner fg-corner-left">${olympusCornerL}</div>
          <div class="fg-corner fg-corner-right">${olympusCornerR}</div>`;
      } else if (worldId === 'blood_moon') {
        html += `
          <div class="fg-corner fg-corner-left">${cryptCornerL}</div>
          <div class="fg-corner fg-corner-right">${cryptCornerR}</div>`;
      } else if (worldId === 'coral_abyss') {
        html += `
          <div class="fg-corner fg-corner-left">${kelpCornerL}</div>
          <div class="fg-corner fg-corner-right">${kelpCornerR}</div>`;
      } else if (worldId === 'star_sky') {
        html += `
          <div class="fg-corner fg-corner-left">${astralCornerL}</div>
          <div class="fg-corner fg-corner-right">${astralCornerR}</div>`;
      } else {
        html += `
          <div class="fg-corner fg-corner-left">${steppeCornerL}</div>
          <div class="fg-corner fg-corner-right">${steppeCornerR}</div>`;
      }

      layer.innerHTML = html;
    }

    function setForegroundParallaxState(state) {
      const layer = document.getElementById('foreground-parallax-layer');
      if (!layer) return;
      layer.classList.remove('fg-turbo', 'fg-slowmo', 'fg-paused');
      if (state === 'turbo') layer.classList.add('fg-turbo');
      else if (state === 'slowmo') layer.classList.add('fg-slowmo');
      else if (state === 'paused') layer.classList.add('fg-paused');
    }

    // =========================================================================
    // 4C. BIOME-REACTIVE FOOTPRINTS, SPLASHES, SCORCH TRAILS & WATER RIPPLES
    // =========================================================================
    let footstepTrailTimer = null;
    let footstepWorldId = 'jungle_temple';
    let footstepSpeedMode = 'normal'; // 'normal' | 'turbo' | 'slowmo' | 'paused'
    let footstepSide = -1;

    function clearFootstepTrails() {
      if (footstepTrailTimer) {
        clearTimeout(footstepTrailTimer);
        footstepTrailTimer = null;
      }
      const layer = document.getElementById('footstep-trails-layer');
      if (layer) {
        layer.classList.remove('trails-paused');
        layer.innerHTML = '';
      }
    }

    function setFootstepTrailState(state) {
      footstepSpeedMode = state || 'normal';
      const layer = document.getElementById('footstep-trails-layer');
      if (layer) layer.classList.toggle('trails-paused', footstepSpeedMode === 'paused');
      if (footstepSpeedMode === 'paused') {
        if (footstepTrailTimer) {
          clearTimeout(footstepTrailTimer);
          footstepTrailTimer = null;
        }
      } else if (!footstepTrailTimer) {
        scheduleNextFootstep();
      }
    }

    function spawnTrailEl(layer, className, leftPxOffset, bottomPx, vars, ttlMs) {
      const el = document.createElement('div');
      el.className = `trail-item ${className}`;
      el.style.left = `calc(50% + ${leftPxOffset.toFixed(1)}px)`;
      el.style.bottom = `${bottomPx.toFixed(1)}px`;
      if (vars) {
        Object.keys(vars).forEach(k => el.style.setProperty(k, vars[k]));
      }
      layer.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, ttlMs);
    }

    function spawnBiomeFootstep() {
      const layer = document.getElementById('footstep-trails-layer');
      if (!layer || footstepSpeedMode === 'paused') return;
      if (typeof isMapTransitioning !== 'undefined' && isMapTransitioning) return;

      const playScr = document.getElementById('play-screen');
      if (playScr && playScr.classList.contains('hidden')) return;

      // Respect Jagger's dynamic fate (one-leg hop at 3 crushes!)
      const rSvg = document.getElementById('runner-svg');
      const isSkiing = !!(rSvg && rSvg.classList.contains('runner-env-skiing'));
      const isOneLeg = !!(rSvg && rSvg.classList.contains('runner-dmg-oneleg'));

      footstepSide = isOneLeg ? -1 : -footstepSide;
      const bootX = footstepSide * (isSkiing ? 16 : 13) + (Math.random() * 4 - 2);
      const bootBottom = 11 + Math.random() * 4;
      const kickDir = footstepSide;

      if (footstepWorldId === 'arctic_tundra' || footstepWorldId === 'ice_citadel') {
        // Crisp snow boot prints (or carving ski tracks) + tiny icy skate-sparks
        if (isSkiing) {
          spawnTrailEl(layer, 'trail-ski-track', -15, bootBottom, null, 700);
          spawnTrailEl(layer, 'trail-ski-track', 15, bootBottom, null, 700);
        } else {
          spawnTrailEl(layer, 'trail-snow-print', bootX, bootBottom, null, 740);
        }
        const sparkCount = isSkiing ? 2 : 1;
        for (let i = 0; i < sparkCount; i++) {
          const dir = i === 0 ? kickDir : -kickDir;
          spawnTrailEl(layer, 'trail-ice-spark', bootX, bootBottom + 4, {
            '--dx': `${(dir * (12 + Math.random() * 14)).toFixed(0)}px`,
            '--dy': `${-(12 + Math.random() * 14).toFixed(0)}px`,
            '--dx2': `${(dir * (22 + Math.random() * 18)).toFixed(0)}px`,
            '--dy2': `${(4 + Math.random() * 10).toFixed(0)}px`,
            '--rot': `${(dir * 45).toFixed(0)}deg`,
            '--rot2': `${(dir * 120).toFixed(0)}deg`
          }, 500);
        }
      } else if (footstepWorldId === 'jungle_temple') {
        // Mud splashes + kicked-up fluttering emerald leaves
        spawnTrailEl(layer, 'trail-mud-print', bootX, bootBottom, null, 760);
        for (let i = 0; i < 2; i++) {
          const dir = (i === 0 ? kickDir : -kickDir) * (0.7 + Math.random() * 0.6);
          spawnTrailEl(layer, 'trail-mud-drop', bootX, bootBottom + 3, {
            '--dx': `${(dir * 16).toFixed(0)}px`,
            '--dy': `${-(14 + Math.random() * 12).toFixed(0)}px`,
            '--dx2': `${(dir * 26).toFixed(0)}px`,
            '--dy2': `${(6 + Math.random() * 8).toFixed(0)}px`
          }, 520);
        }
        if (Math.random() < 0.72) {
          spawnTrailEl(layer, 'trail-emerald-leaf', bootX, bootBottom + 5, {
            '--dx': `${(kickDir * (16 + Math.random() * 16)).toFixed(0)}px`,
            '--dy': `${-(18 + Math.random() * 14).toFixed(0)}px`,
            '--dx2': `${(kickDir * (30 + Math.random() * 20)).toFixed(0)}px`,
            '--dy2': `${-(2 + Math.random() * 8).toFixed(0)}px`,
            '--rot': `${(kickDir * 95).toFixed(0)}deg`,
            '--rot2': `${(kickDir * 210).toFixed(0)}deg`
          }, 740);
        }
      } else if (footstepWorldId === 'lava_cavern') {
        // Glowing ember footprints + rising smoke wisps & sparks
        spawnTrailEl(layer, 'trail-scorch-print', bootX, bootBottom, null, 800);
        spawnTrailEl(layer, 'trail-smoke-wisp', bootX, bootBottom + 5, {
          '--dx': `${(kickDir * (6 + Math.random() * 8)).toFixed(0)}px`,
          '--dx2': `${(kickDir * (14 + Math.random() * 12)).toFixed(0)}px`
        }, 840);
        if (Math.random() < 0.78) {
          spawnTrailEl(layer, 'trail-ember-spark', bootX, bootBottom + 4, {
            '--dx': `${(kickDir * (10 + Math.random() * 14)).toFixed(0)}px`,
            '--dy': `${-(16 + Math.random() * 16).toFixed(0)}px`,
            '--dx2': `${(kickDir * (18 + Math.random() * 16)).toFixed(0)}px`,
            '--dy2': `${-(24 + Math.random() * 14).toFixed(0)}px`
          }, 580);
        }
      } else if (footstepWorldId === 'coral_abyss') {
        // Expanding luminous cyan water ripples + rising bubbles
        spawnTrailEl(layer, 'trail-water-ripple', (Math.random() * 8 - 4), bootBottom + 2, null, 880);
        spawnTrailEl(layer, 'trail-water-bubble', bootX, bootBottom + 8, {
          '--dx': `${(kickDir * (8 + Math.random() * 10)).toFixed(0)}px`,
          '--dx2': `${(kickDir * (14 + Math.random() * 12)).toFixed(0)}px`
        }, 800);
      } else if (footstepWorldId === 'evil_castle' || footstepWorldId === 'blood_moon') {
        spawnTrailEl(layer, 'trail-ash-print', bootX, bootBottom, null, 740);
        if (Math.random() < 0.55) {
          spawnTrailEl(layer, 'trail-smoke-wisp', bootX, bootBottom + 4, {
            '--dx': `${(kickDir * 8).toFixed(0)}px`,
            '--dx2': `${(kickDir * 16).toFixed(0)}px`
          }, 820);
        }
      } else if (footstepWorldId === 'star_sky') {
        spawnTrailEl(layer, 'trail-star-print', bootX, bootBottom, null, 760);
        if (Math.random() < 0.65) {
          spawnTrailEl(layer, 'trail-ice-spark', bootX, bootBottom + 4, {
            '--dx': `${(kickDir * 14).toFixed(0)}px`,
            '--dy': `${-(14 + Math.random() * 10).toFixed(0)}px`,
            '--dx2': `${(kickDir * 22).toFixed(0)}px`,
            '--dy2': `${-(6 + Math.random() * 8).toFixed(0)}px`
          }, 520);
        }
      } else {
        // Mount Olympus & Amber Steppe: crisp sandstone/marble dust prints + warm sparks
        spawnTrailEl(layer, 'trail-dust-print', bootX, bootBottom, null, 700);
        if (Math.random() < 0.5) {
          spawnTrailEl(layer, 'trail-ember-spark', bootX, bootBottom + 3, {
            '--dx': `${(kickDir * 12).toFixed(0)}px`,
            '--dy': `${-(10 + Math.random() * 10).toFixed(0)}px`,
            '--dx2': `${(kickDir * 20).toFixed(0)}px`,
            '--dy2': `${4}px`
          }, 520);
        }
      }
    }

    function scheduleNextFootstep() {
      if (footstepTrailTimer) {
        clearTimeout(footstepTrailTimer);
        footstepTrailTimer = null;
      }
      if (footstepSpeedMode === 'paused') return;
      const baseDelay = footstepWorldId === 'coral_abyss' ? 320 : 215;
      const delay = footstepSpeedMode === 'turbo'
        ? Math.round(baseDelay * 0.52)
        : footstepSpeedMode === 'slowmo'
          ? Math.round(baseDelay * 2.3)
          : baseDelay;
      footstepTrailTimer = setTimeout(() => {
        footstepTrailTimer = null;
        if (footstepSpeedMode === 'paused') return;
        spawnBiomeFootstep();
        scheduleNextFootstep();
      }, delay);
    }

    function startFootstepTrails(worldId) {
      clearFootstepTrails();
      footstepWorldId = worldId || 'jungle_temple';
      footstepSpeedMode = 'normal';
      footstepSide = -1;
      scheduleNextFootstep();
    }

    // =========================================================================
    // 4D. BIOME-THEMED BAS-RELIEF STONE MURALS & SPECULAR SHEEN HELPERS
    // =========================================================================
    const WORLD_WALL_MURALS = {
      // 1. Mount Olympus: Traditional Classical Greek Frieze Engravings
      // Stacked fine-chiseled horizontal frieze bands with multiple small chariots, amphorae, hoplite shields, tridents & Greek-key borders
      mount_olympus: {
        carve: `
          <!-- Classical Engraved Horizontal Frieze Divider Moldings -->
          <g fill="none" stroke-width="1.5">
            <line x1="12" y1="22" x2="268" y2="22"/><line x1="12" y1="27" x2="268" y2="27"/>
            <line x1="12" y1="92" x2="268" y2="92"/><line x1="12" y1="97" x2="268" y2="97"/>
            <line x1="12" y1="176" x2="268" y2="176"/><line x1="12" y1="181" x2="268" y2="181"/>
            <line x1="12" y1="252" x2="268" y2="252"/><line x1="12" y1="257" x2="268" y2="257"/>
            <line x1="12" y1="334" x2="268" y2="334"/><line x1="12" y1="339" x2="268" y2="339"/>
            <line x1="12" y1="398" x2="268" y2="398"/><line x1="12" y1="403" x2="268" y2="403"/>
          </g>

          <!-- Vertical Greek Key (Meander) Engraved Border along Inner Leading Edge -->
          <g fill="none" stroke-width="1.8">
            <path d="M248,32 L264,32 L264,46 L254,46 L254,39 L259,39 M248,54 L264,54 L264,68 L254,68 L254,61 L259,61 M248,76 L264,76 L264,88 L254,88"/>
            <path d="M248,104 L264,104 L264,118 L254,118 L254,111 L259,111 M248,126 L264,126 L264,140 L254,140 L254,133 L259,133 M248,148 L264,148 L264,162 L254,162 L254,155 L259,155"/>
            <path d="M248,264 L264,264 L264,278 L254,278 L254,271 L259,271 M248,286 L264,286 L264,300 L254,300 L254,293 L259,293 M248,308 L264,308 L264,322 L254,322 L254,315 L259,315"/>
            <path d="M248,346 L264,346 L264,360 L254,360 L254,353 L259,353 M248,368 L264,368 L264,382 L254,382 L254,375 L259,375"/>
          </g>

          <!-- BAND 1 (Top): Engraved Greek Amphorae, Laurel Sprays & Mini Lightning Bolts -->
          <g fill="none" stroke-width="1.7">
            <!-- Small Amphora 1 -->
            <path d="M36,42 L48,42 L45,50 C52,56 52,72 45,80 L47,85 L37,85 L39,80 C32,72 32,56 39,50 Z"/>
            <path d="M37,48 Q30,52 34,60 M47,48 Q54,52 50,60"/>
            <!-- Small Laurel Wreath -->
            <path d="M98,80 Q80,68 85,46 M98,80 Q116,68 111,46"/>
            <path d="M84,66 L77,62 M86,56 L79,50 M112,66 L119,62 M110,56 L117,50"/>
            <!-- Small Amphora 2 -->
            <path d="M148,42 L160,42 L157,50 C164,56 164,72 157,80 L159,85 L149,85 L151,80 C144,72 144,56 151,50 Z"/>
            <path d="M149,48 Q142,52 146,60 M159,48 Q166,52 162,60"/>
            <!-- Engraved Zeus Lightning Bolt -->
            <polyline points="208,38 196,58 208,58 194,82"/>
            <polyline points="222,44 214,60 223,60 214,78"/>
          </g>

          <!-- BAND 2 (Upper-Mid): Procession of 2 Small Engraved Horse-Drawn Greek Chariots -->
          <g fill="none" stroke-width="1.7">
            <!-- Mini Chariot #1 (Left) -->
            <circle cx="42" cy="156" r="11"/><line x1="42" y1="145" x2="42" y2="167"/><line x1="31" y1="156" x2="53" y2="156"/>
            <path d="M32,148 L32,128 Q44,124 54,132 L56,148 Z" fill="rgba(15,11,8,0.16)"/>
            <circle cx="43" cy="118" r="4"/><path d="M40,122 L46,122 L48,132 L38,132 Z"/>
            <line x1="47" y1="124" x2="72" y2="112"/>
            <!-- Galloping Horse #1 -->
            <path d="M56,144 L86,140 Q94,136 98,124 L106,128 L101,134 Q96,146 86,148 L70,150 Z" fill="rgba(15,11,8,0.14)"/>
            <path d="M72,148 L64,166 M78,148 L76,166 M88,146 L98,164 M92,144 L106,158"/>

            <!-- Mini Chariot #2 (Right) -->
            <circle cx="146" cy="156" r="11"/><line x1="146" y1="145" x2="146" y2="167"/><line x1="135" y1="156" x2="157" y2="156"/>
            <path d="M136,148 L136,128 Q148,124 158,132 L160,148 Z" fill="rgba(15,11,8,0.16)"/>
            <circle cx="147" cy="118" r="4"/><path d="M144,122 L150,122 L152,132 L142,132 Z"/>
            <line x1="151" y1="124" x2="176" y2="112"/>
            <!-- Galloping Horse #2 -->
            <path d="M160,144 L190,140 Q198,136 202,124 L210,128 L205,134 Q200,146 190,148 L174,150 Z" fill="rgba(15,11,8,0.14)"/>
            <path d="M176,148 L168,166 M182,148 L180,166 M192,146 L202,164 M196,144 L210,158"/>
          </g>

          <!-- BAND 3 (Center Metope Panels): Temple Pediment, Poseidon Trident, Spartan Helmet & Lyre -->
          <g fill="none" stroke-width="1.65">
            <!-- Panel Dividers (Triglyphs) -->
            <line x1="88" y1="184" x2="88" y2="249"/><line x1="93" y1="184" x2="93" y2="249"/>
            <line x1="168" y1="184" x2="168" y2="249"/><line x1="173" y1="184" x2="173" y2="249"/>
            <!-- Metope 1: Mini Greek Temple Pediment -->
            <polygon points="24,206 52,190 80,206" fill="rgba(15,11,8,0.14)"/>
            <line x1="26" y1="242" x2="78" y2="242"/>
            <line x1="33" y1="208" x2="33" y2="242"/><line x1="46" y1="208" x2="46" y2="242"/>
            <line x1="58" y1="208" x2="58" y2="242"/><line x1="71" y1="208" x2="71" y2="242"/>
            <!-- Metope 2: Engraved Spartan Helmet Crest -->
            <path d="M116,204 Q130,186 146,202 Q138,200 132,204" fill="rgba(15,11,8,0.16)"/>
            <path d="M118,224 C118,206 142,206 142,224 L142,240 L134,240 L134,228 L126,228 L126,240 L118,240 Z" fill="rgba(15,11,8,0.18)"/>
            <!-- Metope 3: Poseidon Trident & Wave -->
            <line x1="210" y1="194" x2="210" y2="244"/>
            <path d="M196,208 Q210,218 224,208 M196,208 L196,194 M224,208 L224,194"/>
            <path d="M188,240 Q198,232 208,240 T232,240"/>
          </g>

          <!-- BAND 4 (Lower-Mid): Second Chariot & Hoplite Shield/Spear Engraving Band -->
          <g fill="none" stroke-width="1.7">
            <!-- Hoplite Round Shield + Crossed Spears -->
            <line x1="24" y1="322" x2="78" y2="268"/><line x1="24" y1="268" x2="78" y2="322"/>
            <circle cx="51" cy="295" r="18" fill="rgba(15,11,8,0.18)"/><circle cx="51" cy="295" r="12"/>
            <polyline points="45,302 51,286 57,302"/>
            <!-- Mini Chariot #3 (Racing Left-to-Right) -->
            <circle cx="118" cy="312" r="11"/><line x1="118" y1="301" x2="118" y2="323"/><line x1="107" y1="312" x2="129" y2="312"/>
            <path d="M108,304 L108,284 Q120,280 130,288 L132,304 Z" fill="rgba(15,11,8,0.16)"/>
            <circle cx="119" cy="274" r="4"/><path d="M116,278 L122,278 L124,288 L114,288 Z"/>
            <path d="M132,300 L164,296 Q172,292 176,280 L184,284 L179,290 Q174,302 164,304 L146,306 Z" fill="rgba(15,11,8,0.14)"/>
            <path d="M148,304 L140,322 M154,304 L152,322 M164,302 L174,320 M168,300 L182,314"/>
            <!-- Engraved Laurel Medallion -->
            <circle cx="216" cy="295" r="15" fill="rgba(15,11,8,0.14)"/>
            <path d="M216,306 Q204,298 208,284 M216,306 Q228,298 224,284"/>
          </g>

          <!-- BAND 5 (Bottom): Classical Vitruvian Wave Scroll & Small Star Rosettes -->
          <g fill="none" stroke-width="1.7">
            <path d="M18,376 Q30,354 44,368 Q50,374 44,380 Q36,382 38,374 M52,376 Q64,354 78,368 Q84,374 78,380 Q70,382 72,374 M86,376 Q98,354 112,368 Q118,374 112,380 Q104,382 106,374 M120,376 Q132,354 146,368 Q152,374 146,380 Q138,382 140,374 M154,376 Q166,354 180,368 Q186,374 180,380 Q172,382 174,374 M188,376 Q200,354 214,368 Q220,374 214,380 Q206,382 208,374"/>
          </g>
        `,
        inlay: `<circle cx="98" cy="60" r="3.5"/><circle cx="51" cy="295" r="4"/><circle cx="216" cy="295" r="3.5"/><circle cx="52" cy="199" r="3"/>`
      },

      // 2. Arctic Tundra: Frosted Nordic runes, jagged ice-fang chevrons & carved bear-claw totems
      arctic_tundra: {
        carve: `
          <!-- Jagged Ice-Fang Chevrons -->
          <polyline points="22,42 54,18 86,42 118,18 150,42 182,18 214,42 246,18 272,42" fill="none" stroke-width="3"/>
          <polyline points="22,380 54,404 86,380 118,404 150,380 182,404 214,380 246,404 272,380" fill="none" stroke-width="3"/>
          <!-- Carved Bear-Claw Totem (Center) -->
          <path d="M98,236 Q134,196 170,236 Q156,268 134,268 Q112,268 98,236 Z" fill="rgba(15,11,8,0.24)" stroke-width="3.2"/>
          <path d="M88,202 Q96,170 108,186 L102,212 Z M116,188 Q126,154 136,172 L130,200 Z M144,188 Q154,154 164,172 L158,200 Z M172,202 Q184,172 190,192 L176,214 Z" fill="rgba(15,11,8,0.22)" stroke-width="2.6"/>
          <!-- Angular Nordic Runes along Inner Edge & Mid Slab -->
          <path d="M236,72 L236,132 M236,84 L262,102 L236,118" fill="none" stroke-width="3.2"/>
          <path d="M238,266 L262,292 L238,318 M262,266 L238,292 L262,318" fill="none" stroke-width="3"/>
          <path d="M52,96 L52,158 M52,112 L78,96 M52,130 L74,116" fill="none" stroke-width="3"/>
          <path d="M62,296 L62,352 M46,314 L62,296 L78,314" fill="none" stroke-width="3"/>
        `,
        inlay: `<polygon points="134,226 144,240 134,254 124,240"/><circle cx="249" cy="102" r="4"/>`
      },

      // 3. Magma Caldera: Obsidian dragon scales, jagged volcanic fissures & molten-cracked sun emblems
      lava_cavern: {
        carve: `
          <!-- Layered Obsidian Dragon Scales (Top & Bottom) -->
          <path d="M24,62 Q52,90 80,62 Q108,90 136,62 Q164,90 192,62 Q220,90 248,62" fill="none" stroke-width="3"/>
          <path d="M52,92 Q80,120 108,92 Q136,120 164,92 Q192,120 220,92 Q248,120 274,92" fill="none" stroke-width="3"/>
          <path d="M24,334 Q52,362 80,334 Q108,362 136,334 Q164,362 192,334 Q220,362 248,334" fill="none" stroke-width="3"/>
          <!-- Molten-Cracked Sun Emblem (Center) -->
          <circle cx="136" cy="212" r="40" fill="rgba(15,11,8,0.24)" stroke-width="3.4"/>
          <circle cx="136" cy="212" r="20" fill="none" stroke-width="2.4"/>
          <polygon points="136,152 144,172 128,172"/>
          <polygon points="136,272 144,252 128,252"/>
          <polygon points="76,212 96,204 96,220"/>
          <polygon points="196,212 176,204 176,220"/>
          <!-- Jagged Volcanic Fissures -->
          <polyline points="254,18 238,76 260,124 234,188 256,246 232,312 252,396" fill="none" stroke-width="3.2"/>
          <polyline points="42,148 76,174 64,218 84,264 52,306" fill="none" stroke-width="2.8"/>
        `,
        inlay: `<circle cx="136" cy="212" r="10"/><polyline points="254,18 238,76 260,124 234,188 256,246 232,312" fill="none" stroke-width="2"/>`
      },

      // 4. Ice Citadel: Geometric crystalline spires, diamond frost-lattice & snowflake sigils
      ice_citadel: {
        carve: `
          <!-- Diamond Frost-Lattice Grid -->
          <polygon points="136,36 176,84 136,132 96,84" fill="rgba(15,11,8,0.18)" stroke-width="3"/>
          <polygon points="244,82 268,120 244,158 220,120" fill="none" stroke-width="2.8"/>
          <polygon points="244,264 268,302 244,340 220,302" fill="none" stroke-width="2.8"/>
          <!-- Tall Geometric Crystalline Spires -->
          <polygon points="44,376 74,238 104,376" fill="rgba(15,11,8,0.22)" stroke-width="3"/>
          <polygon points="104,376 140,186 176,376" fill="rgba(15,11,8,0.2)" stroke-width="3.2"/>
          <polygon points="176,376 204,254 232,376" fill="rgba(15,11,8,0.22)" stroke-width="3"/>
          <!-- Six-Pointed Snowflake Sigil -->
          <g stroke-width="2.6">
            <line x1="136" y1="54" x2="136" y2="114"/>
            <line x1="110" y1="69" x2="162" y2="99"/>
            <line x1="162" y1="69" x2="110" y2="99"/>
          </g>
        `,
        inlay: `<polygon points="140,224 152,248 140,272 128,248"/><circle cx="136" cy="84" r="6"/>`
      },

      // 5. Emerald Sanctum: Coiled temple serpents, Aztec stepped sun medallions & carved vine knots
      jungle_temple: {
        carve: `
          <!-- Aztec Stepped Sun Medallion (Center) -->
          <rect x="88" y="164" width="96" height="96" rx="4" fill="rgba(15,11,8,0.22)" stroke-width="3.2"/>
          <rect x="104" y="180" width="64" height="64" fill="none" stroke-width="2.6"/>
          <circle cx="136" cy="212" r="18" fill="none" stroke-width="2.8"/>
          <path d="M120,164 L120,148 L152,148 L152,164 M120,260 L120,276 L152,276 L152,260" fill="none" stroke-width="2.8"/>
          <!-- Coiled Temple Serpent along Inner Edge -->
          <path d="M242,24 C264,54 224,84 252,116 C272,146 226,178 250,214 C272,248 226,282 252,318 C268,348 234,376 248,402" fill="none" stroke-width="4"/>
          <!-- Carved Vine Knots (Top & Bottom) -->
          <path d="M36,46 Q68,20 100,46 T164,46 T220,46" fill="none" stroke-width="3"/>
          <path d="M36,368 Q68,342 100,368 T164,368 T220,368" fill="none" stroke-width="3"/>
          <path d="M44,108 L76,108 L76,134 L54,134 L54,120" fill="none" stroke-width="2.6"/>
          <path d="M44,302 L76,302 L76,328 L54,328 L54,314" fill="none" stroke-width="2.6"/>
        `,
        inlay: `<circle cx="136" cy="212" r="7"/><polygon points="248,116 256,126 248,136 240,126"/>`
      },

      // 6. Crimson Keep: Gothic pointed arches, crossed iron halberds & gargoyle wing reliefs
      evil_castle: {
        carve: `
          <!-- Gothic Pointed Cathedral Arch -->
          <path d="M56,396 L56,172 Q56,82 136,34 Q216,82 216,172 L216,396" fill="none" stroke-width="3.6"/>
          <path d="M74,396 L74,178 Q74,104 136,62 Q198,104 198,178 L198,396" fill="none" stroke-width="2.4"/>
          <!-- Crossed Iron Halberds (Center) -->
          <line x1="88" y1="156" x2="184" y2="288" stroke-width="3.4"/>
          <line x1="184" y1="156" x2="88" y2="288" stroke-width="3.4"/>
          <path d="M84,152 Q108,144 106,174 L92,168 Z M188,152 Q164,144 166,174 L180,168 Z" fill="rgba(15,11,8,0.28)" stroke-width="2.4"/>
          <!-- Gargoyle Wing Reliefs along Inner Edge -->
          <path d="M236,78 Q258,52 272,82 Q262,102 270,122 Q254,116 246,134 Q238,112 236,78 Z" fill="rgba(15,11,8,0.24)" stroke-width="2.6"/>
          <path d="M236,282 Q258,256 272,286 Q262,306 270,326 Q254,320 246,338 Q238,316 236,282 Z" fill="rgba(15,11,8,0.24)" stroke-width="2.6"/>
        `,
        inlay: `<polygon points="136,104 146,120 136,136 126,120"/><circle cx="136" cy="222" r="7"/>`
      },

      // 7. Astral Vault: Astrolabe rings, crescent moons & constellation star-charts
      star_sky: {
        carve: `
          <!-- Concentric Carved Astrolabe Rings -->
          <circle cx="136" cy="206" r="74" fill="none" stroke-width="3"/>
          <circle cx="136" cy="206" r="52" fill="none" stroke-width="2.4" stroke-dasharray="10 6"/>
          <circle cx="136" cy="206" r="26" fill="rgba(15,11,8,0.22)" stroke-width="2.8"/>
          <ellipse cx="136" cy="206" rx="86" ry="28" transform="rotate(-24 136 206)" fill="none" stroke-width="2.4"/>
          <!-- Crescent Moons -->
          <path d="M248,58 A18,18 0 1,0 264,84 A13,13 0 1,1 248,58 Z" fill="rgba(15,11,8,0.25)" stroke-width="2.6"/>
          <path d="M248,334 A18,18 0 1,0 264,360 A13,13 0 1,1 248,334 Z" fill="rgba(15,11,8,0.25)" stroke-width="2.6"/>
          <!-- Constellation Star-Chart Lines -->
          <polyline points="38,58 76,34 114,68 168,38 206,74" fill="none" stroke-width="2.2" stroke-dasharray="5 5"/>
          <polyline points="42,356 88,334 138,370 192,342" fill="none" stroke-width="2.2" stroke-dasharray="5 5"/>
        `,
        inlay: `<circle cx="136" cy="206" r="8"/><circle cx="76" cy="34" r="4"/><circle cx="168" cy="38" r="4"/><circle cx="138" cy="370" r="4.5"/>`
      },

      // 8. Sanguine Crypt: Tall cathedral lancets, bat-wing crests & eclipsed moon reliefs
      blood_moon: {
        carve: `
          <!-- Tall Cathedral Lancet Windows -->
          <path d="M46,384 L46,118 Q68,66 90,118 L90,384 Z" fill="rgba(15,11,8,0.22)" stroke-width="3"/>
          <path d="M182,384 L182,118 Q204,66 226,118 L226,384 Z" fill="rgba(15,11,8,0.22)" stroke-width="3"/>
          <!-- Eclipsed Blood Moon Relief (Center) -->
          <circle cx="136" cy="186" r="38" fill="rgba(15,11,8,0.28)" stroke-width="3.4"/>
          <circle cx="146" cy="182" r="28" fill="none" stroke-width="2.4"/>
          <!-- Bat-Wing Crest -->
          <path d="M64,264 Q98,236 136,262 Q174,236 208,264 Q188,284 166,278 Q152,294 136,282 Q120,294 106,278 Q84,284 64,264 Z" fill="rgba(15,11,8,0.26)" stroke-width="2.8"/>
          <!-- Inner Edge Iron Spire Motifs -->
          <path d="M250,42 L250,148 M240,68 L260,68 M250,272 L250,378 M240,302 L260,302" fill="none" stroke-width="3"/>
        `,
        inlay: `<circle cx="136" cy="186" r="14" fill="none" stroke-width="3"/><polygon points="250,34 256,48 244,48"/>`
      },

      // 9. Amber Steppe: Stylized lion-mane sun disks, tribal spear motifs & sweeping savanna waves
      golden_fields: {
        carve: `
          <!-- Stylized Lion-Mane Sun Disk (Center) -->
          <circle cx="136" cy="204" r="36" fill="rgba(15,11,8,0.2)" stroke-width="3.2"/>
          <polygon points="136,144 148,166 124,166"/>
          <polygon points="136,264 148,242 124,242"/>
          <polygon points="76,204 98,192 98,216"/>
          <polygon points="196,204 174,192 174,216"/>
          <polygon points="94,162 114,170 102,182"/>
          <polygon points="178,162 158,170 170,182"/>
          <polygon points="94,246 114,238 102,226"/>
          <polygon points="178,246 158,238 170,226"/>
          <!-- Tribal Spear Motifs along Inner Edge -->
          <line x1="248" y1="28" x2="248" y2="174" stroke-width="3.2"/>
          <polygon points="248,14 258,42 238,42" fill="rgba(15,11,8,0.24)" stroke-width="2.4"/>
          <line x1="248" y1="246" x2="248" y2="394" stroke-width="3.2"/>
          <polygon points="248,406 258,378 238,378" fill="rgba(15,11,8,0.24)" stroke-width="2.4"/>
          <!-- Sweeping Savanna Wave Lines -->
          <path d="M24,62 Q78,34 132,62 T220,62" fill="none" stroke-width="3"/>
          <path d="M24,84 Q78,56 132,84 T220,84" fill="none" stroke-width="2.2"/>
          <path d="M24,334 Q78,306 132,334 T220,334" fill="none" stroke-width="3"/>
          <path d="M24,356 Q78,328 132,356 T220,356" fill="none" stroke-width="2.2"/>
        `,
        inlay: `<circle cx="136" cy="204" r="12"/><polygon points="248,200 256,210 248,220 240,210"/>`
      },

      // 10. Abyssal Trench: Coiled sunken kraken tentacles, nautilus shells & ancient trident carvings
      coral_abyss: {
        carve: `
          <!-- Ancient Trident Carving along Inner Edge -->
          <line x1="248" y1="54" x2="248" y2="368" stroke-width="3.6"/>
          <path d="M226,96 Q248,120 270,96 M226,96 L226,64 M270,96 L270,64 M248,108 L248,42" fill="none" stroke-width="3.2"/>
          <!-- Nautilus Shell Spiral (Top Center) -->
          <path d="M136,112 m-34,0 a34,34 0 1,0 68,0 a26,26 0 1,0 -52,0 a18,18 0 1,0 36,0 a10,10 0 1,0 -20,0" fill="none" stroke-width="3"/>
          <!-- Coiled Sunken Kraken Tentacles (Mid & Lower) -->
          <path d="M24,254 Q68,214 114,254 T198,244 Q218,224 202,206 Q186,194 176,212" fill="none" stroke-width="4.2"/>
          <path d="M36,336 Q84,294 134,336 T208,332 Q222,354 198,366 Q178,370 174,352" fill="none" stroke-width="4"/>
          <circle cx="72" cy="242" r="4"/><circle cx="102" cy="248" r="4"/><circle cx="136" cy="252" r="3.5"/>
          <circle cx="88" cy="322" r="4"/><circle cx="122" cy="330" r="4"/>
        `,
        inlay: `<circle cx="136" cy="112" r="6"/><polygon points="248,38 254,54 242,54"/>`
      }
    };

    function buildChiseledMuralSvg(worldId, sideSuffix) {
      const spec = WORLD_WALL_MURALS[worldId] || WORLD_WALL_MURALS.jungle_temple;
      const defId = `muralDef-${worldId}-${sideSuffix}`;
      return `
        <svg viewBox="0 0 280 420" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <g id="${defId}" stroke-linecap="round" stroke-linejoin="round">
              ${spec.carve}
            </g>
          </defs>
          <!-- Top-left beveled bright stone rim highlight -->
          <use href="#${defId}" transform="translate(-1.5, -1.6)" stroke="#FFF4D2" fill="none" opacity="0.24"/>
          <!-- Bottom-right deep chiseled shadow groove -->
          <use href="#${defId}" transform="translate(2.2, 2.5)" stroke="#0F0B08" fill="none" opacity="0.68"/>
          <!-- Crisp hand-inked primary carving -->
          <use href="#${defId}" stroke="#0F0B08" opacity="0.58"/>
          <!-- Subtle biome-tinted rune inlays -->
          <g class="wall-mural-rune-inlay">${spec.inlay}</g>
        </svg>`;
    }

    function renderWallBasReliefMurals(worldId) {
      const mL = document.getElementById('wall-mural-left');
      const mR = document.getElementById('wall-mural-right');
      if (mL) mL.innerHTML = buildChiseledMuralSvg(worldId, 'L');
      if (mR) mR.innerHTML = buildChiseledMuralSvg(worldId, 'R');
    }

    function triggerWallSheen(speed = 'normal') {
      const sL = document.getElementById('wall-sheen-left');
      const sR = document.getElementById('wall-sheen-right');
      const cls = speed === 'slam'
        ? 'sheen-sweep-slam'
        : speed === 'slowmo'
          ? 'sheen-sweep-slowmo'
          : 'sheen-sweep-normal';
      [sL, sR].forEach(el => {
        if (!el) return;
        el.classList.remove('sheen-sweep-slam', 'sheen-sweep-slowmo', 'sheen-sweep-normal');
        void el.offsetWidth;
        el.classList.add(cls);
      });
    }

    function resetWallSheen() {
      [document.getElementById('wall-sheen-left'), document.getElementById('wall-sheen-right')].forEach(el => {
        if (el) el.classList.remove('sheen-sweep-slam', 'sheen-sweep-slowmo', 'sheen-sweep-normal');
      });
    }

    function seedFireflies() {
      const layer = document.getElementById('fireflies-layer');
      if (!layer) return;
      layer.innerHTML = '';
      for (let i = 0; i < 20; i++) {
        const f = document.createElement('div');
        f.className = 'firefly';
        f.style.left = `${8 + Math.random() * 84}%`;
        f.style.top = `${16 + Math.random() * 70}%`;
        const col = activeParticleColors[i % activeParticleColors.length];
        f.style.background = col;
        f.style.boxShadow = `0 0 10px 2px ${col}`;
        f.style.setProperty('--dx', `${(Math.random() - 0.5) * 64}px`);
        f.style.setProperty('--dy', `${-22 - Math.random() * 48}px`);
        f.style.setProperty('--dur', `${3.6 + Math.random() * 4}s`);
        f.style.animationDelay = `${Math.random() * 3}s`;
        layer.appendChild(f);
      }
    }

    function spawnPebbles() {
      const layer = document.getElementById('pebbles-layer');
      if (!layer) return;
      layer.innerHTML = '';
      for (let i = 0; i < 14; i++) {
        const p = document.createElement('div');
        p.className = 'stone-pebble';
        const sz = 4 + Math.random() * 7;
        p.style.width = `${sz}px`; p.style.height = `${sz * 0.8}px`;
        p.style.left = `${i % 2 === 0 ? 16 + Math.random() * 14 : 70 + Math.random() * 14}%`;
        p.style.top = `${8 + Math.random() * 20}%`;
        p.style.setProperty('--px', `${(Math.random() - 0.5) * 40}px`);
        p.style.setProperty('--dur', `${0.55 + Math.random() * 0.35}s`);
        layer.appendChild(p);
      }
    }

    function spawnFallWhooshStreaks() {
      const layer = document.getElementById('particles-layer');
      if (!layer) return;
      for (let i = 0; i < 10; i++) {
        const s = document.createElement('div');
        s.className = 'whoosh-streak';
        s.style.left = `${40 + Math.random() * 20}%`;
        s.style.top = `${36 + Math.random() * 22}%`;
        s.style.animationDelay = `${i * 0.045}s`;
        layer.appendChild(s);
        setTimeout(() => s.remove(), 900);
      }
    }

    let splatIntensity = 'full';
    let splatClearTimer = null;

    function clearScreenSplat() {
      const layer = document.getElementById('screen-splat-layer');
      if (splatClearTimer) { clearTimeout(splatClearTimer); splatClearTimer = null; }
      if (layer) {
        layer.innerHTML = '';
        layer.style.opacity = '1';
        layer.style.transition = 'none';
      }
    }

    function spawnBurst(colors, count = 18, radius = 110) {
      const layer = document.getElementById('particles-layer');
      if (!layer) return;
      for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'fx-particle';
        const sz = 5 + Math.random() * 9;
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const d = radius * (0.45 + Math.random() * 0.85);
        p.style.width = `${sz}px`;
        p.style.height = `${sz}px`;
        p.style.background = colors[i % colors.length];
        p.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;
        p.style.setProperty('--dx', `${Math.cos(a) * d}px`);
        p.style.setProperty('--dy', `${Math.sin(a) * d}px`);
        p.style.setProperty('--dur', `${0.45 + Math.random() * 0.38}s`);
        layer.appendChild(p);
        setTimeout(() => p.remove(), 900);
      }
    }

    function toggleIntensity() {
      sfxClick();
      splatIntensity = splatIntensity === 'full' ? 'toned' : 'full';
      const lbl = document.getElementById('intensity-label');
      if (lbl) lbl.textContent = splatIntensity === 'full' ? 'GUTS: FULL' : 'GUTS: TONED';
      showToast(splatIntensity === 'full' ? 'Full Dark Temple Guts' : 'Toned Mud & Stone Splatter');
    }

    function triggerScreenSplat() {
      const layer = document.getElementById('screen-splat-layer');
      layer.innerHTML = '';
      if (splatClearTimer) { clearTimeout(splatClearTimer); splatClearTimer = null; }
      layer.style.opacity = '1';
      layer.style.transition = 'none';

      const flash = document.getElementById('impact-flash');
      const isFull = splatIntensity === 'full';
      flash.style.background = isFull
        ? 'radial-gradient(circle, rgba(214,195,165,0.52), rgba(76,13,18,0.55))'
        : 'radial-gradient(circle, rgba(214,195,165,0.52), rgba(92,64,34,0.48))';
      flash.style.opacity = '0.7';
      setTimeout(() => { flash.style.opacity = '0'; }, 105);

      const ring = document.createElement('div');
      ring.className = 'splat-shockwave';
      if (!isFull) ring.style.borderColor = 'rgba(110, 74, 38, 0.85)';
      layer.appendChild(ring);

      const oozePalette = isFull
        ? ['#4A0A0E', '#6B1117', '#3D0C0F', '#7A1C1C', '#5C4028', '#3F3A26']
        : ['#6B4E2E', '#543D24', '#8A6B3E', '#4A3A28', '#3E3628'];
      const puddleCount = isFull ? 6 : 4;
      for (let i = 0; i < puddleCount; i++) {
        const c = oozePalette[i % oozePalette.length];
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 180 160');
        svg.classList.add('lens-splat');
        const sz = 104 + Math.random() * 88;
        svg.style.left = `${12 + Math.random() * 76}vw`;
        svg.style.top = `${16 + Math.random() * 58}vh`;
        svg.style.width = `${sz}px`; svg.style.height = `${sz * 0.9}px`;
        svg.style.setProperty('--rot', `${(Math.random() - 0.5) * 44}deg`);
        svg.style.setProperty('--drip', `${26 + Math.random() * 44}px`);
        svg.style.setProperty('--dur', `${1.65 + Math.random() * 0.25}s`);
        svg.innerHTML = `<path d="M90,18 C108,18 112,42 132,34 C154,26 156,56 138,70 C162,78 164,108 134,110 C142,134 116,148 98,124 C88,150 62,144 62,118 C38,132 20,106 42,84 C16,74 24,46 50,50 C42,26 70,18 90,18 Z" fill="${c}"/>`;
        layer.appendChild(svg);
      }

      const chunkCount = isFull ? 20 : 12;
      for (let i = 0; i < chunkCount; i++) {
        const el = document.createElement('div');
        el.className = 'flying-chunk';
        const a = (Math.PI * 2 * i) / chunkCount + (Math.random() - 0.5) * 0.35;
        const d = 165 + Math.random() * 340;
        el.style.setProperty('--dx', `${Math.cos(a) * d}px`);
        el.style.setProperty('--dy', `${Math.sin(a) * d * 0.85}px`);
        el.style.setProperty('--rot', `${(Math.random() - 0.5) * 680}deg`);
        el.style.setProperty('--sc', `${0.8 + Math.random() * 0.85}`);
        el.style.setProperty('--dur', `${0.68 + Math.random() * 0.36}s`);
        const sz = 12 + Math.random() * 18;
        el.style.width = `${sz}px`; el.style.height = `${sz * 0.85}px`;
        el.style.borderRadius = '9999px';
        el.style.background = oozePalette[i % oozePalette.length];
        layer.appendChild(el);
      }

      splatClearTimer = setTimeout(() => {
        layer.style.transition = 'opacity 0.55s ease-out';
        layer.style.opacity = '0';
        splatClearTimer = setTimeout(() => {
          layer.innerHTML = '';
          layer.style.opacity = '1';
          layer.style.transition = 'none';
          splatClearTimer = null;
        }, 600);
      }, 1300);
    }

