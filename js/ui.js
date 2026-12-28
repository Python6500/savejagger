// =========================================================================
    // 7. HOME, ARCHIVE, LEADERBOARD, 12-PAGE COMIC STORYBOOK & SHARE CARD
    // =========================================================================
    function renderHomeStats() {
      document.getElementById('stat-streak').textContent = String(store.streak || 0);
      document.getElementById('stat-best').textContent = (store.best || 0).toLocaleString();
      document.getElementById('stat-played').textContent = String(store.played || 0);

      const rank = getRank(store.xp || 0);
      document.getElementById('home-rank-name').textContent = rank.title;
      const span = Math.max(1, rank.nextMin - rank.curMin);
      const pct = Math.max(0, Math.min(100, Math.round(((store.xp - rank.curMin) / span) * 100)));
      document.getElementById('home-xp-bar').style.width = `${pct}%`;
      document.getElementById('home-xp-label').textContent = `${(store.xp || 0).toLocaleString()} / ${rank.nextMin.toLocaleString()} XP`;

      const d = getDateOffset(selectedDaysAgo);
      document.getElementById('home-date').textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
      document.getElementById('home-issue').textContent = `Daily #${getIssueNumForDate(d)}`;
      document.getElementById('selected-day-hint').textContent = selectedDaysAgo === 0 ? 'Today' : `${selectedDaysAgo}d ago`;

      const grid = document.getElementById('day-selector-grid');
      grid.innerHTML = '';
      for (let ago = 6; ago >= 0; ago--) {
        const dayObj = getDateOffset(ago);
        const key = formatDateKey(dayObj);
        const done = !!store.dailies[key];
        const active = ago === selectedDaysAgo;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `rounded-xl py-2 px-1 flex flex-col items-center gap-1 border text-xs font-display font-bold cursor-pointer ${
          active ? 'bg-gold/20 border-gold text-brass' : 'bg-white/5 border-white/10 text-cream/75 hover:border-gold/40'
        }`;
        btn.innerHTML = `
          <span class="text-[10px] uppercase opacity-70">${dayObj.toLocaleDateString('en-US', { weekday: 'short' })}</span>
          <span>${dayObj.getDate()}</span>
          <span class="w-1.5 h-1.5 rounded-full ${done ? 'bg-mossLight' : 'bg-white/15'}"></span>
        `;
        btn.addEventListener('click', () => {
          sfxClick();
          selectedDaysAgo = ago;
          renderHomeStats();
        });
        grid.appendChild(btn);
      }
    }

    function openLeaderboard() {
      sfxClick();
      const tbody = document.getElementById('lb-tbody');
      const list = [...(store.leaderboard || [])].sort((a, b) => b.score - a.score).slice(0, 20);
      tbody.innerHTML = list.map((row, i) => `
        <tr class="${i === 0 ? 'bg-gold/10 text-brass font-bold' : 'text-cream/85'}">
          <td class="py-3 px-4 font-display">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}</td>
          <td class="py-3 px-4 font-semibold">${row.name}</td>
          <td class="py-3 px-4 font-display font-bold text-gold">${Number(row.score).toLocaleString()}</td>
          <td class="py-3 px-4 text-xs text-cream/65">${row.mode}</td>
          <td class="py-3 px-4 text-xs text-cream/55 text-right">${row.date}</td>
        </tr>
      `).join('');
      document.getElementById('leaderboard-modal').classList.remove('hidden');
    }

    function openStatsModal() {
      sfxClick();
      document.getElementById('mod-played').textContent = String(store.played || 0);
      document.getElementById('mod-streak').textContent = String(store.streak || 0);
      document.getElementById('mod-best').textContent = (store.best || 0).toLocaleString();
      document.getElementById('stats-modal').classList.remove('hidden');
    }

    // -------------------------------------------------------------------------
    // 12-PAGE HAND-INKED COMIC STRIP: JAGGER'S CHILDHOOD TO THE GREAT WALLS
    // -------------------------------------------------------------------------
    function comicPanelFrame(bgTop, bgBot, innerSvg, sfxText = '', sfxX = 330, sfxY = 58) {
      return `
        <svg viewBox="0 0 440 330" class="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cpSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${bgTop}"/>
              <stop offset="100%" stop-color="${bgBot}"/>
            </linearGradient>
          </defs>
          <rect width="440" height="330" fill="url(#cpSky)"/>
          ${innerSvg}
          ${sfxText ? `
            <g transform="translate(${sfxX}, ${sfxY}) rotate(-8)">
              <rect x="-56" y="-18" width="112" height="32" rx="8" fill="#FEF08A" stroke="#120B07" stroke-width="3.2"/>
              <text x="0" y="5" text-anchor="middle" font-family="Bungee, sans-serif" font-size="15" fill="#991B1B">${sfxText}</text>
            </g>` : ''}
          <rect x="6" y="6" width="428" height="318" rx="10" fill="none" stroke="#120B07" stroke-width="6"/>
        </svg>
      `;
    }

    const STORY_BOOK_PAGES = [
      {
        plate: 'Panel 01',
        realm: 'Oakbrook Village',
        chapter: 'Page 1 of 12',
        title: 'Morning by the Pier',
        caption: 'Before the maze, Jagger was just a barefoot kid in a quiet river village.',
        speaker: 'DAD (MENTOR)',
        quote: '“Patience, kid. Wait for the exact second the bobber dips—then pull.”',
        art: comicPanelFrame('#7DD3FC', '#FDE68A', `
          <circle cx="350" cy="68" r="34" fill="#FFF7D6" stroke="#120B07" stroke-width="3"/>
          <path d="M0,196 Q110,164 220,186 T440,176 L440,224 L0,224 Z" fill="#4D7C0F" stroke="#120B07" stroke-width="3"/>
          <rect x="34" y="138" width="48" height="44" fill="#D6B98C" stroke="#120B07" stroke-width="3"/>
          <polygon points="26,140 58,112 90,140" fill="#9A3412" stroke="#120B07" stroke-width="3"/>
          <rect x="0" y="218" width="440" height="112" fill="#0284C7"/>
          <path d="M22,252 Q48,244 74,252 M156,282 Q188,274 220,282 M296,246 Q334,238 372,246" stroke="#BAE6FD" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="0" y="206" width="235" height="22" fill="#78350F" stroke="#120B07" stroke-width="3.5"/>
          <rect x="64" y="228" width="16" height="62" fill="#451A03" stroke="#120B07" stroke-width="3"/>
          <rect x="196" y="228" width="16" height="68" fill="#451A03" stroke="#120B07" stroke-width="3"/>
          <path d="M108,206 L116,154 L150,154 L158,206 Z" fill="#5C4028" stroke="#120B07" stroke-width="3.2"/>
          <circle cx="133" cy="134" r="18" fill="#E0B690" stroke="#120B07" stroke-width="3.2"/>
          <ellipse cx="133" cy="122" rx="28" ry="6" fill="#784B22" stroke="#120B07" stroke-width="3"/>
          <path d="M116,122 C116,104 150,104 150,122 Z" fill="#966434" stroke="#120B07" stroke-width="3"/>
          <path d="M172,206 L177,172 L203,172 L208,206 Z" fill="#2E6F4E" stroke="#120B07" stroke-width="3"/>
          <circle cx="190" cy="158" r="13.5" fill="#E8BA90" stroke="#120B07" stroke-width="3"/>
          <path d="M176,154 Q190,140 204,154 Z" fill="#3B230E" stroke="#120B07" stroke-width="2.5"/>
          <line x1="150" y1="168" x2="292" y2="112" stroke="#451A03" stroke-width="4" stroke-linecap="round"/>
          <line x1="292" y1="112" x2="312" y2="254" stroke="#F8FAFC" stroke-width="2"/>
          <line x1="202" y1="180" x2="332" y2="136" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="332" y1="136" x2="352" y2="270" stroke="#F8FAFC" stroke-width="2"/>
          <circle cx="312" cy="254" r="7" fill="#EF4444" stroke="#120B07" stroke-width="2.5"/>
          <circle cx="352" cy="270" r="7" fill="#FACC15" stroke="#120B07" stroke-width="2.5"/>
        `, 'PLOP!', 348, 224)
      },
      {
        plate: 'Panel 02',
        realm: 'Whispering Pines',
        chapter: 'Page 2 of 12',
        title: 'The Forest Hunt',
        caption: 'Sundays meant tracking footprints through the deep pine ridges together.',
        speaker: 'YOUNG JAGGER',
        quote: '“Fresh tracks heading north! Bet I can beat you to the ridge, Dad!”',
        art: comicPanelFrame('#1E3A2F', '#65A30D', `
          <rect x="0" y="232" width="440" height="98" fill="#3F6212" stroke="#120B07" stroke-width="3"/>
          <polygon points="50,236 86,88 122,236" fill="#14532D" stroke="#120B07" stroke-width="3.2"/>
          <polygon points="310,236 352,72 394,236" fill="#14532D" stroke="#120B07" stroke-width="3.2"/>
          <polygon points="224,236 258,124 292,236" fill="#166534" stroke="#120B07" stroke-width="3"/>
          <g transform="translate(302, 200)">
            <ellipse cx="0" cy="0" rx="18" ry="10" fill="#B45309" stroke="#120B07" stroke-width="2.5"/>
            <line x1="-10" y1="8" x2="-12" y2="28" stroke="#78350F" stroke-width="4"/>
            <line x1="10" y1="8" x2="12" y2="28" stroke="#78350F" stroke-width="4"/>
            <circle cx="18" cy="-12" r="7" fill="#B45309" stroke="#120B07" stroke-width="2.5"/>
            <path d="M18,-18 L14,-30 M18,-18 L24,-29" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <path d="M104,256 L116,204 L148,204 L156,256 Z" fill="#5C4028" stroke="#120B07" stroke-width="3.2"/>
          <circle cx="132" cy="186" r="16" fill="#E0B690" stroke="#120B07" stroke-width="3"/>
          <ellipse cx="132" cy="175" rx="24" ry="5.5" fill="#784B22" stroke="#120B07" stroke-width="2.6"/>
          <path d="M184,260 L190,220 L214,220 L220,260 Z" fill="#2E6F4E" stroke="#120B07" stroke-width="3"/>
          <circle cx="202" cy="206" r="13" fill="#E8BA90" stroke="#120B07" stroke-width="3"/>
          <path d="M224,198 Q242,226 224,254" fill="none" stroke="#92400E" stroke-width="4"/>
          <line x1="224" y1="198" x2="224" y2="254" stroke="#FEF3C7" stroke-width="1.8"/>
          <circle cx="248" cy="276" r="4" fill="#120B07"/><circle cx="272" cy="268" r="4" fill="#120B07"/><circle cx="298" cy="260" r="4" fill="#120B07"/>
        `, 'SNAP!', 110, 62)
      },
      {
        plate: 'Panel 03',
        realm: 'Campfire Stories',
        chapter: 'Page 3 of 12',
        title: 'The Legend of the Walls',
        caption: 'One winter night by the fire, his father finally spoke the forbidden name.',
        speaker: 'DAD (MENTOR)',
        quote: '“Beyond the ridge stand the Moving Walls. Ten shifting worlds. Nobody has ever made it out.”',
        art: comicPanelFrame('#0F172A', '#312E81', `
          <circle cx="80" cy="56" r="2.5" fill="#FFF"/><circle cx="160" cy="40" r="2" fill="#FFF"/><circle cx="340" cy="54" r="3" fill="#FEF08A"/>
          <rect x="0" y="240" width="440" height="90" fill="#1E140D" stroke="#120B07" stroke-width="3"/>
          <circle cx="220" cy="244" r="88" fill="#F97316" opacity="0.22"/>
          <g opacity="0.88">
            <rect x="130" y="46" width="66" height="122" rx="6" fill="#475569" stroke="#FDE68A" stroke-width="2.5"/>
            <rect x="244" y="46" width="66" height="122" rx="6" fill="#475569" stroke="#FDE68A" stroke-width="2.5"/>
            <path d="M198,106 L216,106 M224,106 L242,106" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
          </g>
          <path d="M198,266 Q220,206 242,266 Z" fill="#EA580C" stroke="#120B07" stroke-width="3"/>
          <path d="M208,266 Q220,228 232,266 Z" fill="#FDE047"/>
          <rect x="192" y="264" width="56" height="12" rx="4" fill="#451A03" stroke="#120B07" stroke-width="2.5"/>
          <circle cx="116" cy="212" r="18" fill="#2A1A10" stroke="#F97316" stroke-width="2.5"/>
          <path d="M90,282 L100,232 L134,232 L144,282 Z" fill="#2A1A10" stroke="#F97316" stroke-width="2.5"/>
          <circle cx="326" cy="222" r="15" fill="#2A1A10" stroke="#FDE047" stroke-width="2.5"/>
          <path d="M306,282 L314,238 L340,238 L348,282 Z" fill="#2A1A10" stroke="#FDE047" stroke-width="2.5"/>
        `, 'CRACKLE', 350, 128)
      },
      {
        plate: 'Panel 04',
        realm: 'Bedroom Ceiling',
        chapter: 'Page 4 of 12',
        title: 'The Reckless Promise',
        caption: 'Years passed. Jagger grew taller, faster—and way too cocky for his own good.',
        speaker: 'JAGGER',
        quote: '“Nobody’s ever beaten the Walls? Good. That means first place is still wide open.”',
        art: comicPanelFrame('#1E1B4B', '#4C1D95', `
          <rect x="260" y="34" width="130" height="120" rx="8" fill="#0F172A" stroke="#120B07" stroke-width="4"/>
          <circle cx="344" cy="78" r="24" fill="#FEF08A" stroke="#120B07" stroke-width="2.5"/>
          <line x1="325" y1="34" x2="325" y2="154" stroke="#120B07" stroke-width="4"/>
          <line x1="260" y1="94" x2="390" y2="94" stroke="#120B07" stroke-width="4"/>
          <rect x="44" y="42" width="174" height="114" rx="4" fill="#F3E5C5" stroke="#120B07" stroke-width="3.5"/>
          <path d="M68,128 Q120,66 190,82" fill="none" stroke="#DC2626" stroke-width="4" stroke-dasharray="8 6"/>
          <circle cx="190" cy="82" r="9" fill="none" stroke="#DC2626" stroke-width="3.5"/>
          <path d="M116,320 L128,214 L190,214 L204,320 Z" fill="#5C4028" stroke="#120B07" stroke-width="3.5"/>
          <circle cx="158" cy="186" r="24" fill="#E8BA90" stroke="#120B07" stroke-width="3.5"/>
          <path d="M134,182 Q158,154 184,182 Z" fill="#321C0E" stroke="#120B07" stroke-width="3"/>
          <circle cx="166" cy="184" r="3.5" fill="#120B07"/>
          <path d="M156,198 Q168,206 176,196" fill="none" stroke="#120B07" stroke-width="3" stroke-linecap="round"/>
        `, 'I’M GOING!', 110, 290)
      },
      {
        plate: 'Panel 05',
        realm: 'Village Gate · Dawn',
        chapter: 'Page 5 of 12',
        title: 'Passing the Fedora',
        caption: 'At sunrise, his father didn’t try to stop him. He just handed over his hat.',
        speaker: 'DAD (MENTOR)',
        quote: '“If you’re stubborn enough to run the Walls, keep my hat dry—and watch the floor.”',
        art: comicPanelFrame('#FB923C', '#FEF08A', `
          <rect x="0" y="236" width="440" height="94" fill="#78350F" stroke="#120B07" stroke-width="3"/>
          <circle cx="220" cy="236" r="76" fill="#FFF7D6" opacity="0.65"/>
          <g transform="translate(220, 146)">
            <ellipse cx="0" cy="24" rx="96" ry="22" fill="#3B230E" stroke="#120B07" stroke-width="4.5"/>
            <path d="M-88,20 Q0,42 88,20 L74,10 Q0,-2 -74,10 Z" fill="#966434" stroke="#120B07" stroke-width="4"/>
            <path d="M-52,14 C-52,-42 -22,-54 -8,-48 Q0,-40 8,-48 C22,-54 52,-42 52,14 Q0,28 -52,14 Z" fill="#966434" stroke="#120B07" stroke-width="4.5"/>
            <path d="M-50,2 Q0,16 50,2 L52,14 Q0,28 -52,14 Z" fill="#241308"/>
            <rect x="-18" y="4" width="22" height="14" rx="2.5" fill="#FDE68A" stroke="#120B07" stroke-width="2.5"/>
          </g>
          <rect x="44" y="206" width="110" height="32" rx="14" fill="#D59E72" stroke="#120B07" stroke-width="3.5"/>
          <rect x="286" y="206" width="110" height="32" rx="14" fill="#E8BA90" stroke="#120B07" stroke-width="3.5"/>
        `, 'DEAL.', 344, 66)
      },
      {
        plate: 'Panel 06',
        realm: 'The Great Threshold',
        chapter: 'Page 6 of 12',
        title: 'Arrival at the Walls',
        caption: 'Three days north, the sky split open—and the twin stone titans towered above him.',
        speaker: 'JAGGER',
        quote: '“Whoa... okay, Dad wasn’t exaggerating. These things are HUGE.”',
        art: comicPanelFrame('#1E293B', '#D97706', `
          <polygon points="0,0 170,0 148,330 0,330" fill="#5A3B25" stroke="#120B07" stroke-width="4.5"/>
          <polygon points="440,0 270,0 292,330 440,330" fill="#4A2E1B" stroke="#120B07" stroke-width="4.5"/>
          <path d="M132,44 L132,270 M308,44 L308,270" stroke="#FDE047" stroke-width="5" stroke-dasharray="18 14"/>
          <polygon points="170,0 270,0 292,330 148,330" fill="#FEF08A" opacity="0.28"/>
          <g transform="translate(220, 276)">
            <ellipse cx="0" cy="36" rx="24" ry="6" fill="#120B07" opacity="0.6"/>
            <path d="M-12,34 L-9,4 L9,4 L12,34 Z" fill="#5C4028" stroke="#120B07" stroke-width="2.8"/>
            <path d="M-6,6 Q-24,16 -34,26 L-24,28 Q-12,18 -2,10 Z" fill="#FDE68A" stroke="#120B07" stroke-width="2.2"/>
            <circle cx="0" cy="-6" r="9" fill="#3B230E" stroke="#120B07" stroke-width="2.5"/>
            <ellipse cx="0" cy="-10" rx="16" ry="4" fill="#966434" stroke="#120B07" stroke-width="2.5"/>
          </g>
        `, 'RUMBLE!', 220, 56)
      },
      {
        plate: 'Panel 07',
        realm: 'Corridor 1 · Emerald Sanctum',
        chapter: 'Page 7 of 12',
        title: 'The Trap Springs',
        caption: 'One step inside, the ground trembled—and both stone slabs began to slam inward.',
        speaker: 'VOICEOVER',
        quote: '“Fifty seconds on the clock. Pick the Floor. Pick the Ceiling. Don’t blink.”',
        art: comicPanelFrame('#064E3B', '#D9A84E', `
          <rect x="0" y="218" width="440" height="112" fill="#3D2E1E" stroke="#120B07" stroke-width="3.5"/>
          <rect x="0" y="0" width="142" height="330" fill="#6B4429" stroke="#120B07" stroke-width="4.5"/>
          <rect x="298" y="0" width="142" height="330" fill="#6B4429" stroke="#120B07" stroke-width="4.5"/>
          <path d="M148,88 L178,88 M148,154 L184,154 M292,88 L262,88 M292,154 L256,154" stroke="#FEF08A" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(220, 214)">
            <ellipse cx="0" cy="64" rx="34" ry="8" fill="#120B07" opacity="0.65"/>
            <path d="M-20,56 L-6,18 L10,18 L24,56" fill="none" stroke="#3B2F23" stroke-width="11" stroke-linecap="round"/>
            <rect x="-18" y="-12" width="36" height="34" rx="8" fill="#5C4028" stroke="#120B07" stroke-width="3.2"/>
            <path d="M-12,-8 Q-44,6 -62,22 L-46,26 Q-24,10 -4,-2 Z" fill="#FDE68A" stroke="#120B07" stroke-width="2.5"/>
            <circle cx="0" cy="-26" r="14" fill="#E8BA90" stroke="#120B07" stroke-width="3"/>
            <ellipse cx="0" cy="-34" rx="24" ry="6" fill="#966434" stroke="#120B07" stroke-width="3"/>
          </g>
        `, 'WHOOSH!', 220, 56)
      },
      {
        plate: 'Panel 08',
        realm: 'Arctic Tundra',
        chapter: 'Page 8 of 12',
        title: 'Blizzard & Polar Bears',
        caption: 'Beyond the first gate wasn’t freedom—it was a whiteout tundra with ten-foot claws.',
        speaker: 'JAGGER',
        quote: '“Nobody mentioned giant polar bears in the brochure!!”',
        art: comicPanelFrame('#0C4A6E', '#BAE6FD', `
          <rect x="0" y="226" width="440" height="104" fill="#E0F7FF" stroke="#120B07" stroke-width="3.5"/>
          <polygon points="0,226 96,104 188,226" fill="#7DD3FC" stroke="#120B07" stroke-width="3"/>
          <polygon points="240,226 346,84 440,226" fill="#93C5FD" stroke="#120B07" stroke-width="3"/>
          <g transform="translate(154, 152)">
            <ellipse cx="0" cy="40" rx="58" ry="54" fill="#F8FAFC" stroke="#120B07" stroke-width="4"/>
            <circle cx="24" cy="-22" r="28" fill="#F8FAFC" stroke="#120B07" stroke-width="4"/>
            <circle cx="6" cy="-42" r="9" fill="#DCEBF5" stroke="#120B07" stroke-width="3"/>
            <circle cx="38" cy="-40" r="9" fill="#DCEBF5" stroke="#120B07" stroke-width="3"/>
            <circle cx="34" cy="-24" r="4.5" fill="#EF4444"/>
            <path d="M40,-10 L58,-12 L52,2 Z" fill="#120B07"/>
            <path d="M46,16 L84,4 M48,26 L86,16" stroke="#120B07" stroke-width="5" stroke-linecap="round"/>
          </g>
          <g transform="translate(332, 232) rotate(14)">
            <rect x="-14" y="-12" width="28" height="28" rx="6" fill="#5C4028" stroke="#120B07" stroke-width="3"/>
            <circle cx="0" cy="-22" r="12" fill="#E8BA90" stroke="#120B07" stroke-width="3"/>
            <ellipse cx="0" cy="-30" rx="20" ry="5" fill="#966434" stroke="#120B07" stroke-width="3"/>
          </g>
        `, 'ROOOAR!', 120, 56)
      },
      {
        plate: 'Panel 09',
        realm: 'Mount Olympus',
        chapter: 'Page 9 of 12',
        title: 'Thunder of the Gods',
        caption: 'Next corridor? Marble columns in the clouds—with Zeus tossing lightning bolts.',
        speaker: 'JAGGER',
        quote: '“Hey! Watch the hat! That’s an heirloom!”',
        art: comicPanelFrame('#1E3A8A', '#FDE68A', `
          <rect x="44" y="42" width="46" height="288" fill="#EDE4D3" stroke="#120B07" stroke-width="3.5"/>
          <rect x="350" y="42" width="46" height="288" fill="#EDE4D3" stroke="#120B07" stroke-width="3.5"/>
          <polygon points="244,12 184,132 228,132 172,262 276,112 228,112 284,12" fill="#FACC15" stroke="#120B07" stroke-width="4" stroke-linejoin="round"/>
          <path d="M110,92 Q154,54 192,84 Q154,96 110,92 Z" fill="#4A2E1B" stroke="#120B07" stroke-width="2.8"/>
          <circle cx="196" cy="84" r="7" fill="#FFFFFF" stroke="#120B07" stroke-width="2.2"/>
          <path d="M0,268 Q60,236 120,264 Q190,232 260,266 Q330,234 440,264 L440,330 L0,330 Z" fill="#FFFBEB" stroke="#120B07" stroke-width="3.5"/>
        `, 'KRAAK!', 336, 68)
      },
      {
        plate: 'Panel 10',
        realm: 'Magma Caldera & Abyss',
        chapter: 'Page 10 of 12',
        title: 'Fire, Deep Sea & Bananas',
        caption: 'Lava vaults, sunken trenches, and one very unfair trapdoor banana peel.',
        speaker: 'VOICEOVER',
        quote: '“Every realm throws a new twist—and if the clock hits zero, the floor drops out.”',
        art: comicPanelFrame('#7C2D12', '#EA580C', `
          <polygon points="220,0 440,0 440,330 220,330" fill="#0F766E"/>
          <line x1="220" y1="0" x2="220" y2="330" stroke="#120B07" stroke-width="6"/>
          <polygon points="18,330 98,140 132,140 208,330" fill="#2A1210" stroke="#120B07" stroke-width="3.5"/>
          <path d="M104,142 Q94,210 116,280" stroke="#FDE047" stroke-width="7" fill="none" stroke-linecap="round"/>
          <circle cx="330" cy="116" r="14" fill="#99F6E4" opacity="0.6" stroke="#120B07" stroke-width="2.5"/>
          <circle cx="364" cy="172" r="10" fill="#99F6E4" opacity="0.6" stroke="#120B07" stroke-width="2.5"/>
          <circle cx="294" cy="194" r="8" fill="#99F6E4" opacity="0.6" stroke="#120B07" stroke-width="2.5"/>
          <circle cx="220" cy="224" r="46" fill="#14110E" stroke="#FACC15" stroke-width="4"/>
          <path d="M220,192 L214,210 L190,232 L204,238 L220,220 L236,238 L250,232 L226,210 Z" fill="#FACC15" stroke="#120B07" stroke-width="3" stroke-linejoin="round"/>
        `, 'SLIP!', 220, 62)
      },
      {
        plate: 'Panel 11',
        realm: 'The Tightest Squeeze',
        chapter: 'Page 11 of 12',
        title: 'Dance or Skeleton',
        caption: 'Beat the walls and he’ll boogie like a legend. Take too many slams—only bones remain.',
        speaker: 'JAGGER',
        quote: '“Seriously, partner—I look WAY better dancing than rattling around as a skeleton.”',
        art: comicPanelFrame('#1E1B4B', '#3B0764', `
          <polygon points="110,0 44,330 176,330" fill="#FDE047" opacity="0.22"/>
          <g transform="translate(110, 178)">
            <rect x="-18" y="0" width="36" height="44" rx="8" fill="#5C4028" stroke="#120B07" stroke-width="3.2"/>
            <line x1="-18" y1="8" x2="-46" y2="-18" stroke="#F1F5F9" stroke-width="9" stroke-linecap="round"/>
            <line x1="18" y1="8" x2="46" y2="-18" stroke="#F1F5F9" stroke-width="9" stroke-linecap="round"/>
            <circle cx="0" cy="-18" r="18" fill="#E8BA90" stroke="#120B07" stroke-width="3.2"/>
            <ellipse cx="0" cy="-30" rx="28" ry="6" fill="#966434" stroke="#120B07" stroke-width="3"/>
            <path d="M-8,-12 Q0,-4 8,-12" fill="none" stroke="#120B07" stroke-width="3" stroke-linecap="round"/>
            <text x="-46" y="-34" font-size="22" fill="#FDE047">♪</text>
            <text x="36" y="-38" font-size="22" fill="#FDE047">♫</text>
          </g>
          <g transform="translate(326, 178) rotate(8)">
            <ellipse cx="0" cy="-30" rx="26" ry="6" fill="#5A3C22" stroke="#120B07" stroke-width="3"/>
            <circle cx="0" cy="-14" r="18" fill="#F3EFE6" stroke="#120B07" stroke-width="3.2"/>
            <circle cx="-6" cy="-16" r="4.5" fill="#120B07"/>
            <circle cx="6" cy="-16" r="4.5" fill="#120B07"/>
            <line x1="0" y1="4" x2="0" y2="54" stroke="#F3EFE6" stroke-width="7" stroke-linecap="round"/>
            <line x1="-18" y1="16" x2="18" y2="16" stroke="#F3EFE6" stroke-width="6" stroke-linecap="round"/>
            <line x1="-16" y1="30" x2="16" y2="30" stroke="#F3EFE6" stroke-width="6" stroke-linecap="round"/>
          </g>
          <text x="220" y="176" text-anchor="middle" font-family="Bungee, sans-serif" font-size="26" fill="#FDE047" stroke="#120B07" stroke-width="2">VS</text>
        `, 'YOUR CALL!', 220, 56)
      },
      {
        plate: 'Panel 12',
        realm: 'Your Turn, Partner',
        chapter: 'Page 12 of 12',
        title: 'Save Jagger!',
        caption: 'Five corridors every day. One giant score. One fedora on the line.',
        speaker: 'JAGGER',
        quote: '“Lock in tight, partner. Let’s go make history!”',
        art: comicPanelFrame('#92400E', '#FDE047', `
          <circle cx="220" cy="176" r="126" fill="#FFF7D6" opacity="0.28"/>
          <g transform="translate(220, 186)">
            <path d="M-76,144 L-58,44 Q0,24 58,44 L76,144 Z" fill="#5C4028" stroke="#120B07" stroke-width="4.5"/>
            <path d="M-38,44 Q0,66 38,44 Q46,58 32,68 Q0,80 -32,68 Q-46,58 -38,44 Z" fill="#FDE68A" stroke="#120B07" stroke-width="3.5"/>
            <circle cx="0" cy="-14" r="46" fill="#E8BA90" stroke="#120B07" stroke-width="4.5"/>
            <circle cx="-16" cy="-16" r="5.5" fill="#120B07"/>
            <circle cx="16" cy="-16" r="5.5" fill="#120B07"/>
            <path d="M-18,6 Q0,24 22,2 Q2,10 -18,6 Z" fill="#FFFFFF" stroke="#120B07" stroke-width="3.5"/>
            <ellipse cx="0" cy="-46" rx="74" ry="16" fill="#3B230E" stroke="#120B07" stroke-width="4.5"/>
            <path d="M-48,-48 C-48,-94 -20,-104 -6,-98 Q0,-90 6,-98 C20,-104 48,-94 48,-48 Q0,-36 -48,-48 Z" fill="#966434" stroke="#120B07" stroke-width="4.5"/>
            <path d="M-46,-58 Q0,-46 46,-58 L48,-48 Q0,-36 -48,-48 Z" fill="#241308"/>
            <rect x="-18" y="-56" width="18" height="11" rx="2" fill="#FDE68A" stroke="#120B07" stroke-width="2"/>
          </g>
        `, 'LET’S GO!', 340, 58)
      }
    ];

    let storyBookPageIdx = 0;
    let storyBookIsOpen = false;

    function renderStoryBookPage(idx) {
      storyBookPageIdx = Math.max(0, Math.min(STORY_BOOK_PAGES.length - 1, idx));
      const p = STORY_BOOK_PAGES[storyBookPageIdx];
      const spread = document.getElementById('story-spread-wrap');
      if (spread) {
        spread.classList.remove('story-page-animate');
        void spread.offsetWidth;
        spread.classList.add('story-page-animate');
      }

      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

      setTxt('sb-plate-label', p.plate);
      setTxt('sb-realm-tag', p.realm);
      setTxt('sb-page-num-l', `Page ${storyBookPageIdx + 1} of ${STORY_BOOK_PAGES.length}`);
      setHtml('sb-illustration', p.art);
      setTxt('sb-chapter-num', p.chapter);
      setTxt('sb-title', p.title);
      setHtml('sb-body', `
        <div class="rounded-xl bg-[#FEF3C7] border-[3px] border-[#120B07] shadow-[4px_4px_0_#120B07] px-5 py-4 text-[#1E1007] font-display font-bold text-lg sm:text-xl leading-snug">
          ${p.caption}
        </div>
      `);
      setHtml('sb-quote', `
        <div class="text-[11px] font-display font-black uppercase tracking-[0.22em] text-[#9A3412] not-italic mb-1">${p.speaker}</div>
        <div>${p.quote}</div>
      `);

      const prevBtn = document.getElementById('sb-prev-btn');
      const nextBtn = document.getElementById('sb-next-btn');
      const startBtn = document.getElementById('story-start-btn');
      const isLast = storyBookPageIdx === STORY_BOOK_PAGES.length - 1;
      if (prevBtn) prevBtn.disabled = storyBookPageIdx === 0;
      if (nextBtn) nextBtn.classList.toggle('hidden', isLast);
      if (startBtn) startBtn.classList.toggle('hidden', !isLast);

      const dots = document.getElementById('sb-page-dots');
      if (dots) {
        dots.innerHTML = STORY_BOOK_PAGES.map((_, i) => {
          const active = i === storyBookPageIdx;
          return `<button type="button" data-page="${i}" class="w-6 h-6 rounded-full font-display text-[11px] font-black transition cursor-pointer ${
            active
              ? 'bg-[#8C2D19] text-[#FEF3C7] border-2 border-[#D9A74A] shadow-md scale-110'
              : 'bg-[#6B4423]/15 text-[#6B4423] border border-[#6B4423]/35 hover:bg-[#6B4423]/30'
          }">${i + 1}</button>`;
        }).join('');
        dots.querySelectorAll('button').forEach(b => {
          b.addEventListener('click', () => {
            sfxClick();
            renderStoryBookPage(Number(b.dataset.page));
          });
        });
      }
    }

    function openStoryBookCover() {
      sfxClick();
      storyBookIsOpen = true;
      document.getElementById('story-book-cover-wrap')?.classList.add('hidden');
      document.getElementById('story-book-open')?.classList.remove('hidden');
      renderStoryBookPage(0);
    }

    function showStoryBookCover() {
      sfxClick();
      storyBookIsOpen = false;
      document.getElementById('story-book-open')?.classList.add('hidden');
      document.getElementById('story-book-cover-wrap')?.classList.remove('hidden');
    }

    function openStoryModal() {
      sfxClick();
      const modal = document.getElementById('story-modal');
      if (!modal) return;
      storyBookIsOpen = false;
      document.getElementById('story-book-open')?.classList.add('hidden');
      document.getElementById('story-book-cover-wrap')?.classList.remove('hidden');
      modal.classList.remove('hidden');
    }

    function closeStoryModal() {
      const modal = document.getElementById('story-modal');
      if (modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        storyBookIsOpen = false;
      }
    }

    function copyShareCard() {
      const text = lastShareCardText || `JAGGER — Daily #${activeIssueNum} (${activeDayKey})\nScore: ${totalScore.toLocaleString()} pts`;
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Share Card copied!');
      } catch (e) {
        showToast('Share Card ready');
      }
    }

    function updateCountdown() {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const diff = Math.max(0, next - now);
      const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
      const el = document.getElementById('countdown');
      if (el) el.textContent = `${h}:${m}:${s}`;
    }
