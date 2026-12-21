// Official 2027 Formula 1 Calendar — 24 Grands Prix, 10 Sprint Weekends
// Coordinates are normalized (approx 0..1000 x 0..700) tracing each circuit's real-world silhouette.
// Closed Catmull-Rom splines turn these points into smooth high-res drivable tracks & SVG maps.

window.F1_DATA = window.F1_DATA || {};

window.F1_DATA.LEVELS = {
  1: { id: 1, name: 'Rookie', label: 'L1 ROOKIE', color: '#16c784', desc: 'Wide asphalt runoffs, forgiving corners & flowing rhythm.' },
  2: { id: 2, name: 'Club', label: 'L2 CLUB', color: '#06b6d4', desc: 'Mix of big braking zones, medium chicanes & fast sweepers.' },
  3: { id: 3, name: 'Challenger', label: 'L3 CHALLENGER', color: '#f59e0b', desc: 'Iconic technical sequences requiring clean apex timing.' },
  4: { id: 4, name: 'Pro', label: 'L4 PRO', color: '#f97316', desc: 'High-speed commitment corners, blind crests & brisk AI pace.' },
  5: { id: 5, name: 'Legend', label: 'L5 LEGEND', color: '#a855f7', desc: 'Razor-narrow street walls with zero margin for error — for pros!' }
};

window.F1_DATA.CIRCUITS = [
  // ROUND 1: BAHRAIN (L1 Rookie)
  {
    id: 'bahrain', round: 1, sprint: true, level: 1,
    gp: 'Bahrain Grand Prix', name: 'Bahrain International Circuit', city: 'Sakhir, Bahrain', flag: '🇧🇭',
    date: 'Mar 12–14, 2027', length: '5.412 km', turns: 15, record: '1:31.447',
    theme: 'desert-night', timeOfDay: 'Night', wallType: 'runoff', trackWidth: 108, aiPace: 0.86,
    scene: 'desert-night',
    desc: 'Season opener under desert floodlights. Wide asphalt runoffs, massive braking into Turn 1, and three DRS zones make this ideal to learn braking points.',
    corners: ['Turn 1 Hairpin', 'Turn 4', 'Turn 10 Off-Camber', 'Turn 14 Final'],
    drs: [[0.0, 0.11], [0.22, 0.34], [0.80, 0.94]],
    curbColor: ['#dc2626', '#ffffff'],
    points: [
      [180, 560], [520, 560], [790, 560], [820, 520], [760, 445],
      [660, 430], [560, 385], [585, 290], [670, 210], [640, 140],
      [530, 145], [475, 230], [390, 240], [360, 155], [270, 130],
      [175, 195], [215, 285], [315, 340], [275, 415], [150, 430], [115, 505]
    ]
  },

  // ROUND 2: SAUDI ARABIA (L5 Legend)
  {
    id: 'jeddah', round: 2, sprint: false, level: 5,
    gp: 'Saudi Arabian Grand Prix', name: 'Jeddah Corniche Circuit', city: 'Jeddah, Saudi Arabia', flag: '🇸🇦',
    date: 'Mar 19–21, 2027', length: '6.174 km', turns: 27, record: '1:30.734',
    theme: 'coastal-night', timeOfDay: 'Night', wallType: 'street', trackWidth: 78, aiPace: 1.03,
    desc: 'The fastest street circuit in Formula 1! Blind 300 km/h concrete-walled esses hugging the Red Sea demand razor precision.',
    corners: ['T1–T2 Chicane', 'T13 Banked Hairpin', 'T22 High-Speed Esses', 'T27 Final Hairpin'],
    drs: [[0.0, 0.12], [0.56, 0.68], [0.80, 0.95]],
    curbColor: ['#16a34a', '#ffffff'],
    points: [
      [150, 595], [260, 515], [355, 460], [310, 410], [375, 370],
      [455, 340], [490, 285], [565, 260], [630, 215], [705, 180],
      [795, 125], [855, 165], [805, 235], [705, 275], [630, 320],
      [575, 370], [495, 405], [440, 455], [350, 510], [260, 575], [175, 625]
    ]
  },

  // ROUND 3: AUSTRALIA (L2 Club)
  {
    id: 'melbourne', round: 3, sprint: true, level: 2,
    gp: 'Australian Grand Prix', name: 'Albert Park Circuit', city: 'Melbourne, Australia', flag: '🇦🇺',
    date: 'Apr 2–4, 2027', length: '5.278 km', turns: 14, record: '1:19.813',
    theme: 'park-day', timeOfDay: 'Day', wallType: 'semi-street', trackWidth: 96, aiPace: 0.91,
    desc: 'Fast, flowing lakeside parkland blast around Albert Park Lake. Smooth curbs and high-speed sweepers reward brave throttle control.',
    corners: ['Turn 1–2', 'Turn 3 Braking', 'Turn 9–10 Fast Chicane', 'Turn 13–14'],
    drs: [[0.0, 0.12], [0.18, 0.28], [0.52, 0.66], [0.82, 0.93]],
    curbColor: ['#16a34a', '#facc15'],
    points: [
      [185, 470], [370, 520], [560, 560], [720, 550], [765, 480],
      [720, 405], [790, 330], [820, 240], [745, 165], [625, 145],
      [485, 130], [345, 150], [225, 205], [140, 250], [125, 345],
      [170, 395], [135, 445]
    ]
  },

  // ROUND 4: JAPAN — SUZUKA FIGURE-8! (L4 Pro)
  {
    id: 'suzuka', round: 4, sprint: true, level: 4,
    gp: 'Japanese Grand Prix', name: 'Suzuka International Racing Course', city: 'Suzuka, Japan', flag: '🇯🇵',
    date: 'Apr 9–11, 2027', length: '5.807 km', turns: 18, record: '1:30.983',
    theme: 'sakura-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 88, aiPace: 0.99,
    heroImage: 'assets/suzuka.jpg', scene: 'suzuka',
    desc: 'Formula 1’s legendary figure-8 masterpiece! From the rhythmic S-Curves to Degner, Spoon, 130R, and the crossover bridge — pure driver nirvana.',
    corners: ['S-Curves', 'Degner 1–2', 'Hairpin', 'Spoon Curve', '130R', 'Casio Triangle'],
    drs: [[0.0, 0.13]],
    curbColor: ['#dc2626', '#ffffff'],
    overpass: { index: 0.81, span: 0.055 },
    points: [
      [540, 460], [720, 460], [835, 400], [840, 285], [765, 200],
      [665, 235], [595, 170], [495, 165], [440, 250], [390, 355],
      [330, 475], [225, 515], [135, 445], [135, 315], [200, 210],
      [310, 175], [420, 235], [515, 355], [485, 415], [445, 455]
    ]
  },

  // ROUND 5: CHINA (L2 Club)
  {
    id: 'shanghai', round: 5, sprint: false, level: 2,
    gp: 'Chinese Grand Prix', name: 'Shanghai International Circuit', city: 'Shanghai, China', flag: '🇨🇳',
    date: 'Apr 16–18, 2027', length: '5.451 km', turns: 16, record: '1:32.238',
    theme: 'modern-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 104, aiPace: 0.92,
    desc: 'Famous for its tightening “Snail” Turn 1–2–3 spiral and the massive 1.2 km back straight ending in a dramatic hairpin overtake spot.',
    corners: ['T1–T3 Snail Spiral', 'T6 Hairpin', 'T12–T13 Sweeper', 'T14 Back-Straight Hairpin'],
    drs: [[0.0, 0.11], [0.68, 0.84]],
    curbColor: ['#dc2626', '#facc15'],
    points: [
      [180, 515], [480, 535], [760, 535], [840, 485], [820, 400],
      [740, 395], [720, 465], [645, 460], [600, 360], [670, 260],
      [755, 195], [690, 130], [550, 155], [420, 210], [290, 265],
      [165, 215], [115, 285], [220, 370], [160, 455]
    ]
  },

  // ROUND 6: MIAMI (L2 Club)
  {
    id: 'miami', round: 6, sprint: false, level: 2,
    gp: 'Miami Grand Prix', name: 'Miami International Autodrome', city: 'Miami Gardens, USA', flag: '🇺🇸',
    date: 'Apr 30 – May 2, 2027', length: '5.412 km', turns: 19, record: '1:29.708',
    theme: 'marina-day', timeOfDay: 'Day', wallType: 'semi-street', trackWidth: 96, aiPace: 0.93,
    desc: 'Sun-drenched stadium circuit with long full-throttle blasts, fake-marina sweepers, and the super tight T14–T15 chicane under the overpass.',
    corners: ['Turn 1', 'T4–T8 Marina Sweepers', 'T14–T15 Tight Chicane', 'T17 Hairpin'],
    drs: [[0.0, 0.12], [0.32, 0.44], [0.70, 0.86]],
    curbColor: ['#06b6d4', '#f472b6'],
    points: [
      [180, 495], [380, 495], [560, 460], [720, 430], [835, 390],
      [840, 290], [755, 220], [645, 250], [565, 290], [490, 225],
      [420, 175], [320, 190], [220, 180], [140, 225], [155, 310],
      [250, 340], [320, 375], [230, 415], [130, 445]
    ]
  },

  // ROUND 7: CANADA (L3 Challenger)
  {
    id: 'montreal', round: 7, sprint: true, level: 3,
    gp: 'Canadian Grand Prix', name: 'Circuit Gilles Villeneuve', city: 'Montreal, Canada', flag: '🇨🇦',
    date: 'May 21–23, 2027', length: '4.361 km', turns: 14, record: '1:13.078',
    theme: 'island-day', timeOfDay: 'Day', wallType: 'semi-street', trackWidth: 90, aiPace: 0.95,
    desc: 'High-speed island stop-start track packed with curb-hopping chicanes — capped by the infamous Wall of Champions waiting outside the final turn.',
    corners: ['Senna S (T1–T2)', 'T3–T4 Chicane', 'T10 Hairpin', 'Wall of Champions'],
    drs: [[0.0, 0.10], [0.68, 0.84], [0.89, 0.96]],
    curbColor: ['#dc2626', '#ffffff'],
    points: [
      [175, 490], [335, 505], [495, 520], [565, 490], [545, 415],
      [635, 365], [735, 310], [815, 235], [845, 160], [765, 130],
      [660, 195], [545, 265], [425, 325], [300, 375], [195, 360],
      [130, 415]
    ]
  },

  // ROUND 8: MONACO (L5 Legend)
  {
    id: 'monaco', round: 8, sprint: true, level: 5,
    gp: 'Monaco Grand Prix', name: 'Circuit de Monaco', city: 'Monte Carlo, Monaco', flag: '🇲🇨',
    date: 'Jun 4–6, 2027', length: '3.337 km', turns: 19, record: '1:12.909',
    theme: 'harbor-day', timeOfDay: 'Day', wallType: 'street', trackWidth: 72, aiPace: 1.00,
    heroImage: 'assets/monaco.jpg', scene: 'monaco',
    desc: 'The crown jewel of Formula 1 — and the ultimate boss level! Tight harbor barriers, the iconic Fairmont Hairpin, Tunnel blast, Swimming Pool & Rascasse.',
    corners: ['Sainte Dévote', 'Casino Square', 'Fairmont Hairpin', 'Tunnel', 'Swimming Pool', 'La Rascasse'],
    drs: [[0.0, 0.12]],
    curbColor: ['#dc2626', '#ffffff'],
    points: [
      [220, 560], [295, 465], [350, 355], [420, 270], [520, 205],
      [635, 165], [750, 145], [820, 190], [770, 265], [825, 325],
      [760, 390], [650, 355], [560, 375], [470, 415], [395, 480],
      [350, 550], [290, 610], [210, 625], [160, 595]
    ]
  },

  // ROUND 9: PORTUGAL — PORTIMÃO (L3 Challenger)
  {
    id: 'portimao', round: 9, sprint: false, level: 3,
    gp: 'Portuguese Grand Prix', name: 'Algarve International Circuit', city: 'Portimão, Portugal', flag: '🇵🇹',
    date: 'Jun 18–20, 2027', length: '4.653 km', turns: 15, record: '1:18.750',
    theme: 'hills-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 94, aiPace: 0.95,
    desc: 'Back on the 2027 calendar! Portimão’s rollercoaster Algarve hills, blind crests, and sweeping final Galp turn make every lap unforgettable.',
    corners: ['Turn 1', 'Turn 5 Hairpin', 'Turn 8–9 Blind Crest', 'Turn 15 Galp'],
    drs: [[0.0, 0.16], [0.22, 0.34]],
    curbColor: ['#16a34a', '#dc2626'],
    points: [
      [170, 480], [450, 505], [760, 520], [835, 455], [765, 385],
      [690, 425], [610, 360], [665, 255], [625, 165], [505, 145],
      [415, 215], [350, 175], [235, 165], [140, 235], [165, 330],
      [255, 355], [190, 415]
    ]
  },

  // ROUND 10: GREAT BRITAIN — SILVERSTONE (L3 Challenger)
  {
    id: 'silverstone', round: 10, sprint: true, level: 3,
    gp: 'British Grand Prix', name: 'Silverstone Circuit', city: 'Silverstone, UK', flag: '🇬🇧',
    date: 'Jul 2–4, 2027', length: '5.891 km', turns: 18, record: '1:27.097',
    theme: 'park-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 98, aiPace: 0.96,
    desc: 'Home of British Motorsport. Legendary high-speed rhythm through Copse, Maggotts–Becketts–Chapel, Hangar Straight, and Stowe!',
    corners: ['Abbey', 'Copse', 'Maggotts–Becketts', 'Hangar Straight', 'Stowe', 'Club'],
    drs: [[0.32, 0.44], [0.64, 0.78]],
    curbColor: ['#111827', '#ffffff'],
    points: [
      [240, 525], [405, 535], [520, 505], [530, 420], [440, 365],
      [355, 390], [275, 340], [240, 230], [330, 160], [460, 130],
      [585, 165], [685, 225], [760, 200], [820, 255], [765, 345],
      [675, 415], [625, 485], [710, 560], [585, 595], [415, 585], [275, 585]
    ]
  },

  // ROUND 11: AUSTRIA — RED BULL RING (L1 Rookie)
  {
    id: 'austria', round: 11, sprint: false, level: 1,
    gp: 'Austrian Grand Prix', name: 'Red Bull Ring', city: 'Spielberg, Austria', flag: '🇦🇹',
    date: 'Jul 9–11, 2027', length: '4.318 km', turns: 10, record: '1:05.619',
    theme: 'alpine-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 112, aiPace: 0.85,
    desc: 'Short, punchy, and pure fun! Only 10 corners nestled in the Styrian Alps — the ultimate Rookie circuit to master late braking and DRS.',
    corners: ['Turn 1 Niki Lauda', 'Turn 3 Remus', 'Turn 4 Schlossgold', 'Turn 9–10 Rindt'],
    drs: [[0.0, 0.14], [0.19, 0.36], [0.43, 0.56]],
    curbColor: ['#dc2626', '#facc15'],
    points: [
      [180, 505], [470, 505], [735, 495], [765, 435], [655, 345],
      [580, 225], [490, 150], [380, 175], [340, 260], [450, 315],
      [350, 375], [220, 340], [135, 410]
    ]
  },

  // ROUND 12: BELGIUM — SPA (L4 Pro)
  {
    id: 'spa', round: 12, sprint: false, level: 4,
    gp: 'Belgian Grand Prix', name: 'Circuit de Spa-Francorchamps', city: 'Stavelot, Belgium', flag: '🇧🇪',
    date: 'Jul 23–25, 2027', length: '7.004 km', turns: 19, record: '1:44.701',
    theme: 'forest-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 92, aiPace: 0.99,
    heroImage: 'assets/spa.jpg', scene: 'spa',
    desc: 'The longest, most iconic forest circuit on the calendar. Charge through Eau Rouge & Raidillon onto Kemmel Straight, thread Pouhon, and nail the Bus Stop chicane.',
    corners: ['La Source', 'Eau Rouge / Raidillon', 'Les Combes', 'Pouhon', 'Blanchimont', 'Bus Stop'],
    drs: [[0.14, 0.28], [0.89, 0.96]],
    curbColor: ['#dc2626', '#facc15'],
    points: [
      [250, 535], [360, 520], [420, 445], [500, 395], [610, 325],
      [740, 260], [840, 205], [820, 130], [720, 125], [655, 200],
      [560, 225], [470, 165], [360, 180], [280, 250], [185, 230],
      [130, 305], [175, 405], [150, 490], [200, 555]
    ]
  },

  // ROUND 13: HUNGARY (L3 Challenger)
  {
    id: 'hungaroring', round: 13, sprint: false, level: 3,
    gp: 'Hungarian Grand Prix', name: 'Hungaroring', city: 'Budapest, Hungary', flag: '🇭🇺',
    date: 'Jul 30 – Aug 1, 2027', length: '4.381 km', turns: 14, record: '1:16.627',
    theme: 'hills-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 92, aiPace: 0.95,
    desc: 'Twisty “Monaco without the walls” near Budapest. Relentless medium-speed turns reward rhythm, clean steering, and patience on the throttle.',
    corners: ['Turn 1 Hairpin', 'Turn 4 Blind Left', 'Turn 6–7 Chicane', 'Turn 14 Final'],
    drs: [[0.0, 0.14], [0.18, 0.28]],
    curbColor: ['#dc2626', '#16a34a'],
    points: [
      [240, 560], [520, 560], [770, 550], [810, 470], [735, 395],
      [625, 420], [555, 360], [630, 275], [560, 200], [440, 240],
      [385, 165], [275, 140], [180, 195], [210, 300], [295, 365],
      [205, 420], [150, 495]
    ]
  },

  // ROUND 14: ITALY — MONZA (L1 Rookie)
  {
    id: 'monza', round: 14, sprint: true, level: 1,
    gp: 'Italian Grand Prix', name: 'Autodromo Nazionale Monza', city: 'Monza, Italy', flag: '🇮🇹',
    date: 'Sep 3–5, 2027', length: '5.793 km', turns: 11, record: '1:21.046',
    theme: 'forest-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 108, aiPace: 0.87,
    heroImage: 'assets/monza.jpg', scene: 'monza',
    desc: 'The Temple of Speed! Massive full-throttle straights linked by famous chicanes, Lesmo woods, Ascari, and the sweeping Parabolica.',
    corners: ['Variante del Rettifilo', 'Curva Grande', 'Lesmo 1 & 2', 'Ascari', 'Parabolica'],
    drs: [[0.0, 0.13], [0.46, 0.62], [0.76, 0.90]],
    curbColor: ['#16a34a', '#dc2626'],
    points: [
      [190, 520], [480, 520], [765, 515], [785, 470], [820, 445],
      [810, 330], [740, 225], [640, 180], [595, 225], [560, 190],
      [445, 175], [335, 190], [275, 260], [205, 230], [140, 275],
      [125, 395], [140, 480]
    ]
  },

  // ROUND 15: SPAIN — MADRID (L4 Pro)
  {
    id: 'madrid', round: 15, sprint: false, level: 4,
    gp: 'Spanish Grand Prix', name: 'Madrid Street Circuit (IFEMA)', city: 'Madrid, Spain', flag: '🇪🇸',
    date: 'Sep 10–12, 2027', length: '5.474 km', turns: 20, record: '1:26.400',
    theme: 'city-sunset', timeOfDay: 'Sunset', wallType: 'semi-street', trackWidth: 86, aiPace: 0.98,
    desc: 'Spain’s thrilling hybrid street circuit looping past IFEMA Madrid! Features technical city corners and a sweeping banked “La Monumental” curve.',
    corners: ['IFEMA Hairpin', 'Valdebebas Blast', 'La Monumental', 'Arena Section'],
    drs: [[0.0, 0.11], [0.45, 0.58]],
    curbColor: ['#dc2626', '#facc15'],
    points: [
      [175, 520], [390, 535], [560, 520], [660, 465], [770, 455],
      [835, 370], [810, 245], [715, 170], [595, 155], [485, 200],
      [420, 275], [325, 240], [225, 195], [145, 265], [180, 360],
      [285, 390], [220, 450], [135, 470]
    ]
  },

  // ROUND 16: AZERBAIJAN — BAKU (L5 Legend)
  {
    id: 'baku', round: 16, sprint: false, level: 5,
    gp: 'Azerbaijan Grand Prix', name: 'Baku City Circuit', city: 'Baku, Azerbaijan', flag: '🇦🇿',
    date: 'Sep 24–26, 2027', length: '6.003 km', turns: 20, record: '1:43.009',
    theme: 'city-sunset', timeOfDay: 'Sunset', wallType: 'street', trackWidth: 78, aiPace: 1.02,
    desc: 'Insane contrast: 90-degree boulevard blocks, the ultra-tight medieval Castle climb, and a titanic 2.2 km Caspian Sea flat-out blast!',
    corners: ['Turn 1–3 Grid', 'Castle Section (T8)', 'Turn 15 Downhill', '2.2 km Straight'],
    drs: [[0.0, 0.12], [0.16, 0.25], [0.80, 0.96]],
    curbColor: ['#06b6d4', '#dc2626'],
    points: [
      [150, 540], [450, 540], [790, 540], [820, 500], [815, 390],
      [710, 385], [705, 270], [600, 265], [595, 155], [485, 155],
      [470, 235], [390, 230], [340, 190], [260, 200], [225, 275],
      [160, 325], [140, 415], [135, 500]
    ]
  },

  // ROUND 17: TURKEY — ISTANBUL PARK (L4 Pro)
  {
    id: 'istanbul', round: 17, sprint: false, level: 4,
    gp: 'Turkish Grand Prix', name: 'Istanbul Park', city: 'Istanbul, Turkey', flag: '🇹🇷',
    date: 'Oct 1–3, 2027', length: '5.338 km', turns: 14, record: '1:24.770',
    theme: 'hills-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 94, aiPace: 0.98,
    desc: 'Welcome back, Istanbul! Anti-clockwise thriller crowned by the legendary quadruple-apex Turn 8 sweep — one of F1’s greatest high-G corners.',
    corners: ['Turn 1 Drop', 'Turn 8 Quad-Apex', 'Turn 11 Flat Kink', 'Turn 12–14 Complex'],
    drs: [[0.0, 0.11], [0.64, 0.78]],
    curbColor: ['#dc2626', '#ffffff'],
    points: [
      [210, 500], [500, 520], [790, 510], [840, 445], [760, 375],
      [660, 405], [595, 320], [645, 225], [555, 145], [430, 145],
      [330, 190], [275, 265], [185, 240], [130, 315], [160, 415]
    ]
  },

  // ROUND 18: SINGAPORE (L5 Legend)
  {
    id: 'singapore', round: 18, sprint: false, level: 5,
    gp: 'Singapore Grand Prix', name: 'Marina Bay Street Circuit', city: 'Singapore', flag: '🇸🇬',
    date: 'Oct 8–10, 2027', length: '4.940 km', turns: 19, record: '1:34.486',
    theme: 'harbor-night', timeOfDay: 'Night', wallType: 'street', trackWidth: 74, aiPace: 1.03,
    heroImage: 'assets/singapore.jpg', scene: 'singapore',
    desc: 'F1’s original night race! Glittering skyscrapers, tight 90-degree corners, bumpy bridges, and relentless wall-to-wall concentration.',
    corners: ['Sheares (T1–T3)', 'Memorial (T7)', 'Anderson Bridge', 'Final Corner Blast'],
    drs: [[0.0, 0.11], [0.22, 0.34], [0.76, 0.87]],
    curbColor: ['#dc2626', '#ffffff'],
    points: [
      [200, 560], [420, 565], [640, 550], [785, 510], [820, 430],
      [740, 385], [765, 285], [690, 210], [590, 250], [520, 180],
      [425, 195], [355, 265], [270, 240], [190, 290], [230, 375],
      [155, 425], [135, 510]
    ]
  },

  // ROUND 19: UNITED STATES — COTA (L4 Pro)
  {
    id: 'cota', round: 19, sprint: false, level: 4,
    gp: 'United States Grand Prix', name: 'Circuit of the Americas', city: 'Austin, Texas', flag: '🇺🇸',
    date: 'Oct 22–24, 2027', length: '5.513 km', turns: 20, record: '1:36.169',
    theme: 'desert-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 96, aiPace: 0.98,
    desc: 'Uphill blind Turn 1, dazzling high-speed Esses, a huge back straight into Turn 12, and the winding stadium finale in the heart of Texas.',
    corners: ['Turn 1 Big Red', 'T3–T6 Esses', 'Turn 11 Hairpin', 'T16–T18 Triple Right'],
    drs: [[0.0, 0.10], [0.54, 0.68]],
    curbColor: ['#dc2626', '#1d4ed8'],
    points: [
      [165, 520], [385, 565], [630, 565], [810, 520], [840, 450],
      [740, 405], [670, 345], [710, 265], [625, 220], [545, 260],
      [465, 210], [380, 175], [250, 155], [140, 175], [190, 265],
      [300, 310], [375, 360], [310, 425], [215, 410], [130, 460]
    ]
  },

  // ROUND 20: MEXICO CITY (L2 Club)
  {
    id: 'mexico', round: 20, sprint: false, level: 2,
    gp: 'Mexico City Grand Prix', name: 'Autódromo Hermanos Rodríguez', city: 'Mexico City, Mexico', flag: '🇲🇽',
    date: 'Oct 29–31, 2027', length: '4.304 km', turns: 17, record: '1:17.774',
    theme: 'modern-day', timeOfDay: 'Day', wallType: 'semi-street', trackWidth: 96, aiPace: 0.91,
    desc: 'Thin high-altitude air makes speeds explode down the 1.2 km pit straight before diving into the roar of the iconic Foro Sol baseball stadium!',
    corners: ['Turn 1–3', 'Esses', 'Foro Sol Stadium', 'Turn 17 Peraltada'],
    drs: [[0.0, 0.15], [0.20, 0.30], [0.85, 0.94]],
    curbColor: ['#16a34a', '#dc2626'],
    points: [
      [160, 515], [470, 525], [780, 520], [820, 465], [740, 420],
      [630, 410], [585, 330], [670, 265], [620, 195], [510, 175],
      [420, 205], [360, 290], [270, 295], [195, 345], [220, 425],
      [145, 460]
    ]
  },

  // ROUND 21: SÃO PAULO — INTERLAGOS (L3 Challenger)
  {
    id: 'interlagos', round: 21, sprint: true, level: 3,
    gp: 'São Paulo Grand Prix', name: 'Autódromo José Carlos Pace', city: 'São Paulo, Brazil', flag: '🇧🇷',
    date: 'Nov 5–7, 2027', length: '4.309 km', turns: 15, record: '1:10.540',
    theme: 'hills-day', timeOfDay: 'Day', wallType: 'runoff', trackWidth: 94, aiPace: 0.95,
    desc: 'Anti-clockwise Brazilian carnival of racing! Dive down the Senna S, nail the technical infield, and unleash full throttle up the steep Subida dos Boxes.',
    corners: ['Senna S', 'Reta Oposta', 'Ferradura', 'Bico de Pato', 'Junção'],
    drs: [[0.0, 0.11], [0.20, 0.32]],
    curbColor: ['#16a34a', '#facc15'],
    points: [
      [215, 520], [490, 540], [775, 515], [825, 435], [750, 375],
      [635, 390], [575, 315], [665, 225], [595, 145], [460, 150],
      [350, 205], [240, 170], [150, 225], [185, 315], [305, 360],
      [225, 430], [140, 465]
    ]
  },

  // ROUND 22: LAS VEGAS (L1 Rookie)
  {
    id: 'vegas', round: 22, sprint: false, level: 1,
    gp: 'Las Vegas Grand Prix', name: 'Las Vegas Strip Circuit', city: 'Las Vegas, USA', flag: '🇺🇸',
    date: 'Nov 18–20, 2027', length: '6.201 km', turns: 17, record: '1:34.876',
    theme: 'vegas-night', timeOfDay: 'Night', wallType: 'semi-street', trackWidth: 102, aiPace: 0.89,
    heroImage: 'assets/vegas.jpg', scene: 'vegas',
    desc: 'Glitz, neon & blistering 340+ km/h speeds straight down the Las Vegas Strip! Wide boulevards and long straights keep it thrilling yet accessible.',
    corners: ['Turn 1–4', 'Sphere Loop', 'The Strip Straight', 'Turn 14–16 Chicane'],
    drs: [[0.0, 0.12], [0.58, 0.82]],
    curbColor: ['#e10600', '#38bdf8'],
    points: [
      [165, 465], [360, 470], [530, 455], [720, 460], [840, 415],
      [830, 310], [770, 210], [670, 165], [555, 195], [435, 205],
      [310, 185], [190, 225], [145, 310], [140, 395]
    ]
  },

  // ROUND 23: QATAR — LUSAIL (L1 Rookie)
  {
    id: 'lusail', round: 23, sprint: true, level: 1,
    gp: 'Qatar Grand Prix', name: 'Lusail International Circuit', city: 'Lusail, Qatar', flag: '🇶🇦',
    date: 'Dec 3–5, 2027', length: '5.419 km', turns: 16, record: '1:22.384',
    theme: 'desert-night', timeOfDay: 'Night', wallType: 'runoff', trackWidth: 106, aiPace: 0.88,
    desc: 'Silky-smooth desert night racer packed with wide sweeping medium-high-speed curves that feel amazing to chain together at full pace.',
    corners: ['Turn 1', 'Turn 6 Hairpin', 'T12–T14 Triple Right', 'Turn 16 Final'],
    drs: [[0.0, 0.18]],
    curbColor: ['#7c2d12', '#f8fafc'],
    points: [
      [165, 495], [485, 515], [790, 515], [835, 445], [765, 365],
      [660, 395], [595, 330], [660, 235], [600, 155], [470, 155],
      [385, 230], [295, 195], [190, 205], [130, 280], [160, 385]
    ]
  },

  // ROUND 24: ABU DHABI — YAS MARINA (L2 Club)
  {
    id: 'abudhabi', round: 24, sprint: true, level: 2,
    gp: 'Abu Dhabi Grand Prix', name: 'Yas Marina Circuit', city: 'Abu Dhabi, UAE', flag: '🇦🇪',
    date: 'Dec 10–12, 2027', length: '5.281 km', turns: 16, record: '1:25.637',
    theme: 'harbor-night', timeOfDay: 'Twilight', wallType: 'runoff', trackWidth: 100, aiPace: 0.92,
    desc: 'Season finale beneath the glowing Yas Hotel canopy! Long dual back straights, wide hairpins, and marina fireworks crown the 2027 champion.',
    corners: ['Turn 5 Hairpin', 'Turn 9 Banked Loop', 'Hotel Section', 'Turn 16 Final'],
    drs: [[0.24, 0.40], [0.46, 0.62]],
    curbColor: ['#06b6d4', '#f8fafc'],
    points: [
      [165, 470], [405, 505], [620, 520], [810, 495], [840, 405],
      [755, 345], [645, 360], [540, 315], [460, 215], [375, 155],
      [255, 165], [180, 225], [220, 315], [140, 375]
    ]
  }
];
