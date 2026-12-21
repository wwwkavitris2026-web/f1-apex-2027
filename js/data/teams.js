// 2026 Formula 1 Grid — All 11 Teams, All 22 Drivers & Authentic Historical Race Suits / Helmets
// Historical gear references real liveries, suits, and helmet eras worn by each constructor (or its direct lineage).

window.F1_DATA = window.F1_DATA || {};

window.F1_DATA.TEAMS = [
  {
    id: 'mclaren',
    name: 'McLaren',
    fullName: 'McLaren Formula 1 Team',
    engine: 'Mercedes',
    base: 'Woking, UK',
    color: '#ff8000',
    secondary: '#11161d',
    accent: '#47c7fc',
    numberColor: '#ffffff',
    blurb: 'Reigning papaya powerhouse blending Woking aero heritage with Mercedes hybrid power.',
    suits: [
      {
        id: 'mcl-1988',
        year: '1988',
        name: 'Classic Red & White Icon',
        story: 'Inspired by the legendary MP4/4 championship-winning era that won 15 of 16 Grands Prix.',
        primary: '#f4f4f6',
        secondary: '#e10600',
        trim: '#18181b',
        belt: '#e10600',
        pattern: 'chevron'
      },
      {
        id: 'mcl-2008',
        year: '2008',
        name: 'Silver Rocket Chrome',
        story: 'Worn during the dramatic 2008 title showdown in Brazil with Vodafone-red flashes.',
        primary: '#cfd6de',
        secondary: '#d91a21',
        trim: '#111317',
        belt: '#111317',
        pattern: 'sidepanels'
      },
      {
        id: 'mcl-2021',
        year: '2021',
        name: 'Monaco Gulf Heritage',
        story: 'Celebrated fan-favorite powder blue & marigold throwback race suit for the 2021 Monaco GP.',
        primary: '#7ec8e3',
        secondary: '#ff7b00',
        trim: '#112233',
        belt: '#ff7b00',
        pattern: 'stripes'
      },
      {
        id: 'mcl-2026',
        year: '2026',
        name: 'Papaya Stealth Carbon',
        story: 'Modern 2026 McLaren suit combining signature Bruce McLaren papaya with raw carbon panels.',
        primary: '#ff8000',
        secondary: '#151922',
        trim: '#47c7fc',
        belt: '#151922',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'mcl-h-1988',
        year: '1988',
        name: 'Yellow Champion Bands',
        story: 'Tribute to McLaren’s golden 1988–1991 era — bright yellow shell with green & navy stripes.',
        base: '#facc15',
        stripe1: '#15803d',
        stripe2: '#1e3a8a',
        visor: '#111827',
        pattern: 'bands'
      },
      {
        id: 'mcl-h-1998',
        year: '1998',
        name: 'Finnish Triple-Blue',
        story: 'Inspired by McLaren’s double world championship West-era blue, silver and white design.',
        base: '#e5e7eb',
        stripe1: '#1d4ed8',
        stripe2: '#0f172a',
        visor: '#0ea5e9',
        pattern: 'swoosh'
      },
      {
        id: 'mcl-h-2024',
        year: '2024',
        name: 'Neon Papaya Glitch',
        story: 'Bold modern fluoro-yellow & papaya geometric helmet seen across McLaren’s title charge.',
        base: '#d9f99d',
        stripe1: '#ff8000',
        stripe2: '#111827',
        visor: '#f97316',
        pattern: 'geo'
      }
    ]
  },
  {
    id: 'mercedes',
    name: 'Mercedes',
    fullName: 'Mercedes-AMG Petronas F1 Team',
    engine: 'Mercedes',
    base: 'Brackley, UK',
    color: '#00d2be',
    secondary: '#14181e',
    accent: '#c7d2db',
    numberColor: '#0b0d12',
    blurb: 'The Silver Arrows return with factory Brackley/Brixworth power aiming to master the 2026 regs.',
    suits: [
      {
        id: 'mer-1955',
        year: '1955',
        name: 'W196 Heritage Wool Cream',
        story: 'Homage to the original 1950s Silver Arrows Grand Prix era of Fangio and Moss.',
        primary: '#e8e4da',
        secondary: '#1f2937',
        trim: '#b91c1c',
        belt: '#4b3621',
        pattern: 'retro'
      },
      {
        id: 'mer-2014',
        year: '2014',
        name: 'Hybrid Dominance Silver',
        story: 'The white-silver suit with Petronas teal piping that kicked off 8 straight Constructors’ titles.',
        primary: '#e5e9ee',
        secondary: '#00d2be',
        trim: '#111827',
        belt: '#00d2be',
        pattern: 'sidepanels'
      },
      {
        id: 'mer-2020',
        year: '2020',
        name: 'Obsidian Black Arrow',
        story: 'Iconic all-black suit introduced in 2020 for the W11 — one of the fastest F1 cars ever built.',
        primary: '#111318',
        secondary: '#00d2be',
        trim: '#e5e7eb',
        belt: '#00d2be',
        pattern: 'modern'
      },
      {
        id: 'mer-2026',
        year: '2026',
        name: 'Silver Arrows Next-Gen',
        story: 'Sleek metallic silver torso fading into midnight carbon with sharp turquoise Petronas accents.',
        primary: '#cbd5e1',
        secondary: '#10141c',
        trim: '#00d2be',
        belt: '#00d2be',
        pattern: 'stripes'
      }
    ],
    helmets: [
      {
        id: 'mer-h-2016',
        year: '2016',
        name: 'Silver Star Teal',
        story: 'Clean matte silver & teal shell with signature black crown accents from the 2016 title fight.',
        base: '#202630',
        stripe1: '#00d2be',
        stripe2: '#e2e8f0',
        visor: '#06b6d4',
        pattern: 'swoosh'
      },
      {
        id: 'mer-h-2020',
        year: '2020',
        name: 'Royal Purple Arrow',
        story: 'Memorable black-and-violet championship lid worn during the dominant 2020 campaign.',
        base: '#171123',
        stripe1: '#9333ea',
        stripe2: '#facc15',
        visor: '#a855f7',
        pattern: 'geo'
      },
      {
        id: 'mer-h-2025',
        year: '2025',
        name: 'Bologna Sky Chrome',
        story: 'Deep blue & chrome stars paying tribute to the new Silver Arrows generation.',
        base: '#0f172a',
        stripe1: '#38bdf8',
        stripe2: '#00d2be',
        visor: '#22d3ee',
        pattern: 'bands'
      }
    ]
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    fullName: 'Scuderia Ferrari HP',
    engine: 'Ferrari',
    base: 'Maranello, Italy',
    color: '#dc0000',
    secondary: '#161113',
    accent: '#fff200',
    numberColor: '#ffffff',
    blurb: 'Formula 1’s most storied team, uniting Maranello’s V6 legacy with a blockbuster driver lineup.',
    suits: [
      {
        id: 'fer-1975',
        year: '1975',
        name: '312T Lauda Crimson',
        story: 'Deep vintage Rosso Corsa with classic white collar and Italian tricolor shoulder stripe.',
        primary: '#c40f12',
        secondary: '#f8fafc',
        trim: '#16a34a',
        belt: '#f8fafc',
        pattern: 'retro'
      },
      {
        id: 'fer-2004',
        year: '2004',
        name: 'F2004 Record-Breaker',
        story: 'Bright scarlet and white-panel suit from the unstoppable 2004 championship season.',
        primary: '#e10600',
        secondary: '#ffffff',
        trim: '#111111',
        belt: '#ffffff',
        pattern: 'sidepanels'
      },
      {
        id: 'fer-2022',
        year: '2022',
        name: 'Monza Modena Yellow',
        story: 'Special Giallo Modena 75th-anniversary suit debuting at the 2022 Italian Grand Prix.',
        primary: '#facc15',
        secondary: '#171717',
        trim: '#dc0000',
        belt: '#dc0000',
        pattern: 'stripes'
      },
      {
        id: 'fer-2026',
        year: '2026',
        name: 'Rosso Scuderia 2026',
        story: 'Matte darker racing red with crisp white & HP-blue accents for the new regulation era.',
        primary: '#b91c1c',
        secondary: '#111827',
        trim: '#ffffff',
        belt: '#fff200',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'fer-h-1975',
        year: '1975',
        name: 'Classic Scarlet Gloss',
        story: 'Minimalist red shell with crisp white trim — pure 1970s Maranello grit.',
        base: '#cc0000',
        stripe1: '#f8fafc',
        stripe2: '#18181b',
        visor: '#111827',
        pattern: 'bands'
      },
      {
        id: 'fer-h-2004',
        year: '2004',
        name: 'Maranello Seven-Star Red',
        story: 'Bold vermilion helmet accented with golden stars celebrating Ferrari’s dominant run.',
        base: '#dc2626',
        stripe1: '#facc15',
        stripe2: '#ffffff',
        visor: '#ef4444',
        pattern: 'swoosh'
      },
      {
        id: 'fer-h-2025',
        year: '2025',
        name: 'Giallo Modena Tribute',
        story: 'Striking Modena yellow shell paired with scarlet flashes for high visibility on track.',
        base: '#facc15',
        stripe1: '#dc0000',
        stripe2: '#111827',
        visor: '#b91c1c',
        pattern: 'geo'
      }
    ]
  },
  {
    id: 'redbull',
    name: 'Red Bull Racing',
    fullName: 'Oracle Red Bull Racing',
    engine: 'Red Bull Ford',
    base: 'Milton Keynes, UK',
    color: '#3671c6',
    secondary: '#121a30',
    accent: '#fcd700',
    numberColor: '#fcd700',
    blurb: 'Milton Keynes launches its historic Red Bull Ford power unit era alongside four-time champ energy.',
    suits: [
      {
        id: 'rbr-2005',
        year: '2005',
        name: 'Debut Blue & Silver',
        story: 'The original navy-blue debut suit from Red Bull Racing’s very first F1 season.',
        primary: '#1d3a70',
        secondary: '#cbd5e1',
        trim: '#e10600',
        belt: '#e10600',
        pattern: 'retro'
      },
      {
        id: 'rbr-2010',
        year: '2010',
        name: 'First Title Purple-Navy',
        story: 'Deep blue race suit with bold yellow & crimson sides from Red Bull’s breakthrough crown.',
        primary: '#172554',
        secondary: '#e10600',
        trim: '#facc15',
        belt: '#facc15',
        pattern: 'sidepanels'
      },
      {
        id: 'rbr-2021',
        year: '2021',
        name: 'Suzuka White Tribute',
        story: 'Clean championship white suit honoring Honda’s iconic 1965 Grand Prix win.',
        primary: '#f1f5f9',
        secondary: '#dc2626',
        trim: '#1e3a8a',
        belt: '#dc2626',
        pattern: 'chevron'
      },
      {
        id: 'rbr-2026',
        year: '2026',
        name: 'Matte Navy Ford Era',
        story: 'Signature deep matte navy with crimson shoulder flashes and gold racing accents.',
        primary: '#141f3f',
        secondary: '#d61f26',
        trim: '#facc15',
        belt: '#facc15',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'rbr-h-2013',
        year: '2013',
        name: 'Mirror Gold Champion',
        story: 'Chrome-gold and dark navy shell inspired by Milton Keynes’ four-peat era.',
        base: '#1e293b',
        stripe1: '#facc15',
        stripe2: '#e10600',
        visor: '#eab308',
        pattern: 'swoosh'
      },
      {
        id: 'rbr-h-2021',
        year: '2021',
        name: 'Lion Gold & White',
        story: 'Clean white shell with metallic gold crest celebrating the 2021 championship battle.',
        base: '#f8fafc',
        stripe1: '#eab308',
        stripe2: '#dc2626',
        visor: '#d97706',
        pattern: 'geo'
      },
      {
        id: 'rbr-h-2026',
        year: '2026',
        name: 'Navy Bull Electric',
        story: 'Sharp racing navy, crimson red & cobalt blue flashes for the Ford-powered era.',
        base: '#0f172a',
        stripe1: '#e10600',
        stripe2: '#38bdf8',
        visor: '#ef4444',
        pattern: 'bands'
      }
    ]
  },
  {
    id: 'astonmartin',
    name: 'Aston Martin',
    fullName: 'Aston Martin Aramco F1 Team',
    engine: 'Honda',
    base: 'Silverstone, UK',
    color: '#006f62',
    secondary: '#0d2220',
    accent: '#cedc00',
    numberColor: '#cedc00',
    blurb: 'British Racing Green meets factory Honda works power at Silverstone’s state-of-the-art campus.',
    suits: [
      {
        id: 'am-1959',
        year: '1959',
        name: 'DBR4 Racing Green',
        story: 'Authentic pale sage-emerald racing green from Aston Martin’s original 1959 GP entry.',
        primary: '#1f6f58',
        secondary: '#e5e7eb',
        trim: '#cedc00',
        belt: '#4b3621',
        pattern: 'retro'
      },
      {
        id: 'am-2002',
        year: '2002',
        name: 'Jordan Hornet Yellow',
        story: 'Vibrant Silverstone heritage yellow & black suit from the team’s beloved Jordan years.',
        primary: '#facc15',
        secondary: '#111827',
        trim: '#e10600',
        belt: '#111827',
        pattern: 'stripes'
      },
      {
        id: 'am-2026',
        year: '2026',
        name: 'Emerald & Lime Works',
        story: 'Deep metallic British Racing Green with neon lime pinstripes for the Honda era.',
        primary: '#00594f',
        secondary: '#0b1615',
        trim: '#cedc00',
        belt: '#cedc00',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'am-h-2005',
        year: '2005',
        name: 'Asturian Sky & Gold',
        story: 'Classic sky-blue, bright yellow & red helmet colors that defined two world titles.',
        base: '#0284c7',
        stripe1: '#facc15',
        stripe2: '#dc2626',
        visor: '#0ea5e9',
        pattern: 'bands'
      },
      {
        id: 'am-h-2023',
        year: '2023',
        name: 'Emerald Carbon Wings',
        story: 'Matte British Racing Green lid laced with lime aero stripes.',
        base: '#064e3b',
        stripe1: '#cedc00',
        stripe2: '#f8fafc',
        visor: '#84cc16',
        pattern: 'swoosh'
      },
      {
        id: 'am-h-2026',
        year: '2026',
        name: 'Honda White Tribute',
        story: 'Crisp championship white shell with crimson sun & emerald highlights.',
        base: '#f1f5f9',
        stripe1: '#006f62',
        stripe2: '#dc2626',
        visor: '#14b8a6',
        pattern: 'geo'
      }
    ]
  },
  {
    id: 'alpine',
    name: 'Alpine',
    fullName: 'BWT Alpine F1 Team',
    engine: 'Mercedes',
    base: 'Enstone, UK',
    color: '#0093cc',
    secondary: '#151c2c',
    accent: '#ff87bc',
    numberColor: '#ffffff',
    blurb: 'Enstone switches to Mercedes power units for 2026 in signature Alpine blue & pink flair.',
    suits: [
      {
        id: 'alp-1977',
        year: '1977',
        name: 'RS01 Yellow Teapot',
        story: 'Homage to the pioneering Renault turbo entry in unmistakable yellow, black and white.',
        primary: '#facc15',
        secondary: '#111827',
        trim: '#ffffff',
        belt: '#111827',
        pattern: 'retro'
      },
      {
        id: 'alp-2006',
        year: '2006',
        name: 'Mild-Blue Title Era',
        story: 'Iconic sky-blue and sunburst-yellow championship suit from Enstone’s golden 2005–06 run.',
        primary: '#38bdf8',
        secondary: '#facc15',
        trim: '#0f172a',
        belt: '#1e3a8a',
        pattern: 'chevron'
      },
      {
        id: 'alp-2022',
        year: '2022',
        name: 'BWT Pink Special',
        story: 'Bold all-pink opening-round special suit seen at Bahrain and Jeddah.',
        primary: '#ff6fb1',
        secondary: '#0093cc',
        trim: '#111827',
        belt: '#ffffff',
        pattern: 'sidepanels'
      },
      {
        id: 'alp-2026',
        year: '2026',
        name: 'Electric Bleu Carbon',
        story: 'Deep metallic Alpine blue blended with vivid pink sidebars and raw carbon weave.',
        primary: '#0284c7',
        secondary: '#111827',
        trim: '#ff87bc',
        belt: '#ff87bc',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'alp-h-2006',
        year: '2006',
        name: 'Sunburst Enstone Blue',
        story: 'Sky-blue & gold heritage lid honoring Enstone’s back-to-back titles.',
        base: '#0ea5e9',
        stripe1: '#facc15',
        stripe2: '#e11d48',
        visor: '#38bdf8',
        pattern: 'bands'
      },
      {
        id: 'alp-h-2024',
        year: '2024',
        name: 'Tricolore Pink Fade',
        story: 'French blue, white and pink gradient helmet built for night-race sparkle.',
        base: '#1e3a8a',
        stripe1: '#ff87bc',
        stripe2: '#f8fafc',
        visor: '#ec4899',
        pattern: 'swoosh'
      },
      {
        id: 'alp-h-2026',
        year: '2026',
        name: 'Alpine Ice Carbon',
        story: 'Cool glacier white with electric cyan chevrons.',
        base: '#e2e8f0',
        stripe1: '#0093cc',
        stripe2: '#0f172a',
        visor: '#06b6d4',
        pattern: 'geo'
      }
    ]
  },
  {
    id: 'haas',
    name: 'Haas',
    fullName: 'MoneyGram Haas F1 Team',
    engine: 'Ferrari',
    base: 'Kannapolis, USA',
    color: '#b6babd',
    secondary: '#1b1d22',
    accent: '#e10600',
    numberColor: '#e10600',
    blurb: 'America’s grit-driven challenger pairs Ferrari engines with sharp white, black & crimson aero.',
    suits: [
      {
        id: 'haa-2016',
        year: '2016',
        name: 'Debut Charcoal & Red',
        story: 'Inaugural 2016 Haas suit when the team shocked F1 by scoring points on debut in Australia.',
        primary: '#3f3f46',
        secondary: '#dc2626',
        trim: '#f4f4f5',
        belt: '#18181b',
        pattern: 'sidepanels'
      },
      {
        id: 'haa-2019',
        year: '2019',
        name: 'Black & Gold Spec',
        story: 'Dramatic black-and-gold race suit reminiscent of classic 1970s motorsport liveries.',
        primary: '#111113',
        secondary: '#eab308',
        trim: '#d4d4d8',
        belt: '#eab308',
        pattern: 'stripes'
      },
      {
        id: 'haa-2026',
        year: '2026',
        name: 'Crisp White & Crimson',
        story: 'Clean broadcast-white race suit slashed with bold Haas red & matte black paneling.',
        primary: '#f1f5f9',
        secondary: '#18181b',
        trim: '#e10600',
        belt: '#e10600',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'haa-h-2018',
        year: '2018',
        name: 'Stars & Stripes Red',
        story: 'Clean white American racing shell with sharp crimson & navy speed lines.',
        base: '#f8fafc',
        stripe1: '#e10600',
        stripe2: '#1e3a8a',
        visor: '#dc2626',
        pattern: 'bands'
      },
      {
        id: 'haa-h-2022',
        year: '2022',
        name: 'Viking Steel Matte',
        story: 'Dark gunmetal shell with bold crimson visor strip celebrating Haas’ pole position at Interlagos.',
        base: '#27272a',
        stripe1: '#e10600',
        stripe2: '#f8fafc',
        visor: '#ef4444',
        pattern: 'geo'
      },
      {
        id: 'haa-h-2026',
        year: '2026',
        name: 'Next-Gen Silver Carbon',
        story: 'Lightweight metallic silver with sharp vertical racing stripes.',
        base: '#cbd5e1',
        stripe1: '#18181b',
        stripe2: '#e10600',
        visor: '#111827',
        pattern: 'swoosh'
      }
    ]
  },
  {
    id: 'racingbulls',
    name: 'Racing Bulls',
    fullName: 'Visa Cash App Racing Bulls',
    engine: 'Red Bull Ford',
    base: 'Faenza, Italy',
    color: '#6692ff',
    secondary: '#162447',
    accent: '#ffffff',
    numberColor: '#ffffff',
    blurb: 'Faenza’s fearless talent factory charges into 2026 on Red Bull Ford power and crisp white-blue flair.',
    suits: [
      {
        id: 'rb-2008',
        year: '2008',
        name: 'Toro Rosso Monza Blue',
        story: 'Dark metallic blue suit echoing the famous 2008 wet-weather miracle victory at Monza.',
        primary: '#1e2959',
        secondary: '#dc2626',
        trim: '#eab308',
        belt: '#dc2626',
        pattern: 'retro'
      },
      {
        id: 'rb-2020',
        year: '2020',
        name: 'AlphaTauri Monochrome',
        story: 'Fashion-house crisp white & deep navy suit celebrating the unforgettable 2020 Monza win.',
        primary: '#f8fafc',
        secondary: '#141d38',
        trim: '#94a3b8',
        belt: '#141d38',
        pattern: 'chevron'
      },
      {
        id: 'rb-2026',
        year: '2026',
        name: 'Cobalt Hyper White',
        story: 'Vibrant electric royal blue & clean white suit honoring Faenza’s modern street-style era.',
        primary: '#2563eb',
        secondary: '#f8fafc',
        trim: '#e11d48',
        belt: '#ffffff',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'rb-h-2008',
        year: '2008',
        name: 'Monza Silver Storm',
        story: 'Silver & red charging-bull helmet echoing Faenza’s first Grand Prix victory.',
        base: '#cbd5e1',
        stripe1: '#dc2626',
        stripe2: '#1e3a8a',
        visor: '#ef4444',
        pattern: 'swoosh'
      },
      {
        id: 'rb-h-2021',
        year: '2021',
        name: 'Japanese Blossom White',
        story: 'Minimalist white shell with crisp vermilion & blue geometric petals.',
        base: '#f8fafc',
        stripe1: '#e11d48',
        stripe2: '#2563eb',
        visor: '#3b82f6',
        pattern: 'geo'
      },
      {
        id: 'rb-h-2026',
        year: '2026',
        name: 'Electric Cobalt Halo',
        story: 'Bright azure lid with neon white speed-bars made for night circuits.',
        base: '#1d4ed8',
        stripe1: '#f8fafc',
        stripe2: '#facc15',
        visor: '#60a5fa',
        pattern: 'bands'
      }
    ]
  },
  {
    id: 'williams',
    name: 'Williams',
    fullName: 'Atlassian Williams Racing',
    engine: 'Mercedes',
    base: 'Grove, UK',
    color: '#1868db',
    secondary: '#0b1936',
    accent: '#00a3e0',
    numberColor: '#ffffff',
    blurb: 'Grove’s legendary 9-time Constructors’ champions march forward with renewed speed & sharp blue aero.',
    suits: [
      {
        id: 'wil-1992',
        year: '1992',
        name: 'FW14B Active Legend',
        story: 'Iconic royal blue, sunburst yellow & white suit from Williams’ dominant 1992 title season.',
        primary: '#1e40af',
        secondary: '#facc15',
        trim: '#ffffff',
        belt: '#e10600',
        pattern: 'chevron'
      },
      {
        id: 'wil-1996',
        year: '1996',
        name: 'Grove White & Royal',
        story: 'Crisp championship white suit with deep blue & gold trim worn in the mid-90s dynasty.',
        primary: '#f8fafc',
        secondary: '#1d4ed8',
        trim: '#eab308',
        belt: '#1d4ed8',
        pattern: 'sidepanels'
      },
      {
        id: 'wil-2014',
        year: '2014',
        name: 'Martini Heritage Stripe',
        story: 'Timeless white race suit split by classic red, sky-blue and navy racing stripes.',
        primary: '#f1f5f9',
        secondary: '#e10600',
        trim: '#0284c7',
        belt: '#0f172a',
        pattern: 'stripes'
      },
      {
        id: 'wil-2026',
        year: '2026',
        name: 'Atlassian Cobalt Blue',
        story: 'Deep ocean navy fading to crisp electric cyan blue across shoulders and forearms.',
        primary: '#0f2c6c',
        secondary: '#00a3e0',
        trim: '#ffffff',
        belt: '#00a3e0',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'wil-h-1992',
        year: '1992',
        name: 'Red-Five Tricolor',
        story: 'Iconic dark navy, red & white bold stripes honoring Grove’s golden 1992 hero.',
        base: '#1e3a8a',
        stripe1: '#e10600',
        stripe2: '#f8fafc',
        visor: '#111827',
        pattern: 'bands'
      },
      {
        id: 'wil-h-1996',
        year: '1996',
        name: 'White Wing Classic',
        story: 'Clean midnight-blue lid topped with distinctive white feather-like vertical ticks.',
        base: '#0f172a',
        stripe1: '#ffffff',
        stripe2: '#38bdf8',
        visor: '#0ea5e9',
        pattern: 'geo'
      },
      {
        id: 'wil-h-2026',
        year: '2026',
        name: 'Chilli Pepper Cobalt',
        story: 'Vibrant blue-and-red racing shell honoring Williams’ bold new driver era.',
        base: '#1d4ed8',
        stripe1: '#ef4444',
        stripe2: '#facc15',
        visor: '#f97316',
        pattern: 'swoosh'
      }
    ]
  },
  {
    id: 'audi',
    name: 'Audi',
    fullName: 'Audi F1 Team',
    engine: 'Audi',
    base: 'Hinwil / Neuburg',
    color: '#ff2d00',
    secondary: '#17191c',
    accent: '#c0c4cc',
    numberColor: '#ffffff',
    blurb: 'The Four Rings officially enter Formula 1 in 2026 as a full factory team with titanium & lava-red style.',
    suits: [
      {
        id: 'aud-1936',
        year: '1936',
        name: 'Auto Union Silver Arrow',
        story: 'Historic pre-war German Silver Arrow cream-and-titanium homage to Audi’s motorsport roots.',
        primary: '#d4d8dd',
        secondary: '#374151',
        trim: '#dc2626',
        belt: '#4b3621',
        pattern: 'retro'
      },
      {
        id: 'aud-1993',
        year: '1993',
        name: 'Sauber Hinwil Black',
        story: 'All-black pioneering suit from Hinwil’s first Formula 1 season in 1993.',
        primary: '#111317',
        secondary: '#e5e7eb',
        trim: '#06b6d4',
        belt: '#e5e7eb',
        pattern: 'sidepanels'
      },
      {
        id: 'aud-2012',
        year: '2012',
        name: 'R18 Titanium Motorsport',
        story: 'Inspired by Audi’s legendary Le Mans-winning grey, white & crimson endurance suits.',
        primary: '#9ca3af',
        secondary: '#18181b',
        trim: '#ff2d00',
        belt: '#ff2d00',
        pattern: 'chevron'
      },
      {
        id: 'aud-2026',
        year: '2026',
        name: 'Audi Works Lava Red',
        story: 'Debut 2026 factory F1 suit fusing matte titanium, stealth carbon and razor-sharp lava red.',
        primary: '#23262c',
        secondary: '#ff2d00',
        trim: '#e5e7eb',
        belt: '#ff2d00',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'aud-h-1993',
        year: '1993',
        name: 'Hinwil Minimalist Silver',
        story: 'Sleek brushed silver lid with crimson center bar inspired by early Hinwil legends.',
        base: '#d1d5db',
        stripe1: '#18181b',
        stripe2: '#ff2d00',
        visor: '#111827',
        pattern: 'bands'
      },
      {
        id: 'aud-h-2014',
        year: '2014',
        name: 'Neuburg Endurance Black',
        story: 'Carbon-weave matte black shell with glowing red turbine accents.',
        base: '#18181b',
        stripe1: '#ff2d00',
        stripe2: '#e5e7eb',
        visor: '#ef4444',
        pattern: 'geo'
      },
      {
        id: 'aud-h-2026',
        year: '2026',
        name: 'Four-Rings Titanium',
        story: 'High-contrast titanium grey & lava-red factory lid built for Audi’s inaugural F1 season.',
        base: '#64748b',
        stripe1: '#ff2d00',
        stripe2: '#0f172a',
        visor: '#f97316',
        pattern: 'swoosh'
      }
    ]
  },
  {
    id: 'cadillac',
    name: 'Cadillac',
    fullName: 'Cadillac Formula 1 Team',
    engine: 'Ferrari',
    base: 'Fishers, USA / Silverstone',
    color: '#c9a227',
    secondary: '#12141a',
    accent: '#e5e7eb',
    numberColor: '#facc15',
    blurb: 'F1’s bold 11th team arrives in 2026 with General Motors heritage, V-Series grit & seasoned veterans.',
    suits: [
      {
        id: 'cad-1950',
        year: '1950',
        name: 'Le Mans Coupe Cream',
        story: 'Retro homage to Briggs Cunningham’s iconic white-and-blue Cadillac debut at Le Mans 1950.',
        primary: '#f3f1e7',
        secondary: '#1e3a8a',
        trim: '#c9a227',
        belt: '#4b3621',
        pattern: 'retro'
      },
      {
        id: 'cad-2004',
        year: '2004',
        name: 'V-Series Silver & Red',
        story: 'Inspired by Cadillac’s championship-winning metallic silver, black & crest-red GT suits.',
        primary: '#cbd5e1',
        secondary: '#111827',
        trim: '#dc2626',
        belt: '#c9a227',
        pattern: 'sidepanels'
      },
      {
        id: 'cad-2023',
        year: '2023',
        name: 'Hypercar Gold & Obsidian',
        story: 'Taken from the thunderous V-Series.R Hypercar endurance squad — pure matte gold & black.',
        primary: '#14161d',
        secondary: '#d4af37',
        trim: '#f8fafc',
        belt: '#d4af37',
        pattern: 'stripes'
      },
      {
        id: 'cad-2026',
        year: '2026',
        name: 'Cadillac F1 Crest Edition',
        story: 'Inaugural 2026 F1 suit featuring obsidian charcoal, championship gold & crisp crest trim.',
        primary: '#161922',
        secondary: '#c9a227',
        trim: '#38bdf8',
        belt: '#c9a227',
        pattern: 'modern'
      }
    ],
    helmets: [
      {
        id: 'cad-h-1950',
        year: '1950',
        name: 'Heritage Blue Stripes',
        story: 'Classic American racing white with twin royal-blue centerline bands.',
        base: '#f8fafc',
        stripe1: '#1d4ed8',
        stripe2: '#c9a227',
        visor: '#111827',
        pattern: 'bands'
      },
      {
        id: 'cad-h-2023',
        year: '2023',
        name: 'V-Series Gold Chrome',
        story: 'Black gloss shell lit up by sharp metallic gold V-crest chevrons.',
        base: '#111827',
        stripe1: '#eab308',
        stripe2: '#dc2626',
        visor: '#f59e0b',
        pattern: 'geo'
      },
      {
        id: 'cad-h-2026',
        year: '2026',
        name: 'Detroit Night Lights',
        story: 'Sleek silver-and-obsidian helmet made to gleam under Las Vegas & Miami floodlights.',
        base: '#334155',
        stripe1: '#c9a227',
        stripe2: '#e2e8f0',
        visor: '#eab308',
        pattern: 'swoosh'
      }
    ]
  }
];

window.F1_DATA.DRIVERS = [
  { id: 'norris', name: 'Lando Norris', code: 'NOR', num: 4, teamId: 'mclaren', flag: '🇬🇧 GBR', quote: '“Keep pushing — full send into Turn 1!”' },
  { id: 'piastri', name: 'Oscar Piastri', code: 'PIA', num: 81, teamId: 'mclaren', flag: '🇦🇺 AUS', quote: '“Ice cold under pressure.”' },
  { id: 'antonelli', name: 'Kimi Antonelli', code: 'ANT', num: 12, teamId: 'mercedes', flag: '🇮🇹 ITA', quote: '“Fearless pace from the first lap.”' },
  { id: 'russell', name: 'George Russell', code: 'RUS', num: 63, teamId: 'mercedes', flag: '🇬🇧 GBR', quote: '“Crisp lines, zero wasted tenths.”' },
  { id: 'leclerc', name: 'Charles Leclerc', code: 'LEC', num: 16, teamId: 'ferrari', flag: '🇲🇨 MON', quote: '“All in for the Tifosi!”' },
  { id: 'hamilton', name: 'Lewis Hamilton', code: 'HAM', num: 44, teamId: 'ferrari', flag: '🇬🇧 GBR', quote: '“Hammer time — leave nothing on the table.”' },
  { id: 'verstappen', name: 'Max Verstappen', code: 'VER', num: 3, teamId: 'redbull', flag: '🇳🇱 NED', quote: '“Simply lovely on the limit.”' },
  { id: 'hadjar', name: 'Isack Hadjar', code: 'HAD', num: 6, teamId: 'redbull', flag: '🇫🇷 FRA', quote: '“Late braking, big commitment.”' },
  { id: 'alonso', name: 'Fernando Alonso', code: 'ALO', num: 14, teamId: 'astonmartin', flag: '🇪🇸 ESP', quote: '“El Plan is always alive.”' },
  { id: 'stroll', name: 'Lance Stroll', code: 'STR', num: 18, teamId: 'astonmartin', flag: '🇨🇦 CAN', quote: '“Mega launches off the line.”' },
  { id: 'gasly', name: 'Pierre Gasly', code: 'GAS', num: 10, teamId: 'alpine', flag: '🇫🇷 FRA', quote: '“What a drive — keep the rhythm!”' },
  { id: 'colapinto', name: 'Franco Colapinto', code: 'COL', num: 43, teamId: 'alpine', flag: '🇦🇷 ARG', quote: '“Smooth courage on every street wall.”' },
  { id: 'ocon', name: 'Esteban Ocon', code: 'OCO', num: 31, teamId: 'haas', flag: '🇫🇷 FRA', quote: '“Relentless wheel-to-wheel fighter.”' },
  { id: 'bearman', name: 'Oliver Bearman', code: 'BEA', num: 87, teamId: 'haas', flag: '🇬🇧 GBR', quote: '“Zero fear in the high-speed sweeps.”' },
  { id: 'lawson', name: 'Liam Lawson', code: 'LAW', num: 30, teamId: 'racingbulls', flag: '🇳🇿 NZL', quote: '“Elbows out, nose inside.”' },
  { id: 'lindblad', name: 'Arvid Lindblad', code: 'LIN', num: 41, teamId: 'racingbulls', flag: '🇬🇧 GBR', quote: '“Next wave of pure raw speed.”' },
  { id: 'albon', name: 'Alex Albon', code: 'ALB', num: 23, teamId: 'williams', flag: '🇹🇭 THA', quote: '“Smooth tire care, bold overtakes.”' },
  { id: 'sainz', name: 'Carlos Sainz', code: 'SAI', num: 55, teamId: 'williams', flag: '🇪🇸 ESP', quote: '“Smooth operator mode activated.”' },
  { id: 'bortoleto', name: 'Gabriel Bortoleto', code: 'BOR', num: 5, teamId: 'audi', flag: '🇧🇷 BRA', quote: '“Bringing Brazilian flair to the Four Rings.”' },
  { id: 'hulkenberg', name: 'Nico Hülkenberg', code: 'HUL', num: 27, teamId: 'audi', flag: '🇩🇪 GER', quote: '“Qualifying laser precision.”' },
  { id: 'perez', name: 'Sergio Pérez', code: 'PER', num: 11, teamId: 'cadillac', flag: '🇲🇽 MEX', quote: '“Minister of Defense on the straights.”' },
  { id: 'bottas', name: 'Valtteri Bottas', code: 'BOT', num: 77, teamId: 'cadillac', flag: '🇫🇮 FIN', quote: '“Traditions. Clean lap, cold focus.”' }
];
