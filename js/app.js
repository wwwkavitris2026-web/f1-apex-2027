// APEX 2027 — Main UI Flow & State Controller

(function () {
  const { TEAMS, DRIVERS, CIRCUITS, LEVELS } = window.F1_DATA;
  const ART = window.F1_ART;
  const AUDIO = window.F1_AUDIO;
  const ENGINE = window.F1_ENGINE;

  const STORAGE_KEY = 'apex2027_save_v1';

  const state = {
    screen: 'controls', // Always start on Controls Guide before choosing/playing!
    controlsSeen: false,
    teamId: 'mclaren',
    driverId: 'norris',
    suitId: null,
    helmetId: null,
    driverFilter: 'team', // 'team' | 'all'
    driverSearch: '',
    calendarSort: 'difficulty', // 'difficulty' | 'round'
    sprintOnly: false,
    levelFilter: 'all',
    selectedCircuit: null,
    raceLaps: 3,
    viewMode: 'cockpit',
    records: {} // { [circuitId]: { bestLap, bestPos, medal } }
  };

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.teamId && TEAMS.some(t => t.id === saved.teamId)) state.teamId = saved.teamId;
      if (saved.driverId && DRIVERS.some(d => d.id === saved.driverId)) state.driverId = saved.driverId;
      if (saved.suitId) state.suitId = saved.suitId;
      if (saved.helmetId) state.helmetId = saved.helmetId;
      if (saved.records) state.records = saved.records;
    } catch (e) {}
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        teamId: state.teamId,
        driverId: state.driverId,
        suitId: state.suitId,
        helmetId: state.helmetId,
        records: state.records
      }));
    } catch (e) {}
  }

  function getTeam() {
    return TEAMS.find(t => t.id === state.teamId) || TEAMS[0];
  }

  function getDriver() {
    return DRIVERS.find(d => d.id === state.driverId) || DRIVERS[0];
  }

  function getSuit() {
    const team = getTeam();
    return team.suits.find(s => s.id === state.suitId) || team.suits[team.suits.length - 1];
  }

  function getHelmet() {
    const team = getTeam();
    return team.helmets.find(h => h.id === state.helmetId) || team.helmets[team.helmets.length - 1];
  }

  function ensureValidGear() {
    const team = getTeam();
    if (!team.suits.some(s => s.id === state.suitId)) {
      state.suitId = team.suits[team.suits.length - 1].id;
    }
    if (!team.helmets.some(h => h.id === state.helmetId)) {
      state.helmetId = team.helmets[team.helmets.length - 1].id;
    }
  }

  // Screen Navigation
  function goToScreen(name) {
    if (name !== 'race') {
      ENGINE.stop();
      document.getElementById('topbar').classList.remove('hidden-race');
    } else {
      document.getElementById('topbar').classList.add('hidden-race');
    }

    state.screen = name;
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    document.getElementById(`screen-${name}`).classList.add('active');

    // Update step pills
    const order = ['controls', 'team', 'driver', 'gear', 'circuits'];
    const curIdx = order.indexOf(name);
    document.querySelectorAll('.step-pill').forEach(btn => {
      const s = btn.dataset.screen;
      const idx = order.indexOf(s);
      btn.classList.toggle('active', s === name);
      btn.classList.toggle('done', idx < curIdx || (s === 'controls' && state.controlsSeen));
    });

    if (name === 'team') renderTeams();
    else if (name === 'driver') renderDrivers();
    else if (name === 'gear') renderGear();
    else if (name === 'circuits') renderCircuits();

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Render Teams (11 2026 Constructors)
  function renderTeams() {
    const grid = document.getElementById('teams-grid');
    const selectedTeam = getTeam();
    grid.innerHTML = TEAMS.map(t => {
      const drivers = DRIVERS.filter(d => d.teamId === t.id);
      const sel = t.id === selectedTeam.id ? 'selected' : '';
      return `
        <div class="team-card ${sel}" data-team="${t.id}" style="--team-color:${t.color}">
          <div class="team-card-top">
            <div>
              <div class="team-name">${t.name}</div>
              <div class="team-engine">PU: ${t.engine} · ${t.base}</div>
            </div>
            <div class="team-badge-num">${t.suits.length} Suits</div>
          </div>
          <div class="team-car-preview">${ART.carSVG(t, t.helmets[t.helmets.length - 1], 160)}</div>
          <div class="team-drivers-line">
            ${drivers.map(d => `<span class="mini-driver-pill">#${d.num} ${d.name}</span>`).join('')}
          </div>
          <div class="team-blurb">${t.blurb}</div>
        </div>
      `;
    }).join('');

    const badge = document.getElementById('team-selected-badge');
    badge.innerHTML = `<span class="team-dot" style="background:${selectedTeam.color}"></span> Selected: ${selectedTeam.name}`;
    document.getElementById('btn-to-driver').disabled = false;

    grid.querySelectorAll('.team-card').forEach(card => {
      card.addEventListener('click', () => {
        AUDIO.playClick();
        state.teamId = card.dataset.team;
        ensureValidGear();
        persist();
        renderTeams();
      });
    });
  }

  // Render Favorite Drivers (All 22 from 2026 — cosmetic only!)
  function renderDrivers() {
    const grid = document.getElementById('drivers-grid');
    const team = getTeam();
    const q = state.driverSearch.trim().toLowerCase();

    let list = [...DRIVERS];
    if (q) {
      list = list.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        String(d.num).includes(q)
      );
    }

    if (state.driverFilter === 'team') {
      list.sort((a, b) => {
        const am = a.teamId === team.id ? 0 : 1;
        const bm = b.teamId === team.id ? 0 : 1;
        return am - bm;
      });
    }

    grid.innerHTML = list.map(d => {
      const dt = TEAMS.find(t => t.id === d.teamId);
      const isMine = d.teamId === team.id;
      const sel = d.id === state.driverId ? 'selected' : '';
      return `
        <div class="driver-card ${sel} ${isMine ? 'my-team' : ''}" data-driver="${d.id}" data-num="${d.num}" style="--team-color:${dt.color}">
          <div class="driver-top">
            <span class="driver-code" style="color:${dt.color}">${d.code} #${d.num}</span>
            <span class="driver-flag">${d.flag}</span>
          </div>
          <div class="driver-name">${d.name}</div>
          <div class="driver-team-label">
            <span class="team-dot" style="background:${dt.color}"></span>
            ${dt.name}
          </div>
          <div class="driver-quote">${d.quote}</div>
          ${isMine ? '<span class="driver-myteam-tag">Your Team</span>' : ''}
        </div>
      `;
    }).join('');

    document.getElementById('btn-to-gear').disabled = !state.driverId;

    grid.querySelectorAll('.driver-card').forEach(card => {
      card.addEventListener('click', () => {
        AUDIO.playClick();
        state.driverId = card.dataset.driver;
        persist();
        renderDrivers();
      });
    });
  }

  // Render Historical Race Suits & Helmets
  function renderGear() {
    ensureValidGear();
    const team = getTeam();
    const driver = getDriver();
    const suit = getSuit();
    const helmet = getHelmet();

    document.getElementById('gear-subtitle').textContent =
      `Authentic historical race suits & helmets worn by ${team.name} (and its real F1 lineage). Your helmet shows live inside your car on track!`;

    // Live Showcase
    const tag = document.getElementById('showcase-team-tag');
    tag.textContent = `${team.name.toUpperCase()} · ${suit.year} / ${helmet.year}`;
    tag.style.color = team.color;
    document.getElementById('showcase-suit-svg').innerHTML = ART.suitSVG(suit, 210);
    document.getElementById('showcase-helmet-svg').innerHTML = ART.helmetSVG(helmet, 118);
    document.getElementById('showcase-car-svg').innerHTML = ART.carSVG(team, helmet, 152);
    document.getElementById('showcase-suit-name').textContent = `${suit.year} · ${suit.name}`;
    document.getElementById('showcase-helmet-name').textContent = `${helmet.year} · ${helmet.name}`;
    document.getElementById('showcase-driver-name').textContent = `${driver.name} #${driver.num} (Fan)`;

    // Suits Grid
    const suitsGrid = document.getElementById('suits-grid');
    suitsGrid.innerHTML = team.suits.map(s => `
      <div class="gear-card ${s.id === suit.id ? 'selected' : ''}" data-suit="${s.id}">
        <div class="gear-art">${ART.suitSVG(s, 98)}</div>
        <span class="gear-year">${s.year} REAL ERA</span>
        <div class="gear-name">${s.name}</div>
        <div class="gear-story">${s.story}</div>
      </div>
    `).join('');

    suitsGrid.querySelectorAll('.gear-card').forEach(el => {
      el.addEventListener('click', () => {
        AUDIO.playClick();
        state.suitId = el.dataset.suit;
        persist();
        renderGear();
      });
    });

    // Helmets Grid
    const helmGrid = document.getElementById('helmets-grid');
    helmGrid.innerHTML = team.helmets.map(h => `
      <div class="gear-card ${h.id === helmet.id ? 'selected' : ''}" data-helmet="${h.id}">
        <div class="gear-art">${ART.helmetSVG(h, 96)}</div>
        <span class="gear-year">${h.year} REAL ERA</span>
        <div class="gear-name">${h.name}</div>
        <div class="gear-story">${h.story}</div>
      </div>
    `).join('');

    helmGrid.querySelectorAll('.gear-card').forEach(el => {
      el.addEventListener('click', () => {
        AUDIO.playClick();
        state.helmetId = el.dataset.helmet;
        persist();
        renderGear();
      });
    });
  }

  // Render 2027 Calendar & Difficulty Tiers
  function renderCircuits() {
    const team = getTeam();
    const driver = getDriver();
    const suit = getSuit();
    const helmet = getHelmet();

    document.getElementById('paddock-summary-chip').innerHTML = `
      <span class="team-dot" style="background:${team.color}"></span>
      <span>${team.name}</span>
      <span style="color:var(--text-muted)">·</span>
      <span style="color:var(--gold)">★ ${driver.code}</span>
      <span style="color:var(--text-muted)">·</span>
      <span style="color:var(--text-dim)">${suit.year}/${helmet.year}</span>
    `;

    let list = [...CIRCUITS];
    if (state.sprintOnly) list = list.filter(c => c.sprint);
    if (state.levelFilter !== 'all') list = list.filter(c => c.level === Number(state.levelFilter));

    const container = document.getElementById('circuits-container');

    const cardHTML = (c) => {
      const lvl = LEVELS[c.level];
      const rec = state.records[c.id];
      const medalTxt = rec
        ? (rec.medal === 'gold' ? '🥇 P1' : rec.medal === 'silver' ? '🥈 Podium' : rec.medal === 'bronze' ? '🥉 Finished' : `P${rec.bestPos}`)
        : 'Unraced';
      return `
        <div class="circuit-card" data-cid="${c.id}">
          <div class="circuit-card-top">
            <span class="round-tag">R${String(c.round).padStart(2, '0')} · ${c.date.replace(', 2027', '')}</span>
            <div class="badge-row">
              ${c.sprint ? '<span class="sprint-badge">Sprint</span>' : ''}
              ${c.timeOfDay === 'Night' || c.timeOfDay === 'Twilight' ? `<span class="night-badge">🌙 ${c.timeOfDay}</span>` : ''}
            </div>
          </div>
          <div class="circuit-map-box">${ART.circuitCardHeroHTML(c, false)}</div>
          <div class="circuit-gp">${c.flag} ${c.gp}</div>
          <div class="circuit-sub">${c.name}</div>
          <div class="circuit-meta-row">
            <span class="tier-badge tier-${c.level}">${lvl.label}</span>
            <span>${c.length} · ${c.turns}T</span>
            <span class="medal-chip">${medalTxt}</span>
          </div>
        </div>
      `;
    };

    if (state.calendarSort === 'difficulty') {
      const tiers = [1, 2, 3, 4, 5].filter(lv => list.some(c => c.level === lv));
      container.innerHTML = tiers.map(lv => {
        const info = LEVELS[lv];
        const group = list.filter(c => c.level === lv).sort((a, b) => a.round - b.round);
        return `
          <div class="tier-section">
            <div class="tier-header">
              <div class="tier-title">
                <span class="tier-badge tier-${lv}">LEVEL ${lv}</span>
                <span>${info.name} Circuits</span>
              </div>
              <div class="tier-desc">${info.desc}</div>
            </div>
            <div class="circuits-grid">${group.map(cardHTML).join('')}</div>
          </div>
        `;
      }).join('') || '<p class="sub-text">No circuits match this filter.</p>';
    } else {
      list.sort((a, b) => a.round - b.round);
      container.innerHTML = `
        <div class="tier-section">
          <div class="tier-header">
            <div class="tier-title">Official 2027 F1 Calendar (${list.length} Races)</div>
            <div class="tier-desc">March 12 – December 12, 2027 · 10 Sprint Weekends</div>
          </div>
          <div class="circuits-grid">${list.map(cardHTML).join('')}</div>
        </div>
      `;
    }

    container.querySelectorAll('.circuit-card').forEach(el => {
      el.addEventListener('click', () => {
        AUDIO.playClick();
        const cid = el.dataset.cid;
        const circuit = CIRCUITS.find(c => c.id === cid);
        if (circuit) openBriefing(circuit);
      });
    });
  }

  // Briefing Modal
  function openBriefing(circuit) {
    state.selectedCircuit = circuit;
    const lvl = LEVELS[circuit.level];
    const rec = state.records[circuit.id];

    document.getElementById('briefing-map-svg').innerHTML = ART.circuitCardHeroHTML(circuit, true);
    document.getElementById('briefing-badges').innerHTML = `
      <span class="tier-badge tier-${circuit.level}">${lvl.label}</span>
      <span class="round-tag" style="padding:3px 8px;background:rgba(255,255,255,0.06);border-radius:6px;">ROUND ${circuit.round} · ${circuit.date}</span>
      ${circuit.sprint ? '<span class="sprint-badge">2027 Sprint Weekend</span>' : ''}
      ${circuit.overpass ? '<span class="sprint-badge" style="color:#38bdf8;border-color:#38bdf8;background:rgba(56,189,248,0.14)">Figure-8 Overpass</span>' : ''}
    `;
    document.getElementById('briefing-title').textContent = `${circuit.flag} ${circuit.gp}`;
    document.getElementById('briefing-circuit-name').textContent = `${circuit.name} · ${circuit.city}`;
    document.getElementById('briefing-desc').textContent = circuit.desc;

    document.getElementById('briefing-stats').innerHTML = `
      <div class="stat-cell"><div class="sk">Track Length</div><div class="sv">${circuit.length}</div></div>
      <div class="stat-cell"><div class="sk">Corners / Walls</div><div class="sv">${circuit.turns}T · ${circuit.wallType === 'street' ? 'Tight Barriers' : circuit.wallType === 'semi-street' ? 'Mixed Walls' : 'Wide Runoff'}</div></div>
      <div class="stat-cell"><div class="sk">Real Lap Record</div><div class="sv">${circuit.record}</div></div>
      <div class="stat-cell"><div class="sk">Your Best Lap</div><div class="sv" style="color:var(--gold)">${rec && isFinite(rec.bestLap) ? ENGINE.formatTime(rec.bestLap) : '—'}</div></div>
    `;

    document.getElementById('briefing-corners-list').innerHTML =
      circuit.corners.map(cn => `<span class="corner-tag">${cn}</span>`).join('');

    document.getElementById('briefing-modal').hidden = false;
  }

  function launchRace(circuit) {
    document.getElementById('briefing-modal').hidden = true;
    document.getElementById('finish-overlay').hidden = true;
    goToScreen('race');

    ENGINE.start({
      team: getTeam(),
      driver: getDriver(),
      suit: getSuit(),
      helmet: getHelmet(),
      circuit,
      laps: state.raceLaps,
      viewMode: state.viewMode,
      onFinish: handleRaceFinish
    });
  }

  function handleRaceFinish(summary) {
    const { circuit, position, totalCars, bestLap, totalTime, laps, results } = summary;
    const team = getTeam();
    const driver = getDriver();
    const suit = getSuit();
    const helmet = getHelmet();

    // Update saved records
    const prev = state.records[circuit.id] || { bestLap: Infinity, bestPos: 99, medal: 'none' };
    const newBestLap = Math.min(prev.bestLap || Infinity, isFinite(bestLap) ? bestLap : Infinity);
    const newBestPos = Math.min(prev.bestPos || 99, position);
    const medal = position === 1 ? 'gold' : (position <= 3 ? 'silver' : 'bronze');
    const rank = { gold: 3, silver: 2, bronze: 1, none: 0 };
    const bestMedal = rank[medal] > rank[prev.medal || 'none'] ? medal : prev.medal;
    state.records[circuit.id] = { bestLap: newBestLap, bestPos: newBestPos, medal: bestMedal };
    persist();

    const f1Pts = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
    const pts = laps === 1 ? 0 : (f1Pts[position - 1] || 0);

    document.getElementById('finish-eyebrow').textContent =
      laps === 1 ? 'TIME TRIAL COMPLETE' : (position === 1 ? 'CHECKERED FLAG · RACE WINNER!' : position <= 3 ? 'CHECKERED FLAG · PODIUM FINISH!' : 'CHECKERED FLAG');
    document.getElementById('finish-title').textContent =
      laps === 1 ? `HOTLAP: ${ENGINE.formatTime(bestLap)}` : `P${position} / ${totalCars}${position === 1 ? ' 🏆' : ''}`;
    document.getElementById('finish-sub').textContent = `${circuit.flag} ${circuit.gp} · ${circuit.name}`;

    document.getElementById('finish-driver-badge').innerHTML = `
      ${ART.helmetSVG(helmet, 78)}
      <div style="font-weight:900;font-size:13px;margin-top:4px;color:${team.color}">${team.name}</div>
      <div style="font-size:11px;color:var(--gold)">★ ${driver.name}</div>
      <div style="font-size:10px;color:var(--text-muted)">${suit.year} Suit · ${helmet.year} Lid</div>
    `;

    document.getElementById('finish-stats-grid').innerHTML = `
      <div class="stat-cell"><div class="sk">Total Race Time</div><div class="sv">${ENGINE.formatTime(totalTime)}</div></div>
      <div class="stat-cell"><div class="sk">Fastest Lap</div><div class="sv" style="color:#d8b4fe">${ENGINE.formatTime(bestLap)}</div></div>
      <div class="stat-cell"><div class="sk">F1 Points</div><div class="sv" style="color:var(--gold)">+${pts} PTS</div></div>
      <div class="stat-cell"><div class="sk">Circuit Medal</div><div class="sv">${medal === 'gold' ? '🥇 Gold' : medal === 'silver' ? '🥈 Silver' : '🥉 Finisher'}</div></div>
    `;

    document.getElementById('finish-classification').innerHTML = results.map(r => `
      <div class="fc-row ${r.isPlayer ? 'me' : ''}">
        <span class="fc-pos">P${r.pos}</span>
        <span class="hs-bar" style="background:${r.team.color}"></span>
        <span class="fc-team">${r.driverName} <small style="color:var(--text-muted)">· ${r.team.name}</small>${r.isPlayer ? ' (YOU)' : ''}</span>
        <span class="fc-time">${r.pos === 1 ? ENGINE.formatTime(r.time) : `+${(r.time - results[0].time).toFixed(2)}s`}</span>
      </div>
    `).join('');

    document.getElementById('finish-overlay').hidden = false;
  }

  function nextCircuitAfter(cur) {
    const byLvl = [...CIRCUITS].sort((a, b) => a.level - b.level || a.round - b.round);
    const idx = byLvl.findIndex(c => c.id === cur.id);
    return byLvl[(idx + 1) % byLvl.length];
  }

  // Event Wiring
  function bindEvents() {
    // Sound toggle buttons
    const syncMuteIcons = () => {
      const icon = AUDIO.isMuted() ? '🔇' : '🔊';
      document.getElementById('btn-sound-toggle').textContent = icon;
      document.getElementById('hud-btn-mute').textContent = icon;
    };
    syncMuteIcons();
    const toggleMute = () => { AUDIO.toggleMute(); syncMuteIcons(); };
    document.getElementById('btn-sound-toggle').addEventListener('click', toggleMute);
    document.getElementById('hud-btn-mute').addEventListener('click', toggleMute);

    document.getElementById('btn-controls-quick').addEventListener('click', () => {
      AUDIO.playClick();
      goToScreen('controls');
    });

    // Top step pills
    document.querySelectorAll('.step-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        goToScreen(btn.dataset.screen);
      });
    });

    // Generic nav buttons
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        goToScreen(btn.dataset.nav);
      });
    });

    // Flow CTAs
    document.getElementById('btn-enter-paddock').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      state.controlsSeen = true;
      goToScreen('team');
    });
    document.getElementById('btn-to-driver').addEventListener('click', () => { AUDIO.playClick(); goToScreen('driver'); });
    document.getElementById('btn-to-gear').addEventListener('click', () => { AUDIO.playClick(); goToScreen('gear'); });
    document.getElementById('btn-to-circuits').addEventListener('click', () => { AUDIO.playClick(); goToScreen('circuits'); });

    // Driver filters
    document.getElementById('driver-filter-team').addEventListener('click', (e) => {
      state.driverFilter = 'team';
      e.target.classList.add('active');
      document.getElementById('driver-filter-all').classList.remove('active');
      renderDrivers();
    });
    document.getElementById('driver-filter-all').addEventListener('click', (e) => {
      state.driverFilter = 'all';
      e.target.classList.add('active');
      document.getElementById('driver-filter-team').classList.remove('active');
      renderDrivers();
    });
    document.getElementById('driver-search').addEventListener('input', (e) => {
      state.driverSearch = e.target.value;
      renderDrivers();
    });

    // Calendar toolbar
    document.getElementById('sort-difficulty').addEventListener('click', (e) => {
      state.calendarSort = 'difficulty';
      e.target.classList.add('active');
      document.getElementById('sort-calendar').classList.remove('active');
      renderCircuits();
    });
    document.getElementById('sort-calendar').addEventListener('click', (e) => {
      state.calendarSort = 'round';
      e.target.classList.add('active');
      document.getElementById('sort-difficulty').classList.remove('active');
      renderCircuits();
    });
    document.getElementById('filter-sprint').addEventListener('click', (e) => {
      state.sprintOnly = !state.sprintOnly;
      e.target.classList.toggle('active', state.sprintOnly);
      renderCircuits();
    });
    document.querySelectorAll('#level-filter-pills .lvl-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#level-filter-pills .lvl-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.levelFilter = pill.dataset.lvl;
        renderCircuits();
      });
    });

    // Briefing modal
    document.getElementById('briefing-close').addEventListener('click', () => {
      document.getElementById('briefing-modal').hidden = true;
    });
    document.getElementById('briefing-modal').addEventListener('click', (e) => {
      if (e.target.id === 'briefing-modal') document.getElementById('briefing-modal').hidden = true;
    });
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.viewMode = btn.dataset.view;
      });
    });
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.raceLaps = Number(btn.dataset.laps);
      });
    });
    document.getElementById('btn-launch-race').addEventListener('click', () => {
      if (state.selectedCircuit) launchRace(state.selectedCircuit);
    });

    // HUD buttons
    document.getElementById('hud-btn-view').addEventListener('click', () => ENGINE.toggleViewMode());
    document.getElementById('hud-btn-halo').addEventListener('click', () => ENGINE.toggleHalo());
    document.getElementById('hud-btn-cam').addEventListener('click', () => ENGINE.cycleCamera());
    document.getElementById('hud-btn-restart').addEventListener('click', () => ENGINE.restart());
    document.getElementById('hud-btn-pause').addEventListener('click', () => ENGINE.togglePause());

    // Pause menu
    document.getElementById('btn-resume').addEventListener('click', () => ENGINE.togglePause());
    document.getElementById('btn-pause-restart').addEventListener('click', () => ENGINE.restart());
    document.getElementById('btn-pause-circuits').addEventListener('click', () => goToScreen('circuits'));

    // Finish menu
    document.getElementById('btn-finish-retry').addEventListener('click', () => ENGINE.restart());
    document.getElementById('btn-finish-calendar').addEventListener('click', () => goToScreen('circuits'));
    document.getElementById('btn-finish-next').addEventListener('click', () => {
      const next = nextCircuitAfter(state.selectedCircuit || CIRCUITS[0]);
      launchRace(next);
    });

    // Global keyboard controls
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyM' && !e.target.matches('input')) {
        toggleMute();
        return;
      }
      if (e.key === '?' && state.screen !== 'race') {
        goToScreen('controls');
        return;
      }
      if (state.screen === 'race') ENGINE.setKeyFromEvent(e, true);
    });
    window.addEventListener('keyup', (e) => {
      if (state.screen === 'race') ENGINE.setKeyFromEvent(e, false);
    });
    window.addEventListener('resize', () => ENGINE.resize());

    // Touch controls
    const bindTouch = (id, keyName) => {
      const el = document.getElementById(id);
      if (!el) return;
      const on = (e) => { e.preventDefault(); AUDIO.unlock(); ENGINE.setTouchKey(keyName, true); };
      const off = (e) => { e.preventDefault(); ENGINE.setTouchKey(keyName, false); };
      el.addEventListener('touchstart', on, { passive: false });
      el.addEventListener('touchend', off, { passive: false });
      el.addEventListener('touchcancel', off, { passive: false });
      el.addEventListener('mousedown', on);
      el.addEventListener('mouseup', off);
      el.addEventListener('mouseleave', off);
    };
    bindTouch('tc-left', 'left');
    bindTouch('tc-right', 'right');
    bindTouch('tc-gas', 'up');
    bindTouch('tc-brake', 'down');
    bindTouch('tc-boost', 'boost');
  }

  // Boot — ALWAYS show Controls Guide first before choosing/playing
  loadSave();
  ensureValidGear();
  bindEvents();
  goToScreen('controls');
})();
