    // =========================================================================
    // 5. END-SCREEN JAGGER PORTRAIT, DANCE TIERS & SKELETON RENDERER
    // =========================================================================
    let lastShareCardText = '';

    function renderJaggerSummaryStage(res, totalScore) {
      const stage = document.getElementById('jagger-portrait-stage');
      const glow = document.getElementById('jagger-stage-glow');
      const pill = document.getElementById('jagger-crush-pill');
      const danceBadge = document.getElementById('jagger-dance-badge');
      const title = document.getElementById('jagger-mood-title');
      const desc = document.getElementById('jagger-mood-desc');
      if (!stage) return;

      const crushCount = res.filter(r => !r.hit).length;
      const hits = res.filter(r => r.hit).length;
      const avgScore = res.length ? totalScore / res.length : 0;

      const totalRounds = res.length || 5;
      if (pill) {
        pill.textContent = `${crushCount} / ${totalRounds} Crushed`;
        pill.className = crushCount >= totalRounds
          ? 'text-[10px] font-display font-black uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-rose-950/90 border border-rose-500/70 text-rose-200'
          : crushCount >= 3
            ? 'text-[10px] font-display font-black uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-amber-950/90 border border-amber-500/60 text-amber-200'
            : 'text-[10px] font-display font-black uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-moss/40 border border-mossLight/50 text-mossLight';
      }

      if (danceBadge) {
        if (crushCount >= totalRounds) {
          danceBadge.textContent = 'SWAYING SKELETON';
          danceBadge.className = 'text-[10px] font-display font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-purple-950/90 border border-purple-400/50 text-purple-200';
        } else if (crushCount === 0) {
          danceBadge.textContent = 'FLAWLESS BOOGIE';
          danceBadge.className = 'text-[10px] font-display font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-gold/25 border border-brass text-brass';
        } else if (crushCount === 1) {
          danceBadge.textContent = 'BIG VICTORY DANCE';
          danceBadge.className = 'text-[10px] font-display font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-moss/50 border border-mossLight text-mossLight';
        } else if (crushCount === 2) {
          danceBadge.textContent = 'VICTORY GROOVE';
          danceBadge.className = 'text-[10px] font-display font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-emerald-900/60 border border-emerald-400/50 text-emerald-200';
        } else {
          danceBadge.textContent = 'NO DANCE · BRUISED';
          danceBadge.className = 'text-[10px] font-display font-black uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-rose-950/80 border border-rose-500/50 text-rose-200';
        }
      }

      if (crushCount >= totalRounds) {
        if (glow) glow.style.background = 'radial-gradient(circle at 50% 45%, rgba(167,139,250,0.24), rgba(20,17,14,0.1) 70%)';
        if (title) { title.textContent = 'Swaying Skeleton Jagger'; title.className = 'font-temple text-2xl sm:text-3xl font-black text-purple-200 tracking-wide'; }
        if (desc) desc.textContent = `All ${totalRounds} runs crushed Jagger. Only his swaying bones remain in the temple draft.`;

        stage.innerHTML = `
          <svg viewBox="0 0 240 310" class="w-60 h-72 sm:w-72 sm:h-84 drop-shadow-[0_22px_34px_rgba(0,0,0,0.92)] overflow-visible">
            <defs>
              <linearGradient id="skHat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#8A5A2B"/><stop offset="100%" stop-color="#4A2C12"/>
              </linearGradient>
            </defs>
            <ellipse cx="120" cy="296" rx="68" ry="12" fill="#000" opacity="0.65"/>
            <g class="jagger-skeleton-sway">
              <!-- Tattered golden scarf still draped around neck bones -->
              <path d="M106,126 Q72,138 56,166 L66,170 L62,178 Q80,170 98,154 L112,134 Z" fill="#C49232" stroke="#4A2E0E" stroke-width="2" opacity="0.88"/>
              <!-- Sculpted skull with cheekbones -->
              <path d="M88,72 C88,46 152,46 152,72 L150,86 L142,96 L138,116 L102,116 L98,96 L90,86 Z" fill="#EFECE2" stroke="#78716C" stroke-width="2.4" stroke-linejoin="round"/>
              <ellipse cx="105" cy="76" rx="9.5" ry="10.5" fill="#181310"/>
              <ellipse cx="135" cy="76" rx="9.5" ry="10.5" fill="#181310"/>
              <circle cx="105" cy="76" r="3" fill="#C4B5FD" opacity="0.85"/>
              <circle cx="135" cy="76" r="3" fill="#C4B5FD" opacity="0.85"/>
              <polygon points="120,84 114,96 126,96" fill="#181310"/>
              <path d="M104,104 L136,104 M110,100 L110,115 M116.5,100 L116.5,115 M123.5,100 L123.5,115 M130,100 L130,115" stroke="#181310" stroke-width="2.2"/>
              <!-- Iconic notched Explorer Fedora resting on skull -->
              <g transform="rotate(-5 120 52)">
                <ellipse cx="120" cy="54" rx="54" ry="11" fill="#3B230E" stroke="#1E1007" stroke-width="2.4"/>
                <path d="M68,53 Q120,62 172,53 L164,50 L168,47 Q148,43 120,43 Q86,43 68,53 Z" fill="url(#skHat)" stroke="#1E1007" stroke-width="2.2"/>
                <path d="M86,51 C86,26 102,18 112,21 Q120,25 128,21 C138,18 154,26 154,51 Q120,56 86,51 Z" fill="url(#skHat)" stroke="#1E1007" stroke-width="2.4"/>
                <path d="M87,46 Q120,52 153,46 L154,51 Q120,57 86,51 Z" fill="#241308"/>
                <rect x="98" y="47" width="11" height="7" rx="1.5" fill="#D9A74A" stroke="#784B14" stroke-width="1.2"/>
              </g>
              <!-- Spine & swaying ribcage -->
              <rect x="115" y="118" width="10" height="98" rx="4" fill="#E5E1D5" stroke="#9CA3AF" stroke-width="1.5"/>
              <g class="jagger-bone-hang">
                <path d="M80,142 Q120,132 160,142" fill="none" stroke="#F3EFE6" stroke-width="8" stroke-linecap="round"/>
                <path d="M74,162 Q120,152 166,162" fill="none" stroke="#E5E1D5" stroke-width="8" stroke-linecap="round"/>
                <path d="M80,182 Q120,172 160,182" fill="none" stroke="#DDD8C8" stroke-width="7.5" stroke-linecap="round"/>
                <path d="M90,200 Q120,192 150,200" fill="none" stroke="#D4CFC0" stroke-width="7" stroke-linecap="round"/>
              </g>
              <path d="M88,216 Q120,208 152,216 L142,238 L98,238 Z" fill="#E5E1D5" stroke="#9CA3AF" stroke-width="2"/>
              <path d="M82,144 L60,192 L50,236" fill="none" stroke="#E5E1D5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M158,144 L180,192 L190,236" fill="none" stroke="#E5E1D5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M102,238 L96,268 L92,294" fill="none" stroke="#E5E1D5" stroke-width="8" stroke-linecap="round"/>
              <path d="M138,238 L144,268 L148,294" fill="none" stroke="#E5E1D5" stroke-width="8" stroke-linecap="round"/>
            </g>
          </svg>`;
        return;
      }

      // Skin tones gradually pale/bruise as crushCount climbs 0 -> 4 (5 = Skeleton)
      const skinTop = crushCount >= 4 ? '#D4AA8E' : crushCount >= 2 ? '#DFB38D' : '#E8BA90';
      const skinMid = crushCount >= 4 ? '#BD8E70' : crushCount >= 2 ? '#CB966E' : '#D59E72';
      const skinBot = crushCount >= 4 ? '#9B6C52' : crushCount >= 2 ? '#A6724C' : '#B0774D';

      const isDancing = hits >= 3 && crushCount <= 2;
      const danceClass = !isDancing
        ? 'jagger-portrait-idle'
        : crushCount === 0
          ? 'jagger-dance-flawless'
          : crushCount === 1
            ? 'jagger-dance-big'
            : 'jagger-dance-groove';
      const danceSpeed = crushCount === 0 ? '0.72s' : crushCount === 1 ? '0.86s' : '1.05s';

      // Gradual facial expressions (0-2 confident smirk/grin -> 3-4 grimace/wince)
      const mouthSvg = crushCount === 0
        ? `<path d="M106,113.5 Q120,124 135,111.5 Q121,116.5 106,113.5 Z" fill="#FFFFFF" stroke="#241308" stroke-width="2.1" stroke-linejoin="round"/>`
        : crushCount === 1
          ? `<path d="M107,114 Q120,121 134,112.5 Q121,116 107,114 Z" fill="#FFFFFF" stroke="#241308" stroke-width="2" stroke-linejoin="round"/>`
          : crushCount === 2
            ? `<path d="M108,115 Q120,119 132,113.5" fill="none" stroke="#241308" stroke-width="2.6" stroke-linecap="round"/>`
            : crushCount === 3
              ? `<path d="M109,117 Q120,113 131,117" fill="none" stroke="#241308" stroke-width="2.6" stroke-linecap="round"/>`
              : `<path d="M107,119 Q120,112 133,119 Q120,122 107,119 Z" fill="#FFF7ED" stroke="#241308" stroke-width="2"/>
                 <path d="M113,116 L113,120 M120,115 L120,120 M127,116 L127,120" stroke="#241308" stroke-width="1.3"/>`;

      // Gradual bruises, bandages & battle wear (0 -> 4; 5 = Swaying Skeleton)
      const faceDamageSvg = [
        // 1+ crush: cheekbone bruise + small cheek plaster
        crushCount >= 1 ? `<ellipse cx="137" cy="100" rx="7.5" ry="3.8" fill="#581C87" opacity="0.32"/>
                           <rect x="131" y="99" width="13" height="5" rx="1.4" transform="rotate(-14 137 101)" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>` : '',
        // 2+ crushes: opposite cheek scrape + nose bridge bandage
        crushCount >= 2 ? `<ellipse cx="101" cy="102" rx="7" ry="4" fill="#6D28D9" opacity="0.34"/>
                           <path d="M98,98 L106,104" stroke="#9F1239" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
                           <rect x="112" y="95" width="16" height="5.2" rx="1.4" transform="rotate(-8 120 97.5)" fill="#FDE68A" stroke="#78350F" stroke-width="1.4"/>` : '',
        // 3+ crushes: prominent purple-black shiner under right eye + jaw bruise
        crushCount >= 3 ? `<ellipse cx="134" cy="95" rx="11" ry="6.5" fill="#4C1D95" opacity="0.54"/>
                           <ellipse cx="135" cy="96" rx="7" ry="4" fill="#1E1B4B" opacity="0.45"/>
                           <ellipse cx="106" cy="118" rx="6.5" ry="3.5" fill="#7F1D1D" opacity="0.34"/>` : '',
        // 4 crushes: wrapped forehead bandage + swollen shut eye + X-bandage + lip cut
        crushCount >= 4 ? `<path d="M90,74 Q120,83 150,74 L149,84 Q120,92 91,84 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
                           <path d="M127,92 Q134,95.5 141,92" fill="none" stroke="#1E1007" stroke-width="3" stroke-linecap="round"/>
                           <rect x="94" y="100" width="14" height="5" rx="1.4" transform="rotate(18 101 102)" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>
                           <rect x="94" y="100" width="14" height="5" rx="1.4" transform="rotate(-32 101 102)" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>
                           <circle cx="129" cy="117" r="2.2" fill="#991B1B" opacity="0.8"/>` : ''
      ].join('');

      const torsoDamageSvg = [
        crushCount >= 3 ? `<path d="M84,184 L156,204 L153,215 L81,195 Z" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6" opacity="0.92"/>` : '',
        crushCount >= 4 ? `<path d="M82,208 L156,182 L159,192 L85,218 Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.6" opacity="0.94"/>
                           <rect x="85" y="252" width="26" height="12" rx="3" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>` : ''
      ].join('');

      const hatTilt = crushCount >= 4 ? 10 : crushCount >= 2 ? 4 : (isDancing ? -3 : 0);

      const sparklesSvg = isDancing ? `
        <g fill="#FDE047" opacity="0.95">
          <path class="dance-sparkle" style="animation-delay:0s;" d="M34,62 L38,72 L48,76 L38,80 L34,90 L30,80 L20,76 L30,72 Z"/>
          <path class="dance-sparkle" style="animation-delay:0.32s;" d="M206,54 L209,63 L218,66 L209,69 L206,78 L203,69 L194,66 L203,63 Z"/>
          <path class="dance-sparkle" style="animation-delay:0.65s;" d="M198,176 L201,183 L208,186 L201,189 L198,196 L195,189 L188,186 L195,183 Z"/>
          <path class="dance-sparkle" style="animation-delay:0.95s;" d="M40,188 L43,195 L50,198 L43,201 L40,208 L37,201 L30,198 L37,195 Z"/>
        </g>` : (crushCount >= 4 ? `
        <g class="dizzy-stars" fill="#FDE047" stroke="#92400E" stroke-width="1">
          <polygon points="74,34 76,39 81,39 77,42 78,47 74,44 70,47 71,42 67,39 72,39"/>
          <polygon points="166,32 168,37 173,37 169,40 170,45 166,42 162,45 163,40 159,37 164,37"/>
          <polygon points="120,16 122,20 126,20 123,23 124,27 120,25 116,27 117,23 114,20 118,20"/>
        </g>` : '');

      if (glow) {
        glow.style.background = isDancing
          ? 'radial-gradient(circle at 50% 45%, rgba(250,204,21,0.3), rgba(88,179,130,0.16) 56%, transparent 74%)'
          : 'radial-gradient(circle at 50% 45%, rgba(244,63,94,0.24), transparent 70%)';
      }

      if (title) {
        title.textContent = crushCount === 0
          ? 'Jagger Is Thriving!'
          : crushCount <= 2
            ? 'Jagger Survived!'
            : crushCount === 3
              ? 'Jagger Took a Beating'
              : 'Jagger Barely Clung On';
        title.className = `font-temple text-2xl sm:text-3xl font-black tracking-wide ${isDancing ? 'text-brass' : 'text-cream'}`;
      }

      if (desc) {
        desc.textContent = crushCount === 0
          ? `Flawless boogie! All ${hits} corridors cleared with ${Math.round(avgScore)} avg pts.`
          : crushCount === 1
            ? 'Big victory dance! Only 1 monolith slam—Jagger is celebrating hard.'
            : crushCount === 2
              ? 'Victory groove! 2 slams couldn’t stop Jagger’s celebration.'
              : `${crushCount} crushes stopped the dance—bandages and bruises are piling up.`;
      }

      stage.innerHTML = `
        <svg viewBox="0 0 240 310" class="w-60 h-72 sm:w-72 sm:h-84 drop-shadow-[0_22px_34px_rgba(0,0,0,0.88)] overflow-visible" style="--dance-spd:${danceSpeed};">
          <defs>
            <linearGradient id="endSkin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${skinTop}"/>
              <stop offset="60%" stop-color="${skinMid}"/>
              <stop offset="100%" stop-color="${skinBot}"/>
            </linearGradient>
            <linearGradient id="endHat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#966434"/>
              <stop offset="55%" stop-color="#704620"/>
              <stop offset="100%" stop-color="#4A2C12"/>
            </linearGradient>
            <linearGradient id="endJacket" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#6B4428"/>
              <stop offset="60%" stop-color="#4A2E1A"/>
              <stop offset="100%" stop-color="#2B190D"/>
            </linearGradient>
            <linearGradient id="endScarf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="55%" stop-color="#D4A03E"/>
              <stop offset="100%" stop-color="#9A6418"/>
            </linearGradient>
          </defs>

          <ellipse cx="120" cy="296" rx="74" ry="12" fill="#000" opacity="0.62"/>
          ${sparklesSvg}

          <g class="${danceClass}">
            <!-- LEGS & EXPLORER BOOTS -->
            <g class="${isDancing ? 'dance-leg-l' : ''}">
              <path d="M84,224 L110,224 L108,274 L86,274 Z" fill="#3D3125" stroke="#1E150E" stroke-width="2.3" stroke-linejoin="round"/>
              <!-- Rugged explorer boot left -->
              <path d="M84,270 L108,270 L110,286 Q106,294 82,294 Q74,294 76,284 Z" fill="#4A2C16" stroke="#1A0E06" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M76,291 L109,291" stroke="#1A0E06" stroke-width="3" stroke-linecap="round"/>
            </g>
            <g class="${isDancing ? 'dance-leg-r' : ''}">
              <path d="M130,224 L156,224 L154,274 L132,274 Z" fill="#4A3B2C" stroke="#1E150E" stroke-width="2.3" stroke-linejoin="round"/>
              <!-- Rugged explorer boot right -->
              <path d="M132,270 L156,270 L164,284 Q166,294 158,294 Q134,294 130,286 Z" fill="#5C381D" stroke="#1A0E06" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M131,291 L164,291" stroke="#1A0E06" stroke-width="3" stroke-linecap="round"/>
            </g>

            <!-- FLUTTERING GOLDEN SCARF TAIL BEHIND SHOULDER -->
            <g class="${isDancing ? 'dance-scarf-wave' : ''}">
              <path d="M96,144 Q58,150 38,178 L48,181 L44,190 Q60,192 72,184 Q86,168 104,158 Z" fill="url(#endScarf)" stroke="#4A2E0E" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M56,172 Q70,164 86,158" fill="none" stroke="#855515" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
            </g>

            <!-- LEFT ARTICULATED ADVENTURER ARM (JACKET SLEEVE + HAND) -->
            <g class="${isDancing ? 'dance-arm-l' : ''}">
              <path d="M78,148 L48,196 L64,206 L88,166 Z" fill="url(#endJacket)" stroke="#1E1007" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M52,193 L63,200" stroke="#D4A03E" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="53" cy="204" r="9.5" fill="url(#endSkin)" stroke="#2D1A0C" stroke-width="2.2"/>
            </g>

            <!-- RIGHT ARTICULATED ADVENTURER ARM (JACKET SLEEVE + HAND) -->
            <g class="${isDancing ? 'dance-arm-r' : ''}">
              <path d="M162,148 L192,196 L176,206 L152,166 Z" fill="url(#endJacket)" stroke="#1E1007" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M188,193 L177,200" stroke="#D4A03E" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="187" cy="204" r="9.5" fill="url(#endSkin)" stroke="#2D1A0C" stroke-width="2.2"/>
              ${crushCount >= 4 ? `<rect x="165" y="172" width="18" height="10" rx="2" transform="rotate(32 174 177)" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4"/>` : ''}
            </g>

            <!-- LAYERED ADVENTURER TORSO (LEATHER JACKET, KHAKI SHIRT, SATCHEL STRAP & BELT) -->
            <path d="M74,144 Q94,136 120,136 Q146,136 166,144 L170,228 L70,228 Z" fill="url(#endJacket)" stroke="#1E1007" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- Khaki inner shirt V-neck -->
            <polygon points="103,140 137,140 128,224 112,224" fill="#E2D4B7" stroke="#4A3420" stroke-width="1.8"/>
            <path d="M102,140 L114,158 L120,150 L126,158 L138,140" fill="#CFC0A0" stroke="#4A3420" stroke-width="1.8" stroke-linejoin="round"/>
            <!-- Jacket lapels -->
            <path d="M96,141 L110,174 L98,179 L88,152 Z" fill="#7D5130" stroke="#1E1007" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M144,141 L130,174 L142,179 L152,152 Z" fill="#5E3B20" stroke="#1E1007" stroke-width="1.8" stroke-linejoin="round"/>
            <!-- Satchel strap & brass buckle -->
            <path d="M145,141 L92,224 L106,224 L156,145 Z" fill="#361E0E" stroke="#180C05" stroke-width="1.8"/>
            <rect x="122" y="168" width="13" height="14" rx="2.5" transform="rotate(-32 128 175)" fill="#FDE68A" stroke="#784B14" stroke-width="1.8"/>
            <!-- Utility belt & gold buckle -->
            <rect x="70" y="216" width="100" height="13" rx="2.5" fill="#2B180B" stroke="#140A04" stroke-width="2"/>
            <rect x="110" y="214" width="20" height="17" rx="3" fill="#E8C574" stroke="#6B4D23" stroke-width="2"/>
            ${torsoDamageSvg}

            <!-- GOLDEN SCARF COLLAR WRAP -->
            <path d="M92,135 Q120,152 148,135 Q154,146 142,154 Q120,164 98,154 Q86,146 92,135 Z" fill="url(#endScarf)" stroke="#4A2E0E" stroke-width="2.2" stroke-linejoin="round"/>

            <!-- HIGH-DETAIL CHISELED JAGGER HEAD (MATCHING HOME-SCREEN PORTRAIT) -->
            <g class="${isDancing ? 'dance-head-bob' : ''}">
              <!-- Lean strong neck -->
              <rect x="108" y="122" width="24" height="18" rx="6" fill="#C98F64" stroke="#2D1A0C" stroke-width="2.2"/>
              <path d="M108,125 Q120,134 132,125 L132,132 Q120,139 108,132 Z" fill="#8C5936" opacity="0.5"/>

              <!-- Ears -->
              <path d="M90,90 Q84,93 86,101 Q88,104 92,102" fill="#D9A378" stroke="#2D1A0C" stroke-width="2"/>
              <path d="M150,90 Q156,93 154,101 Q152,104 148,102" fill="#C48A5E" stroke="#2D1A0C" stroke-width="2"/>

              <!-- Sculpted high-cheekbone, hollow-cheek jawline -->
              <path d="M90,78 C90,62 150,62 150,78 L151,92 L145,102 L146,112 L129,130 L111,130 L94,112 L95,102 L89,92 Z" fill="url(#endSkin)" stroke="#2D1A0C" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Cheekbone highlights & hollow cheek shadows -->
              <path d="M92,93 L102,97" stroke="#FCE3C8" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
              <path d="M95,102 Q102,105 106,112 Q99,113 94,110 Z" fill="#9A633E" opacity="0.44"/>
              <path d="M145,102 Q138,105 134,112 Q141,113 146,110 Z" fill="#8C5532" opacity="0.52"/>
              <path d="M146,112 L129,130 L120,130 L127,125 L142,110 Z" fill="#7D4928" opacity="0.4"/>
              <!-- Subtle rugged stubble -->
              <path d="M95,111 L111,129 L129,129 L145,111 Q136,118 128,120 Q120,122 112,120 Q104,118 95,111 Z" fill="#4A3324" opacity="0.18"/>

              <!-- Short tousled hair peeking out under fedora -->
              <path d="M89,80 Q94,67 106,72 Q117,64 131,71 Q142,66 151,80 Q144,74 133,75 Q120,69 107,75 Q96,73 89,80 Z" fill="#321C0E" stroke="#1A0E06" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M108,71 Q113,78 118,80 Q114,75 114,71 Z" fill="#321C0E"/>

              <!-- Gradual bruises & bandages -->
              ${faceDamageSvg}

              <!-- Low-set, straight eyebrows (with signature battle nick) -->
              <path d="M96,86 L114,88" fill="none" stroke="#241308" stroke-width="3.4" stroke-linecap="round"/>
              <line x1="103" y1="83" x2="101" y2="89.5" stroke="${skinTop}" stroke-width="1.8"/>
              <path d="M126,88 L144,86" fill="none" stroke="#241308" stroke-width="3.4" stroke-linecap="round"/>

              <!-- Piercing icy-blue hunter eyes (right eye swells shut at 6 crushes) -->
              <g>
                <path d="M98,92.5 Q106,90 113,91.8 Q112,96.5 105.5,96.8 Q99,96.5 98,92.5 Z" fill="#FFFFFF" stroke="#1E1007" stroke-width="1.7"/>
                <path d="M97,92.2 Q105.5,89 114,91.5" fill="none" stroke="#180D06" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="106" cy="93.8" r="3" fill="#38BDF8"/>
                <circle cx="106" cy="93.8" r="1.5" fill="#0F172A"/>
                <circle cx="107" cy="92.8" r="0.9" fill="#FFFFFF"/>

                ${crushCount < 4 ? `
                <path d="M127,91.8 Q134,90 142,92.5 Q141,96.5 134.5,96.8 Q128,96.5 127,91.8 Z" fill="#FFFFFF" stroke="#1E1007" stroke-width="1.7"/>
                <path d="M126,91.5 Q134.5,89 143,92.2" fill="none" stroke="#180D06" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="134" cy="93.8" r="3" fill="#38BDF8"/>
                <circle cx="134" cy="93.8" r="1.5" fill="#0F172A"/>
                <circle cx="135" cy="92.8" r="0.9" fill="#FFFFFF"/>` : ''}
              </g>

              <!-- Sculpted nose bridge -->
              <path d="M119.5,89 L121.2,103.5 Q120,106 117,104.5" fill="none" stroke="#8C5936" stroke-width="2" stroke-linecap="round"/>
              <path d="M118.8,91 L119.5,101" fill="none" stroke="#FCE3C8" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>

              ${mouthSvg}

              <!-- Sculpted Notched Explorer Fedora (tilts askew as he takes more hits) -->
              <g transform="rotate(${hatTilt} 120 68)">
                <ellipse cx="120" cy="70" rx="54" ry="12.5" fill="#3B230E" stroke="#1E1007" stroke-width="2.6"/>
                <path d="M68,69 Q120,80 172,69 L163,66 L168,63 Q148,58 120,58 Q86,58 68,69 Z" fill="url(#endHat)" stroke="#1E1007" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M86,66 C86,40 101,31 112,34 Q120,38.5 128,34 C139,31 154,40 154,66 Q120,72 86,66 Z" fill="url(#endHat)" stroke="#1E1007" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M95,45 Q106,39 114,42" fill="none" stroke="#C48B52" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>
                <path d="M87,61.5 Q120,68 153,61.5 L154,67 Q120,73.5 86,67 Z" fill="#241308" stroke="#140A04" stroke-width="1.4"/>
                <rect x="99" y="62.5" width="11" height="7.5" rx="1.4" fill="#FDE68A" stroke="#784B14" stroke-width="1.4"/>
              </g>
            </g>
          </g>
        </svg>`;
    }

    function buildShareCardText(res, totalScore) {
      const totalRounds = res.length || 5;
      const crushCount = res.filter(r => !r.hit).length;
      const danceLabel = crushCount >= totalRounds
        ? `Swaying Skeleton (${totalRounds}/${totalRounds} Crushed)`
        : crushCount === 0
          ? `Flawless Boogie (0/${totalRounds} Crushed)`
          : crushCount === 1
            ? `Big Victory Dance (1/${totalRounds} Crushed)`
            : crushCount === 2
              ? `Victory Groove (2/${totalRounds} Crushed)`
              : `Bruised / No Dance (${crushCount}/${totalRounds} Crushed)`;
      const emojis = res.map(r => r.hit ? (r.score >= 700 ? '🟨' : '🟩') : (r.label === 'TIME OUT' ? '⏳' : '🟥')).join('');
      const tag = mode === 'daily' ? `Daily #${activeIssueNum} (${activeDayKey})` : 'Practice Run';
      return `JAGGER — ${tag}\nScore: ${totalScore.toLocaleString()} pts · ${danceLabel}\n${emojis}`;
    }

