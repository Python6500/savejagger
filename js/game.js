// =========================================================================
    // 6. GAMEPLAY STATE, 50s BANANA-PEEL TRAPDOOR & SEQUENCED DOOR SLAM
    // =========================================================================
    let store = loadStore();
    let mode = 'daily';
    let rounds = [];
    let rIdx = 0;
    let totalScore = 0;
    let results = [];
    let floorPick = null;
    let ceilingPick = null;
    let pickStep = 'floor';
    let lanterns = 1;
    let locked = false;
    let slamTimer = null;
    let roundTimerId = null;
    let roundTimeLeft = 50.0;
    const ROUND_DURATION = 50.0;
    let roundDeadline = 0;
    let timerPaused = false;
    let pausedRemaining = 50.0;
    let submittedToLb = false;

    function showToast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.remove('opacity-0');
      t.classList.add('opacity-100');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => {
        t.classList.remove('opacity-100');
        t.classList.add('opacity-0');
      }, 2100);
    }

    function showScreen(id) {
      ['home-screen', 'play-screen', 'summary-screen'].forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.toggle('hidden', s !== id);
      });
    }

    function stopRoundTimer() {
      if (roundTimerId) { clearInterval(roundTimerId); roundTimerId = null; }
      timerPaused = false;
    }

    function pauseRoundTimer() {
      if (roundTimerId) { clearInterval(roundTimerId); roundTimerId = null; }
      if (!timerPaused) {
        pausedRemaining = Math.max(0, (roundDeadline - performance.now()) / 1000);
        timerPaused = true;
      }
    }

    function updateTimerUI(secs) {
      const clamped = Math.max(0, secs);
      const label = `${clamped.toFixed(1)}s`;
      const pct = (clamped / ROUND_DURATION) * 100;
      const tText = document.getElementById('timer-text');
      const bText = document.getElementById('board-timer-text');
      const tBar = document.getElementById('timer-bar');
      const tHud = document.getElementById('timer-hud');
      if (tText) tText.textContent = label;
      if (bText) bText.textContent = label;
      if (tBar) {
        tBar.style.width = `${pct}%`;
        tBar.className = `h-full rounded-full transition-[width] duration-100 ${clamped <= 6 ? 'bg-rose-500' : clamped <= 14 ? 'bg-amber-400' : 'bg-mossLight'}`;
      }
      if (tHud) {
        tHud.classList.toggle('timer-urgent', clamped <= 8 && !locked);
        tHud.className = `flex items-center gap-2 bg-obsidian/90 border-2 rounded-xl px-3 py-1 shadow-lg h-9 sm:h-10 ${
          clamped <= 6 ? 'border-rose-500 text-rose-400' : clamped <= 14 ? 'border-amber-400 text-amber-300' : 'border-mossLight/70 text-mossLight'
        } ${clamped <= 8 && !locked ? 'timer-urgent' : ''}`;
      }
    }

    function startRoundTimer() {
      stopRoundTimer();
      roundTimeLeft = ROUND_DURATION;
      pausedRemaining = ROUND_DURATION;
      roundDeadline = performance.now() + ROUND_DURATION * 1000;
      updateTimerUI(ROUND_DURATION);
      roundTimerId = setInterval(() => {
        if (locked || timerPaused) return;
        const rem = Math.max(0, (roundDeadline - performance.now()) / 1000);
        roundTimeLeft = rem;
        updateTimerUI(rem);
        if (rem <= 0) {
          stopRoundTimer();
          handleRoundTimeout();
        }
      }, 90);
    }

    function setWallsOpen(open, speed = 'normal') {
      const l = document.getElementById('wall-left');
      const r = document.getElementById('wall-right');
      [l, r].forEach(w => {
        if (!w) return;
        w.classList.remove('wall-slam', 'wall-slowmo');
        if (speed === 'slam') w.classList.add('wall-slam');
        if (speed === 'slowmo') w.classList.add('wall-slowmo');
      });
      if (l) l.style.transform = open ? 'translateX(-82%)' : 'translateX(0%)';
      if (r) r.style.transform = open ? 'translateX(82%)' : 'translateX(0%)';
      if (!open) {
        sfxStoneGrind(speed === 'slowmo' ? 1.5 : 0.45);
        spawnPebbles();
        if (typeof triggerWallSheen === 'function') triggerWallSheen(speed);
      }
    }

    /**
     * Moves monolith doors partially inward based on closureRatio (0 = fully open at ±82%, 1 = fully closed at 0%).
     * Used for closeness-scaled slow-motion close-call escapes.
     */
    function setWallsPartial(closureRatio, speed = 'slowmo') {
      const clamped = Math.max(0, Math.min(1, closureRatio));
      const offsetPct = Math.round((1 - clamped) * 82);
      const l = document.getElementById('wall-left');
      const r = document.getElementById('wall-right');
      [l, r].forEach(w => {
        if (!w) return;
        w.classList.remove('wall-slam', 'wall-slowmo');
        if (speed === 'slam') w.classList.add('wall-slam');
        if (speed === 'slowmo') w.classList.add('wall-slowmo');
      });
      if (l) l.style.transform = `translateX(-${offsetPct}%)`;
      if (r) r.style.transform = `translateX(${offsetPct}%)`;
      sfxStoneGrind(speed === 'slowmo' ? 1.2 : 0.45);
      spawnPebbles();
      if (typeof triggerWallSheen === 'function') triggerWallSheen(speed);
    }

    function resetRunner() {
      const wrap = document.getElementById('runner-wrap');
      const svg = document.getElementById('runner-svg');
      const pit = document.getElementById('trapdoor-pit');
      const banana = document.getElementById('banana-peel');
      const slipCallout = document.getElementById('slip-callout');
      if (wrap) {
        wrap.classList.remove('runner-escape', 'runner-banana-slip', 'runner-trap-fall');
        wrap.style.opacity = '1';
      }
      if (svg) svg.classList.remove('runner-turbo', 'runner-slowmo', 'runner-paused');
      if (pit) { pit.classList.add('hidden'); pit.classList.remove('trapdoor-pit-open'); }
      if (banana) { banana.classList.add('hidden'); banana.classList.remove('banana-slip-kick'); }
      if (slipCallout) slipCallout.classList.add('hidden');
    }

    function setRunnerState(state) {
      const wrap = document.getElementById('runner-wrap');
      const svg = document.getElementById('runner-svg');
      const lines = document.getElementById('speed-lines');
      if (!wrap || !svg) return;
      svg.classList.remove('runner-turbo', 'runner-slowmo', 'runner-paused');
      if (state === 'turbo') {
        svg.classList.add('runner-turbo');
        if (lines) lines.classList.remove('hidden');
      } else if (state === 'slowmo') {
        svg.classList.add('runner-slowmo');
        if (lines) lines.classList.add('hidden');
      } else if (state === 'paused') {
        svg.classList.add('runner-paused');
        if (lines) lines.classList.add('hidden');
      } else {
        if (lines) lines.classList.add('hidden');
      }
    }

    /**
     * Computes 1-1,000 Risk-Reward points using the AVERAGE rank distance of both
     * Floor and Ceiling from the Target so a super-safe side balances out a close side.
     */
    function calculateBracketScore(r, floorObj, ceilObj, timeLeftSec) {
      const sorted = Array.isArray(r.sorted) ? r.sorted : [];
      const n = sorted.length;
      const fIdx = sorted.findIndex(x => x.name === floorObj.name);
      const tIdx = sorted.findIndex(x => x.name === r.target.name);
      const cIdx = sorted.findIndex(x => x.name === ceilObj.name);

      let normTightness = 0;
      let avgDist = 9.5;

      if (n >= 4 && fIdx !== -1 && tIdx !== -1 && cIdx !== -1 && cIdx > fIdx) {
        const dFloor = Math.max(1, tIdx - fIdx);
        const dCeil = Math.max(1, cIdx - tIdx);
        avgDist = (dFloor + dCeil) / 2;
        const minGap = 2;
        const maxGap = Math.max(3, n - 1);
        const gap = Math.max(minGap, cIdx - fIdx);
        normTightness = Math.max(0, Math.min(1, 1 - (gap - minGap) / (maxGap - minGap)));
      } else {
        const span = Math.max(1e-9, r.max - r.min);
        const avgNumDist = ((r.target.value - floorObj.value) + (ceilObj.value - r.target.value)) / 2;
        normTightness = Math.max(0, Math.min(1, 1 - (avgNumDist * 2) / span));
        avgDist = 1 + (1 - normTightness) * 8.5;
      }

      // Convex 1-1,000 equation: Base (100) + Precision (750 * T^2.2) + Speed (up to 150)
      const basePts = 100;
      const tightPts = Math.round(750 * Math.pow(normTightness, 2.2));
      const speedPts = Math.round(Math.max(0, Math.min(1, timeLeftSec / ROUND_DURATION)) * 150);
      const totalPts = Math.max(1, Math.min(1000, basePts + tightPts + speedPts));

      const isRazorClose = avgDist <= 2.0;
      const isTightEscape = !isRazorClose && avgDist <= 3.5;

      return {
        avgDist,
        normTightness,
        basePts,
        tightPts,
        speedPts,
        totalPts,
        isRazorClose,
        isTightEscape
      };
    }

    function updateGapGauge() {
      const r = rounds[rIdx];
      const bar = document.getElementById('gap-gauge-bar');
      const lbl = document.getElementById('gap-gauge-label');
      if (!r || !bar || !lbl) return;
      if (!floorPick || !ceilingPick) {
        bar.style.width = '12%';
        lbl.textContent = floorPick ? 'PICK CEILING' : 'PICK FLOOR';
        return;
      }
      const fVal = floorPick.value;
      const cVal = ceilingPick.value;
      if (fVal >= cVal) {
        bar.style.width = '100%';
        lbl.textContent = 'INVALID';
        return;
      }
      const sorted = Array.isArray(r.sorted) ? r.sorted : [];
      const fIdx = sorted.findIndex(x => x.name === floorPick.name);
      const cIdx = sorted.findIndex(x => x.name === ceilingPick.name);
      let tight = 8;
      if (sorted.length >= 4 && fIdx !== -1 && cIdx !== -1 && cIdx > fIdx) {
        const minGap = 2;
        const maxGap = Math.max(3, sorted.length - 1);
        const norm = Math.max(0, Math.min(1, 1 - (Math.max(minGap, cIdx - fIdx) - minGap) / (maxGap - minGap)));
        tight = Math.max(8, Math.min(100, Math.round(norm * 100)));
      } else {
        const span = Math.max(1e-9, r.max - r.min);
        tight = Math.max(8, Math.min(100, Math.round((1 - (cVal - fVal) / span) * 100)));
      }
      bar.style.width = `${tight}%`;
      lbl.textContent = `${tight}% SQUEEZE`;
    }

    function renderBoard() {
      const r = rounds[rIdx];
      if (!r) return;
      floorPick = null;
      ceilingPick = null;
      pickStep = 'floor';
      locked = false;

      document.getElementById('round-pill').textContent = `${rIdx + 1} / ${rounds.length}`;
      document.getElementById('score-pill').textContent = `${totalScore.toLocaleString()} PTS`;
      document.getElementById('cat-unit').textContent = r.cat.unit;
      document.getElementById('cat-title').textContent = r.cat.name;
      document.getElementById('corridor-theme-label').textContent = r.cat.unit;
      document.getElementById('target-name').textContent = r.target.name;
      document.getElementById('corridor-target-name').textContent = r.target.name;
      document.getElementById('target-val').classList.add('hidden');
      document.getElementById('corridor-target-val').classList.add('hidden');
      document.getElementById('wall-floor-name').textContent = '—';
      document.getElementById('wall-ceiling-name').textContent = '—';
      document.getElementById('wall-floor-val').classList.add('hidden');
      document.getElementById('wall-ceiling-val').classList.add('hidden');
      document.getElementById('result-card').classList.add('hidden');
      document.getElementById('board-actions').classList.remove('hidden');
      document.getElementById('splat-decal').classList.add('hidden');
      document.getElementById('trap-decal').classList.add('hidden');
      document.getElementById('lantern-clue').classList.add('hidden');
      document.getElementById('lantern-count').textContent = String(lanterns);
      document.getElementById('lantern-btn').disabled = lanterns <= 0;

      const corridor = document.getElementById('corridor');
      if (corridor) corridor.classList.remove('golden-escape-glow', 'corridor-slowmo');
      const sBadge = document.getElementById('slowmo-badge');
      if (sBadge) sBadge.classList.add('hidden');
      const sVig = document.getElementById('slowmo-vignette');
      if (sVig) sVig.style.opacity = '0';

      clearScreenSplat();
      resetRunner();
      if (typeof resetWallSheen === 'function') resetWallSheen();
      setWallsOpen(true, 'normal');

      const grid = document.getElementById('clue-grid');
      grid.innerHTML = '';
      r.options.forEach((opt, i) => {
        const keyNum = i === 9 ? '0' : String(i + 1);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clue-tile rounded-xl px-2.5 py-2 text-left flex flex-col justify-between min-h-[66px] cursor-pointer';
        btn.dataset.name = opt.name;
        btn.innerHTML = `
          <div class="flex items-center justify-between gap-1.5 mb-0.5">
            <span class="text-[11px] font-display font-black text-gold/90 bg-black/45 px-1.5 py-0.5 rounded-md">${keyNum}</span>
            <span class="tile-role text-[10px] font-display font-black uppercase tracking-wider text-transparent">•</span>
          </div>
          <div class="text-[15px] sm:text-base font-extrabold text-cream leading-tight line-clamp-2 tracking-[0.01em]">${opt.name}</div>
        `;
        btn.addEventListener('click', () => handleTileClick(opt));
        grid.appendChild(btn);
      });

      if (typeof syncStageFloorClearance === 'function') syncStageFloorClearance();
      applyRandomCorridor();
      renderDots();
      updatePickUI();
      updateGapGauge();
      startRoundTimer();
    }

    function syncStageFloorClearance() {
      const playScr = document.getElementById('play-screen');
      const deck = document.getElementById('floating-answer-deck');
      if (!playScr || !deck) return;
      const h = deck.offsetHeight;
      if (h > 40) {
        playScr.style.setProperty('--tray-h', `${h + 12}px`);
      }
      if (typeof reanchorGroundCreatures === 'function') {
        reanchorGroundCreatures();
      }
    }
    window.addEventListener('resize', syncStageFloorClearance);
    if (typeof ResizeObserver !== 'undefined') {
      const _deckObsTarget = document.getElementById('floating-answer-deck');
      if (_deckObsTarget) {
        new ResizeObserver(() => syncStageFloorClearance()).observe(_deckObsTarget);
      }
    }

    function updatePickUI() {
      const prompt = document.getElementById('step-prompt');
      const fLabel = document.getElementById('sum-bar-floor');
      const cLabel = document.getElementById('sum-bar-ceiling');
      const fireBtn = document.getElementById('fire-btn');
      const wFloor = document.getElementById('wall-floor-name');
      const wCeil = document.getElementById('wall-ceiling-name');

      if (fLabel) fLabel.textContent = floorPick ? floorPick.name : '—';
      if (cLabel) cLabel.textContent = ceilingPick ? ceilingPick.name : '—';
      if (wFloor) wFloor.textContent = floorPick ? floorPick.name : '—';
      if (wCeil) wCeil.textContent = ceilingPick ? ceilingPick.name : '—';

      const wFloorCard = document.getElementById('wall-floor-card');
      const wCeilCard = document.getElementById('wall-ceiling-card');
      if (wFloorCard) wFloorCard.classList.toggle('wall-slot-waiting', !locked && !floorPick);
      if (wCeilCard) wCeilCard.classList.toggle('wall-slot-waiting', !locked && !!floorPick && !ceilingPick);

      if (prompt) {
        if (!floorPick) {
          prompt.textContent = '1. PICK FLOOR';
          prompt.className = 'comic-step-pill rounded-xl px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wider whitespace-nowrap bg-[#4ADE80] text-[#061D10]';
        } else if (!ceilingPick) {
          prompt.textContent = '2. PICK CEILING';
          prompt.className = 'comic-step-pill rounded-xl px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wider whitespace-nowrap bg-[#FDE047] text-[#1F1104]';
        } else {
          prompt.textContent = 'READY TO SAVE!';
          prompt.className = 'comic-step-pill rounded-xl px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wider whitespace-nowrap bg-[#FAF0D7] text-[#7C2D12]';
        }
      }

      document.querySelectorAll('#clue-grid .clue-tile').forEach(btn => {
        const name = btn.dataset.name;
        const roleEl = btn.querySelector('.tile-role');
        btn.classList.remove('is-floor', 'is-ceiling');
        if (roleEl) { roleEl.textContent = '•'; roleEl.className = 'tile-role text-[10px] font-display font-bold uppercase tracking-wider text-transparent'; }
        if (floorPick && floorPick.name === name) {
          btn.classList.add('is-floor');
          if (roleEl) { roleEl.textContent = 'FLOOR'; roleEl.className = 'tile-role text-[10px] font-display font-bold uppercase tracking-wider bg-[#120B07] text-[#6EE7B7] px-1.5 py-0.5 rounded'; }
        } else if (ceilingPick && ceilingPick.name === name) {
          btn.classList.add('is-ceiling');
          if (roleEl) { roleEl.textContent = 'CEILING'; roleEl.className = 'tile-role text-[10px] font-display font-bold uppercase tracking-wider bg-[#120B07] text-[#FDE047] px-1.5 py-0.5 rounded'; }
        }
      });

      if (fireBtn) {
        fireBtn.disabled = locked || !(floorPick && ceilingPick);
      }
      updateGapGauge();
    }

    function handleTileClick(opt) {
      if (locked) return;
      sfxClick();
      if (floorPick && floorPick.name === opt.name) {
        floorPick = null;
        pickStep = 'floor';
        updatePickUI();
        return;
      }
      if (ceilingPick && ceilingPick.name === opt.name) {
        ceilingPick = null;
        pickStep = 'ceiling';
        updatePickUI();
        return;
      }
      if (!floorPick) {
        floorPick = opt;
        pickStep = ceilingPick ? 'ready' : 'ceiling';
      } else if (!ceilingPick) {
        ceilingPick = opt;
        pickStep = 'ready';
      } else {
        floorPick = opt;
        ceilingPick = null;
        pickStep = 'ceiling';
      }
      updatePickUI();
    }

    function resetPicks() {
      if (locked) return;
      sfxClick();
      floorPick = null;
      ceilingPick = null;
      pickStep = 'floor';
      updatePickUI();
    }

    function useLantern() {
      if (locked || lanterns <= 0) return;
      sfxClick();
      lanterns--;
      document.getElementById('lantern-count').textContent = String(lanterns);
      document.getElementById('lantern-btn').disabled = true;
      const r = rounds[rIdx];
      const below = r.sorted.filter(x => x.value < r.target.value);
      const above = r.sorted.filter(x => x.value > r.target.value);
      const bSample = below[Math.max(0, below.length - 3)] || below[0];
      const aSample = above[Math.min(above.length - 1, 2)] || above[above.length - 1];
      const clue = document.getElementById('lantern-clue');
      const clueText = document.getElementById('lantern-clue-text');
      if (clue && clueText) {
        clueText.textContent = `Lantern hint: ${bSample ? bSample.name : 'Min'} is BELOW target, ${aSample ? aSample.name : 'Max'} is ABOVE target.`;
        clue.classList.remove('hidden');
      }
    }

    function revealRoundValues(r) {
      const tVal = document.getElementById('target-val');
      const ctVal = document.getElementById('corridor-target-val');
      if (tVal) { tVal.textContent = r.cat.fmt(r.target.value); tVal.classList.remove('hidden'); }
      if (ctVal) { ctVal.textContent = r.cat.fmt(r.target.value); ctVal.classList.remove('hidden'); }
      const wfVal = document.getElementById('wall-floor-val');
      const wcVal = document.getElementById('wall-ceiling-val');
      if (wfVal && floorPick) { wfVal.textContent = r.cat.fmt(floorPick.value); wfVal.classList.remove('hidden'); }
      if (wcVal && ceilingPick) { wcVal.textContent = r.cat.fmt(ceilingPick.value); wcVal.classList.remove('hidden'); }
    }

    function getBestBracket(r) {
      const tVal = r.target.value;
      const selectable = [...(r.options || [])]
        .filter(x => x.name !== r.target.name)
        .sort((a, b) => a.value - b.value);
      const below = selectable.filter(x => x.value <= tVal);
      const above = selectable.filter(x => x.value >= tVal);
      const bestFloor = below.length ? below[below.length - 1] : selectable[0];
      const bestCeil = above.find(x => x.value > bestFloor.value) || above[0] || selectable[selectable.length - 1];
      return { bestFloor, bestCeil };
    }

    function showResultCard(badge, pts, floorText, targetText, ceilText, isHit, meta = {}) {
      const card = document.getElementById('result-card');
      const actions = document.getElementById('board-actions');
      const bEl = document.getElementById('res-badge');
      const pEl = document.getElementById('res-pts');
      if (actions) actions.classList.add('hidden');
      if (card) card.classList.remove('hidden');
      if (bEl) {
        bEl.textContent = badge;
        bEl.className = isHit
          ? 'font-display text-xs font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-moss/40 text-mossLight border border-mossLight/40'
          : 'font-display text-xs font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-rose-950/90 text-rose-300 border border-rose-500/50';
      }
      if (pEl) pEl.textContent = `${pts >= 0 ? '+' : ''}${pts} pts`;
      document.getElementById('res-f').textContent = floorText;
      document.getElementById('res-t').textContent = targetText;
      document.getElementById('res-c').textContent = ceilText;
      const nextLabel = rIdx >= rounds.length - 1 ? 'See JAGGER Report →' : 'Next Corridor →';
      const nextBtn = document.getElementById('next-btn');
      if (nextBtn) nextBtn.textContent = nextLabel;

      const modal = document.getElementById('round-result-modal');
      const box = document.getElementById('round-modal-box');
      if (!modal || !box) return;

      const r = rounds[rIdx];
      const fmt = v => r.cat.fmt(v);
      const { bestFloor, bestCeil } = getBestBracket(r);

      const ptsEl = document.getElementById('rm-pts-gained');
      const ptsUnitEl = document.getElementById('rm-pts-unit');
      const ptsBreakEl = document.getElementById('rm-pts-breakdown');
      const floorBox = document.getElementById('rm-floor-box');
      const ceilBox = document.getElementById('rm-ceil-box');
      const floorLabel = document.getElementById('rm-floor-label');
      const ceilLabel = document.getElementById('rm-ceil-label');
      const floorValEl = document.getElementById('rm-floor-val');
      const ceilValEl = document.getElementById('rm-ceil-val');
      const modalNextBtn = document.getElementById('round-modal-next-btn');

      const activeWorld = (typeof runWorlds !== 'undefined' && runWorlds[rIdx]) ? runWorlds[rIdx] : null;
      const wallTheme = (activeWorld && typeof WORLD_WALL_THEMES !== 'undefined') ? WORLD_WALL_THEMES[activeWorld.id] : null;
      box.style.setProperty('--gate-rune', isHit ? (wallTheme?.border || '#FDE68A') : '#F87171');
      box.classList.toggle('is-miss', !isHit);

      let floorBad = false;
      let ceilBad = false;

      if (!isHit) {
        if (meta.timedOut) {
          floorBad = !floorPick;
          ceilBad = !ceilingPick;
        } else {
          const fVal = floorPick ? floorPick.value : null;
          const cVal = ceilingPick ? ceilingPick.value : null;
          const tVal = r.target.value;
          if (fVal !== null && cVal !== null && fVal >= cVal) {
            floorBad = true;
            ceilBad = true;
          } else if (fVal !== null && fVal > tVal) {
            floorBad = true;
          } else {
            ceilBad = true;
          }
        }
      }

      if (ptsEl) {
        ptsEl.className = `monolith-score-text font-temple text-6xl sm:text-7xl lg:text-[5.5rem] leading-none tabular-nums ${isHit ? 'text-[#FDE68A]' : 'text-rose-400'}`;
        if (isHit && pts > 0) {
          const animStart = performance.now();
          const animDur = 440;
          const tickPts = (now) => {
            const p = Math.min(1, (now - animStart) / animDur);
            const eased = 1 - Math.pow(1 - p, 3);
            ptsEl.textContent = `+${Math.round(pts * eased).toLocaleString()}`;
            if (p < 1) requestAnimationFrame(tickPts);
          };
          ptsEl.textContent = '+0';
          requestAnimationFrame(tickPts);
        } else {
          ptsEl.textContent = '+0';
        }
      }
      if (ptsUnitEl) {
        ptsUnitEl.className = `font-temple text-2xl sm:text-3xl tracking-[0.18em] ${isHit ? 'text-gold' : 'text-rose-400/80'}`;
      }
      if (ptsBreakEl) {
        if (isHit) {
          const baseP = meta.basePts ?? 100;
          const tightP = meta.tightPts ?? Math.max(0, pts - baseP - (meta.timeBonus ?? 0));
          const speedP = meta.timeBonus ?? Math.max(0, pts - baseP - tightP);
          ptsBreakEl.textContent = `Base +${baseP} · Squeeze +${tightP} · Speed +${speedP}`;
          ptsBreakEl.classList.remove('hidden');
        } else {
          ptsBreakEl.textContent = '';
          ptsBreakEl.classList.add('hidden');
        }
      }

      document.getElementById('rm-floor-name').textContent = floorPick ? floorPick.name : 'Not Picked';
      if (floorValEl) {
        floorValEl.textContent = floorPick ? fmt(floorPick.value) : '—';
        floorValEl.className = `font-display text-3xl sm:text-4xl font-black tabular-nums ${floorBad ? 'text-rose-400' : 'text-mossLight'}`;
      }
      if (floorLabel) {
        floorLabel.className = `text-xs font-display font-bold uppercase tracking-[0.22em] ${floorBad ? 'text-rose-400' : 'text-mossLight'}`;
      }
      if (floorBox) floorBox.classList.toggle('is-fault', floorBad);

      document.getElementById('rm-target-name').textContent = r.target.name;
      document.getElementById('rm-target-val').textContent = fmt(r.target.value);

      document.getElementById('rm-ceil-name').textContent = ceilingPick ? ceilingPick.name : 'Not Picked';
      if (ceilValEl) {
        ceilValEl.textContent = ceilingPick ? fmt(ceilingPick.value) : '—';
        ceilValEl.className = `font-display text-3xl sm:text-4xl font-black tabular-nums ${ceilBad ? 'text-rose-400' : 'text-brass'}`;
      }
      if (ceilLabel) {
        ceilLabel.className = `text-xs font-display font-bold uppercase tracking-[0.22em] ${ceilBad ? 'text-rose-400' : 'text-brass'}`;
      }
      if (ceilBox) ceilBox.classList.toggle('is-fault', ceilBad);

      document.getElementById('rm-best-floor-name').textContent = bestFloor ? bestFloor.name : '—';
      document.getElementById('rm-best-floor-val').textContent = bestFloor ? fmt(bestFloor.value) : '—';
      document.getElementById('rm-best-ceil-name').textContent = bestCeil ? bestCeil.name : '—';
      document.getElementById('rm-best-ceil-val').textContent = bestCeil ? fmt(bestCeil.value) : '—';

      const perfectTag = document.getElementById('rm-best-perfect-tag');
      const pickedPerfect = isHit && floorPick && ceilingPick && bestFloor && bestCeil
        && floorPick.name === bestFloor.name && ceilingPick.name === bestCeil.name;
      if (perfectTag) perfectTag.classList.toggle('hidden', !pickedPerfect);

      if (modalNextBtn) {
        modalNextBtn.textContent = nextLabel;
      }

      clearScreenSplat();
      box.classList.remove('round-popup-card');
      void box.offsetWidth;
      box.classList.add('round-popup-card');
      modal.classList.remove('hidden');
    }

    function lockInGuess() {
      if (locked || !(floorPick && ceilingPick)) return;
      locked = true;
      stopRoundTimer();
      document.querySelectorAll('#clue-grid .clue-tile').forEach(b => { b.disabled = true; });
      document.getElementById('fire-btn').disabled = true;

      const r = rounds[rIdx];
      revealRoundValues(r);

      const fVal = floorPick.value;
      const cVal = ceilingPick.value;
      const tVal = r.target.value;
      const validOrder = fVal < cVal;
      const hit = validOrder && fVal <= tVal && tVal <= cVal;

      const corridor = document.getElementById('corridor');
      const flr = document.getElementById('floor-scroll');

      if (hit) {
        const scoreInfo = calculateBracketScore(r, floorPick, ceilingPick, roundTimeLeft);
        const tightness = scoreInfo.normTightness;
        const isRazorClose = scoreInfo.isRazorClose;
        const isTightEscape = scoreInfo.isTightEscape;

        const basePts = scoreInfo.basePts;
        const tightPts = scoreInfo.tightPts;
        const timeBonus = scoreInfo.speedPts;
        const pts = scoreInfo.totalPts;
        totalScore += pts;
        document.getElementById('score-pill').textContent = `${totalScore.toLocaleString()} PTS`;

        const resultLabel = isRazorClose ? 'CLOSE CALL!' : (isTightEscape ? 'TIGHT SQUEEZE' : 'ESCAPED');
        results.push({
          cat: r.cat.name,
          target: r.target.name,
          hit: true,
          score: pts,
          label: resultLabel
        });

        const sBadge = document.getElementById('slowmo-badge');
        const sVig = document.getElementById('slowmo-vignette');
        const wrap = document.getElementById('runner-wrap');

        const finishEscape = () => {
          if (sBadge) sBadge.classList.add('hidden');
          if (sVig) sVig.style.opacity = '0';
          if (corridor) corridor.classList.remove('corridor-slowmo');
          if (flr) { flr.classList.remove('slowmo'); flr.classList.add('turbo'); }
          if (typeof setForegroundParallaxState === 'function') setForegroundParallaxState('turbo');
          if (typeof setFootstepTrailState === 'function') setFootstepTrailState('turbo');

          setRunnerState('turbo');
          if (corridor) corridor.classList.add('golden-escape-glow');
          spawnBurst(activeParticleColors, 22, 130);
          sfxEscape(pts);
          if (typeof playVoiceLine === 'function') {
            playVoiceLine(isRazorClose ? 'too_close' : 'woohoo', { force: true });
          }

          const pop = document.getElementById('score-popup');
          if (pop) {
            pop.textContent = `+${pts}`;
            pop.className = 'score-pop absolute left-1/2 top-[44%] z-[36] pointer-events-none font-display text-4xl sm:text-5xl font-black text-brass drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]';
            pop.classList.remove('hidden');
          }

          if (wrap) wrap.classList.add('runner-escape');
          fleeAllCreatures = true;
          setTimeout(() => spawnCreatureEscapeSplats(), 220);

          slamTimer = setTimeout(() => {
            setWallsOpen(false, 'slam');
            sfxDoorSlam();
            if (corridor) {
              corridor.classList.remove('canyon-shake');
              void corridor.offsetWidth;
              corridor.classList.add('canyon-shake');
            }
            if (flr) flr.classList.remove('turbo');
            if (typeof setForegroundParallaxState === 'function') setForegroundParallaxState('paused');
            if (typeof setFootstepTrailState === 'function') setFootstepTrailState('paused');
            setRunnerState('paused');
            slamTimer = setTimeout(() => {
              showResultCard(
                resultLabel,
                pts,
                `${floorPick.name} (${r.cat.fmt(fVal)})`,
                `${r.target.name} (${r.cat.fmt(tVal)})`,
                `${ceilingPick.name} (${r.cat.fmt(cVal)})`,
                true,
                { tightness, avgDist: scoreInfo.avgDist, basePts, tightPts, timeBonus }
              );
            }, 520);
          }, 620);
        };

        if (isRazorClose || isTightEscape) {
          const closureRatio = isRazorClose ? 0.78 : 0.52;
          setWallsPartial(closureRatio, 'slowmo');
          setRunnerState('slowmo');
          if (flr) flr.classList.add('slowmo');
          if (typeof setForegroundParallaxState === 'function') setForegroundParallaxState('slowmo');
          if (typeof setFootstepTrailState === 'function') setFootstepTrailState('slowmo');
          if (corridor) corridor.classList.add('corridor-slowmo');
          if (sVig) sVig.style.opacity = '1';
          if (sBadge) {
            sBadge.textContent = isRazorClose ? 'CLOSE CALL!' : 'TIGHT SQUEEZE';
            sBadge.classList.remove('hidden');
          }
          slamTimer = setTimeout(finishEscape, isRazorClose ? 1150 : 750);
        } else {
          finishEscape();
        }
      } else {
        const pts = 0;
        results.push({
          cat: r.cat.name,
          target: r.target.name,
          hit: false,
          score: pts,
          label: 'CRUSHED'
        });

        setRunnerState('paused');
        setCreaturesPaused(true);
        if (flr) flr.classList.add('paused');
        if (typeof setForegroundParallaxState === 'function') setForegroundParallaxState('paused');
        if (typeof setFootstepTrailState === 'function') setFootstepTrailState('paused');

        setWallsOpen(false, 'slam');
        sfxDoorSlam();
        if (corridor) {
          corridor.classList.remove('canyon-shake-heavy');
          void corridor.offsetWidth;
          corridor.classList.add('canyon-shake-heavy');
        }

        slamTimer = setTimeout(() => {
          sfxSplat();
          if (typeof playVoiceLine === 'function') {
            const cCount = results.filter(x => !x.hit).length;
            if (cCount === 3) playVoiceLine('no_legs', { force: true });
            else if (cCount >= 4) playVoiceLine('krillions', { force: true });
          }
          triggerScreenSplat();
          const decal = document.getElementById('splat-decal');
          if (decal) decal.classList.remove('hidden');
          const wrap = document.getElementById('runner-wrap');
          if (wrap) wrap.style.opacity = '0.25';
          slamTimer = setTimeout(() => {
            showResultCard(
              'CRUSHED',
              pts,
              `${floorPick.name} (${r.cat.fmt(fVal)})`,
              `${r.target.name} (${r.cat.fmt(tVal)})`,
              `${ceilingPick.name} (${r.cat.fmt(cVal)})`,
              false,
              { timedOut: false }
            );
          }, 620);
        }, 280);
      }
    }

    function handleRoundTimeout() {
      if (locked) return;
      locked = true;
      stopRoundTimer();
      document.querySelectorAll('#clue-grid .clue-tile').forEach(b => { b.disabled = true; });
      document.getElementById('fire-btn').disabled = true;

      const r = rounds[rIdx];
      revealRoundValues(r);

      results.push({
        cat: r.cat.name,
        target: r.target.name,
        hit: false,
        score: 0,
        label: 'TIME OUT'
      });

      const pit = document.getElementById('trapdoor-pit');
      const banana = document.getElementById('banana-peel');
      const slipCallout = document.getElementById('slip-callout');
      const wrap = document.getElementById('runner-wrap');

      if (pit) { pit.classList.remove('hidden'); pit.classList.add('trapdoor-pit-open'); }
      if (typeof setFootstepTrailState === 'function') setFootstepTrailState('paused');
      if (banana) { banana.classList.remove('hidden'); banana.classList.add('banana-slip-kick'); }
      if (slipCallout) slipCallout.classList.remove('hidden');
      sfxBananaSlip();

      if (wrap) wrap.classList.add('runner-banana-slip');

      slamTimer = setTimeout(() => {
        if (wrap) {
          wrap.classList.remove('runner-banana-slip');
          wrap.classList.add('runner-trap-fall');
        }
        spawnFallWhooshStreaks();
        sfxTrapDrop();
      }, 360);

      slamTimer = setTimeout(() => {
        const trapDecal = document.getElementById('trap-decal');
        if (trapDecal) trapDecal.classList.remove('hidden');
        const corridor = document.getElementById('corridor');
        if (corridor) {
          corridor.classList.remove('canyon-shake');
          void corridor.offsetWidth;
          corridor.classList.add('canyon-shake');
        }
        slamTimer = setTimeout(() => {
          showResultCard(
            'TIME OUT',
            0,
            floorPick ? `${floorPick.name} (${r.cat.fmt(floorPick.value)})` : 'None',
            `${r.target.name} (${r.cat.fmt(r.target.value)})`,
            ceilingPick ? `${ceilingPick.name} (${r.cat.fmt(ceilingPick.value)})` : 'None',
            false,
            { timedOut: true }
          );
        }, 550);
      }, 1120);
    }

    function nextRound() {
      if (typeof isMapTransitioning !== 'undefined' && isMapTransitioning) return;
      if (slamTimer) { clearTimeout(slamTimer); slamTimer = null; }
      const rModal = document.getElementById('round-result-modal');
      if (rModal) rModal.classList.add('hidden');
      const pop = document.getElementById('score-popup');
      if (pop) pop.classList.add('hidden');
      const flr = document.getElementById('floor-scroll');
      if (flr) flr.classList.remove('paused', 'turbo', 'slowmo');
      if (typeof setForegroundParallaxState === 'function') setForegroundParallaxState('normal');
      if (typeof clearFootstepTrails === 'function') clearFootstepTrails();
      setCreaturesPaused(false);
      clearCreatureSplats();
      clearScreenSplat();

      const prevIdx = rIdx;
      rIdx++;
      if (rIdx >= rounds.length) {
        finishGame();
      } else if (typeof playMapTransition === 'function') {
        playMapTransition(prevIdx, rIdx, () => renderBoard());
      } else {
        renderBoard();
      }
    }

    // =========================================================================
    // HERO SPOTLIGHT SUMMARY: ROLLING SCORE & DAILY PERCENTILE BELL CURVE
    // =========================================================================
    function getOrdinal(n) {
      const s = ['th', 'st', 'nd', 'rd'];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    function computeDailyPercentile(score, numRounds, dayKey) {
      const maxPossible = Math.max(1, numRounds) * 1000;
      if (score <= 0) return { percentile: 1, topPct: 99 };

      // Deterministic daily field mean/spread so every player on the same Daily gets consistent standings
      let dayShift = 0;
      try {
        if (typeof hashDateString === 'function') {
          dayShift = ((hashDateString(String(dayKey || '')) % 100) / 100 - 0.5) * 0.06;
        }
      } catch (e) {}

      const ratio = Math.max(0, Math.min(1, score / maxPossible));
      const mean = 0.52 + dayShift;
      const sigma = 0.19;
      const z = (ratio - mean) / sigma;

      // Fast logistic approximation of the normal CDF
      const cdf = 1 / (1 + Math.exp(-1.702 * z));
      const percentile = Math.max(1, Math.min(99, Math.round(cdf * 100)));
      const topPct = Math.max(1, 100 - percentile);
      return { percentile, topPct };
    }

    function animateSummaryScore(targetScore) {
      const el = document.getElementById('sum-score');
      if (!el) return;
      if (targetScore <= 0) {
        el.textContent = '0';
        return;
      }
      const start = performance.now();
      const dur = 760;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(targetScore * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
    }

    function renderPercentileCurve(percentile, topPct, isDaily) {
      const headline = document.getElementById('sum-percentile-headline');
      const sub = document.getElementById('sum-percentile-sub');
      const clipRect = document.getElementById('sum-percentile-clip-rect');
      const marker = document.getElementById('sum-percentile-marker');
      const beam = document.getElementById('sum-percentile-beam');
      const dot = document.getElementById('sum-percentile-dot');
      const hat = document.getElementById('sum-percentile-hat');

      if (headline) {
        headline.textContent = isDaily ? `TOP ${topPct}% TODAY` : `TOP ${topPct}% RUN`;
      }
      if (sub) {
        sub.textContent = `${getOrdinal(percentile)} Percentile · ${isDaily ? 'Daily Field' : 'Practice Field'}`;
      }

      const x = Math.round(20 + (percentile / 100) * 360);
      const y = Math.round(84 - 68 * Math.exp(-Math.pow((x - 200) / 72, 2)));

      if (clipRect) clipRect.setAttribute('width', String(x));
      if (beam) beam.setAttribute('y1', String(y));
      if (dot) dot.setAttribute('cy', String(y));
      if (hat) hat.setAttribute('transform', `translate(0, ${Math.max(4, y - 8)})`);
      if (marker) {
        marker.style.transform = 'translate(20px, 0)';
        marker.setAttribute('transform', 'translate(20, 0)');
        requestAnimationFrame(() => {
          marker.style.transform = `translate(${x}px, 0)`;
          marker.setAttribute('transform', `translate(${x}, 0)`);
        });
      }
    }

    function initSummaryDrawerToggle() {
      const btn = document.getElementById('sum-details-toggle');
      const drawer = document.getElementById('sum-details-drawer');
      const chev = document.getElementById('sum-details-chevron');
      if (!btn || !drawer || btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        if (typeof sfxClick === 'function') sfxClick();
        const opening = drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden', !opening);
        btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
        if (chev) chev.style.transform = opening ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    }

    function finishGame() {
      stopRoundTimer();
      if (typeof clearFootstepTrails === 'function') clearFootstepTrails();
      if (creatureAnimId) { cancelAnimationFrame(creatureAnimId); creatureAnimId = null; }
      showScreen('summary-screen');

      const hits = results.filter(r => r.hit).length;
      const crushes = results.filter(r => !r.hit).length;
      const acc = results.length ? Math.round((hits / results.length) * 100) : 0;
      const xpGain = Math.max(120, Math.round(totalScore * 0.25) + hits * 80);

      store.played = (store.played || 0) + 1;
      store.xp = (store.xp || 0) + xpGain;

      if (mode === 'daily') {
        const todayKey = formatDateKey(getTodayDate());
        if (activeDayKey === todayKey) {
          if (store.lastDate !== todayKey) {
            store.streak = (store.streak || 0) + 1;
            store.lastDate = todayKey;
          }
        }
        if (totalScore > (store.best || 0)) store.best = totalScore;
        store.dailies[activeDayKey] = { score: totalScore, hits, results };
      }
      saveStore(store);

      const sumLabel = document.getElementById('sum-label');
      if (sumLabel) sumLabel.textContent = mode === 'daily' ? `Daily #${activeIssueNum} · ${activeDayKey}` : 'Practice Run';
      animateSummaryScore(totalScore);

      const xpEl = document.getElementById('sum-xp-gain');
      if (xpEl) xpEl.textContent = `+${xpGain} XP`;
      const accEl = document.getElementById('sum-accuracy');
      if (accEl) accEl.textContent = `${acc}%`;
      const crushEl = document.getElementById('sum-crushes');
      if (crushEl) crushEl.textContent = String(crushes);
      const streakEl = document.getElementById('sum-streak-val');
      if (streakEl) streakEl.textContent = String(store.streak || 0);
      const gridEl = document.getElementById('sum-grid');
      if (gridEl) {
        gridEl.textContent = results.map(r => r.hit ? (r.score >= 750 ? '🟨' : '🟩') : (r.label === 'TIME OUT' ? '⏳' : '🟥')).join('');
      }

      const list = document.getElementById('sum-list');
      if (list) {
        list.innerHTML = results.map((r, i) => `
          <div class="rounded-xl bg-white/5 border ${r.hit ? 'border-mossLight/35' : 'border-rose-500/35'} p-3 flex items-center justify-between gap-2 text-xs">
            <div class="min-w-0">
              <div class="font-display font-bold text-cream truncate">${i + 1}. ${r.target}</div>
              <div class="text-[10px] text-cream/55 truncate">${r.cat}</div>
            </div>
            <div class="text-right flex-shrink-0">
              <div class="font-display font-black ${r.hit ? 'text-mossLight' : 'text-rose-400'}">${r.label}</div>
              <div class="text-[10px] text-gold font-bold">+${r.score}</div>
            </div>
          </div>
        `).join('');
      }

      // Reset collapsible details drawer to closed on fresh report
      const drawer = document.getElementById('sum-details-drawer');
      const toggleBtn = document.getElementById('sum-details-toggle');
      const chev = document.getElementById('sum-details-chevron');
      if (drawer) drawer.classList.add('hidden');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      if (chev) chev.style.transform = 'rotate(0deg)';
      initSummaryDrawerToggle();

      // Render Daily Percentile Bell Curve & Jagger Hero Stage
      const pctInfo = computeDailyPercentile(totalScore, results.length || 5, activeDayKey);
      renderPercentileCurve(pctInfo.percentile, pctInfo.topPct, mode === 'daily');

      renderJaggerSummaryStage(results, totalScore);
      lastShareCardText = `${buildShareCardText(results, totalScore)}\nTop ${pctInfo.topPct}% (${getOrdinal(pctInfo.percentile)} Percentile)`;

      submittedToLb = false;
      const subBtn = document.getElementById('lb-submit-btn');
      const savedMsg = document.getElementById('lb-saved-msg');
      if (subBtn) subBtn.disabled = false;
      if (savedMsg) savedMsg.classList.add('hidden');
    }

    function startGame(selectedMode) {
      initAudio();
      startBgMusic();
      if (typeof resetVoiceCounts === 'function') resetVoiceCounts();
      mode = selectedMode;
      rIdx = 0;
      totalScore = 0;
      results = [];
      lanterns = 1;
      if (slamTimer) { clearTimeout(slamTimer); slamTimer = null; }
      if (typeof cancelMapTransition === 'function') cancelMapTransition();
      clearScreenSplat();

      if (mode === 'daily') {
        const d = getDateOffset(selectedDaysAgo);
        activeDayKey = formatDateKey(d);
        activeIssueNum = getIssueNumForDate(d);
      }
      rounds = buildRounds(mode, activeDayKey);
      if (typeof planRunWorlds === 'function') planRunWorlds(rounds.length);
      document.getElementById('play-day-tag').textContent = mode === 'daily' ? `DAILY #${activeIssueNum}` : 'PRACTICE';
      document.getElementById('mode-dot').className = mode === 'daily'
        ? 'w-2.5 h-2.5 rounded-full bg-mossLight shadow-[0_0_8px_#58B382]'
        : 'w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_8px_#D4A24C]';

      showScreen('play-screen');
      renderBoard();
    }
