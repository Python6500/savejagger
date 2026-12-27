// ... existing code ...
    /**
     * Computes rank-based precision from the AVERAGE distance of both Floor and Ceiling
     * to the Target (so one super-safe side cancels out a close side).
     * Returns { avgDist, normTightness, basePts, tightPts, speedPts, totalPts, tier }.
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
        avgDist = (dFloor + dCeil) / 2; // True average distance of both sides from target
        const minGap = 2;               // Optimal bracket: 1 rank below + 1 rank above
        const maxGap = Math.max(3, n - 1);
        const gap = Math.max(minGap, cIdx - fIdx);
        normTightness = Math.max(0, Math.min(1, 1 - (gap - minGap) / (maxGap - minGap)));
      } else {
        // Fallback if indices are unavailable: average numeric distance of both sides
        const span = Math.max(1e-9, r.max - r.min);
        const avgNumDist = ((r.target.value - floorObj.value) + (ceilObj.value - r.target.value)) / 2;
        normTightness = Math.max(0, Math.min(1, 1 - (avgNumDist * 2) / span));
        avgDist = 1 + (1 - normTightness) * 8.5;
      }

      // Convex 1–1,000 Risk-Reward Equation:
      // Base (100) + Precision (750 * normTightness^2.2) + Speed (up to 150)
      const basePts = 100;
      const tightPts = Math.round(750 * Math.pow(normTightness, 2.2));
      const speedPts = Math.round(Math.max(0, Math.min(1, timeLeftSec / ROUND_DURATION)) * 150);
      const totalPts = Math.max(1, Math.min(1000, basePts + tightPts + speedPts));

      const isRazorClose = avgDist <= 2.0;                 // Avg <= 2 ranks away (e.g. 1&1, 1&2, 2&2, 1&3)
      const isTightEscape = !isRazorClose && avgDist <= 3.5; // Avg <= 3.5 ranks away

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
// ... existing code ...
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
// ... existing code ...
    function computeDailyPercentile(score, numRounds, dayKey) {
      const maxPossible = Math.max(1, numRounds) * 1000;
      const ratio = Math.max(0, Math.min(1, score / maxPossible));
      if (score <= 0) return { percentile: 1, topPct: 99 };
// ... existing code ...
      document.getElementById('sum-grid').textContent = results.map(r => r.hit ? (r.score >= 750 ? '🟨' : '🟩') : (r.label === 'TIME OUT' ? '⏳' : '🟥')).join('');
// ... existing code ...
