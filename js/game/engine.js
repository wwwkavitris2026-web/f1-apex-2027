// Real-time 60 FPS F1 Racing Engine — Arcade-Sim Physics, AI Field, DRS, Sparks, Skid Marks & Broadcast HUD

window.F1_ENGINE = (function () {
  let canvas = null;
  let ctx = null;
  let miniCanvas = null;
  let miniCtx = null;

  let track = null;
  let config = null; // { team, driver, suit, helmet, circuit, laps, onFinish }
  let cars = [];
  let player = null;
  let particles = [];
  let skids = [];

  let rafId = null;
  let lastTs = 0;
  let phase = 'idle'; // 'countdown' | 'racing' | 'paused' | 'finished'
  let countdownTimer = 0;
  let lastLightStep = -1;
  let raceElapsed = 0;

  let cam = { x: 0, y: 0, zoom: 0.92, mode: 1 }; // 0=Close, 1=Normal, 2=Wide TV
  const CAM_ZOOMS = [1.14, 0.88, 0.64];
  let viewMode = 'cockpit'; // 'cockpit' | 'topdown'
  let showHalo = true;
  let steerVisual = 0;
  let sakuraPetals = [];
  let shake = 0;

  const keys = {
    up: false, down: false, left: false, right: false, boost: false, drift: false
  };

  let hudTimer = 0;
  let sectorToastTimer = 0;
  let audioCurbCooldown = 0;

  function formatTime(sec) {
    if (!isFinite(sec) || sec <= 0) return '--:--.---';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec * 1000) % 1000);
    return `${m}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function normAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function createCar(opts) {
    const { isPlayer, team, driverName, driverCode, helmet, startSlot, skill } = opts;
    const nodes = track.nodes;
    const n = track.nodeCount;
    const backDist = 56 + startSlot * 34;
    const idxBack = (n - Math.round(backDist / track.segLen) + n) % n;
    const nd = nodes[idxBack];
    const side = (startSlot % 2 === 0 ? -1 : 1) * (track.halfWidth * 0.42);
    const x = nd.x + nd.nx * side;
    const y = nd.y + nd.ny * side;
    const angle = Math.atan2(nd.ty, nd.tx);

    return {
      isPlayer,
      team,
      driverName,
      driverCode,
      helmet,
      x, y, angle,
      speed: 0,
      vx: 0, vy: 0,
      nodeIdx: idxBack,
      lastFrac: nd.frac,
      lap: 1,
      totalProgress: -0.002 * (startSlot + 1),
      lapStart: 0,
      currentLapTime: 0,
      bestLap: Infinity,
      lastLap: 0,
      sectorTimes: [0, 0, 0],
      lastSectorIdx: 0,
      finished: false,
      finishTime: 0,
      boostEnergy: 100,
      boosting: false,
      offTrack: false,
      onCurb: false,
      wrongWay: false,
      gear: 1,
      rpmRatio: 0,
      skill: skill || 1.0,
      aiLaneOffset: (Math.random() - 0.5) * 0.42,
      aiLaneTimer: 2 + Math.random() * 3,
      prevWheelL: null,
      prevWheelR: null
    };
  }

  function setupGrid() {
    cars = [];
    particles = [];
    skids = [];

    const allTeams = window.F1_DATA.TEAMS;
    const allDrivers = window.F1_DATA.DRIVERS;
    const chosenTeam = config.team;
    const chosenDriver = config.driver;

    // Build 11 AI opponents (1 per rival team + teammate of chosen team)
    const aiPool = [];
    for (const t of allTeams) {
      const teamDrivers = allDrivers.filter(d => d.teamId === t.id);
      if (t.id === chosenTeam.id) {
        const mate = teamDrivers.find(d => d.id !== chosenDriver.id) || teamDrivers[0];
        aiPool.push({ team: t, driver: mate });
      } else {
        // Pick first driver or rotate by round for fun variety
        const pick = teamDrivers[config.circuit.round % teamDrivers.length] || teamDrivers[0];
        aiPool.push({ team: t, driver: pick });
      }
    }

    const basePace = config.circuit.aiPace || 0.92;
    // Shuffle AI slightly so each race grid feels alive
    aiPool.forEach((entry, i) => {
      const paceSpread = 1.03 - i * 0.015;
      const helmet = entry.team.helmets[0];
      cars.push(createCar({
        isPlayer: false,
        team: entry.team,
        driverName: entry.driver.name,
        driverCode: entry.driver.code,
        helmet,
        startSlot: i,
        skill: basePace * paceSpread
      }));
    });

    // Place player on P8 in Sprint/GP (exciting overtakes!) or P1 in Hotlap
    const playerSlot = config.laps === 1 ? 0 : Math.min(7, aiPool.length);
    if (config.laps === 1) {
      // Time trial: solo on track!
      cars = [];
    }
    player = createCar({
      isPlayer: true,
      team: chosenTeam,
      driverName: chosenDriver.name,
      driverCode: chosenDriver.code,
      helmet: config.helmet,
      startSlot: playerSlot,
      skill: 1.0
    });
    cars.push(player);

    // Center camera right on player car
    cam.x = player.x;
    cam.y = player.y;
    cam.zoom = CAM_ZOOMS[cam.mode];
  }

  function start(cfg) {
    config = cfg;
    canvas = document.getElementById('race-canvas');
    ctx = canvas.getContext('2d');
    miniCanvas = document.getElementById('minimap-canvas');
    miniCtx = miniCanvas.getContext('2d');

    resize();
    track = window.F1_TRACK_BUILDER.buildTrack(cfg.circuit);
    setupGrid();

    // HUD initial labels
    const lvl = window.F1_DATA.LEVELS[cfg.circuit.level];
    document.getElementById('hud-track-badge').textContent = `${cfg.circuit.gp.toUpperCase()} · ${lvl.label}`;
    document.getElementById('hud-driver-tag').textContent = `★ ${cfg.driver.code} #${cfg.driver.num}`;
    document.getElementById('hud-pos-total').textContent = `/${cars.length}`;
    document.getElementById('hud-best-time').textContent = '--:--.---';
    document.getElementById('hud-lap').textContent = `1 / ${cfg.laps}`;
    document.getElementById('hud-sector-toast').hidden = true;
    document.getElementById('pause-overlay').hidden = true;
    document.getElementById('finish-overlay').hidden = true;

    resetLights();
    phase = 'countdown';
    countdownTimer = 0;
    lastLightStep = -1;
    raceElapsed = 0;
    hudTimer = 0;
    shake = 0;
    steerVisual = 0;
    viewMode = cfg.viewMode || 'cockpit';
    sakuraPetals = [];
    if (cfg.circuit.id === 'suzuka' || track.palette.isSakura) {
      for (let i = 0; i < 48; i++) {
        sakuraPetals.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: -28 - Math.random() * 34,
          vy: 26 + Math.random() * 38,
          r: 2.5 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2
        });
      }
    }
    const vb = document.getElementById('hud-btn-view');
    if (vb) vb.textContent = viewMode === 'cockpit' ? '🦅 TOP (V)' : '🏎 COCKPIT (V)';
    const hb = document.getElementById('hud-btn-halo');
    if (hb) hb.style.display = viewMode === 'cockpit' ? 'grid' : 'none';

    window.F1_AUDIO.unlock();
    window.F1_AUDIO.startEngine();

    lastTs = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    phase = 'idle';
    window.F1_AUDIO.stopEngine();
    clearKeys();
  }

  function restart() {
    if (!config) return;
    start(config);
  }

  function togglePause() {
    if (phase === 'racing') {
      phase = 'paused';
      document.getElementById('pause-overlay').hidden = false;
      window.F1_AUDIO.updateEngine(0, 0, false, false);
    } else if (phase === 'paused') {
      phase = 'racing';
      document.getElementById('pause-overlay').hidden = true;
      lastTs = performance.now();
    }
  }

  function cycleCamera() {
    cam.mode = (cam.mode + 1) % CAM_ZOOMS.length;
  }

  function toggleViewMode() {
    viewMode = viewMode === 'cockpit' ? 'topdown' : 'cockpit';
    const vb = document.getElementById('hud-btn-view');
    if (vb) vb.textContent = viewMode === 'cockpit' ? '🦅 TOP (V)' : '🏎 COCKPIT (V)';
    const hb = document.getElementById('hud-btn-halo');
    if (hb) hb.style.display = viewMode === 'cockpit' ? 'grid' : 'none';
  }

  function toggleHalo() {
    showHalo = !showHalo;
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clearKeys() {
    keys.up = keys.down = keys.left = keys.right = keys.boost = keys.drift = false;
  }

  function setKeyFromEvent(e, down) {
    const k = e.code;
    if (k === 'ArrowUp' || k === 'KeyW') { keys.up = down; e.preventDefault(); }
    else if (k === 'ArrowDown' || k === 'KeyS') { keys.down = down; e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'KeyA') { keys.left = down; e.preventDefault(); }
    else if (k === 'ArrowRight' || k === 'KeyD') { keys.right = down; e.preventDefault(); }
    else if (k === 'Space') { keys.boost = down; e.preventDefault(); }
    else if (k === 'ShiftLeft' || k === 'ShiftRight') { keys.drift = down; }
    else if (down && (k === 'KeyP' || k === 'Escape')) {
      if (phase === 'racing' || phase === 'paused') togglePause();
    } else if (down && k === 'KeyR') {
      if (phase === 'racing' || phase === 'paused' || phase === 'finished') restart();
    } else if (down && k === 'KeyC') {
      cycleCamera();
    } else if (down && k === 'KeyV') {
      toggleViewMode();
    } else if (down && k === 'KeyH') {
      toggleHalo();
    }
  }

  function setTouchKey(name, down) {
    if (name in keys) keys[name] = down;
  }

  function resetLights() {
    const overlay = document.getElementById('lights-overlay');
    overlay.hidden = false;
    document.getElementById('lights-caption').textContent = 'HOLD THROTTLE — GET READY';
    const cols = overlay.querySelectorAll('.light-col');
    cols.forEach(c => { c.classList.remove('on', 'go'); });
  }

  function updateCountdown(dt) {
    countdownTimer += dt;
    const overlay = document.getElementById('lights-overlay');
    const cols = overlay.querySelectorAll('.light-col');
    const cap = document.getElementById('lights-caption');

    const step = Math.floor(countdownTimer / 0.72);
    if (step > lastLightStep && step >= 0 && step < 5) {
      lastLightStep = step;
      cols[step].classList.add('on');
      window.F1_AUDIO.playBeep();
      cap.textContent = `LIGHTS ${step + 1} / 5`;
    }

    if (countdownTimer >= 4.05) {
      cols.forEach(c => { c.classList.remove('on'); c.classList.add('go'); });
      cap.textContent = 'LIGHTS OUT — GO!';
      window.F1_AUDIO.playLightsOut();
      phase = 'racing';
      cars.forEach(c => { c.lapStart = 0; });
      setTimeout(() => { overlay.hidden = true; }, 750);
    }

    // Revving sound during countdown
    const rev = keys.up ? 0.65 + Math.random() * 0.15 : 0.18;
    window.F1_AUDIO.updateEngine(0.1, rev, keys.up, false);
  }

  function spawnParticle(x, y, vx, vy, life, size, color) {
    if (particles.length > 260) return;
    particles.push({ x, y, vx, vy, life, maxLife: life, size, color });
  }

  function updateCarPhysics(car, dt, input) {
    const MAX_SPEED = 740; // ~335 km/h visual display
    const DRS_BONUS = 128;
    const hw = track.halfWidth;
    const isStreet = track.circuit.wallType === 'street';

    // DRS / Overtake boost
    const canBoost = input.boost && car.boostEnergy > 4 && car.speed > 140 && !car.offTrack;
    car.boosting = canBoost;
    if (canBoost) {
      car.boostEnergy = Math.max(0, car.boostEnergy - dt * 28);
    } else {
      const recharge = (input.brake ? 14 : 6.5) + (car.isPlayer ? 2.5 : 0);
      car.boostEnergy = Math.min(100, car.boostEnergy + dt * recharge);
    }

    // Slipstream drafting behind nearby car ahead (player bonus!)
    if (car.isPlayer && car.speed > 260) {
      for (const other of cars) {
        if (other === car) continue;
        const dx = other.x - car.x;
        const dy = other.y - car.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 35 && dist < 175) {
          const fwd = dx * Math.cos(car.angle) + dy * Math.sin(car.angle);
          if (fwd > dist * 0.85) {
            car.boostEnergy = Math.min(100, car.boostEnergy + dt * 11);
            car.speed += dt * 42;
          }
        }
      }
    }

    const topSpeed = (MAX_SPEED + (canBoost ? DRS_BONUS : 0)) * (car.isPlayer ? 1.0 : car.skill);
    const accelRate = (canBoost ? 590 : 455) * (car.isPlayer ? 1.0 : car.skill);
    const brakeRate = 680;

    if (input.throttle) {
      const speedFactor = 1 - Math.pow(clamp(car.speed / topSpeed, 0, 1.08), 1.9);
      car.speed += accelRate * Math.max(0.08, speedFactor) * dt;
    } else if (input.brake) {
      if (car.speed > 22) car.speed -= brakeRate * dt;
      else car.speed = Math.max(-180, car.speed - 290 * dt);
    } else {
      // Aerodynamic drag coast
      car.speed *= Math.pow(0.55, dt);
      if (Math.abs(car.speed) < 3) car.speed = 0;
    }

    // REALLY EASY, SMOOTH F1 STEERING + AUTO TRACK-GUIDE ASSIST (for player!)
    const hitBefore = window.F1_TRACK_BUILDER.findClosestNode(track, car.x, car.y, car.nodeIdx);
    const tangBefore = Math.atan2(hitBefore.node.ty, hitBefore.node.tx);

    if (car.isPlayer && car.speed >= 0) {
      // Gentle speed-responsive lane steering (never twitchy, never spins sideways!)
      const speedFactor = clamp(car.speed / 260, 0.25, 1.0);
      const laneSpeed = (input.drift ? 310 : 215) * speedFactor;

      // Move smoothly along the track forward direction + controlled left/right across the road
      const nextAngle = tangBefore + normAngle(car.angle - tangBefore) * Math.exp(-9.5 * dt);
      const visualTilt = input.steer * (input.drift ? 0.26 : 0.16);
      car.angle = nextAngle + (tangBefore + visualTilt - nextAngle) * (1 - Math.exp(-10 * dt));

      // Compute new forward + lateral step cleanly in track coordinates
      const fwdStep = car.speed * dt;
      const latStep = input.steer * laneSpeed * dt;
      car.x += hitBefore.node.tx * fwdStep + hitBefore.node.nx * latStep;
      car.y += hitBefore.node.ty * fwdStep + hitBefore.node.ny * latStep;

      // Keep car safely ON THE TRACK (hugs curbs gently instead of flying off into grass!)
      const hitAfter = window.F1_TRACK_BUILDER.findClosestNode(track, car.x, car.y, hitBefore.index);
      const safeMaxLat = hw * 0.88;
      if (Math.abs(hitAfter.lateral) > safeMaxLat) {
        const sign = hitAfter.lateral > 0 ? 1 : -1;
        const corr = Math.abs(hitAfter.lateral) - safeMaxLat;
        car.x -= hitAfter.node.nx * sign * corr;
        car.y -= hitAfter.node.ny * sign * corr;
        // Tiny curb scrub feedback instead of punishing stop
        car.speed *= Math.pow(0.88, dt);
      }
      car.vx = hitAfter.node.tx * car.speed;
      car.vy = hitAfter.node.ty * car.speed;
    } else {
      // AI & reverse steering (original responsive curve physics)
      const speedRatio = clamp(Math.abs(car.speed) / MAX_SPEED, 0, 1.2);
      const turnDir = car.speed >= -5 ? 1 : -1;
      const baseTurn = input.drift ? 3.2 : 2.35;
      const highSpeedDamp = 1 - clamp(speedRatio * 0.28, 0, 0.28);
      const steerGain = baseTurn * highSpeedDamp * clamp(Math.abs(car.speed) / 95, 0.15, 1);
      car.angle += input.steer * steerGain * turnDir * dt;

      const targetVx = Math.cos(car.angle) * car.speed;
      const targetVy = Math.sin(car.angle) * car.speed;
      const grip = car.offTrack ? 3.8 : (input.drift ? 4.4 : 9.8);
      const blend = 1 - Math.exp(-grip * dt);
      car.vx += (targetVx - car.vx) * blend;
      car.vy += (targetVy - car.vy) * blend;

      car.x += car.vx * dt;
      car.y += car.vy * dt;
    }

    // Track surface detection (layer-aware for Suzuka Figure-8!)
    const hit = window.F1_TRACK_BUILDER.findClosestNode(track, car.x, car.y, car.nodeIdx);
    const prevIdx = car.nodeIdx;
    car.nodeIdx = hit.index;
    const absLat = Math.abs(hit.lateral);

    car.onCurb = absLat > hw * 0.72 && absLat <= hw + 14;
    car.offTrack = car.isPlayer ? false : (absLat > hw + 14);

    if (car.onCurb && car.isPlayer && Math.abs(car.speed) > 150) {
      audioCurbCooldown -= dt;
      if (audioCurbCooldown <= 0) {
        window.F1_AUDIO.playCurb();
        audioCurbCooldown = 0.085;
      }
      shake = Math.max(shake, 1.8);
    }

    if (car.offTrack) {
      // Grass/gravel slowdown & dust
      car.speed *= Math.pow(isStreet ? 0.45 : 0.42, dt);
      if (Math.abs(car.speed) > 80 && Math.random() < 0.6) {
        const dustCol = track.circuit.theme.includes('desert') ? '#c9a679' : '#7c8b6f';
        spawnParticle(car.x, car.y, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 60, 0.42, 6 + Math.random() * 6, dustCol);
      }
    }

    // Hard boundary / barrier bounce (keeps cars safely on track, street walls are tighter!)
    const maxLat = isStreet ? hw + 4 : hw + 48;
    if (absLat > maxLat) {
      const sign = hit.lateral > 0 ? 1 : -1;
      const pushBack = absLat - maxLat;
      car.x -= hit.node.nx * sign * pushBack;
      car.y -= hit.node.ny * sign * pushBack;
      const impact = clamp(car.speed / MAX_SPEED, 0.2, 1);
      car.speed *= (isStreet ? 0.62 : 0.78);
      car.vx *= 0.7;
      car.vy *= 0.7;

      // Gently nudge heading back along track tangent so you never get stuck on walls
      const tangAngle = Math.atan2(hit.node.ty, hit.node.tx);
      car.angle += normAngle(tangAngle - car.angle) * 0.28;

      if (car.isPlayer && impact > 0.22) {
        window.F1_AUDIO.playWallHit(impact);
        shake = Math.max(shake, 7 * impact);
      }
      for (let s = 0; s < 6; s++) {
        spawnParticle(car.x, car.y, (Math.random() - 0.5) * 210, (Math.random() - 0.5) * 210, 0.28, 3, s % 2 ? '#facc15' : '#ff6b00');
      }
    }

    // Skid marks on hard braking or drift
    const driftingHard = (input.drift || Math.abs(input.steer) > 0.7 && car.speed > 440) && !car.offTrack;
    const rx = car.x - Math.cos(car.angle) * 18;
    const ry = car.y - Math.sin(car.angle) * 18;
    const perpX = -Math.sin(car.angle) * 9;
    const perpY = Math.cos(car.angle) * 9;
    if (driftingHard || (input.brake && car.speed > 260)) {
      if (car.prevWheelL) {
        skids.push({ x1: car.prevWheelL[0], y1: car.prevWheelL[1], x2: rx + perpX, y2: ry + perpY });
        skids.push({ x1: car.prevWheelR[0], y1: car.prevWheelR[1], x2: rx - perpX, y2: ry - perpY });
        if (skids.length > 900) skids.splice(0, 2);
      }
      if (Math.random() < 0.35) {
        spawnParticle(rx, ry, (Math.random() - 0.5) * 35, (Math.random() - 0.5) * 35, 0.36, 5, 'rgba(220,225,235,0.45)');
      }
    }
    car.prevWheelL = [rx + perpX, ry + perpY];
    car.prevWheelR = [rx - perpX, ry - perpY];

    // Boost trail
    if (canBoost) {
      spawnParticle(
        rx - Math.cos(car.angle) * 10,
        ry - Math.sin(car.angle) * 10,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        0.2,
        4.5,
        Math.random() < 0.5 ? '#38bdf8' : '#22c55e'
      );
    }

    // Wrong way check (player HUD)
    const headingDot = Math.cos(car.angle) * hit.node.tx + Math.sin(car.angle) * hit.node.ty;
    car.wrongWay = car.speed > 60 && headingDot < -0.35;

    // Gearbox & RPM simulation for audio + HUD
    const kmh = Math.max(0, car.speed * 0.452);
    const oldGear = car.gear;
    const gearBounds = [0, 72, 118, 162, 206, 246, 284, 318, 395];
    let g = 1;
    for (let i = 1; i < gearBounds.length; i++) {
      if (kmh >= gearBounds[i]) g = Math.min(8, i + 1);
    }
    car.gear = kmh < 5 ? 0 : g;
    const gMin = gearBounds[Math.max(0, g - 1)];
    const gMax = gearBounds[Math.min(gearBounds.length - 1, g)];
    car.rpmRatio = clamp((kmh - gMin) / Math.max(20, gMax - gMin), 0.12, 1);
    if (car.isPlayer && car.gear > oldGear && car.gear > 1 && car.speed > 120) {
      window.F1_AUDIO.playShift();
    }

    // Lap / Sector progression tracking
    const newFrac = hit.node.frac;
    car.currentLapTime = raceElapsed - car.lapStart;

    // Crossing Start/Finish line forward
    if (prevIdx > track.nodeCount * 0.8 && hit.index < track.nodeCount * 0.2 && headingDot > 0) {
      if (raceElapsed > 6) {
        const lapT = raceElapsed - car.lapStart;
        car.lastLap = lapT;
        if (lapT < car.bestLap) car.bestLap = lapT;
        car.lapStart = raceElapsed;
        car.lap += 1;

        if (car.isPlayer && car.lap <= config.laps) {
          window.F1_AUDIO.playLap();
          showSectorToast(`LAP ${car.lap - 1}: ${formatTime(lapT)}`, lapT === car.bestLap ? '#9333ea' : '#16a34a');
        }

        if (car.lap > config.laps && !car.finished) {
          car.finished = true;
          car.finishTime = raceElapsed;
          if (car.isPlayer) finishRace();
        }
      }
    }

    // Sector toast notifications (S1, S2)
    if (car.isPlayer) {
      const sIdx = newFrac < 0.333 ? 0 : (newFrac < 0.666 ? 1 : 2);
      if (sIdx !== car.lastSectorIdx) {
        if (sIdx === 1 && raceElapsed > 4) {
          showSectorToast(`S1 ${formatTime(car.currentLapTime)}`, '#0ea5e9');
        } else if (sIdx === 2 && raceElapsed > 8) {
          showSectorToast(`S2 ${formatTime(car.currentLapTime)}`, '#eab308');
        }
        car.lastSectorIdx = sIdx;
      }
    }

    // Continuous total progress for live standings sort
    const wrapAdj = (car.lap === 1 && newFrac > 0.78 && car.totalProgress < 0.15) ? newFrac - 1 : newFrac;
    car.totalProgress = (car.lap - 1) + wrapAdj;
  }

  function computeAIInput(car, dt) {
    car.aiLaneTimer -= dt;
    if (car.aiLaneTimer <= 0) {
      car.aiLaneTimer = 2.5 + Math.random() * 3.5;
      car.aiLaneOffset = (Math.random() - 0.5) * 0.52;
    }

    const n = track.nodeCount;
    const lookAhead = 7;
    const targetNode = track.nodes[(car.nodeIdx + lookAhead) % n];
    const farNode = track.nodes[(car.nodeIdx + 15) % n];
    const laneShift = car.aiLaneOffset * track.halfWidth;
    const tx = targetNode.x + targetNode.nx * laneShift;
    const ty = targetNode.y + targetNode.ny * laneShift;

    const desiredAngle = Math.atan2(ty - car.y, tx - car.x);
    const diff = normAngle(desiredAngle - car.angle);
    const steer = clamp(diff * 2.4, -1, 1);

    // Look ahead curvature for smart braking
    const upcomingCurv = Math.max(targetNode.absCurv, farNode.absCurv);
    const wantSpeed = upcomingCurv > 0.0055 ? 360 : (upcomingCurv > 0.0034 ? 520 : 750);
    const throttle = car.speed < wantSpeed * car.skill;
    const brake = car.speed > wantSpeed * car.skill + 95;
    const boost = targetNode.drs && car.boostEnergy > 50 && upcomingCurv < 0.0022;

    return { throttle, brake, steer, boost, drift: false };
  }

  function resolveCarCollisions() {
    const r = 24;
    for (let i = 0; i < cars.length; i++) {
      for (let j = i + 1; j < cars.length; j++) {
        const a = cars[i];
        const b = cars[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d > 0.1 && d < r * 2) {
          const overlap = (r * 2 - d) * 0.5;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
          a.speed *= 0.96;
          b.speed *= 0.96;
          if (a.isPlayer || b.isPlayer) {
            shake = Math.max(shake, 3);
            spawnParticle((a.x + b.x) / 2, (a.y + b.y) / 2, (Math.random() - 0.5) * 140, (Math.random() - 0.5) * 140, 0.2, 3, '#facc15');
          }
        }
      }
    }
  }

  function showSectorToast(text, bg) {
    const el = document.getElementById('hud-sector-toast');
    el.textContent = text;
    el.style.background = bg || '#9333ea';
    el.hidden = false;
    sectorToastTimer = 2.6;
  }

  function getStandings() {
    return [...cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.totalProgress - a.totalProgress;
    });
  }

  function finishRace() {
    phase = 'finished';
    window.F1_AUDIO.playFinish();
    window.F1_AUDIO.updateEngine(0, 0, false, false);

    // Estimate final times for cars still running so classification is complete
    const standings = getStandings();
    const playerPos = standings.indexOf(player) + 1;
    const pTime = player.finishTime;

    const results = standings.map((c, idx) => {
      const gap = c.finished ? c.finishTime - pTime : Math.max(0.4, (player.totalProgress - c.totalProgress) * 32);
      const total = c.finished ? c.finishTime : (pTime + gap);
      return {
        pos: idx + 1,
        isPlayer: c.isPlayer,
        team: c.team,
        driverName: c.driverName,
        driverCode: c.driverCode,
        time: total,
        bestLap: c.bestLap
      };
    });

    if (config.onFinish) {
      config.onFinish({
        circuit: config.circuit,
        position: playerPos,
        totalCars: cars.length,
        bestLap: player.bestLap,
        totalTime: player.finishTime,
        laps: config.laps,
        results
      });
    }
  }

  function updateHUD(dt) {
    hudTimer += dt;
    if (sectorToastTimer > 0) {
      sectorToastTimer -= dt;
      if (sectorToastTimer <= 0) document.getElementById('hud-sector-toast').hidden = true;
    }

    if (hudTimer < 0.05) return;
    hudTimer = 0;

    const standings = getStandings();
    const pos = standings.indexOf(player) + 1;
    document.getElementById('hud-pos').textContent = `P${pos}`;
    document.getElementById('hud-lap').textContent = `${Math.min(player.lap, config.laps)} / ${config.laps}`;
    document.getElementById('hud-lap-time').textContent = formatTime(player.currentLapTime);
    if (isFinite(player.bestLap)) {
      document.getElementById('hud-best-time').textContent = formatTime(player.bestLap);
    }

    const kmh = Math.round(Math.max(0, player.speed * 0.452));
    document.getElementById('hud-speed').textContent = kmh;
    document.getElementById('hud-gear').textContent = player.speed < -5 ? 'R' : (player.gear === 0 ? 'N' : player.gear);

    // RPM LED strip (12 LEDs)
    const rpmWrap = document.getElementById('hud-rpm-bar');
    if (!rpmWrap.children.length) {
      for (let i = 0; i < 12; i++) {
        const d = document.createElement('span');
        d.className = 'rpm-led';
        rpmWrap.appendChild(d);
      }
    }
    const lit = Math.round(player.rpmRatio * 12);
    for (let i = 0; i < 12; i++) {
      const led = rpmWrap.children[i];
      led.className = 'rpm-led';
      if (i < lit) {
        if (i < 5) led.classList.add('on-green');
        else if (i < 9) led.classList.add('on-red');
        else led.classList.add('on-blue');
      }
    }

    // DRS / Boost meter
    const drsFill = document.getElementById('hud-drs-fill');
    drsFill.style.width = `${Math.round(player.boostEnergy)}%`;
    drsFill.classList.toggle('active', player.boosting);
    document.getElementById('hud-drs-pct').textContent = `${Math.round(player.boostEnergy)}%`;
    document.getElementById('hud-drs-status').textContent = player.boosting ? 'DRS ACTIVE!' : 'DRS / BOOST';

    // Warnings
    document.getElementById('hud-wrong-way').hidden = !player.wrongWay;
    document.getElementById('hud-offtrack').hidden = !player.offTrack;

    // Upcoming corner warning arrow (looks ~14..26 nodes ahead)
    let peakCurv = 0;
    const n = track.nodeCount;
    for (let k = 10; k <= 26; k++) {
      const nd = track.nodes[(player.nodeIdx + k) % n];
      if (Math.abs(nd.curvature) > Math.abs(peakCurv)) peakCurv = nd.curvature;
    }
    const alertEl = document.getElementById('hud-corner-alert');
    if (Math.abs(peakCurv) > 0.0029 && player.speed > 260) {
      alertEl.hidden = false;
      const hard = Math.abs(peakCurv) > 0.0052;
      alertEl.classList.toggle('hard', hard);
      document.getElementById('hud-corner-arrow').textContent = peakCurv > 0 ? '↱' : '↰';
      document.getElementById('hud-corner-text').textContent = hard ? 'BRAKE!' : 'LIFT';
    } else {
      alertEl.hidden = true;
    }

    // Compact live standings (top 5 or surrounding player)
    const hsEl = document.getElementById('hud-standings');
    const slice = standings.slice(0, 6);
    if (!slice.includes(player) && slice.length > 0) slice[slice.length - 1] = player;
    hsEl.innerHTML = slice.map(c => {
      const rPos = standings.indexOf(c) + 1;
      return `<div class="hs-row ${c.isPlayer ? 'me' : ''}">
        <span class="hs-pos">${rPos}</span>
        <span class="hs-bar" style="background:${c.team.color}"></span>
        <span class="hs-name">${c.driverCode}</span>
      </div>`;
    }).join('');
  }

  function drawCar(c, carObj) {
    c.save();
    c.translate(carObj.x, carObj.y);
    c.rotate(carObj.angle);

    // Shadow
    c.fillStyle = 'rgba(0,0,0,0.38)';
    c.fillRect(-26, -11, 56, 28);

    const c1 = carObj.team.color;
    const c2 = carObj.team.secondary || '#111827';
    const c3 = carObj.team.accent || '#ffffff';

    // Tires
    c.fillStyle = '#121418';
    c.fillRect(10, -14, 11, 6);
    c.fillRect(10, 8, 11, 6);
    c.fillRect(-20, -15, 12, 7);
    c.fillRect(-20, 8, 12, 7);

    // Rear wing
    c.fillStyle = c2;
    c.fillRect(-27, -12, 6, 24);
    c.fillStyle = carObj.boosting ? '#22c55e' : c1;
    c.fillRect(-26, -10, 4, 20);

    // Main chassis silhouette
    c.fillStyle = c1;
    c.beginPath();
    c.moveTo(-22, -6);
    c.lineTo(-4, -9);
    c.quadraticCurveTo(10, -8, 28, -2);
    c.lineTo(30, 0);
    c.lineTo(28, 2);
    c.quadraticCurveTo(10, 8, -4, 9);
    c.lineTo(-22, 6);
    c.closePath();
    c.fill();

    // Sidepod dark detail
    c.fillStyle = c2;
    c.fillRect(-10, -7, 14, 3);
    c.fillRect(-10, 4, 14, 3);

    // Accent racing stripe
    c.fillStyle = c3;
    c.fillRect(-12, -1.2, 36, 2.4);

    // Front wing
    c.fillStyle = c2;
    c.fillRect(22, -12, 5, 24);
    c.fillStyle = c1;
    c.fillRect(24, -11, 2.5, 22);

    // Cockpit opening
    c.fillStyle = '#090b10';
    c.beginPath();
    c.ellipse(-1, 0, 6.2, 3.6, 0, 0, Math.PI * 2);
    c.fill();

    // Driver's ACTUAL chosen historical helmet visible inside the car!
    const hBase = carObj.helmet ? carObj.helmet.base : c3;
    const hStripe = carObj.helmet ? carObj.helmet.stripe1 : c1;
    c.fillStyle = hBase;
    c.beginPath();
    c.arc(-2, 0, 3.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = hStripe;
    c.fillRect(-4, -1.4, 3.5, 2.8);
    c.fillStyle = '#0f172a';
    c.fillRect(0, -1.8, 1.5, 3.6);

    // Subtle glowing marker ring above player car so you never lose track in traffic
    if (carObj.isPlayer) {
      c.strokeStyle = carObj.boosting ? '#38bdf8' : 'rgba(255,255,255,0.55)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(0, 0, 34, 0, Math.PI * 2);
      c.stroke();
    }

    // Brake light flash when braking
    if (carObj.isPlayer && keys.down && carObj.speed > 40) {
      c.fillStyle = '#ff1e1e';
      c.beginPath();
      c.arc(-27, 0, 3.5, 0, Math.PI * 2);
      c.fill();
    }

    c.restore();
  }

  function renderMinimap() {
    if (!miniCtx || !track) return;
    const w = miniCanvas.width;
    const h = miniCanvas.height;
    miniCtx.clearRect(0, 0, w, h);

    const b = track.bounds;
    const bw = b.maxX - b.minX;
    const bh = b.maxY - b.minY;
    const pad = 12;
    const scale = Math.min((w - pad * 2) / bw, (h - pad * 2) / bh);
    const ox = (w - bw * scale) / 2 - b.minX * scale;
    const oy = (h - bh * scale) / 2 - b.minY * scale;

    miniCtx.save();
    miniCtx.beginPath();
    for (let i = 0; i < track.nodeCount; i += 2) {
      const p = track.nodes[i];
      const mx = p.x * scale + ox;
      const my = p.y * scale + oy;
      if (i === 0) miniCtx.moveTo(mx, my);
      else miniCtx.lineTo(mx, my);
    }
    miniCtx.closePath();
    miniCtx.strokeStyle = 'rgba(255,255,255,0.34)';
    miniCtx.lineWidth = 6;
    miniCtx.lineJoin = 'round';
    miniCtx.stroke();

    // Start mark
    const p0 = track.nodes[0];
    miniCtx.fillStyle = '#facc15';
    miniCtx.beginPath();
    miniCtx.arc(p0.x * scale + ox, p0.y * scale + oy, 3.5, 0, Math.PI * 2);
    miniCtx.fill();

    // Rival car dots
    for (const c of cars) {
      if (c.isPlayer) continue;
      miniCtx.fillStyle = c.team.color;
      miniCtx.beginPath();
      miniCtx.arc(c.x * scale + ox, c.y * scale + oy, 3, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Player car dot
    miniCtx.fillStyle = '#ffffff';
    miniCtx.strokeStyle = player.team.color;
    miniCtx.lineWidth = 2;
    miniCtx.beginPath();
    miniCtx.arc(player.x * scale + ox, player.y * scale + oy, 4.8, 0, Math.PI * 2);
    miniCtx.fill();
    miniCtx.stroke();
    miniCtx.restore();
  }

  function render() {
    if (!ctx || !track) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Background / First-Person Cockpit View branch!
    const steerNow = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    steerVisual += (steerNow - steerVisual) * 0.16;

    if (viewMode === 'cockpit' && window.F1_COCKPIT) {
      window.F1_COCKPIT.render(ctx, vw, vh, {
        track,
        player,
        cars,
        suit: config.suit,
        helmet: config.helmet,
        steerInput: steerVisual,
        showHalo,
        time: raceElapsed + countdownTimer
      });
      // Falling Japanese sakura cherry blossom petals across viewport!
      if (sakuraPetals.length) {
        for (const p of sakuraPetals) {
          p.x += (p.vx - steerVisual * 40) * 0.016;
          p.y += (p.vy + Math.max(0, player.speed * 0.05)) * 0.016;
          p.rot += 0.04;
          if (p.y > vh + 10) { p.y = -10; p.x = Math.random() * vw; }
          if (p.x < -10) p.x = vw + 10;
          if (p.x > vw + 10) p.x = -10;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = '#fbcfe8';
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      }
      renderMinimap();
      return;
    }

    // Background fill (Top-Down mode)
    ctx.fillStyle = track.palette.bg;
    ctx.fillRect(0, 0, vw, vh);

    // Smooth camera follow with speed lookahead
    const look = clamp(player.speed * 0.24, 0, 155);
    const targetX = player.x + Math.cos(player.angle) * look;
    const targetY = player.y + Math.sin(player.angle) * look;
    cam.x += (targetX - cam.x) * 0.14;
    cam.y += (targetY - cam.y) * 0.14;

    const targetZoom = CAM_ZOOMS[cam.mode] * (1 - clamp(player.speed / 2800, 0, 0.14));
    cam.zoom += (targetZoom - cam.zoom) * 0.08;

    const sx = shake > 0.1 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0.1 ? (Math.random() - 0.5) * shake : 0;
    shake *= 0.84;

    ctx.save();
    ctx.translate(vw / 2 + sx, vh / 2 + sy);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    // Subtle ground grid texture for sense of blistering speed!
    ctx.strokeStyle = track.palette.isNight ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 2;
    const gStep = 220;
    const startGX = Math.floor((cam.x - vw) / gStep) * gStep;
    const startGY = Math.floor((cam.y - vh) / gStep) * gStep;
    ctx.beginPath();
    for (let x = startGX; x < cam.x + vw; x += gStep) {
      ctx.moveTo(x, cam.y - vh);
      ctx.lineTo(x, cam.y + vh);
    }
    for (let y = startGY; y < cam.y + vh; y += gStep) {
      ctx.moveTo(cam.x - vw, y);
      ctx.lineTo(cam.x + vw, y);
    }
    ctx.stroke();

    // Base track world
    window.F1_TRACK_BUILDER.renderTrackWorld(ctx, track, 'base');

    // Tire skid marks
    if (skids.length) {
      ctx.strokeStyle = 'rgba(10, 12, 16, 0.42)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (const sk of skids) {
        ctx.moveTo(sk.x1, sk.y1);
        ctx.lineTo(sk.x2, sk.y2);
      }
      ctx.stroke();
    }

    // Cars UNDER overpass bridge
    for (const c of cars) {
      if (!track.nodes[c.nodeIdx].overpass) drawCar(ctx, c);
    }

    // Suzuka Overpass bridge layer & cars ON the bridge!
    if (track.circuit.overpass) {
      window.F1_TRACK_BUILDER.renderTrackWorld(ctx, track, 'overpass');
      for (const c of cars) {
        if (track.nodes[c.nodeIdx].overpass) drawCar(ctx, c);
      }
    }

    // Particles (sparks, dust, tire smoke, DRS glow)
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Falling sakura petals over Suzuka in Top-Down mode too!
    if (sakuraPetals.length) {
      for (const p of sakuraPetals) {
        p.x += p.vx * 0.016;
        p.y += p.vy * 0.016;
        p.rot += 0.035;
        if (p.y > vh + 10) { p.y = -10; p.x = Math.random() * vw; }
        if (p.x < -10) p.x = vw + 10;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#fbcfe8';
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    renderMinimap();
  }

  function loop(ts) {
    if (phase === 'idle') return;
    const rawDt = (ts - lastTs) / 1000;
    lastTs = ts;
    const dt = Math.min(rawDt, 0.05);

    if (phase === 'countdown') {
      updateCountdown(dt);
      render();
    } else if (phase === 'racing') {
      raceElapsed += dt;

      // Update player
      const steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      updateCarPhysics(player, dt, {
        throttle: keys.up,
        brake: keys.down,
        steer,
        boost: keys.boost,
        drift: keys.drift
      });

      // Update AI opponents
      for (const c of cars) {
        if (c.isPlayer) continue;
        const aiIn = computeAIInput(c, dt);
        updateCarPhysics(c, dt, aiIn);
      }

      resolveCarCollisions();

      // Update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }

      window.F1_AUDIO.updateEngine(clamp(player.speed / 740, 0, 1.2), player.rpmRatio, keys.up, player.boosting);
      updateHUD(dt);
      render();
    } else {
      render();
    }

    rafId = requestAnimationFrame(loop);
  }

  return {
    start,
    stop,
    restart,
    togglePause,
    cycleCamera,
    toggleViewMode,
    toggleHalo,
    resize,
    setKeyFromEvent,
    setTouchKey,
    formatTime
  };
})();
