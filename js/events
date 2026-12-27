    // =========================================================================
    // 8. EVENT WIRING & KEYBOARD CONTROLS
    // =========================================================================
    document.getElementById('home-daily-btn').addEventListener('click', () => startGame('daily'));
    document.getElementById('home-practice-btn').addEventListener('click', () => startGame('practice'));
    document.getElementById('home-leaderboard-btn').addEventListener('click', openLeaderboard);
    document.getElementById('home-story-btn').addEventListener('click', openStoryModal);
    document.getElementById('home-stats-btn').addEventListener('click', openStatsModal);

    document.getElementById('story-close-x').addEventListener('click', closeStoryModal);
    document.getElementById('story-close-btn').addEventListener('click', closeStoryModal);
    document.getElementById('story-book-cover').addEventListener('click', openStoryBookCover);
    document.getElementById('story-book-cover').addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStoryBookCover(); }
    });
    document.getElementById('sb-close-cover-btn').addEventListener('click', showStoryBookCover);
    document.getElementById('sb-prev-btn').addEventListener('click', () => {
      if (storyBookPageIdx > 0) { sfxClick(); renderStoryBookPage(storyBookPageIdx - 1); }
    });
    document.getElementById('sb-next-btn').addEventListener('click', () => {
      if (storyBookPageIdx < STORY_BOOK_PAGES.length - 1) { sfxClick(); renderStoryBookPage(storyBookPageIdx + 1); }
    });
    document.getElementById('story-start-btn').addEventListener('click', () => {
      closeStoryModal();
      startGame('daily');
    });
    document.getElementById('story-modal').addEventListener('click', e => {
      if (e.target.id === 'story-modal') closeStoryModal();
    });

    ['lb-close-x', 'lb-close-btn'].forEach(id => document.getElementById(id).addEventListener('click', () => {
      document.getElementById('leaderboard-modal').classList.add('hidden');
    }));
    ['stats-close-x', 'stats-close-btn'].forEach(id => document.getElementById(id).addEventListener('click', () => {
      document.getElementById('stats-modal').classList.add('hidden');
    }));

    document.getElementById('play-home-btn').addEventListener('click', () => {
      stopRoundTimer();
      if (slamTimer) { clearTimeout(slamTimer); slamTimer = null; }
      if (typeof cancelMapTransition === 'function') cancelMapTransition();
      if (typeof clearFootstepTrails === 'function') clearFootstepTrails();
      clearScreenSplat();
      renderHomeStats();
      showScreen('home-screen');
    });
    document.getElementById('play-lb-btn').addEventListener('click', openLeaderboard);
    document.getElementById('intensity-btn').addEventListener('click', toggleIntensity);
    document.getElementById('music-btn').addEventListener('click', toggleMusic);
    document.getElementById('mute-btn').addEventListener('click', toggleMute);
    document.getElementById('lantern-btn').addEventListener('click', useLantern);
    document.getElementById('reset-picks-btn').addEventListener('click', resetPicks);
    document.getElementById('fire-btn').addEventListener('click', lockInGuess);
    document.getElementById('next-btn').addEventListener('click', nextRound);
    document.getElementById('round-modal-next-btn').addEventListener('click', nextRound);
    document.getElementById('round-modal-peek-btn').addEventListener('click', () => {
      document.getElementById('round-result-modal').classList.add('hidden');
    });

    document.getElementById('lb-submit-btn').addEventListener('click', () => {
      if (submittedToLb) return;
      const inp = document.getElementById('lb-name-input');
      const name = (inp && inp.value.trim()) || 'Rescuer';
      store.leaderboard = [...(store.leaderboard || []), {
        name,
        score: totalScore,
        mode: mode === 'daily' ? `Daily #${activeIssueNum}` : 'Practice',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      }].sort((a, b) => b.score - a.score).slice(0, 30);
      saveStore(store);
      submittedToLb = true;
      document.getElementById('lb-submit-btn').disabled = true;
      document.getElementById('lb-saved-msg').classList.remove('hidden');
      showToast('Saved to Leaderboard!');
    });

    document.getElementById('copy-btn').addEventListener('click', copyShareCard);
    document.getElementById('sum-lb-btn').addEventListener('click', openLeaderboard);
    document.getElementById('sum-practice-btn').addEventListener('click', () => startGame('practice'));
    document.getElementById('sum-home-btn').addEventListener('click', () => {
      clearScreenSplat();
      renderHomeStats();
      showScreen('home-screen');
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeStoryModal();
        document.getElementById('leaderboard-modal').classList.add('hidden');
        document.getElementById('stats-modal').classList.add('hidden');
        document.getElementById('round-result-modal').classList.add('hidden');
        return;
      }
      const storyOpen = !document.getElementById('story-modal').classList.contains('hidden') && storyBookIsOpen;
      if (storyOpen) {
        if (e.key === 'ArrowRight' && storyBookPageIdx < STORY_BOOK_PAGES.length - 1) { sfxClick(); renderStoryBookPage(storyBookPageIdx + 1); }
        else if (e.key === 'ArrowLeft' && storyBookPageIdx > 0) { sfxClick(); renderStoryBookPage(storyBookPageIdx - 1); }
        return;
      }
      if (document.getElementById('play-screen').classList.contains('hidden')) return;
      if (typeof isMapTransitioning !== 'undefined' && isMapTransitioning) return;
      if (!locked && ['1','2','3','4','5','6','7','8','9','0'].includes(e.key)) {
        const idx = e.key === '0' ? 9 : Number(e.key) - 1;
        const tiles = document.querySelectorAll('#clue-grid .clue-tile');
        if (tiles[idx]) tiles[idx].click();
      } else if (e.key === 'Enter') {
        if (!locked && floorPick && ceilingPick) lockInGuess();
        else if (locked && !document.getElementById('result-card').classList.contains('hidden')) nextRound();
      } else if (e.key === 'r' || e.key === 'R') {
        resetPicks();
      } else if (e.key === 'h' || e.key === 'H') {
        useLantern();
      }
    });

    window.addEventListener('resize', () => {
      const layer = document.getElementById('creatures-layer');
      if (!layer || !creatureEntities.length) return;
      const w = layer.clientWidth || 960;
      creatureEntities.forEach(e => {
        if (!e.isGround && e.x > w - 120) e.x = Math.max(24, w - 140);
      });
      if (typeof reanchorGroundCreatures === 'function') {
        reanchorGroundCreatures();
      }
    });

    renderHomeStats();
    updateCountdown();
    setInterval(updateCountdown, 1000);

    setTimeout(() => {
      const splash = document.getElementById('splash-screen');
      if (splash) {
        splash.style.opacity = '0';
        setTimeout(() => splash.classList.add('hidden'), 320);
      }
      showScreen('home-screen');
    }, 650);
