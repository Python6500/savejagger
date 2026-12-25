 // =========================================================================
    // 4. 10 HORIZON WORLDS, ARCHITECTURE & ARTICULATED CREATURES
    // =========================================================================
    const HORIZON_WORLDS = [
      {
        id: 'mount_olympus',
        name: 'Mount Olympus',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #162647 0%, #2C4A7A 32%, #7D9BC2 54%, #F2D89B 72%, #5A4A3A 88%, #1D1712 100%)',
        skyTop: '#4A73A8', skyMid: '#F5DEA6', skyBot: '#FFF9E6',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="600" cy="126" r="54" fill="#FFF7D6" opacity="0.48"/>
          <path d="M430,174 Q468,144 510,164 Q544,132 590,156 Q638,124 684,158 Q726,138 770,170 L770,300 L430,300 Z" fill="#EEF6FF" opacity="0.88"/>
          <polygon points="430,300 502,158 558,224 600,110 652,218 712,152 770,264 770,300" fill="#CFDDF0" opacity="0.86"/>
          <polygon points="600,110 634,174 600,160 568,176" fill="#FFFFFF"/>
          <path d="M438,122 Q462,96 496,108 Q524,88 554,116 Q546,136 518,134 Q484,142 454,134 Z" fill="#334155" opacity="0.92"/>
          <polyline points="498,130 486,154 504,156 488,186" fill="none" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="444" y="254" width="312" height="12" fill="#E8DEC8"/>
          <rect x="456" y="244" width="288" height="10" fill="#F5EFE2"/>
          <rect x="466" y="198" width="12" height="46" fill="#FAF6EE"/>
          <rect x="722" y="198" width="12" height="46" fill="#FAF6EE"/>
          <polygon points="448,198 600,152 752,198" fill="#E8C574" stroke="#8C6232" stroke-width="2.5"/>
          <g fill="#FFFDF7" stroke="#9C845C" stroke-width="1.4">
            <rect x="514" y="220" width="28" height="24" rx="3"/>
            <path d="M518,220 L522,190 L536,190 L540,220 Z"/>
            <circle cx="529" cy="182" r="7.5"/>
            <path d="M521,179 Q529,171 537,179" fill="#E8C574"/>
            <polyline points="542,194 554,182 548,180 562,164" fill="none" stroke="#FACC15" stroke-width="2.8" stroke-linecap="round"/>
            <rect x="658" y="220" width="28" height="24" rx="3"/>
            <path d="M662,220 L666,190 L680,190 L684,220 Z"/>
            <circle cx="673" cy="182" r="7.5"/>
            <path d="M665,179 Q673,172 681,179" fill="#38BDF8"/>
            <line x1="652" y1="162" x2="652" y2="244" stroke="#E8C574" stroke-width="2.8"/>
            <path d="M643,174 L643,160 M652,174 L652,155 M661,174 L661,160 M643,174 Q652,181 661,174" fill="none" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round"/>
          </g>
        `
      },
      {
        id: 'arctic_tundra',
        name: 'Arctic Tundra',
        weatherId: 'blizzard',
        bg: 'linear-gradient(180deg, #0B2538 0%, #1C5473 34%, #5299BA 56%, #BFE7F7 74%, #3B738F 88%, #102636 100%)',
        skyTop: '#2E769C', skyMid: '#B9E5F7', skyBot: '#F4FCFF',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="670" cy="128" r="34" fill="#FFFFFF" opacity="0.45"/>
          <polygon points="430,300 486,184 542,248 600,136 664,238 722,168 770,256 770,300" fill="#DDF3FC" opacity="0.92"/>
          <polygon points="600,136 634,198 600,184 568,200" fill="#FFFFFF"/>
          <polygon points="486,184 512,226 486,216 462,228" fill="#FFFFFF"/>
          <path d="M430,262 Q540,242 645,266 T770,254 L770,300 L430,300 Z" fill="#EEF9FF" opacity="0.72"/>
        `
      },
      {
        id: 'ice_citadel',
        name: 'Ice Citadel',
        weatherId: 'snow',
        bg: 'linear-gradient(180deg, #092030 0%, #14435E 36%, #367FA3 58%, #96D6EE 74%, #255873 88%, #0B1D29 100%)',
        skyTop: '#256B8F', skyMid: '#8FD1EB', skyBot: '#ECF9FF',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <polygon points="430,300 498,176 564,250 624,142 698,244 770,178 770,300" fill="#468FB3" opacity="0.78"/>
          <polygon points="624,142 656,198 624,186 594,202" fill="#FFFFFF" opacity="0.92"/>
          <polygon points="520,285 538,188 556,285" fill="#D8F3FF" opacity="0.65"/>
          <polygon points="656,285 674,204 692,285" fill="#D8F3FF" opacity="0.6"/>
        `
      },
      {
        id: 'jungle_temple',
        name: 'Emerald Sanctum',
        weatherId: 'rain',
        bg: 'linear-gradient(180deg, #0B1914 0%, #173127 32%, #3D5B45 53%, #B88B44 69%, #352316 84%, #130D09 100%)',
        skyTop: '#3E6B58', skyMid: '#E3B96A', skyBot: '#FFF5D1',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="600" cy="148" r="56" fill="#FFF7D6" opacity="0.34"/>
          <path d="M430,225 Q515,172 600,206 T770,194 L770,300 L430,300 Z" fill="#3D5E4D" opacity="0.58"/>
          <path d="M430,295 L430,224 L468,224 L468,200 L504,200 L504,180 L536,180 L536,246 L568,246 L568,194 L632,194 L632,246 L666,246 L666,186 L704,186 L704,212 L738,212 L738,236 L770,236 L770,295 Z" fill="#1F3629"/>
          <polygon points="568,246 600,208 632,246" fill="#FDE68A" opacity="0.34"/>
        `
      },
      {
        id: 'evil_castle',
        name: 'Crimson Keep',
        weatherId: 'ash',
        bg: 'linear-gradient(180deg, #0D060D 0%, #240E1C 36%, #5B1927 58%, #A63329 73%, #220C11 89%, #0A0507 100%)',
        skyTop: '#3B1120', skyMid: '#B8352B', skyBot: '#FF9A5C',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="678" cy="126" r="32" fill="#FFE6C7" opacity="0.28"/>
          <path d="M448,298 L448,136 L474,136 L474,114 L496,114 L496,136 L526,136 L526,172 L566,172 L566,104 L582,82 L598,104 L598,172 L636,172 L636,124 L658,124 L658,96 L678,68 L698,96 L698,124 L724,124 L724,166 L756,166 L756,298 Z" fill="#180A12"/>
          <rect x="576" y="132" width="12" height="24" rx="6" fill="#FF6B35" opacity="0.78"/>
        `
      },
      {
        id: 'star_sky',
        name: 'Astral Vault',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #040714 0%, #0E1836 38%, #253461 62%, #625A96 78%, #1C182E 92%, #080710 100%)',
        skyTop: '#121C40', skyMid: '#515E9E', skyBot: '#C9DCFF',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="484" cy="112" r="1.8" fill="#FFF"/><circle cx="546" cy="96" r="2.3" fill="#E0F2FE"/><circle cx="662" cy="108" r="2" fill="#FDE68A"/>
          <path d="M430,248 L508,176 L574,228 L644,154 L718,218 L770,188 L770,300 L430,300 Z" fill="#233361" opacity="0.72"/>
          <ellipse cx="600" cy="158" rx="92" ry="20" fill="none" stroke="#93C5FD" stroke-width="2" opacity="0.65"/>
        `
      },
      {
        id: 'blood_moon',
        name: 'Sanguine Crypt',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #11060B 0%, #2E0C17 38%, #651423 60%, #A62430 74%, #2B0A11 90%, #0E0407 100%)',
        skyTop: '#4A0D19', skyMid: '#A62430', skyBot: '#FF7E75',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="600" cy="154" r="52" fill="#C92232" opacity="0.9"/>
          <path d="M430,296 L430,218 L478,218 L478,192 L512,192 L512,248 L560,216 L600,248 L644,212 L690,248 L690,196 L726,196 L726,226 L770,226 L770,296 Z" fill="#1C080F"/>
        `
      },
      {
        id: 'golden_fields',
        name: 'Amber Steppe',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #1F3954 0%, #52788C 32%, #C4A262 56%, #E3BC6B 72%, #765420 88%, #36240E 100%)',
        skyTop: '#6A97AD', skyMid: '#F2D891', skyBot: '#FFF6D6',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <circle cx="600" cy="176" r="44" fill="#FFF7D6" opacity="0.55"/>
          <path d="M430,256 Q560,234 770,262 L770,300 L430,300 Z" fill="#C79938" opacity="0.78"/>
          <polygon points="484,254 492,202 504,254" fill="#4A3519" opacity="0.82"/>
        `
      },
      {
        id: 'lava_cavern',
        name: 'Magma Caldera',
        weatherId: 'ash',
        bg: 'linear-gradient(180deg, #140806 0%, #34100B 35%, #82200D 58%, #D65212 74%, #521707 88%, #180703 100%)',
        skyTop: '#5E1509', skyMid: '#D65212', skyBot: '#FFC857',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <path d="M430,295 L488,194 L544,238 L600,164 L658,232 L720,188 L770,285 L770,300 L430,300 Z" fill="#2A0D08"/>
          <path d="M600,164 L588,295 L618,295 Z" fill="#FF7700" opacity="0.78"/>
        `
      },
      {
        id: 'coral_abyss',
        name: 'Abyssal Trench',
        weatherId: 'clear',
        bg: 'linear-gradient(180deg, #031720 0%, #073442 38%, #0E606B 60%, #24A1A0 76%, #09323A 90%, #031015 100%)',
        skyTop: '#0F5E69', skyMid: '#2FB0AA', skyBot: '#B8F7EC',
        scene: `
          <rect x="430" y="68" width="340" height="232" fill="url(#skyExitGrad)"/>
          <polygon points="510,68 552,68 625,300 545,300" fill="#E6FFFA" opacity="0.11"/>
          <path d="M430,298 Q465,205 496,242 Q514,195 538,298 Z" fill="#D96852" opacity="0.72"/>
          <path d="M668,298 Q696,200 726,238 Q748,188 770,298 Z" fill="#E89766" opacity="0.72"/>
        `
      }
    ];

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
        base: '#8C7A62', glow: '#FDE68A', mist: 'rgba(255, 244, 206, 0.32)',
        img: `${makeTerrainUri(`<rect x='18' y='24' width='52' height='14' rx='3' fill='#EFE8D8' opacity='0.45'/><rect x='132' y='118' width='66' height='14' rx='3' fill='#E8C574' opacity='0.34'/>`)}, ${makeTerrainUri(`<path d='M0,70 L240,70' stroke='#F7E9C6' stroke-width='2' opacity='0.24'/>`)}, linear-gradient(to bottom, rgba(255, 242, 204, 0.38) 0%, #9A8669 46%, #3E3326 100%)`
      },
      arctic_tundra: {
        base: '#CBE7F5', glow: '#FFFFFF', mist: 'rgba(224, 247, 255, 0.35)',
        img: `${makeTerrainUri(`<path d='M0,48 Q65,24 130,50 T240,44' stroke='#FFFFFF' stroke-width='9' fill='none' opacity='0.65'/><path d='M18,130 L68,176 L42,226' stroke='#89C2DC' stroke-width='2.5' fill='none' opacity='0.5'/>`)}, ${makeTerrainUri(`<ellipse cx='120' cy='115' rx='58' ry='18' fill='#E8F7FE' opacity='0.45'/>`)}, linear-gradient(to bottom, rgba(224, 247, 255, 0.55) 0%, #89C2DC 46%, #2F6885 100%)`
      },
      ice_citadel: {
        base: '#1E4E68', glow: '#A5F3FC', mist: 'rgba(165, 235, 255, 0.25)',
        img: `${makeTerrainUri(`<path d='M18,0 L62,48 L36,112 L92,162 L68,240' stroke='#E0F7FF' stroke-width='2.8' fill='none' opacity='0.84'/><polygon points='0,0 72,0 38,44 0,28' fill='#FFFFFF' opacity='0.15'/>`)}, ${makeTerrainUri(`<path d='M25,185 Q65,172 105,190' stroke='#FFFFFF' stroke-width='8' stroke-linecap='round' fill='none' opacity='0.24'/>`)}, linear-gradient(to bottom, rgba(165, 235, 255, 0.4) 0%, #1F5B78 46%, #0C2536 100%)`
      },
      jungle_temple: {
        base: '#3D2E1E', glow: '#86EFAC', mist: 'rgba(212, 182, 108, 0.22)',
        img: `${makeTerrainUri(`<path d='M0,40 Q60,20 120,45 T240,40' stroke='#264A32' stroke-width='10' fill='none' opacity='0.55'/><ellipse cx='95' cy='90' rx='24' ry='11' fill='#2E6F4E' opacity='0.4'/>`)}, ${makeTerrainUri(`<path d='M10,120 L28,112 L22,128 Z' fill='#488F62' opacity='0.45'/>`)}, radial-gradient(ellipse at 50% 45%, rgba(235, 198, 130, 0.22) 0%, rgba(74, 52, 32, 0.72) 55%, #1A130C 100%)`
      },
      evil_castle: {
        base: '#1A0B0E', glow: '#FF6B35', mist: 'rgba(196, 42, 42, 0.24)',
        img: `${makeTerrainUri(`<path d='M20,0 L48,58 L15,112 L62,174 L30,240' stroke='#FF4500' stroke-width='5' fill='none' opacity='0.9'/><path d='M48,58 L112,72 L156,36 L240,50' stroke='#FF3B14' stroke-width='3.8' fill='none' opacity='0.82'/>`)}, ${makeTerrainUri(`<circle cx='48' cy='58' r='12' fill='#FF5500' opacity='0.24'/>`)}, linear-gradient(to bottom, rgba(168, 28, 28, 0.35) 0%, #1F0B0F 48%, #0B0507 100%)`
      },
      star_sky: {
        base: '#080C1F', glow: '#93C5FD', mist: 'rgba(130, 168, 255, 0.22)',
        img: `${makeTerrainUri(`<circle cx='28' cy='36' r='1.8' fill='#FFFFFF' opacity='0.9'/><circle cx='178' cy='48' r='2.1' fill='#E9D5FF' opacity='0.85'/><circle cx='62' cy='128' r='2.2' fill='#93C5FD' opacity='0.9'/>`)}, ${makeTerrainUri(`<ellipse cx='120' cy='110' rx='56' ry='22' fill='#38BDF8' opacity='0.14'/>`)}, linear-gradient(to bottom, rgba(46, 68, 138, 0.45) 0%, #0A1026 52%, #030510 100%)`
      },
      blood_moon: {
        base: '#2B0D14', glow: '#FB7185', mist: 'rgba(190, 35, 58, 0.24)',
        img: `${makeTerrainUri(`<path d='M0,48 Q65,24 130,52 T240,44' stroke='#7A1C2A' stroke-width='9' fill='none' opacity='0.52'/>`)}, ${makeTerrainUri(`<circle cx='182' cy='96' r='5' fill='#FF6B7A' opacity='0.22'/>`)}, linear-gradient(to bottom, rgba(190, 35, 58, 0.34) 0%, #330E18 46%, #120408 100%)`
      },
      golden_fields: {
        base: '#6E5023', glow: '#FDE68A', mist: 'rgba(242, 201, 125, 0.25)',
        img: `${makeTerrainUri(`<path d='M0,60 Q80,35 160,65 T240,55' stroke='#D9A84E' stroke-width='8' fill='none' opacity='0.36'/>`)}, ${makeTerrainUri(`<ellipse cx='120' cy='120' rx='62' ry='115' fill='#A67628' opacity='0.28'/>`)}, linear-gradient(to bottom, rgba(255, 224, 150, 0.36) 0%, #7C5B28 45%, #3B2910 100%)`
      },
      lava_cavern: {
        base: '#2D0F08', glow: '#FF7B00', mist: 'rgba(255, 110, 20, 0.26)',
        img: `${makeTerrainUri(`<path d='M0,40 Q55,15 110,48 T240,36' stroke='#FF5500' stroke-width='14' fill='none' opacity='0.8'/><ellipse cx='96' cy='102' rx='46' ry='22' fill='#1C0A07' stroke='#5C2214' stroke-width='3'/>`)}, ${makeTerrainUri(`<path d='M72,96 L112,108 L104,120' stroke='#FF7B00' stroke-width='2' fill='none' opacity='0.72'/>`)}, linear-gradient(to bottom, rgba(217, 78, 20, 0.4) 0%, #3B1208 45%, #160704 100%)`
      },
      coral_abyss: {
        base: '#0C4A52', glow: '#6CF0DC', mist: 'rgba(108, 240, 220, 0.22)',
        img: `${makeTerrainUri(`<path d='M0,36 Q45,10 90,38 T180,32 T240,42' stroke='#6CF0DC' stroke-width='3' fill='none' opacity='0.36'/>`)}, ${makeTerrainUri(`<ellipse cx='120' cy='120' rx='70' ry='28' fill='#2FB3B3' opacity='0.2'/>`)}, linear-gradient(to bottom, rgba(108, 240, 220, 0.34) 0%, #0D5761 48%, #052329 100%)`
      }
    };

    const WORLD_ARCHITECTURES = {
      mount_olympus: { svg: `<polygon points="366,318 384,64 434,64 452,318" fill="#EDE4D3" stroke="#C4B393" stroke-width="2.5"/><polygon points="748,318 766,64 816,64 834,318" fill="#EDE4D3" stroke="#C4B393" stroke-width="2.5"/><polygon points="354,68 600,26 846,68" fill="#E8C574" stroke="#8C6232" stroke-width="2.5"/>` },
      arctic_tundra: { svg: `<polygon points="348,318 408,42 474,162 492,318" fill="#BCE4F5" stroke="#FFFFFF" stroke-width="2.2"/><polygon points="852,318 792,42 726,162 708,318" fill="#BCE4F5" stroke="#FFFFFF" stroke-width="2.2"/>` },
      ice_citadel: { svg: `<polygon points="350,318 408,36 468,148 486,318" fill="#1C526E" stroke="#A5F3FC" stroke-width="2"/><polygon points="850,318 792,36 732,148 714,318" fill="#1C526E" stroke="#A5F3FC" stroke-width="2"/>` },
      jungle_temple: { svg: `<polygon points="0,0 445,0 445,305 0,400" fill="url(#cliffLeftGrad)"/><polygon points="1200,0 755,0 755,305 1200,400" fill="url(#cliffRightGrad)"/><path d="M368,318 L368,36 L832,36 L832,318 L738,318 L738,162 Q600,72 462,162 L462,318 Z" fill="url(#archStoneGrad)" stroke="#140D08" stroke-width="3"/>` },
      evil_castle: { svg: `<polygon points="0,0 455,0 455,310 0,410" fill="#180A11"/><polygon points="1200,0 745,0 745,310 1200,410" fill="#180A11"/><path d="M352,320 L352,20 L408,20 L408,60 L446,60 L446,14 L498,14 L498,66 L702,66 L702,14 L754,14 L754,60 L792,60 L792,20 L848,20 L848,320 L740,320 L740,165 Q600,56 460,165 L460,320 Z" fill="#26101B" stroke="#0B0408" stroke-width="3"/>` },
      star_sky: { svg: `<path d="M350,318 L385,54 L445,54 L472,318 Z" fill="#121B38" stroke="#4F6DC4" stroke-width="2"/><path d="M850,318 L815,54 L755,54 L728,318 Z" fill="#121B38" stroke="#4F6DC4" stroke-width="2"/>` },
      blood_moon: { svg: `<rect x="374" y="54" width="38" height="264" fill="#1D1119" stroke="#6E1E2B" stroke-width="2"/><rect x="788" y="54" width="38" height="264" fill="#1D1119" stroke="#6E1E2B" stroke-width="2"/>` },
      golden_fields: { svg: `<polygon points="365,310 385,78 432,78 452,310" fill="#5A4526" stroke="#24190C" stroke-width="2.5"/><polygon points="748,310 768,78 815,78 835,310" fill="#5A4526" stroke="#24190C" stroke-width="2.5"/>` },
      lava_cavern: { svg: `<path d="M340,320 Q420,40 600,30 Q780,40 860,320 L760,320 Q720,120 600,108 Q480,120 440,320 Z" fill="#290F0A" stroke="#FF6B35" stroke-width="2.5" opacity="0.92"/>` },
      coral_abyss: { svg: `<path d="M370,318 C370,115 475,46 600,46 C725,46 830,115 830,318 L762,318 C762,158 696,98 600,98 C504,98 438,158 438,318 Z" fill="#124F59" stroke="#6CF0DC" stroke-width="2.2" opacity="0.88"/>` }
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

