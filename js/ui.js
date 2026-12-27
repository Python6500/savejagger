    // =========================================================================
    // 7. HOME, ARCHIVE, LEADERBOARD, STORY MODAL & SHARE CARD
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

    const STORY_BOOK_PAGES = [
      {
        plate: 'Plate I',
        realm: 'The Monolith Gate',
        chapter: 'Chapter I of IV',
        title: 'The Daredevil’s Wager',
        dropCap: 'N',
        p1: 'o one ever told Jagger a temple was unbeatable without watching him grab his fedora and grin. Legends warned of the Monolith Maze—an ancient gauntlet of ten shifting worlds where no explorer had ever returned.',
        p2: 'At the threshold, an ancient Temple Spirit offered a reckless wager: outrun five closing corridors every single day, and the maze’s glory would be his. Jagger didn’t even blink before shaking on it.',
        quote: '“Five corridors a day? Easy. Just try not to crease the hat.”',
        art: `<img src="assets/story-plate-1.jpg" alt="Jagger tipping his fedora before the Monolith Gate and Temple Spirit" class="w-full h-full object-cover" />`
      },
      {
        plate: 'Plate II',
        realm: 'Arctic Tundra & Ice Citadel',
        chapter: 'Chapter II of IV',
        title: 'The Frozen Hunt',
        dropCap: 'T',
        p1: 'he first wager taught him the maze doesn’t play fair. One step turns sunlit sandstone into roaring whiteout blizzards, shimmering Northern Lights, and crystal spires sharper than blades.',
        p2: 'In the frozen corridors, towering Arctic Polar Bears rear onto their hind legs—claws outstretched, frost roaring from their jaws—forcing Jagger to sprint for his life before the ice walls seal shut.',
        quote: '“Okay, nobody mentioned the ten-foot polar bears in the fine print.”',
        art: `<img src="assets/story-plate-2.jpg" alt="Jagger sprinting across the Arctic Tundra away from a towering roaring Polar Bear" class="w-full h-full object-cover" />`
      },
      {
        plate: 'Plate III',
        realm: 'Mount Olympus & Ten Realms',
        chapter: 'Chapter III of IV',
        title: 'Realms of Gods & Beasts',
        dropCap: 'F',
        p1: 'rom the marble heights of Mount Olympus—where Zeus hurls thunderbolts across a split sky while Poseidon’s waves crash against the pillars—to sunken reefs, erupting calderas, and blood-moon crypts, every corridor is a new world.',
        p2: 'Overhead, Bald Eagles dive between fluted columns, Volcanic Drakes tear through ash clouds, and on the rarest runs, a golden-winged Griffin prowls the sky.',
        quote: '“Lightning on the left, tidal wave on the right... yeah, I’m definitely awake now.”',
        art: `<img src="assets/story-plate-3.jpg" alt="Jagger leaping across Mount Olympus beneath a soaring Bald Eagle and Griffin" class="w-full h-full object-cover" />`
      },
      {
        plate: 'Plate IV',
        realm: 'The Final Squeeze',
        chapter: 'Chapter IV of IV',
        title: 'Five Corridors, One Promise',
        dropCap: 'J',
        p1: 'agger has the speed, the nerve, and the jawline—but he can’t read the maze’s riddles alone. Only your Floor and Ceiling calls can wedge the twin stone monoliths open long enough for him to slip through.',
        p2: 'Survive three or more corridors and he’ll dance his heart out in victory. Miss the bracket, and every slam leaves another bruise and bandage—until five crushes leave nothing but a swaying skeleton in a fedora.',
        quote: '“Lock in tight, partner. I look way better dancing than as a pile of bones.”',
        art: `<img src="assets/story-plate-4.jpg" alt="Jagger sliding triumphantly through the closing golden Monolith gap" class="w-full h-full object-cover" />`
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
      document.getElementById('sb-plate-label').textContent = p.plate;
      document.getElementById('sb-realm-tag').textContent = p.realm;
      document.getElementById('sb-page-num-l').textContent = `Page ${storyBookPageIdx + 1} of ${STORY_BOOK_PAGES.length}`;
      document.getElementById('sb-illustration').innerHTML = p.art;
      document.getElementById('sb-chapter-num').textContent = p.chapter;
      document.getElementById('sb-title').textContent = p.title;
      document.getElementById('sb-body').innerHTML = `
        <p><span class="story-dropcap font-temple font-black">${p.dropCap}</span>${p.p1}</p>
        <p>${p.p2}</p>`;
      document.getElementById('sb-quote').textContent = p.quote;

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
          const roman = ['I', 'II', 'III', 'IV'][i];
          return `<button type="button" data-page="${i}" class="w-7 h-7 rounded-full font-temple text-[11px] font-black transition cursor-pointer ${
            active
              ? 'bg-[#8C2D19] text-[#FEF3C7] border-2 border-[#D9A74A] shadow-md scale-110'
              : 'bg-[#6B4423]/15 text-[#6B4423] border border-[#6B4423]/35 hover:bg-[#6B4423]/30'
          }">${roman}</button>`;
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

