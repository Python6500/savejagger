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

const DAILY_2026_12_20_CATEGORIES = [
      {
        name: 'International Schools by Student Count',
        unit: 'STUDENTS',
        fmt: v => `${Math.round(v).toLocaleString()}`,
        items: [
          { name: 'National University, Bangladesh', value: 3425832 },
          { name: 'Indira Gandhi National Open Univ.', value: 3000000 },
          { name: 'California Community Colleges', value: 2241347 },
          { name: 'Anadolu University', value: 1974343 },
          { name: 'Islamic Azad University', value: 1300000 },
          { name: 'Allama Iqbal Open Univ.', value: 1027000 },
          { name: 'Laureate Education', value: 875000 },
          { name: 'UNAM Mexico', value: 373000 },
          { name: 'GEMS Education', value: 130000 },
          { name: 'University of Toronto', value: 97000 },
          { name: 'Cognita Schools', value: 95000 },
          { name: 'Nord Anglia Network', value: 80000 },
          { name: 'ITESM Monterrey', value: 72000 },
          { name: 'Inspire Education Group', value: 52000 },
          { name: 'National Univ. of Singapore', value: 42000 },
          { name: 'University of Oxford', value: 26000 },
          { name: 'ETH Zurich', value: 25000 },
          { name: 'Harvard University', value: 24500 },
          { name: 'Stanford University', value: 17500 },
          { name: 'MIT', value: 11900 }
        ]
      },
      {
        name: 'Pokémon by Popularity',
        unit: 'VOTES',
        fmt: v => `${Math.round(v).toLocaleString()} votes`,
        items: [
          { name: 'Greninja', value: 140559 },
          { name: 'Lucario', value: 102259 },
          { name: 'Mimikyu', value: 99077 },
          { name: 'Charizard', value: 93968 },
          { name: 'Umbreon', value: 67062 },
          { name: 'Sylveon', value: 66029 },
          { name: 'Garchomp', value: 61877 },
          { name: 'Rayquaza', value: 59200 },
          { name: 'Gardevoir', value: 57910 },
          { name: 'Gengar', value: 56400 },
          { name: 'Pikachu', value: 54120 },
          { name: 'Eevee', value: 51800 },
          { name: 'Dragapult', value: 48200 },
          { name: 'Bulbasaur', value: 45100 },
          { name: 'Arcanine', value: 42600 },
          { name: 'Blaziken', value: 40900 },
          { name: 'Mewtwo', value: 39400 },
          { name: 'Lapras', value: 36500 },
          { name: 'Snorlax', value: 34800 },
          { name: 'Psyduck', value: 31200 }
        ]
      },
      {
        name: 'Mountains by Peak Elevation',
        unit: 'ELEVATION (M)',
        fmt: v => `${Math.round(v).toLocaleString()} m`,
        items: [
          { name: 'Mount Everest', value: 8849 },
          { name: 'K2', value: 8611 },
          { name: 'Kangchenjunga', value: 8586 },
          { name: 'Lhotse', value: 8516 },
          { name: 'Makalu', value: 8485 },
          { name: 'Cho Oyu', value: 8188 },
          { name: 'Dhaulagiri I', value: 8167 },
          { name: 'Manaslu', value: 8163 },
          { name: 'Nanga Parbat', value: 8125 },
          { name: 'Annapurna I', value: 8091 },
          { name: 'Aconcagua', value: 6961 },
          { name: 'Denali', value: 6190 },
          { name: 'Kilimanjaro', value: 5895 },
          { name: 'Mount Elbrus', value: 5642 },
          { name: 'Mount Vinson', value: 4892 },
          { name: 'Mont Blanc', value: 4808 },
          { name: 'Matterhorn', value: 4478 },
          { name: 'Mount Rainier', value: 4392 },
          { name: 'Mount Fuji', value: 3776 },
          { name: 'Mount Olympus', value: 2917 }
        ]
      },
      {
        name: 'College Degrees by Average Annual Income',
        unit: 'MEDIAN EARNINGS (USD)',
        fmt: v => `$${Math.round(v).toLocaleString()}`,
        items: [
          { name: 'Pharmacy & Pharm. Sci.', value: 120923 },
          { name: 'Computer Engineering', value: 105853 },
          { name: 'Computer Science', value: 100055 },
          { name: 'Electrical Engineering', value: 99172 },
          { name: 'Chemical Engineering', value: 97298 },
          { name: 'Aerospace Engineering', value: 96728 },
          { name: 'Industrial Engineering', value: 95835 },
          { name: 'Software Engineering', value: 94200 },
          { name: 'Data Science', value: 91500 },
          { name: 'Mechanical Engineering', value: 89400 },
          { name: 'Actuarial Science', value: 86200 },
          { name: 'Biomedical Eng.', value: 81200 },
          { name: 'Nursing (BSN)', value: 79800 },
          { name: 'Civil Engineering', value: 78900 },
          { name: 'Finance', value: 78500 },
          { name: 'Economics', value: 76200 },
          { name: 'Mathematics', value: 74600 },
          { name: 'Supply Chain Mgmt.', value: 72800 },
          { name: 'Accounting', value: 71400 },
          { name: 'Marketing', value: 63500 }
        ]
      },
      {
        name: 'Best US Undergraduate Business Colleges',
        unit: 'P&Q INDEX',
        fmt: v => `${Number(v).toFixed(2)}`,
        items: [
          { name: 'Wharton / UPenn', value: 100.00 },
          { name: 'UVA McIntire', value: 95.93 },
          { name: 'Cornell Dyson', value: 95.38 },
          { name: 'Michigan Ross', value: 95.16 },
          { name: 'USC Marshall', value: 94.98 },
          { name: 'NYU Stern', value: 94.92 },
          { name: 'Georgetown McDonough', value: 93.44 },
          { name: 'UC Berkeley Haas', value: 93.10 },
          { name: 'Notre Dame Mendoza', value: 92.40 },
          { name: 'UNC Kenan-Flagler', value: 91.65 },
          { name: 'Indiana Kelley', value: 90.80 },
          { name: 'UT Austin McCombs', value: 90.45 },
          { name: 'CMU Tepper', value: 89.90 },
          { name: 'Emory Goizueta', value: 89.55 },
          { name: 'Washington Foster', value: 88.70 },
          { name: 'Babson College', value: 88.20 },
          { name: 'Villanova School of Bus.', value: 87.40 },
          { name: 'Boston College Carroll', value: 86.90 },
          { name: 'Ohio State Fisher', value: 85.80 },
          { name: 'Penn State Smeal', value: 85.10 }
        ]
      },
      {
        name: 'NBA Players by PPG',
        unit: 'PPG',
        fmt: v => `${Number(v).toFixed(1)} PPG`,
        items: [
          { name: 'Luka Dončić', value: 33.5 },
          { name: 'Shai Gilgeous-Alexander', value: 31.1 },
          { name: 'Giannis Antetokounmpo', value: 29.6 },
          { name: 'Anthony Edwards', value: 28.8 },
          { name: 'Jaylen Brown', value: 28.7 },
          { name: 'Tyrese Maxey', value: 28.3 },
          { name: 'Kawhi Leonard', value: 27.9 },
          { name: 'Donovan Mitchell', value: 27.9 },
          { name: 'Nikola Jokić', value: 27.4 },
          { name: 'Jayson Tatum', value: 26.8 },
          { name: 'Kevin Durant', value: 26.2 },
          { name: 'Jalen Brunson', value: 25.9 },
          { name: 'Victor Wembanyama', value: 25.4 },
          { name: 'De’Aaron Fox', value: 24.8 },
          { name: 'Cade Cunningham', value: 24.5 },
          { name: 'Trae Young', value: 23.9 },
          { name: 'Paolo Banchero', value: 23.4 },
          { name: 'LaMelo Ball', value: 23.1 },
          { name: 'Stephen Curry', value: 22.8 },
          { name: 'Damian Lillard', value: 22.2 }
        ]
      },
      {
        name: 'Manchester United Players by Average Match Rating',
        unit: 'MATCH RATING',
        fmt: v => `${Number(v).toFixed(2)}`,
        items: [
          { name: 'Bruno Fernandes', value: 7.70 },
          { name: 'Kobbie Mainoo', value: 7.27 },
          { name: 'Youri Tielemans', value: 7.23 },
          { name: 'Bryan Mbeumo', value: 7.07 },
          { name: 'Matheus Cunha', value: 7.04 },
          { name: 'Luke Shaw', value: 6.99 },
          { name: 'Amad Diallo', value: 6.97 },
          { name: 'Lisandro Martínez', value: 6.94 },
          { name: 'Diogo Dalot', value: 6.89 },
          { name: 'Matthijs de Ligt', value: 6.86 },
          { name: 'Mason Mount', value: 6.82 },
          { name: 'Manuel Ugarte', value: 6.79 },
          { name: 'Rasmus Højlund', value: 6.75 },
          { name: 'Noussair Mazraoui', value: 6.72 },
          { name: 'Harry Maguire', value: 6.68 },
          { name: 'Joshua Zirkzee', value: 6.64 },
          { name: 'Leny Yoro', value: 6.61 },
          { name: 'André Onana', value: 6.58 },
          { name: 'Patrick Dorgu', value: 6.54 },
          { name: 'Altay Bayındır', value: 6.45 }
        ]
      }
    ];

    const CATEGORIES = DAILY_2026_12_20_CATEGORIES;

    function buildRounds(m, dayKey) {
      const rng = m === 'daily'
        ? mulberry32(hashDateString(dayKey || formatDateKey(getTodayDate())))
        : Math.random;
      const cats = m === 'daily' && dayKey === DAILY_2026_12_20_KEY
        ? [...DAILY_2026_12_20_CATEGORIES]
        : (() => {
            const copy = [...CATEGORIES];
            for (let i = copy.length - 1; i > 0; i--) {
              const j = Math.floor(rng() * (i + 1));
              [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
          })();
      return cats.map(cat => {
        const sorted = [...cat.items].sort((a, b) => a.value - b.value);
        const tIdx = 2 + Math.floor(rng() * (sorted.length - 4));
        const target = sorted[tIdx];
        const options = cat.items.filter(x => x.name !== target.name).sort((a, b) => a.name.localeCompare(b.name));
        return { cat, sorted, target, tIdx, options, min: sorted[0].value, max: sorted[sorted.length - 1].value };
      });
    }

