    // =========================================================================
    // 1. PERSISTENCE, DATE SEEDING & RANKS
    // =========================================================================
    const STORE_KEY = 'jagger_daily_v1';
    const DEFAULT_LEADERBOARD = [
      { name: 'Elena', score: 5640, mode: 'Daily #353', date: 'Dec 19, 2026' },
      { name: 'Marcus', score: 5120, mode: 'Daily #352', date: 'Dec 18, 2026' },
      { name: 'Sora', score: 4480, mode: 'Daily #351', date: 'Dec 17, 2026' },
      { name: 'Devon', score: 3890, mode: 'Practice', date: 'Dec 16, 2026' }
    ];

    function loadStore() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            played: Number(parsed.played) || 0,
            streak: Number(parsed.streak) || 0,
            best: Number(parsed.best) || 0,
            xp: Number(parsed.xp) || 0,
            lastDate: parsed.lastDate || null,
            dailies: parsed.dailies && typeof parsed.dailies === 'object' ? parsed.dailies : {},
            leaderboard: Array.isArray(parsed.leaderboard) && parsed.leaderboard.length ? parsed.leaderboard : [...DEFAULT_LEADERBOARD]
          };
        }
      } catch (e) {}
      return { played: 0, streak: 0, best: 0, xp: 0, lastDate: null, dailies: {}, leaderboard: [...DEFAULT_LEADERBOARD] };
    }

    function saveStore(s) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
    }

    const RANKS = [
      { min: 0, title: 'Novice Rescuer' },
      { min: 1000, title: 'Corridor Scout' },
      { min: 3000, title: 'Monolith Watcher' },
      { min: 6500, title: 'Squeeze Warden' },
      { min: 12000, title: 'Vault Savior' },
      { min: 20000, title: 'Legend of Jagger' }
    ];

    function getRank(xp) {
      let idx = 0;
      for (let i = 0; i < RANKS.length; i++) {
        if (xp >= RANKS[i].min) idx = i;
      }
      const cur = RANKS[idx];
      const next = RANKS[idx + 1] || { min: cur.min + 10000, title: cur.title };
      return { title: cur.title, curMin: cur.min, nextMin: next.min };
    }

    function getTodayDate() {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }

    function getDateOffset(daysAgo) {
      const t = getTodayDate();
      return new Date(t.getFullYear(), t.getMonth(), t.getDate() - daysAgo);
    }

    function formatDateKey(d) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function getIssueNumForDate(d) {
      const epoch = new Date(2026, 0, 1);
      return Math.max(1, Math.round((d - epoch) / 86400000) + 5);
    }

    function hashDateString(str) {
      let h = 2166136261 >>> 0;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    }

    function mulberry32(a) {
      return function() {
        let t = a += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }

    let selectedDaysAgo = 0;
    let activeDayKey = formatDateKey(getTodayDate());
    let activeIssueNum = getIssueNumForDate(getTodayDate());

