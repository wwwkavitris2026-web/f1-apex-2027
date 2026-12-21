// Procedural SVG art generators for Historic Race Suits, Helmets, F1 Cars & Circuit Maps

window.F1_ART = (function () {
  function catmullRomClosed(pts, stepsPerSeg) {
    const out = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % n];
      const p3 = pts[(i + 2) % n];
      for (let s = 0; s < stepsPerSeg; s++) {
        const t = s / stepsPerSeg;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (
          (2 * p1[0]) +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
        );
        const y = 0.5 * (
          (2 * p1[1]) +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
        );
        out.push([x, y]);
      }
    }
    return out;
  }

  // Gorgeous daytime / sunset / night scenic landscape SVG banner for EVERY 2027 circuit
  function circuitSceneSVG(circuit, compact) {
    const w = 400, h = 190;
    const t = circuit.theme || 'park-day';
    const isNight = circuit.timeOfDay === 'Night';
    const isSunset = circuit.timeOfDay === 'Sunset' || circuit.timeOfDay === 'Twilight';
    const cid = circuit.id;

    let skyTop = '#1f6fd6', skyMid = '#68b6f5', skyBot = '#cfefff', sunColor = '#fff7c2', sunX = 300, sunY = 48;
    let hill1 = '#387644', hill2 = '#285934', ground = '#2f6b39';

    if (cid === 'suzuka' || t === 'sakura-day') {
      skyTop = '#2d8bf0'; skyMid = '#8fd0ff'; skyBot = '#ffe5ee'; sunColor = '#fff6d6'; sunX = 82; sunY = 44;
      hill1 = '#4b9b59'; hill2 = '#2f7242'; ground = '#3f8a48';
    } else if (isNight) {
      if (t === 'vegas-night') {
        skyTop = '#0b0420'; skyMid = '#240b4a'; skyBot = '#611966'; sunColor = '#f472b6'; sunX = 305; sunY = 70;
        hill1 = '#1f103d'; hill2 = '#140928'; ground = '#161124';
      } else if (t === 'desert-night') {
        skyTop = '#090d1f'; skyMid = '#1b1e3d'; skyBot = '#573a2c'; sunColor = '#fef08a'; sunX = 315; sunY = 42;
        hill1 = '#4a3322'; hill2 = '#332217'; ground = '#261a12';
      } else {
        skyTop = '#050c20'; skyMid = '#0d1f44'; skyBot = '#1a3869'; sunColor = '#e0f2fe'; sunX = 320; sunY = 38;
        hill1 = '#132744'; hill2 = '#0a182e'; ground = '#101829';
      }
    } else if (isSunset) {
      skyTop = '#312e81'; skyMid = '#c2410c'; skyBot = '#fde047'; sunColor = '#fff7ad'; sunX = 200; sunY = 98;
      hill1 = '#5a3328'; hill2 = '#3b211a'; ground = '#432822';
    } else if (t === 'harbor-day' || t === 'marina-day') {
      skyTop = '#0284c7'; skyMid = '#38bdf8'; skyBot = '#bae6fd'; sunColor = '#fef9c3'; sunX = 310; sunY = 40;
      hill1 = '#4e9162'; hill2 = '#326f4d'; ground = '#0b6e99';
    } else if (t === 'desert-day') {
      skyTop = '#0ea5e9'; skyMid = '#7dd3fc'; skyBot = '#fef3c7'; sunColor = '#fef08a'; sunX = 290; sunY = 42;
      hill1 = '#c28f57'; hill2 = '#996a3b'; ground = '#b3824c';
    } else if (t === 'alpine-day') {
      skyTop = '#1d6ec9'; skyMid = '#6cb7f5'; skyBot = '#e2f4ff'; sunColor = '#fffbe6'; sunX = 300; sunY = 42;
      hill1 = '#3d9950'; hill2 = '#286e39'; ground = '#2f8241';
    } else if (t === 'island-day') {
      skyTop = '#1e7bd6'; skyMid = '#72bbf7'; skyBot = '#d7f0ff'; sunColor = '#fff8c9'; sunX = 95; sunY = 42;
      hill1 = '#377c45'; hill2 = '#235931'; ground = '#155e75';
    } else if (t === 'hills-day') {
      skyTop = '#2563eb'; skyMid = '#60a5fa'; skyBot = '#fef9c3'; sunColor = '#fef08a'; sunX = 280; sunY = 44;
      hill1 = '#658c38'; hill2 = '#446324'; ground = '#4e7029';
    }

    const gid = `sc-${cid}-${compact ? 'c' : 'b'}`;
    let extras = '';

    // Stars for night circuits
    if (isNight) {
      for (let s = 0; s < 22; s++) {
        const sx = (s * 47 + 19) % w;
        const sy = (s * 29 + 11) % 78;
        extras += `<circle cx="${sx}" cy="${sy}" r="${s % 3 === 0 ? 1.5 : 0.9}" fill="#ffffff" opacity="${0.45 + (s % 4) * 0.14}"/>`;
      }
    } else {
      // Soft fluffy sunlit clouds
      extras += `
        <g opacity="${isSunset ? 0.45 : 0.72}">
          <ellipse cx="95" cy="46" rx="34" ry="11" fill="#fff"/>
          <ellipse cx="115" cy="39" rx="22" ry="10" fill="#fff"/>
          <ellipse cx="265" cy="38" rx="30" ry="9" fill="#fff"/>
          <ellipse cx="288" cy="33" rx="18" ry="8" fill="#fff"/>
        </g>
      `;
    }

    // Circuit-specific iconic scenery!
    if (cid === 'suzuka') {
      extras += `
        <!-- Snow-capped Mt Fuji -->
        <polygon points="155,126 248,50 342,126" fill="#4b6b99"/>
        <polygon points="220,73 248,50 276,73 263,68 248,79 235,68" fill="#ffffff"/>
        <!-- Iconic white Suzuka Ferris Wheel -->
        <g transform="translate(88, 92)">
          <circle r="30" fill="none" stroke="#f8fafc" stroke-width="2.5" opacity="0.95"/>
          <circle r="24" fill="none" stroke="#fecdd3" stroke-width="1.2" opacity="0.8"/>
          <line x1="-30" y1="0" x2="30" y2="0" stroke="#fff" stroke-width="1"/>
          <line x1="0" y1="-30" x2="0" y2="30" stroke="#fff" stroke-width="1"/>
          <line x1="-21" y1="-21" x2="21" y2="21" stroke="#fff" stroke-width="1"/>
          <line x1="-21" y1="21" x2="21" y2="-21" stroke="#fff" stroke-width="1"/>
          <line x1="-14" y1="38" x2="0" y2="0" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="14" y1="38" x2="0" y2="0" stroke="#e2e8f0" stroke-width="2"/>
        </g>
        <!-- Rolling spring hills -->
        <path d="M0,126 Q95,96 200,118 T400,112 L400,190 L0,190 Z" fill="${hill1}"/>
        <path d="M0,142 Q120,122 250,140 T400,130 L400,190 L0,190 Z" fill="${hill2}"/>
        <!-- Lush Pink Sakura Cherry Blossom Trees -->
        <g>
          <rect x="26" y="132" width="5" height="24" fill="#5c3a21"/>
          <circle cx="28" cy="124" r="22" fill="#f9a8d4"/>
          <circle cx="16" cy="130" r="14" fill="#fbcfe8"/>
          <circle cx="42" cy="128" r="15" fill="#f472b6"/>
          <rect x="352" y="128" width="6" height="28" fill="#5c3a21"/>
          <circle cx="355" cy="118" r="25" fill="#f9a8d4"/>
          <circle cx="338" cy="126" r="16" fill="#f472b6"/>
          <circle cx="374" cy="126" r="17" fill="#fbcfe8"/>
          <!-- Scattered petals -->
          <circle cx="140" cy="108" r="2" fill="#fbcfe8"/>
          <circle cx="185" cy="90" r="2.2" fill="#f9a8d4"/>
          <circle cx="280" cy="102" r="2" fill="#fbcfe8"/>
          <circle cx="310" cy="132" r="2.4" fill="#f9a8d4"/>
        </g>
      `;
    } else if (t === 'harbor-day' || t === 'marina-day') {
      extras += `
        <path d="M0,118 Q100,72 210,104 T400,88 L400,132 L0,132 Z" fill="${hill1}"/>
        <!-- Riviera / Marina buildings -->
        <rect x="28" y="88" width="22" height="34" fill="#f5d0a9" rx="1"/>
        <rect x="54" y="78" width="26" height="44" fill="#e6a98a" rx="1"/>
        <rect x="85" y="92" width="18" height="30" fill="#fde68a" rx="1"/>
        <rect x="305" y="80" width="28" height="40" fill="#e5e7eb" rx="1"/>
        <rect x="338" y="90" width="32" height="30" fill="#fca5a5" rx="1"/>
        <!-- Sparkling Turquoise Harbor Water -->
        <rect x="0" y="122" width="400" height="68" fill="${ground}"/>
        <path d="M0,138 Q60,134 120,138 T240,138 T360,138" stroke="#7dd3fc" stroke-width="1.5" fill="none" opacity="0.65"/>
        <path d="M20,154 Q90,150 160,154 T310,154" stroke="#bae6fd" stroke-width="1.5" fill="none" opacity="0.5"/>
        <!-- Luxury White Yachts -->
        <polygon points="150,134 196,134 188,142 156,142" fill="#ffffff"/>
        <rect x="164" y="127" width="16" height="7" fill="#f1f5f9"/>
        <polygon points="248,144 282,144 276,150 252,150" fill="#ffffff"/>
        <rect x="259" y="139" width="11" height="5" fill="#e2e8f0"/>
      `;
    } else if (t === 'vegas-night') {
      extras += `
        <!-- Neon Sphere landmark -->
        <circle cx="298" cy="106" r="28" fill="#06b6d4" opacity="0.9"/>
        <circle cx="298" cy="106" r="22" fill="#f472b6" opacity="0.55"/>
        <ellipse cx="298" cy="106" rx="28" ry="8" fill="none" stroke="#fde047" stroke-width="2" opacity="0.8"/>
        <!-- Glowing Strip Skyline -->
        <rect x="20" y="72" width="24" height="72" fill="#1e1b4b" stroke="#f43f5e" stroke-width="1.2"/>
        <rect x="52" y="54" width="28" height="90" fill="#1e1b4b" stroke="#38bdf8" stroke-width="1.2"/>
        <rect x="88" y="84" width="22" height="60" fill="#1e1b4b" stroke="#facc15" stroke-width="1.2"/>
        <rect x="122" y="66" width="30" height="78" fill="#1e1b4b" stroke="#a855f7" stroke-width="1.2"/>
        <rect x="342" y="60" width="28" height="84" fill="#1e1b4b" stroke="#22c55e" stroke-width="1.2"/>
        <rect x="0" y="132" width="400" height="58" fill="${ground}"/>
        <line x1="0" y1="142" x2="400" y2="142" stroke="#f43f5e" stroke-width="2" opacity="0.65"/>
        <line x1="0" y1="152" x2="400" y2="152" stroke="#38bdf8" stroke-width="2" opacity="0.5"/>
      `;
    } else if (isNight) {
      extras += `
        <!-- City skyline / floodlight glow -->
        <rect x="22" y="82" width="22" height="58" fill="${hill1}"/>
        <rect x="48" y="58" width="24" height="82" fill="${hill2}"/>
        <rect x="78" y="76" width="18" height="64" fill="${hill1}"/>
        <rect x="292" y="62" width="26" height="78" fill="${hill2}"/>
        <rect x="326" y="48" width="22" height="92" fill="${hill1}"/>
        <rect x="354" y="78" width="24" height="62" fill="${hill2}"/>
        ${cid === 'singapore' ? `
          <!-- Marina Bay Sands + Flyer hint -->
          <rect x="148" y="68" width="10" height="62" fill="#334155"/>
          <rect x="172" y="68" width="10" height="62" fill="#334155"/>
          <rect x="196" y="68" width="10" height="62" fill="#334155"/>
          <rect x="138" y="62" width="78" height="8" rx="4" fill="#bae6fd"/>
          <circle cx="256" cy="96" r="24" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
        ` : ''}
        <rect x="0" y="128" width="400" height="62" fill="${ground}"/>
        <rect x="0" y="128" width="400" height="2" fill="#38bdf8" opacity="0.55"/>
      `;
    } else if (t === 'alpine-day') {
      extras += `
        <polygon points="10,130 95,52 178,130" fill="#64748b"/>
        <polygon points="75,70 95,52 115,70 103,65 95,74 86,66" fill="#fff"/>
        <polygon points="210,130 305,46 398,130" fill="#52657a"/>
        <polygon points="282,66 305,46 328,66 314,61 305,71 295,62" fill="#fff"/>
        <path d="M0,126 Q110,104 225,122 T400,114 L400,190 L0,190 Z" fill="${hill1}"/>
        <path d="M0,144 Q130,126 270,142 T400,134 L400,190 L0,190 Z" fill="${hill2}"/>
      `;
    } else {
      extras += `
        <path d="M0,120 Q110,82 225,112 T400,98 L400,190 L0,190 Z" fill="${hill1}"/>
        <path d="M0,138 Q125,116 260,138 T400,126 L400,190 L0,190 Z" fill="${hill2}"/>
        <!-- Lush trees framing edges -->
        <circle cx="32" cy="134" r="20" fill="#1b4d2a"/>
        <circle cx="62" cy="140" r="16" fill="#236334"/>
        <circle cx="348" cy="132" r="22" fill="#1b4d2a"/>
        <circle cx="378" cy="138" r="17" fill="#236334"/>
      `;
    }

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}"/>
            <stop offset="58%" stop-color="${skyMid}"/>
            <stop offset="100%" stop-color="${skyBot}"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#${gid})"/>
        <circle cx="${sunX}" cy="${sunY}" r="${isNight ? 18 : 26}" fill="${sunColor}" opacity="${isNight ? 0.85 : 0.92}"/>
        <circle cx="${sunX}" cy="${sunY}" r="${isNight ? 36 : 52}" fill="${sunColor}" opacity="0.22"/>
        ${extras}
      </svg>
    `;
  }

  function circuitCardHeroHTML(circuit, detailed) {
    const bgHTML = circuit.heroImage
      ? `<img class="hero-photo" src="${circuit.heroImage}" alt="${circuit.name}" loading="lazy" onerror="this.style.display='none'" />`
      : '';
    const sceneFallback = circuitSceneSVG(circuit, !detailed);
    const mapOverlay = circuitMapSVG(circuit, {
      detailed,
      width: detailed ? 420 : 230,
      height: detailed ? 300 : 122,
      transparent: true
    });
    return `
      <div class="circuit-hero-scene ${detailed ? 'detailed' : ''}">
        <div class="hero-svg-fallback">${sceneFallback}</div>
        ${bgHTML}
        <div class="hero-scrim"></div>
        <div class="hero-map-overlay">${mapOverlay}</div>
      </div>
    `;
  }

  function suitSVG(suit, size) {

    const h = size || 110;
    const w = Math.round(h * 0.72);
    const p = suit.primary;
    const s = suit.secondary;
    const t = suit.trim;
    const b = suit.belt || s;

    let overlay = '';
    if (suit.pattern === 'chevron') {
      overlay = `
        <path d="M26 52 L50 74 L74 52 L74 68 L50 90 L26 68 Z" fill="${s}"/>
        <path d="M26 70 L50 92 L74 70 L74 76 L50 98 L26 76 Z" fill="${t}"/>
      `;
    } else if (suit.pattern === 'sidepanels') {
      overlay = `
        <path d="M26 40 L37 44 L36 108 L26 108 Z" fill="${s}"/>
        <path d="M74 40 L63 44 L64 108 L74 108 Z" fill="${s}"/>
        <rect x="48" y="34" width="4" height="58" fill="${t}" opacity="0.85"/>
      `;
    } else if (suit.pattern === 'stripes') {
      overlay = `
        <rect x="38" y="30" width="9" height="106" fill="${s}"/>
        <rect x="49" y="30" width="4" height="106" fill="${t}"/>
      `;
    } else if (suit.pattern === 'retro') {
      overlay = `
        <rect x="26" y="48" width="48" height="12" fill="${s}"/>
        <rect x="26" y="60" width="48" height="4" fill="${t}"/>
        <path d="M49 30 L49 112" stroke="${t}" stroke-width="2" stroke-dasharray="3 3" opacity="0.7"/>
      `;
    } else {
      // modern
      overlay = `
        <path d="M25 36 L44 50 L44 104 L26 104 Z" fill="${s}" opacity="0.95"/>
        <path d="M75 36 L56 50 L56 104 L74 104 Z" fill="${s}" opacity="0.95"/>
        <path d="M36 44 L50 58 L64 44" stroke="${t}" stroke-width="3" fill="none"/>
        <rect x="25" y="102" width="50" height="5" fill="${t}"/>
      `;
    }

    return `
      <svg viewBox="0 0 100 150" width="${w}" height="${h}" role="img" aria-label="${suit.name}">
        <!-- Shadow -->
        <ellipse cx="50" cy="143" rx="26" ry="4" fill="rgba(0,0,0,0.4)"/>
        <!-- Sleeves -->
        <path d="M27 32 L12 72 L22 77 L32 48 Z" fill="${p}" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <path d="M73 32 L88 72 L78 77 L68 48 Z" fill="${p}" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <!-- Shoulder epaulets -->
        <path d="M26 28 L42 25 L40 34 L25 36 Z" fill="${s}"/>
        <path d="M74 28 L58 25 L60 34 L75 36 Z" fill="${s}"/>
        <!-- Gloves -->
        <path d="M11 71 L8 82 L17 85 L22 76 Z" fill="${t}"/>
        <path d="M89 71 L92 82 L83 85 L78 76 Z" fill="${t}"/>
        <!-- Torso & Legs -->
        <path d="M27 28 Q50 20 73 28 L76 88 L72 132 L54 132 L50 96 L46 132 L28 132 L24 88 Z" fill="${p}" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
        <!-- Clip overlays to body -->
        <clipPath id="suit-clip-${suit.id}">
          <path d="M27 28 Q50 20 73 28 L76 88 L72 132 L54 132 L50 96 L46 132 L28 132 L24 88 Z"/>
        </clipPath>
        <g clip-path="url(#suit-clip-${suit.id})">
          ${overlay}
          <!-- Knee pads -->
          <rect x="29" y="106" width="14" height="10" rx="3" fill="${s}" opacity="0.55"/>
          <rect x="57" y="106" width="14" height="10" rx="3" fill="${s}" opacity="0.55"/>
        </g>
        <!-- Collar & Zip -->
        <path d="M39 24 L50 32 L61 24 L58 19 Q50 23 42 19 Z" fill="${s}" stroke="${t}" stroke-width="1.2"/>
        <line x1="50" y1="31" x2="50" y2="90" stroke="rgba(0,0,0,0.45)" stroke-width="1.8"/>
        <!-- Race Belt -->
        <rect x="25" y="76" width="50" height="8" rx="2" fill="${b}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
        <rect x="44" y="75" width="12" height="10" rx="2" fill="#e5e7eb" opacity="0.88"/>
        <!-- Sponsor badge boxes -->
        <rect x="33" y="42" width="11" height="4" rx="1" fill="#ffffff" opacity="0.72"/>
        <rect x="56" y="42" width="11" height="4" rx="1" fill="#ffffff" opacity="0.72"/>
        <!-- Boots -->
        <path d="M28 131 L46 131 L45 141 L24 141 Z" fill="${s}" stroke="${t}" stroke-width="1"/>
        <path d="M54 131 L72 131 L76 141 L55 141 Z" fill="${s}" stroke="${t}" stroke-width="1"/>
        <!-- Subtle sheen -->
        <path d="M31 32 Q36 60 32 95" stroke="rgba(255,255,255,0.22)" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  function helmetSVG(helmet, size) {
    const w = size || 100;
    const h = Math.round(w * 0.86);
    const base = helmet.base;
    const s1 = helmet.stripe1;
    const s2 = helmet.stripe2;
    const visor = helmet.visor || '#111827';

    let art = '';
    if (helmet.pattern === 'bands') {
      art = `
        <path d="M12 46 L108 46 L108 58 L12 58 Z" fill="${s1}"/>
        <path d="M12 58 L108 58 L108 65 L12 65 Z" fill="${s2}"/>
      `;
    } else if (helmet.pattern === 'swoosh') {
      art = `
        <path d="M10 68 Q45 25 106 38 L106 54 Q52 46 18 82 Z" fill="${s1}"/>
        <path d="M16 80 Q58 52 108 66 L104 82 Q60 72 28 92 Z" fill="${s2}"/>
      `;
    } else {
      // geo
      art = `
        <polygon points="10,20 75,18 46,62 8,54" fill="${s1}"/>
        <polygon points="48,58 108,34 110,66 56,82" fill="${s2}"/>
        <polygon points="16,74 62,68 48,92 22,88" fill="${s1}" opacity="0.85"/>
      `;
    }

    return `
      <svg viewBox="0 0 120 104" width="${w}" height="${h}" role="img" aria-label="${helmet.name}">
        <defs>
          <clipPath id="helm-clip-${helmet.id}">
            <path d="M22 86 C10 66, 12 30, 42 16 C68 4, 98 16, 106 42 C110 56, 106 76, 94 84 L62 92 C40 94, 28 92, 22 86 Z"/>
          </clipPath>
          <linearGradient id="visor-g-${helmet.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${visor}"/>
            <stop offset="55%" stop-color="#0a0e14"/>
            <stop offset="100%" stop-color="${visor}"/>
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="60" cy="96" rx="38" ry="5" fill="rgba(0,0,0,0.4)"/>
        <!-- Rear aero spoiler -->
        <path d="M18 42 L6 46 L14 66 L26 62 Z" fill="${s1}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
        <!-- Main shell -->
        <path d="M22 86 C10 66, 12 30, 42 16 C68 4, 98 16, 106 42 C110 56, 106 76, 94 84 L62 92 C40 94, 28 92, 22 86 Z"
              fill="${base}" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <!-- Pattern clipped to shell -->
        <g clip-path="url(#helm-clip-${helmet.id})">
          ${art}
        </g>
        <!-- Top vent fins -->
        <rect x="44" y="13" width="22" height="5" rx="2.5" fill="rgba(255,255,255,0.4)"/>
        <!-- Visor opening -->
        <path d="M46 43 C64 36, 92 38, 105 46 L104 65 C88 68, 60 66, 44 60 Z"
              fill="url(#visor-g-${helmet.id})" stroke="#1f2937" stroke-width="2.5"/>
        <!-- Visor glare -->
        <path d="M52 46 Q74 41 96 47" stroke="rgba(255,255,255,0.55)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M56 54 Q66 52 72 54" stroke="rgba(255,255,255,0.25)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Visor strip -->
        <path d="M47 43 C64 37, 91 39, 104 46 L103 50 C90 44, 64 43, 48 48 Z" fill="${s1}" opacity="0.9"/>
        <!-- Chin guard -->
        <path d="M36 68 L64 74 L96 70" stroke="rgba(0,0,0,0.35)" stroke-width="2" fill="none"/>
        <!-- Glossy highlight -->
        <path d="M32 28 C44 17, 68 14, 82 22" stroke="rgba(255,255,255,0.42)" stroke-width="4" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  function carSVG(team, helmet, width) {
    const w = width || 150;
    const h = Math.round(w * 0.44);
    const c1 = team.color;
    const c2 = team.secondary || '#111827';
    const c3 = team.accent || '#ffffff';
    const hColor = helmet ? helmet.base : c3;
    const hStripe = helmet ? helmet.stripe1 : c1;

    return `
      <svg viewBox="0 0 220 96" width="${w}" height="${h}" role="img" aria-label="${team.name} F1 Car">
        <!-- Tires (Front right/left, Rear right/left) -->
        <rect x="148" y="8" width="32" height="17" rx="5" fill="#15171c" stroke="#374151" stroke-width="1"/>
        <rect x="148" y="71" width="32" height="17" rx="5" fill="#15171c" stroke="#374151" stroke-width="1"/>
        <rect x="28" y="6" width="36" height="20" rx="5" fill="#15171c" stroke="#374151" stroke-width="1"/>
        <rect x="28" y="70" width="36" height="20" rx="5" fill="#15171c" stroke="#374151" stroke-width="1"/>
        <!-- Soft/Medium red tire sidewall ring hint -->
        <line x1="154" y1="9" x2="174" y2="9" stroke="#e10600" stroke-width="2"/>
        <line x1="154" y1="87" x2="174" y2="87" stroke="#e10600" stroke-width="2"/>
        <!-- Suspension wishbones -->
        <path d="M164 25 L154 44 M164 71 L154 52 M46 26 L56 42 M46 70 L56 54" stroke="#2c3340" stroke-width="3.2"/>
        <!-- Rear wing -->
        <rect x="10" y="14" width="18" height="68" rx="3" fill="${c2}" stroke="${c3}" stroke-width="1.2"/>
        <rect x="12" y="18" width="14" height="60" rx="2" fill="${c1}" opacity="0.85"/>
        <!-- Floor / diffuser -->
        <path d="M52 24 L132 28 L132 68 L52 72 Z" fill="#0d0f14"/>
        <!-- Main body & nose -->
        <path d="M26 42 L84 30 C114 27, 134 38, 178 41 L206 44 L208 48 L206 52 L178 55 C134 58, 114 69, 84 66 L26 54 Z"
              fill="${c1}" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        <!-- Sidepod accent -->
        <path d="M72 32 L116 32 C126 32, 132 41, 132 48 C132 55, 126 64, 116 64 L72 64 Z" fill="${c2}" opacity="0.72"/>
        <path d="M76 34 L120 38 M76 62 L120 58" stroke="${c3}" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Nose stripe -->
        <path d="M132 48 L204 48" stroke="${c3}" stroke-width="2.5"/>
        <!-- Front wing -->
        <path d="M192 14 L206 18 L210 48 L206 78 L192 82 L188 52 L188 44 Z" fill="${c2}" stroke="${c3}" stroke-width="1.2"/>
        <path d="M196 18 L202 20 L205 48 L202 76 L196 78" stroke="${c1}" stroke-width="3" fill="none"/>
        <!-- Cockpit & Halo -->
        <ellipse cx="110" cy="48" rx="18" ry="8.5" fill="#0b0d12"/>
        <!-- Driver Helmet -->
        <circle cx="106" cy="48" r="6.8" fill="${hColor}" stroke="#000" stroke-width="0.9"/>
        <path d="M106 42 L112 48 L106 54" stroke="${hStripe}" stroke-width="2.5" fill="none"/>
        <rect x="109" y="44.5" width="3.5" height="7" rx="1.5" fill="#0f172a"/>
        <!-- Halo bar -->
        <path d="M98 48 L124 48 M112 41 Q124 48 112 55" stroke="${c3}" stroke-width="1.8" fill="none" opacity="0.9"/>
        <!-- Engine cover shark fin -->
        <rect x="34" y="46.5" width="54" height="3" rx="1.5" fill="${c3}"/>
      </svg>
    `;
  }

  function circuitMapSVG(circuit, opts) {
    const detailed = opts && opts.detailed;
    const width = (opts && opts.width) || (detailed ? 420 : 230);
    const height = (opts && opts.height) || (detailed ? 300 : 112);

    const smooth = catmullRomClosed(circuit.points, detailed ? 10 : 6);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [x, y] of smooth) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }

    const pad = detailed ? 42 : 34;
    const bw = maxX - minX || 1;
    const bh = maxY - minY || 1;
    const scale = Math.min((width - pad * 2) / bw, (height - pad * 2) / bh);
    const ox = (width - bw * scale) / 2 - minX * scale;
    const oy = (height - bh * scale) / 2 - minY * scale;

    const mapPt = (p) => [p[0] * scale + ox, p[1] * scale + oy];
    const pts = smooth.map(mapPt);
    const n = pts.length;

    const toPath = (slice) => {
      if (slice.length < 2) return '';
      return 'M ' + slice.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ');
    };

    const fullPath = toPath(pts) + ' Z';
    const strokeW = detailed ? 10 : 5.5;

    // Sector splits (red, blue, yellow)
    const s1End = Math.floor(n * 0.33);
    const s2End = Math.floor(n * 0.66);
    const pS1 = toPath(pts.slice(0, s1End + 1));
    const pS2 = toPath(pts.slice(s1End, s2End + 1));
    const pS3 = toPath(pts.slice(s2End).concat([pts[0]]));

    // DRS green outer highlight
    let drsSVG = '';
    for (const [a, b] of (circuit.drs || [])) {
      const i0 = Math.floor(a * n);
      const i1 = Math.floor(b * n);
      const seg = [];
      for (let i = i0; i <= i1; i++) seg.push(pts[i % n]);
      if (seg.length > 1) {
        drsSVG += `<path d="${toPath(seg)}" fill="none" stroke="#22c55e" stroke-width="${detailed ? 3.5 : 2}" stroke-linecap="round" stroke-dasharray="${detailed ? '6 4' : '4 3'}" opacity="0.92"/>`;
      }
    }

    // Overpass bridge badge for Suzuka
    let bridgeSVG = '';
    if (circuit.overpass) {
      const bi = Math.floor(circuit.overpass.index * n);
      const span = Math.floor((circuit.overpass.span || 0.04) * n);
      const seg = [];
      for (let i = bi - span; i <= bi + span; i++) seg.push(pts[(i + n) % n]);
      bridgeSVG = `
        <path d="${toPath(seg)}" fill="none" stroke="#0b0d12" stroke-width="${strokeW + 8}" stroke-linecap="round"/>
        <path d="${toPath(seg)}" fill="none" stroke="#e2e8f0" stroke-width="${strokeW}" stroke-linecap="round"/>
      `;
    }

    // Start/finish checkered marker perpendicular to track tangent
    const p0 = pts[0];
    const p1 = pts[1];
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const tx = dx / len;
    const ty = dy / len;
    const half = detailed ? 11 : 7;

    const sfLine = `
      <line x1="${(p0[0] - nx * half).toFixed(1)}" y1="${(p0[1] - ny * half).toFixed(1)}"
            x2="${(p0[0] + nx * half).toFixed(1)}" y2="${(p0[1] + ny * half).toFixed(1)}"
            stroke="#ffffff" stroke-width="${detailed ? 4 : 2.5}"/>
      <polygon points="${(p0[0] + tx * (detailed ? 20 : 12)).toFixed(1)},${(p0[1] + ty * (detailed ? 20 : 12)).toFixed(1)} ${(p0[0] + tx * (detailed ? 10 : 5) + nx * (detailed ? 6 : 3.8)).toFixed(1)},${(p0[1] + ty * (detailed ? 10 : 5) + ny * (detailed ? 6 : 3.8)).toFixed(1)} ${(p0[0] + tx * (detailed ? 10 : 5) - nx * (detailed ? 6 : 3.8)).toFixed(1)},${(p0[1] + ty * (detailed ? 10 : 5) - ny * (detailed ? 6 : 3.8)).toFixed(1)}"
               fill="#facc15"/>
    `;

    // Detailed corner labels
    let cornerMarkers = '';
    if (detailed && circuit.corners && circuit.corners.length) {
      const count = Math.min(circuit.corners.length, 4);
      for (let k = 0; k < count; k++) {
        const frac = (k + 0.5) / count;
        const ci = Math.floor(frac * n);
        const cp = pts[ci];
        cornerMarkers += `
          <circle cx="${cp[0].toFixed(1)}" cy="${cp[1].toFixed(1)}" r="4.5" fill="#fff" stroke="#0b0d12" stroke-width="1.5"/>
          <text x="${cp[0].toFixed(1)}" y="${(cp[1] - 10).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="800" paint-order="stroke" stroke="#0b0d12" stroke-width="3">${circuit.corners[k]}</text>
        `;
      }
    }

    const themeTint = circuit.timeOfDay === 'Night'
      ? 'rgba(56, 189, 248, 0.14)'
      : circuit.timeOfDay === 'Sunset' || circuit.timeOfDay === 'Twilight'
        ? 'rgba(249, 115, 22, 0.14)'
        : 'rgba(22, 199, 132, 0.10)';

    const bgRect = (opts && opts.transparent) ? '' : `<rect x="0" y="0" width="${width}" height="${height}" rx="10" fill="${themeTint}" opacity="0.45"/>`;

    return `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%" style="max-width:${width}px;max-height:${height}px;" role="img" aria-label="${circuit.name} map">
        ${bgRect}
        <!-- Track glow / casing -->
        <path d="${fullPath}" fill="none" stroke="#0b0d12" stroke-width="${strokeW + (detailed ? 7 : 4)}" stroke-linejoin="round" stroke-linecap="round"/>
        ${detailed ? `
          <path d="${pS1}" fill="none" stroke="#ff4b4b" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="${pS2}" fill="none" stroke="#38bdf8" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="${pS3}" fill="none" stroke="#facc15" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
        ` : `
          <path d="${pS1}" fill="none" stroke="#ff4b4b" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="${pS2}" fill="none" stroke="#38bdf8" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="${pS3}" fill="none" stroke="#facc15" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
        `}
        ${bridgeSVG}
        ${drsSVG}
        ${sfLine}
        ${cornerMarkers}
      </svg>
    `;
  }

  return { catmullRomClosed, suitSVG, helmetSVG, carSVG, circuitMapSVG, circuitSceneSVG, circuitCardHeroHTML };
})();
