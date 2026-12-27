// =========================================================================
    // 2. DAILY 3-DAY ROTATING PACKS & PRACTICE CATEGORIES
    // =========================================================================
    const DAILY_2026_12_20_KEY = '2026-12-20';

    // -------------------------------------------------------------------------
    // PACK A: "World, Food & Arcade" (Day Cycle 0)
    // -------------------------------------------------------------------------
    const DAILY_PACK_A = [
      {
        name: 'Fast-Food Burgers & Sandwiches by Calories',
        unit: 'CALORIES',
        fmt: v => `${Math.round(v).toLocaleString()} kcal`,
        items: [
          { name: 'Wendy’s Triple Baconator', value: 1360 },
          { name: 'Five Guys Bacon Cheeseburger', value: 1060 },
          { name: 'Burger King Double Whopper', value: 920 },
          { name: 'Carl’s Jr. Guacamole Bacon', value: 890 },
          { name: 'Shake Shack Double ShackBurger', value: 780 },
          { name: 'McDonald’s Double Quarter Pounder', value: 740 },
          { name: 'Popeyes Spicy Chicken Sandwich', value: 700 },
          { name: 'In-N-Out Double-Double', value: 670 },
          { name: 'Burger King Whopper', value: 660 },
          { name: 'Whataburger Original', value: 590 },
          { name: 'McDonald’s Big Mac', value: 580 },
          { name: 'Wendy’s Dave’s Single', value: 570 },
          { name: 'Culver’s Single ButterBurger', value: 540 },
          { name: 'McDonald’s Quarter Pounder', value: 520 },
          { name: 'Chick-fil-A Spicy Deluxe', value: 510 },
          { name: 'In-N-Out Cheeseburger', value: 480 },
          { name: 'Chick-fil-A Original Chicken', value: 440 },
          { name: 'McDonald’s Filet-O-Fish', value: 390 },
          { name: 'McDonald’s Cheeseburger', value: 300 },
          { name: 'White Castle Original Slider', value: 140 }
        ]
      },
      {
        name: 'Land Animals by Top Sprint Speed',
        unit: 'KM/H',
        fmt: v => `${Math.round(v)} km/h`,
        items: [
          { name: 'Cheetah', value: 120 },
          { name: 'Pronghorn Antelope', value: 89 },
          { name: 'Springbok', value: 88 },
          { name: 'Blue Wildebeest', value: 80 },
          { name: 'African Lion', value: 79 },
          { name: 'Thomson’s Gazelle', value: 76 },
          { name: 'Quarter Horse', value: 73 },
          { name: 'Greyhound', value: 72 },
          { name: 'Ostrich', value: 70 },
          { name: 'Red Kangaroo', value: 68 },
          { name: 'Siberian Tiger', value: 65 },
          { name: 'Gray Wolf', value: 60 },
          { name: 'Grizzly Bear', value: 56 },
          { name: 'Giraffe', value: 52 },
          { name: 'Polar Bear', value: 40 },
          { name: 'African Elephant', value: 39 },
          { name: 'Hippopotamus', value: 30 },
          { name: 'Komodo Dragon', value: 20 },
          { name: 'Giant Panda', value: 16 },
          { name: 'Three-Toed Sloth', value: 1 }
        ]
      },
      {
        name: 'Video Games by All-Time Copies Sold',
        unit: 'MILLION COPIES',
        fmt: v => `${Number(v).toFixed(1)}M`,
        items: [
          { name: 'Minecraft', value: 300.0 },
          { name: 'Grand Theft Auto V', value: 210.0 },
          { name: 'Wii Sports', value: 82.9 },
          { name: 'PUBG: Battlegrounds', value: 75.0 },
          { name: 'Red Dead Redemption 2', value: 70.0 },
          { name: 'Mario Kart 8 Deluxe', value: 67.4 },
          { name: 'Terraria', value: 60.7 },
          { name: 'The Elder Scrolls V: Skyrim', value: 60.0 },
          { name: 'Super Mario Bros.', value: 58.0 },
          { name: 'The Witcher 3: Wild Hunt', value: 50.0 },
          { name: 'Pokémon Red / Blue', value: 47.5 },
          { name: 'Animal Crossing: New Horizons', value: 47.4 },
          { name: 'Stardew Valley', value: 41.0 },
          { name: 'Super Smash Bros. Ultimate', value: 35.9 },
          { name: 'Zelda: Breath of the Wild', value: 32.6 },
          { name: 'Cyberpunk 2077', value: 30.0 },
          { name: 'Elden Ring', value: 28.6 },
          { name: 'God of War (2018)', value: 23.0 },
          { name: 'Baldur’s Gate 3', value: 15.0 },
          { name: 'Hollow Knight', value: 7.5 }
        ]
      },
      {
        name: 'Countries by Coffee Consumption per Capita',
        unit: 'KG / YEAR',
        fmt: v => `${Number(v).toFixed(1)} kg`,
        items: [
          { name: 'Finland', value: 12.0 },
          { name: 'Norway', value: 9.9 },
          { name: 'Iceland', value: 9.0 },
          { name: 'Denmark', value: 8.7 },
          { name: 'Netherlands', value: 8.4 },
          { name: 'Sweden', value: 8.2 },
          { name: 'Switzerland', value: 7.9 },
          { name: 'Belgium', value: 6.8 },
          { name: 'Luxembourg', value: 6.5 },
          { name: 'Canada', value: 6.2 },
          { name: 'Austria', value: 6.1 },
          { name: 'Italy', value: 5.9 },
          { name: 'Brazil', value: 5.8 },
          { name: 'Germany', value: 5.5 },
          { name: 'France', value: 5.4 },
          { name: 'Spain', value: 4.5 },
          { name: 'United States', value: 4.2 },
          { name: 'Japan', value: 3.6 },
          { name: 'United Kingdom', value: 2.8 },
          { name: 'Mexico', value: 1.4 }
        ]
      },
      {
        name: 'Highest-Grossing Movies of All Time',
        unit: 'BOX OFFICE ($B)',
        fmt: v => `$${Number(v).toFixed(2)}B`,
        items: [
          { name: 'Avatar', value: 2.92 },
          { name: 'Avengers: Endgame', value: 2.80 },
          { name: 'Avatar: The Way of Water', value: 2.32 },
          { name: 'Titanic', value: 2.26 },
          { name: 'Star Wars: The Force Awakens', value: 2.07 },
          { name: 'Avengers: Infinity War', value: 2.05 },
          { name: 'Spider-Man: No Way Home', value: 1.92 },
          { name: 'Inside Out 2', value: 1.70 },
          { name: 'Jurassic World', value: 1.67 },
          { name: 'The Lion King (2019)', value: 1.66 },
          { name: 'The Avengers (2012)', value: 1.52 },
          { name: 'Furious 7', value: 1.51 },
          { name: 'Top Gun: Maverick', value: 1.50 },
          { name: 'Frozen II', value: 1.45 },
          { name: 'Barbie', value: 1.44 },
          { name: 'The Super Mario Bros. Movie', value: 1.36 },
          { name: 'Black Panther', value: 1.35 },
          { name: 'Deadpool & Wolverine', value: 1.34 },
          { name: 'Harry Potter: Deathly Hallows Pt. 2', value: 1.33 },
          { name: 'Oppenheimer', value: 0.98 }
        ]
      }
    ];

    // -------------------------------------------------------------------------
    // PACK B: "Weird Science, Heat & Pop Culture" (Day Cycle 1)
    // -------------------------------------------------------------------------
    const DAILY_PACK_B = [
      {
        name: 'Chili Peppers by Scoville Heat Units',
        unit: 'SHU',
        fmt: v => `${Math.round(v).toLocaleString()} SHU`,
        items: [
          { name: 'Pepper X', value: 2693000 },
          { name: 'Dragon’s Breath', value: 2480000 },
          { name: 'Carolina Reaper', value: 2200000 },
          { name: 'Trinidad Moruga Scorpion', value: 1700000 },
          { name: 'Naga Viper', value: 1350000 },
          { name: 'Ghost Pepper (Bhut Jolokia)', value: 1000000 },
          { name: 'Red Savina Habanero', value: 500000 },
          { name: 'Chocolate Habanero', value: 450000 },
          { name: 'Scotch Bonnet', value: 250000 },
          { name: 'Orange Habanero', value: 200000 },
          { name: 'Thai Bird’s Eye', value: 85000 },
          { name: 'Tabasco Pepper', value: 45000 },
          { name: 'Cayenne Pepper', value: 40000 },
          { name: 'Serrano Pepper', value: 16000 },
          { name: 'Chipotle (Smoked Jalapeño)', value: 8000 },
          { name: 'Jalapeño', value: 5000 },
          { name: 'Anaheim Pepper', value: 2500 },
          { name: 'Poblano Pepper', value: 1500 },
          { name: 'Pepperoncini', value: 300 },
          { name: 'Bell Pepper', value: 0 }
        ]
      },
      {
        name: 'Iconic World Landmarks by Height',
        unit: 'HEIGHT (M)',
        fmt: v => `${Number(v).toLocaleString()} m`,
        items: [
          { name: 'Burj Khalifa', value: 828 },
          { name: 'Tokyo Skytree', value: 634 },
          { name: 'CN Tower', value: 553 },
          { name: 'One World Trade Center', value: 541 },
          { name: 'Taipei 101', value: 508 },
          { name: 'Empire State Building', value: 443 },
          { name: 'Eiffel Tower', value: 330 },
          { name: 'Chrysler Building', value: 319 },
          { name: 'The Shard (London)', value: 310 },
          { name: 'Space Needle', value: 184 },
          { name: 'Washington Monument', value: 169 },
          { name: 'Great Pyramid of Giza', value: 139 },
          { name: 'London Eye', value: 135 },
          { name: 'Big Ben (Elizabeth Tower)', value: 96 },
          { name: 'Statue of Liberty', value: 93 },
          { name: 'Leaning Tower of Pisa', value: 57 },
          { name: 'Arc de Triomphe', value: 50 },
          { name: 'Roman Colosseum', value: 48 },
          { name: 'Christ the Redeemer', value: 38 },
          { name: 'Stonehenge', value: 4 }
        ]
      },
      {
        name: 'Everyday Objects by Typical Weight',
        unit: 'GRAMS',
        fmt: v => v >= 1000 ? `${(v / 1000).toFixed(1)} kg` : `${Math.round(v)} g`,
        items: [
          { name: 'Microwave Oven', value: 15000 },
          { name: 'Standard Car Tire', value: 10000 },
          { name: 'Max-Weight Bowling Ball', value: 7260 },
          { name: 'Electric Guitar', value: 3600 },
          { name: 'Standard Red Brick', value: 2300 },
          { name: '15-inch Laptop', value: 1600 },
          { name: 'NBA Basketball', value: 625 },
          { name: 'Soccer Ball', value: 430 },
          { name: 'Full 12oz Soda Can', value: 385 },
          { name: 'Smartphone (iPhone)', value: 175 },
          { name: 'MLB Baseball', value: 145 },
          { name: 'Hockey Puck', value: 170 },
          { name: 'Deck of Playing Cards', value: 94 },
          { name: 'Tennis Ball', value: 58 },
          { name: 'Golf Ball', value: 46 },
          { name: 'AA Battery', value: 23 },
          { name: 'US Quarter Coin', value: 6 },
          { name: 'Ping-Pong Ball', value: 3 },
          { name: 'Metal Paperclip', value: 1 },
          { name: 'US Dollar Bill', value: 1 }
        ]
      },
      {
        name: 'Musical Artists by Spotify Monthly Listeners',
        unit: 'MILLIONS',
        fmt: v => `${Number(v).toFixed(1)}M`,
        items: [
          { name: 'Bruno Mars', value: 135.0 },
          { name: 'The Weeknd', value: 121.0 },
          { name: 'Lady Gaga', value: 112.0 },
          { name: 'Billie Eilish', value: 103.0 },
          { name: 'Coldplay', value: 92.5 },
          { name: 'Rihanna', value: 89.0 },
          { name: 'Taylor Swift', value: 86.5 },
          { name: 'Justin Bieber', value: 82.0 },
          { name: 'Ariana Grande', value: 81.0 },
          { name: 'Drake', value: 77.5 },
          { name: 'SZA', value: 76.0 },
          { name: 'Bad Bunny', value: 75.5 },
          { name: 'Ed Sheeran', value: 74.0 },
          { name: 'Kendrick Lamar', value: 73.0 },
          { name: 'Eminem', value: 71.5 },
          { name: 'Sabrina Carpenter', value: 70.0 },
          { name: 'Dua Lipa', value: 68.0 },
          { name: 'Travis Scott', value: 66.5 },
          { name: 'Post Malone', value: 64.0 },
          { name: 'Shakira', value: 61.5 }
        ]
      },
      {
        name: 'World’s Most Visited Cities (Annual Tourists)',
        unit: 'MILLION VISITORS',
        fmt: v => `${Number(v).toFixed(1)}M`,
        items: [
          { name: 'Bangkok', value: 32.4 },
          { name: 'Istanbul', value: 23.0 },
          { name: 'London', value: 21.7 },
          { name: 'Hong Kong', value: 20.5 },
          { name: 'Mecca', value: 19.3 },
          { name: 'Antalya', value: 19.3 },
          { name: 'Dubai', value: 18.2 },
          { name: 'Macau', value: 18.0 },
          { name: 'Paris', value: 17.4 },
          { name: 'Kuala Lumpur', value: 16.5 },
          { name: 'New York City', value: 13.6 },
          { name: 'Tokyo', value: 13.2 },
          { name: 'Singapore', value: 12.9 },
          { name: 'Rome', value: 10.6 },
          { name: 'Barcelona', value: 9.8 },
          { name: 'Seoul', value: 9.5 },
          { name: 'Amsterdam', value: 8.8 },
          { name: 'Milan', value: 8.6 },
          { name: 'Prague', value: 7.4 },
          { name: 'Las Vegas', value: 6.2 }
        ]
      }
    ];

    // -------------------------------------------------------------------------
    // PACK C: "Originals & Classics" (Day Cycle 2 + Legacy 2026-12-20)
    // -------------------------------------------------------------------------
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

    const DAILY_PACKS = [
      DAILY_PACK_A,
      DAILY_PACK_B,
      DAILY_2026_12_20_CATEGORIES.slice(0, 5)
    ];

    // Full 17-category pool for Practice Mode
    const CATEGORIES = [
      ...DAILY_PACK_A,
      ...DAILY_PACK_B,
      ...DAILY_2026_12_20_CATEGORIES
    ];

    /**
     * Converts a YYYY-MM-DD key into a stable day index (0, 1, or 2)
     * so Today, Yesterday, and 2 Days Ago always load 3 completely different question packs.
     */
    function getDailyPackIndex(dayKey) {
      try {
        const parts = String(dayKey || '').split('-').map(Number);
        if (parts.length === 3 && parts.every(n => Number.isFinite(n))) {
          const dayNum = Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
          return ((dayNum % DAILY_PACKS.length) + DAILY_PACKS.length) % DAILY_PACKS.length;
        }
      } catch (e) {}
      return 0;
    }

    function buildRounds(m, dayKey) {
      const resolvedKey = dayKey || formatDateKey(getTodayDate());
      const rng = m === 'daily'
        ? mulberry32(hashDateString(resolvedKey))
        : Math.random;

      let cats;
      if (m === 'daily') {
        if (resolvedKey === DAILY_2026_12_20_KEY) {
          cats = [...DAILY_2026_12_20_CATEGORIES];
        } else {
          const packIdx = getDailyPackIndex(resolvedKey);
          cats = [...DAILY_PACKS[packIdx]];
        }
      } else {
        const copy = [...CATEGORIES];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        cats = copy;
      }

      return cats.slice(0, 5).map(cat => {
        const sorted = [...cat.items].sort((a, b) => a.value - b.value);
        const tIdx = 2 + Math.floor(rng() * Math.max(1, sorted.length - 4));
        const target = sorted[tIdx];
        const options = cat.items
          .filter(x => x.name !== target.name)
          .sort((a, b) => a.name.localeCompare(b.name));
        return {
          cat,
          sorted,
          target,
          tIdx,
          options,
          min: sorted[0].value,
          max: sorted[sorted.length - 1].value
        };
      });
    }

    function renderDots() {
      const el = document.getElementById('round-dots');
      if (!el) return;
      el.innerHTML = Array.from({ length: (typeof rounds !== 'undefined' && rounds.length) ? rounds.length : 5 }, (_, i) => {
        if (i < results.length) {
          const c = results[i].hit
            ? (results[i].score >= 750 ? 'bg-gold shadow-[0_0_8px_#D4A24C]' : 'bg-mossLight shadow-[0_0_8px_#58B382]')
            : (results[i].label === 'TIME OUT' ? 'bg-amber-500 shadow-[0_0_8px_#F59E0B]' : 'bg-rose-500 shadow-[0_0_8px_#F43F5E]');
          return `<span class="w-2.5 h-2.5 rounded-full ${c}"></span>`;
        }
        return i === rIdx
          ? `<span class="w-6 h-2 rounded-full bg-cream"></span>`
          : `<span class="w-2.5 h-2.5 rounded-full bg-white/15"></span>`;
      }).join('');
    }
