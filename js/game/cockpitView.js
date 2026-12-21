// First-Person Inside-the-Cockpit 3D Pseudo-Perspective Renderer
// Drives directly off the REAL track spline curvature, curbs, DRS zones, rival positions,
// team livery, chosen historical race suit gloves & helmet visor tint!

window.F1_COCKPIT = (function () {
  function drawSkyAndHorizon(ctx, vw, vh, horizonY, circuit, palette, scrollOffset, time) {
    const cid = circuit.id;
    const isNight = palette.isNight;
    const isSunset = circuit.timeOfDay === 'Sunset' || circuit.timeOfDay === 'Twilight';

    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    if (cid === 'suzuka' || palette.isSakura) {
      skyGrad.addColorStop(0, '#1e7de8');
      skyGrad.addColorStop(0.55, '#86cbff');
      skyGrad.addColorStop(1, '#ffe4ee');
    } else if (isNight) {
      if (circuit.theme === 'vegas-night') {
        skyGrad.addColorStop(0, '#09031c');
        skyGrad.addColorStop(0.6, '#230b4a');
        skyGrad.addColorStop(1, '#661a6b');
      } else if (circuit.theme === 'desert-night') {
        skyGrad.addColorStop(0, '#070b1a');
        skyGrad.addColorStop(0.65, '#191d3a');
        skyGrad.addColorStop(1, '#543827');
      } else {
        skyGrad.addColorStop(0, '#040a1a');
        skyGrad.addColorStop(0.65, '#0d1f44');
        skyGrad.addColorStop(1, '#1c3e73');
      }
    } else if (isSunset) {
      skyGrad.addColorStop(0, '#312e81');
      skyGrad.addColorStop(0.55, '#c2410c');
      skyGrad.addColorStop(1, '#fde047');
    } else if (circuit.theme === 'harbor-day' || circuit.theme === 'marina-day') {
      skyGrad.addColorStop(0, '#0284c7');
      skyGrad.addColorStop(0.6, '#38bdf8');
      skyGrad.addColorStop(1, '#dff4ff');
    } else if (circuit.theme === 'desert-day') {
      skyGrad.addColorStop(0, '#0284c7');
      skyGrad.addColorStop(0.65, '#7dd3fc');
      skyGrad.addColorStop(1, '#fef3c7');
    } else {
      skyGrad.addColorStop(0, '#1d6fd6');
      skyGrad.addColorStop(0.6, '#6cb8f7');
      skyGrad.addColorStop(1, '#e1f4ff');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, vw, horizonY + 4);

    // Sun / Moon & Stars
    const sunX = ((vw * 0.65 - scrollOffset * 0.2) % (vw + 300) + (vw + 300)) % (vw + 300) - 150;
    const sunY = isSunset ? horizonY - 26 : horizonY * 0.36;
    if (isNight) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 113 + 31 - scrollOffset * 0.12) % vw + vw) % vw;
        const sy = (i * 59 + 17) % (horizonY * 0.72);
        const r = i % 4 === 0 ? 1.8 : 1.0;
        ctx.fillRect(sx, sy, r, r);
      }
      const mg = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 58);
      mg.addColorStop(0, 'rgba(226,242,255,0.85)');
      mg.addColorStop(1, 'rgba(226,242,255,0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(sunX, sunY, 58, 0, Math.PI * 2); ctx.fill();
    } else {
      const sg = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 130);
      sg.addColorStop(0, 'rgba(255,250,210,0.98)');
      sg.addColorStop(0.25, 'rgba(255,240,175,0.55)');
      sg.addColorStop(1, 'rgba(255,240,175,0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sunX, sunY, 130, 0, Math.PI * 2); ctx.fill();

      // Drifting sunlit clouds
      ctx.fillStyle = isSunset ? 'rgba(255,220,180,0.38)' : 'rgba(255,255,255,0.72)';
      for (let c = 0; c < 6; c++) {
        const cx = ((c * 290 - scrollOffset * 0.25 + time * 4) % (vw + 320) + (vw + 320)) % (vw + 320) - 160;
        const cy = 48 + (c % 3) * 34;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 74, 18, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 42, cy - 10, 48, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(cx - 38, cy - 6, 42, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Parallax mountain / skyline silhouette right on the horizon
    const px = ((scrollOffset * 0.45) % vw + vw) % vw;
    if (cid === 'suzuka') {
      // Snow-capped Mt Fuji + Suzuka Ferris wheel on horizon!
      const fujiX = ((vw * 0.55 - px) % (vw * 1.4) + vw * 1.4) % (vw * 1.4) - vw * 0.2;
      ctx.fillStyle = '#4e6f9e';
      ctx.beginPath();
      ctx.moveTo(fujiX - 240, horizonY);
      ctx.lineTo(fujiX, horizonY - 145);
      ctx.lineTo(fujiX + 240, horizonY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(fujiX - 66, horizonY - 105);
      ctx.lineTo(fujiX, horizonY - 145);
      ctx.lineTo(fujiX + 66, horizonY - 105);
      ctx.lineTo(fujiX + 28, horizonY - 114);
      ctx.lineTo(fujiX, horizonY - 96);
      ctx.lineTo(fujiX - 28, horizonY - 114);
      ctx.closePath();
      ctx.fill();

      // Distant white Ferris wheel
      const fwX = ((fujiX + 340) % (vw + 260) + (vw + 260)) % (vw + 260) - 100;
      const fwY = horizonY - 58;
      ctx.save();
      ctx.translate(fwX, fwY);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(249,168,212,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + time * 0.12;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); ctx.stroke();
      }
      ctx.restore();
    }

    // Distant rolling hills or city skyline
    if (isNight || circuit.wallType === 'street') {
      const bCount = 24;
      const bw = vw / 14;
      for (let i = 0; i < bCount; i++) {
        const bx = ((i * bw * 0.72 - px * 0.8) % (vw + 200) + (vw + 200)) % (vw + 200) - 100;
        const bh = 36 + ((i * 37) % 88);
        ctx.fillStyle = isNight ? '#11192e' : (palette.bldg || '#64748b');
        ctx.fillRect(bx, horizonY - bh, bw * 0.65, bh);
        if (isNight) {
          ctx.fillStyle = circuit.theme === 'vegas-night'
            ? (i % 2 ? '#f43f5e' : '#38bdf8')
            : (i % 3 === 0 ? '#facc15' : '#38bdf8');
          ctx.globalAlpha = 0.5;
          ctx.fillRect(bx + 6, horizonY - bh + 8, bw * 0.45, 4);
          ctx.fillRect(bx + 6, horizonY - bh + 20, bw * 0.35, 3);
          ctx.globalAlpha = 1;
        }
      }
      // Vegas Sphere in distance!
      if (cid === 'vegas') {
        const spX = ((vw * 0.35 - px * 0.5) % vw + vw) % vw;
        const spG = ctx.createRadialGradient(spX, horizonY - 52, 8, spX, horizonY - 52, 62);
        spG.addColorStop(0, '#f472b6');
        spG.addColorStop(0.55, '#06b6d4');
        spG.addColorStop(1, 'rgba(6,182,212,0)');
        ctx.fillStyle = spG;
        ctx.beginPath(); ctx.arc(spX, horizonY - 52, 58, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.fillStyle = cid === 'suzuka' ? '#3d8b4e' : (circuit.theme === 'desert-day' ? '#b88852' : '#2e6b3a');
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      for (let x = 0; x <= vw + 80; x += 60) {
        const hy = horizonY - 22 - Math.sin((x + px) * 0.008) * 28 - Math.cos((x + px) * 0.017) * 14;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(vw, horizonY + 2);
      ctx.closePath();
      ctx.fill();
    }

    // Monaco shimmering turquoise harbor hint along sides of horizon
    if (circuit.theme === 'harbor-day' || circuit.theme === 'marina-day') {
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(0, horizonY - 6, vw, 10);
    }
  }

  function drawRoadsideProp(ctx, sx, sy, scale, palette, isRight, sideIdx) {
    if (palette.isSakura) {
      // Pink cherry blossom sakura tree!
      const th = scale * 145;
      const tw = Math.max(2, scale * 14);
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(sx - tw / 2, sy - th * 0.55, tw, th * 0.55);
      const r = Math.max(4, scale * 52);
      ctx.fillStyle = sideIdx % 2 ? '#f472b6' : '#f9a8d4';
      ctx.beginPath(); ctx.arc(sx, sy - th * 0.68, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath(); ctx.arc(sx - r * 0.25, sy - th * 0.78, r * 0.58, 0, Math.PI * 2); ctx.fill();
    } else if (palette.isNight) {
      // Tall glowing floodlight tower
      const h = scale * 170;
      const w = Math.max(2, scale * 6);
      ctx.fillStyle = '#334155';
      ctx.fillRect(sx - w / 2, sy - h, w, h);
      const gr = Math.max(4, scale * 22);
      ctx.fillStyle = 'rgba(255,250,210,0.92)';
      ctx.fillRect(sx - gr, sy - h - gr * 0.4, gr * 2, gr * 0.7);
      const lg = ctx.createRadialGradient(sx, sy - h, 2, sx, sy - h, gr * 4.5);
      lg.addColorStop(0, 'rgba(255,245,200,0.42)');
      lg.addColorStop(1, 'rgba(255,245,200,0)');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(sx, sy - h, gr * 4.5, 0, Math.PI * 2); ctx.fill();
    } else if (palette.hasYachts) {
      // Palm tree / Riviera pole
      const th = scale * 140;
      ctx.fillStyle = '#785a3a';
      ctx.fillRect(sx - Math.max(2, scale * 5), sy - th, Math.max(3, scale * 10), th);
      ctx.fillStyle = '#16a34a';
      const fr = Math.max(6, scale * 38);
      for (let a = -1; a <= 1; a++) {
        ctx.beginPath();
        ctx.ellipse(sx + a * fr * 0.45, sy - th + Math.abs(a) * 4, fr * 0.7, fr * 0.22, a * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Crisp pine / racing tree
      const th = scale * 145;
      const r = Math.max(4, scale * 38);
      ctx.fillStyle = '#4a3525';
      ctx.fillRect(sx - Math.max(2, scale * 5), sy - th * 0.28, Math.max(3, scale * 10), th * 0.28);
      ctx.fillStyle = palette.tree || '#1d4d28';
      ctx.beginPath();
      ctx.moveTo(sx, sy - th);
      ctx.lineTo(sx - r, sy - th * 0.24);
      ctx.lineTo(sx + r, sy - th * 0.24);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawRivalPerspective(ctx, sx, sy, scale, carObj) {
    const w = 138 * scale;
    const h = 58 * scale;
    if (w < 6) return;
    ctx.save();
    ctx.translate(sx, sy);
    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 2, w * 0.56, h * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Rear tires
    ctx.fillStyle = '#121418';
    ctx.fillRect(-w * 0.5, -h * 0.55, w * 0.2, h * 0.55);
    ctx.fillRect(w * 0.3, -h * 0.55, w * 0.2, h * 0.55);
    // Diffuser / body
    ctx.fillStyle = '#0d0f14';
    ctx.fillRect(-w * 0.3, -h * 0.24, w * 0.6, h * 0.22);
    ctx.fillStyle = carObj.team.color;
    ctx.beginPath();
    ctx.moveTo(-w * 0.26, -h * 0.24);
    ctx.lineTo(-w * 0.1, -h * 0.78);
    ctx.lineTo(w * 0.1, -h * 0.78);
    ctx.lineTo(w * 0.26, -h * 0.24);
    ctx.closePath();
    ctx.fill();
    // Driver helmet crest visible
    ctx.fillStyle = carObj.helmet ? carObj.helmet.base : '#fff';
    ctx.beginPath(); ctx.arc(0, -h * 0.85, w * 0.08, 0, Math.PI * 2); ctx.fill();
    // Rear wing
    ctx.fillStyle = carObj.team.secondary || '#111827';
    ctx.fillRect(-w * 0.42, -h * 0.74, w * 0.84, h * 0.14);
    ctx.fillStyle = carObj.team.color;
    ctx.fillRect(-w * 0.44, -h * 0.8, w * 0.06, h * 0.42);
    ctx.fillRect(w * 0.38, -h * 0.8, w * 0.06, h * 0.42);
    // Rain/brake LED tail light
    ctx.fillStyle = '#ff2222';
    ctx.fillRect(-w * 0.03, -h * 0.34, w * 0.06, h * 0.14);
    // Code label above car
    if (scale > 0.26) {
      ctx.font = `800 ${Math.max(10, Math.round(14 * scale))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(carObj.driverCode, 0, -h * 1.15);
    }
    ctx.restore();
  }

  function drawCockpitOverlay(ctx, vw, vh, player, suit, helmet, steerInput, showHalo, time) {
    const c1 = player.team.color;
    const c2 = player.team.secondary || '#14171f';
    const c3 = player.team.accent || '#ffffff';
    const gloveColor = suit ? suit.trim : c3;
    const gloveMain = suit ? suit.primary : c1;
    const visorTint = helmet && helmet.visor ? helmet.visor : '#0ea5e9';
    const speedRatio = Math.min(1, Math.max(0, player.speed / 740));
    const vibX = speedRatio * Math.sin(time * 48) * 1.4;
    const vibY = speedRatio * Math.cos(time * 61) * 1.6 + (player.onCurb ? Math.sin(time * 75) * 4 : 0);

    ctx.save();
    ctx.translate(vibX, vibY);

    // Subtle visor rim & edge tint matching chosen historical helmet!
    const vg = ctx.createRadialGradient(vw / 2, vh * 0.45, Math.min(vw, vh) * 0.36, vw / 2, vh * 0.5, Math.max(vw, vh) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(0.84, 'rgba(0,0,0,0.12)');
    vg.addColorStop(1, 'rgba(0,0,0,0.58)');
    ctx.fillStyle = vg;
    ctx.fillRect(-10, -10, vw + 20, vh + 20);
    // Subtle top visor tint strip
    ctx.fillStyle = visorTint;
    ctx.globalAlpha = 0.08;
    ctx.fillRect(0, 0, vw, vh * 0.1);
    ctx.globalAlpha = 1;

    // Front Tires (left & right, visibly steer!)
    const wheelY = vh * 0.77;
    const wheelOffset = Math.min(vw * 0.34, 340);
    const tireW = Math.min(vw * 0.115, 118);
    const tireH = tireW * 1.28;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(vw / 2 + side * wheelOffset, wheelY);
      ctx.rotate(steerInput * 0.22);
      // Carbon brake duct / suspension arm
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(-side * (wheelOffset * 0.72), 48);
      ctx.stroke();
      // Tire carcass
      ctx.fillStyle = '#111317';
      ctx.beginPath();
      ctx.roundRect(-tireW / 2, -tireH / 2, tireW, tireH, 16);
      ctx.fill();
      ctx.strokeStyle = '#2d3340';
      ctx.lineWidth = 3;
      ctx.stroke();
      // Soft/Medium compound sidewall shimmer
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-tireW / 2 + 8, -tireH / 2 + 18);
      ctx.lineTo(-tireW / 2 + 8, tireH / 2 - 18);
      ctx.moveTo(tireW / 2 - 8, -tireH / 2 + 18);
      ctx.lineTo(tireW / 2 - 8, tireH / 2 - 18);
      ctx.stroke();
      // Rotating rubber sheen
      const sheen = ((time * player.speed * 0.15) % tireH) - tireH / 2;
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(-tireW / 2 + 12, sheen, tireW - 24, 14);
      ctx.restore();
    }

    // Team Livery Nose Cone stretching forward!
    const noseTopY = vh * 0.61;
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(vw / 2 - 58, noseTopY);
    ctx.quadraticCurveTo(vw / 2, noseTopY - 22, vw / 2 + 58, noseTopY);
    ctx.lineTo(vw / 2 + 150, vh + 10);
    ctx.lineTo(vw / 2 - 150, vh + 10);
    ctx.closePath();
    ctx.fill();
    // Nose livery stripes & pitot tube
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(vw / 2 - 22, noseTopY - 5);
    ctx.lineTo(vw / 2 + 22, noseTopY - 5);
    ctx.lineTo(vw / 2 + 46, vh + 10);
    ctx.lineTo(vw / 2 - 46, vh + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c3;
    ctx.fillRect(vw / 2 - 3, noseTopY - 6, 6, vh - noseTopY + 16);

    // Side Wing Mirrors (left & right)
    for (const side of [-1, 1]) {
      const mx = vw / 2 + side * Math.min(vw * 0.21, 215);
      const my = vh * 0.68;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.roundRect(mx - 34, my - 15, 68, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(mx - 28, my - 10, 56, 20, 5);
      ctx.fill();
      // Live mirror reflection tint
      ctx.fillStyle = side === -1 ? 'rgba(56,189,248,0.22)' : 'rgba(248,250,252,0.16)';
      ctx.fillRect(mx - 25, my - 7, 50, 14);
    }

    // Iconic Carbon-Fiber Halo (toggleable with H!)
    if (showHalo) {
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(vw / 2, vh * 0.62);
      ctx.lineTo(vw / 2, vh * 0.14);
      ctx.stroke();

      ctx.strokeStyle = '#181c24';
      ctx.lineWidth = 30;
      ctx.beginPath();
      ctx.moveTo(-20, vh * 0.42);
      ctx.quadraticCurveTo(vw / 2, vh * 0.04, vw + 20, vh * 0.42);
      ctx.stroke();

      // Team accent trim strip on Halo
      ctx.strokeStyle = c1;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(vw * 0.14, vh * 0.3);
      ctx.quadraticCurveTo(vw / 2, vh * 0.06, vw * 0.86, vh * 0.3);
      ctx.stroke();
    }

    // Rotating Authentic F1 Steering Wheel + Historical Suit Gloves!
    const wCenterX = vw / 2;
    const wCenterY = vh - 68;
    const wheelScale = Math.min(1.05, Math.max(0.76, vw / 1180));
    ctx.save();
    ctx.translate(wCenterX, wCenterY);
    ctx.scale(wheelScale, wheelScale);
    ctx.rotate(steerInput * 0.42);

    // Driver Gloves gripping wheel (matching chosen Historical Race Suit!)
    for (const side of [-1, 1]) {
      ctx.fillStyle = gloveMain;
      ctx.beginPath();
      ctx.roundRect(side * 124 - 24, -46, 48, 92, 18);
      ctx.fill();
      ctx.strokeStyle = gloveColor;
      ctx.lineWidth = 4;
      ctx.stroke();
      // Knuckle grip bars
      ctx.fillStyle = gloveColor;
      ctx.fillRect(side * 124 - 16, -24, 32, 8);
      ctx.fillRect(side * 124 - 16, -8, 32, 8);
    }

    // Carbon wheel butterfly chassis
    ctx.fillStyle = '#14171d';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-132, -62, 264, 124, 24);
    ctx.fill();
    ctx.stroke();

    // Inner team highlight edge
    ctx.strokeStyle = c1;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-124, -54, 248, 108, 20);
    ctx.stroke();

    // 15 Live Flashing RPM Shift LEDs across top of wheel!
    const litLeds = Math.round(player.rpmRatio * 15);
    for (let i = 0; i < 15; i++) {
      const lx = -98 + i * 14;
      const isOn = i < litLeds;
      ctx.fillStyle = isOn
        ? (i < 5 ? '#22c55e' : (i < 10 ? '#ef4444' : '#38bdf8'))
        : '#272c38';
      ctx.beginPath();
      ctx.arc(lx, -40, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Built-in Live LCD Telemetry Screen right on the steering wheel!
    ctx.fillStyle = '#070b12';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-62, -26, 124, 62, 8);
    ctx.fill();
    ctx.stroke();

    const kmh = Math.round(Math.max(0, player.speed * 0.452));
    const gearTxt = player.speed < -5 ? 'R' : (player.gear === 0 ? 'N' : String(player.gear));
    if (player.boosting) {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-60, -24, 120, 14);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DRS ACTIVE', 0, -13);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`BOOST ${Math.round(player.boostEnergy)}%`, 0, -14);
    }
    ctx.fillStyle = '#facc15';
    ctx.font = '900 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(gearTxt, -24, 23);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 18px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${kmh}`, 54, 18);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 8px sans-serif';
    ctx.fillText('KM/H', 54, 28);

    // Colorful Authentic Rotary Dials & Buttons
    const btns = [
      [-92, -12, '#22c55e', player.boosting], // DRS
      [-92, 16, '#ef4444', false],            // Pit / Brake
      [92, -12, '#3b82f6', false],            // Radio
      [92, 16, '#facc15', player.offTrack]    // Warning
    ];
    for (const [bx, by, col, active] of btns) {
      ctx.fillStyle = active ? '#ffffff' : col;
      ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0b0d12'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.arc(-44, 46, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 46, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(44, 46, 6, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  function render(ctx, vw, vh, state) {
    const { track, player, cars, suit, helmet, steerInput, showHalo, time } = state;
    const { palette, circuit, nodes, nodeCount, segLen, halfWidth } = track;
    const horizonY = Math.floor(vh * 0.44);

    // Track lateral offset normalized (-1..1) from current node
    const hit = window.F1_TRACK_BUILDER.findClosestNode(track, player.x, player.y, player.nodeIdx);
    const playerXNorm = Math.max(-1.6, Math.min(1.6, hit.lateral / halfWidth));
    const scrollOffset = player.angle * 360;

    // 1. Sky, Sun/Moon, Clouds & Iconic Horizon Landmarks (Mt Fuji, Ferris wheel, Vegas Sphere!)
    drawSkyAndHorizon(ctx, vw, vh, horizonY, circuit, palette, scrollOffset, time);

    // 2. Curved Pseudo-3D Road Driven Directly by REAL Spline Curvature!
    const drawCount = 58;
    const camH = 148;
    const fov = 290;
    const roadBaseW = vw * 0.72;
    const startIdx = player.nodeIdx;
    const segs = [];

    let xCurve = 0;
    let dxCurve = 0;
    let prevProj = null;

    // Precompute projected slices far->near
    const fracOffset = 0;
    for (let i = 1; i <= drawCount; i++) {
      const idx = (startIdx + i) % nodeCount;
      const nd = nodes[idx];
      // Convert real spline curvature into visual perspective curve
      dxCurve += nd.curvature * 140;
      xCurve += dxCurve;

      const z = (i - fracOffset) * (segLen * 1.0);
      const scale = fov / Math.max(12, z);
      const sy = horizonY + scale * camH;
      const sx = vw / 2 - playerXNorm * roadBaseW * scale * 0.46 + xCurve * scale * 2.8;
      const rw = roadBaseW * scale;

      if (sy <= vh + 40) {
        segs.push({ i, idx, nd, sx, sy, rw, scale });
      }
    }

    // Draw background ground fill under horizon first
    ctx.fillStyle = palette.land;
    ctx.fillRect(0, horizonY, vw, vh - horizonY);

    // Paint road segments from horizon (far) down to car (near)
    const [curbA, curbB] = circuit.curbColor || ['#dc2626', '#ffffff'];
    const stripePeriod = 3;
    const isStreet = circuit.wallType === 'street';

    for (let k = segs.length - 1; k >= 0; k--) {
      const cur = segs[k];
      const next = k > 0 ? segs[k - 1] : {
        sx: vw / 2 - playerXNorm * roadBaseW * 0.5,
        sy: vh + 24,
        rw: roadBaseW * 1.65,
        scale: 1.5
      };

      const alt = Math.floor((startIdx + cur.i) / stripePeriod) % 2 === 0;
      // Ground grass / sand / dark city band
      ctx.fillStyle = alt ? palette.land : palette.bg;
      ctx.fillRect(0, cur.sy, vw, Math.max(2, next.sy - cur.sy + 1));

      // Barriers / Runoff shoulders
      if (isStreet) {
        ctx.fillStyle = alt ? '#e2e8f0' : '#dc2626';
        ctx.beginPath();
        ctx.moveTo(cur.sx - cur.rw * 0.62, cur.sy);
        ctx.lineTo(cur.sx + cur.rw * 0.62, cur.sy);
        ctx.lineTo(next.sx + next.rw * 0.62, next.sy);
        ctx.lineTo(next.sx - next.rw * 0.62, next.sy);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = alt ? palette.runoff : '#525861';
        ctx.beginPath();
        ctx.moveTo(cur.sx - cur.rw * 0.72, cur.sy);
        ctx.lineTo(cur.sx + cur.rw * 0.72, cur.sy);
        ctx.lineTo(next.sx + next.rw * 0.72, next.sy);
        ctx.lineTo(next.sx - next.rw * 0.72, next.sy);
        ctx.closePath();
        ctx.fill();
      }

      // Authentic red/white (or track theme) curbs!
      ctx.fillStyle = alt ? curbA : curbB;
      ctx.beginPath();
      ctx.moveTo(cur.sx - cur.rw * 0.56, cur.sy);
      ctx.lineTo(cur.sx + cur.rw * 0.56, cur.sy);
      ctx.lineTo(next.sx + next.rw * 0.56, next.sy);
      ctx.lineTo(next.sx - next.rw * 0.56, next.sy);
      ctx.closePath();
      ctx.fill();

      // Asphalt surface
      const roadShade = cur.idx === 0 || cur.idx === 1 ? '#ffffff' : (alt ? palette.asphalt : '#252932');
      ctx.fillStyle = roadShade;
      ctx.beginPath();
      ctx.moveTo(cur.sx - cur.rw * 0.5, cur.sy);
      ctx.lineTo(cur.sx + cur.rw * 0.5, cur.sy);
      ctx.lineTo(next.sx + next.rw * 0.5, next.sy);
      ctx.lineTo(next.sx - next.rw * 0.5, next.sy);
      ctx.closePath();
      ctx.fill();

      // Crisp white road edges & DRS center dash
      if (alt) {
        ctx.fillStyle = cur.nd.drs ? '#22c55e' : 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.moveTo(cur.sx - cur.rw * 0.015, cur.sy);
        ctx.lineTo(cur.sx + cur.rw * 0.015, cur.sy);
        ctx.lineTo(next.sx + next.rw * 0.015, next.sy);
        ctx.lineTo(next.sx - next.rw * 0.015, next.sy);
        ctx.closePath();
        ctx.fill();
      }

      // Roadside Sakura trees / Pines / Palms / Floodlight Towers!
      if ((cur.idx % 3 === 0) && cur.scale < 1.35) {
        drawRoadsideProp(ctx, cur.sx - cur.rw * 0.88, cur.sy, cur.scale, palette, false, cur.idx);
        drawRoadsideProp(ctx, cur.sx + cur.rw * 0.88, cur.sy, cur.scale, palette, true, cur.idx + 1);
      }

      // Overhead Start/Finish checkered gantry right on index 0!
      if (cur.idx === 0 && cur.scale < 1.35) {
        const gh = cur.scale * 110;
        ctx.fillStyle = '#111827';
        ctx.fillRect(cur.sx - cur.rw * 0.58, cur.sy - gh, cur.scale * 14, gh);
        ctx.fillRect(cur.sx + cur.rw * 0.58 - cur.scale * 14, cur.sy - gh, cur.scale * 14, gh);
        ctx.fillStyle = '#e10600';
        ctx.fillRect(cur.sx - cur.rw * 0.6, cur.sy - gh, cur.rw * 1.2, cur.scale * 24);
      }

      // Draw Rival F1 Cars located near this road slice!
      for (const rival of cars) {
        if (rival.isPlayer) continue;
        if (rival.nodeIdx === cur.idx) {
          const rHit = window.F1_TRACK_BUILDER.findClosestNode(track, rival.x, rival.y, rival.nodeIdx);
          const rLatNorm = Math.max(-1.1, Math.min(1.1, rHit.lateral / halfWidth));
          const rx = cur.sx + rLatNorm * cur.rw * 0.38;
          drawRivalPerspective(ctx, rx, cur.sy, cur.scale * 0.9, rival);
        }
      }
    }

    // 3. Inside-the-Cockpit Hero Overlay (Halo, Steering Wheel w/ live LCD, Gloves, Tires, Mirrors, Visor!)
    drawCockpitOverlay(ctx, vw, vh, player, suit, helmet, steerInput, showHalo, time);
  }

  return { render };
})();
