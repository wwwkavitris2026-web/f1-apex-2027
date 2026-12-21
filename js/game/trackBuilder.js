// Builds smooth arc-length-parameterized track splines, curvature data, scenery & fast lookup
// Supports Suzuka's Figure-8 overpass without glitching!

window.F1_TRACK_BUILDER = (function () {
  const WORLD_SCALE = 5.4;

  const THEME_PALETTES = {
    'desert-night':  { bg: '#16110e', land: '#2b2017', runoff: '#3f3227', asphalt: '#212329', line: '#e5e7eb', tree: '#4e3f2d', bldg: '#2e2a36', glow: '#f59e0b', water: null, isNight: true },
    'desert-day':    { bg: '#a37b4f', land: '#b88f5e', runoff: '#706357', asphalt: '#2c2f36', line: '#f8fafc', tree: '#5b6f38', bldg: '#524942', glow: null, water: null, isNight: false },
    'sakura-day':    { bg: '#4e964b', land: '#5ca856', runoff: '#8c9487', asphalt: '#2c3038', line: '#ffffff', tree: '#f9a8d4', treeAlt: '#fbcfe8', bldg: '#f1f5f9', glow: null, water: '#3b95c4', isNight: false, isSakura: true },
    'park-day':      { bg: '#3a7a3e', land: '#468d4a', runoff: '#6f7c70', asphalt: '#2d3139', line: '#f8fafc', tree: '#23572a', bldg: '#475569', glow: null, water: '#2089b0', isNight: false },
    'forest-day':    { bg: '#2c6135', land: '#367540', runoff: '#9c927d', asphalt: '#2a2e36', line: '#f8fafc', tree: '#194524', bldg: '#475569', glow: null, water: null, isNight: false },
    'alpine-day':    { bg: '#3a8c4a', land: '#47a158', runoff: '#7f898a', asphalt: '#2b2f36', line: '#ffffff', tree: '#1d572f', bldg: '#64748b', glow: null, water: null, isNight: false },
    'hills-day':     { bg: '#62873a', land: '#729946', runoff: '#a1957d', asphalt: '#2c3038', line: '#f8fafc', tree: '#3b6126', bldg: '#6b655e', glow: null, water: null, isNight: false },
    'harbor-day':    { bg: '#0c7ea8', land: '#8c877c', runoff: '#646970', asphalt: '#2d3038', line: '#f8fafc', tree: '#357a44', bldg: '#e0bc9b', glow: null, water: '#0c7ea8', isNight: false, hasYachts: true },
    'harbor-night':  { bg: '#081226', land: '#141d30', runoff: '#283142', asphalt: '#1d2129', line: '#e2e8f0', tree: '#133128', bldg: '#1e293b', glow: '#38bdf8', water: '#0a1f44', isNight: true },
    'coastal-night': { bg: '#07172b', land: '#1a202c', runoff: '#2e3746', asphalt: '#1e2128', line: '#f8fafc', tree: '#133a2c', bldg: '#263244', glow: '#22c55e', water: '#082542', isNight: true },
    'vegas-night':   { bg: '#090714', land: '#171326', runoff: '#2a243d', asphalt: '#1c1d24', line: '#f8fafc', tree: '#1d2b30', bldg: '#241b3d', glow: '#f43f5e', water: null, isNight: true },
    'city-sunset':   { bg: '#3f2c27', land: '#574036', runoff: '#4a4341', asphalt: '#292930', line: '#f8fafc', tree: '#404c2c', bldg: '#7c5c4a', glow: '#fb923c', water: '#243a4d', isNight: false },
    'marina-day':    { bg: '#137c8f', land: '#3b7d4e', runoff: '#64748b', asphalt: '#2b2e36', line: '#ffffff', tree: '#1f5e36', bldg: '#d1d5db', glow: null, water: '#17a2b8', isNight: false },
    'island-day':    { bg: '#164e70', land: '#2d663a', runoff: '#5a6361', asphalt: '#2a2d35', line: '#f8fafc', tree: '#1b4a26', bldg: '#475569', glow: null, water: '#164e70', isNight: false },
    'modern-day':    { bg: '#3b573b', land: '#486646', runoff: '#66707a', asphalt: '#2a2d34', line: '#ffffff', tree: '#264526', bldg: '#64748b', glow: null, water: null, isNight: false }
  };

  function seededRandom(seedStr) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h = (h + 0x6D2B79F5) >>> 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildTrack(circuit) {
    const rawScaled = circuit.points.map(p => [p[0] * WORLD_SCALE, p[1] * WORLD_SCALE]);
    const dense = window.F1_ART.catmullRomClosed(rawScaled, 22);

    // Compute cumulative arc length
    const arc = [0];
    let totalLen = 0;
    for (let i = 1; i <= dense.length; i++) {
      const a = dense[i - 1];
      const b = dense[i % dense.length];
      totalLen += Math.hypot(b[0] - a[0], b[1] - a[1]);
      arc.push(totalLen);
    }

    // Resample to evenly spaced nodes (~24 world units apart)
    const spacing = 24;
    const nodeCount = Math.max(220, Math.round(totalLen / spacing));
    const segLen = totalLen / nodeCount;
    const nodes = [];
    let j = 0;
    for (let i = 0; i < nodeCount; i++) {
      const target = i * segLen;
      while (j < dense.length - 1 && arc[j + 1] < target) j++;
      const d0 = arc[j];
      const d1 = arc[j + 1];
      const f = (d1 - d0) > 1e-6 ? (target - d0) / (d1 - d0) : 0;
      const p0 = dense[j];
      const p1 = dense[(j + 1) % dense.length];
      nodes.push({
        x: p0[0] + (p1[0] - p0[0]) * f,
        y: p0[1] + (p1[1] - p0[1]) * f,
        s: target,
        frac: i / nodeCount,
        tx: 1, ty: 0, nx: 0, ny: 1,
        curvature: 0,
        absCurv: 0,
        drs: false,
        overpass: false
      });
    }

    // Compute tangents, normals & signed curvature
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < nodeCount; i++) {
      const prev = nodes[(i - 2 + nodeCount) % nodeCount];
      const curr = nodes[i];
      const next = nodes[(i + 2) % nodeCount];
      const dx = next.x - prev.x;
      const dy = next.y - prev.y;
      const len = Math.hypot(dx, dy) || 1;
      curr.tx = dx / len;
      curr.ty = dy / len;
      curr.nx = -curr.ty;
      curr.ny = curr.tx;

      if (curr.x < minX) minX = curr.x;
      if (curr.x > maxX) maxX = curr.x;
      if (curr.y < minY) minY = curr.y;
      if (curr.y > maxY) maxY = curr.y;
    }

    for (let i = 0; i < nodeCount; i++) {
      const p = nodes[(i - 4 + nodeCount) % nodeCount];
      const n = nodes[(i + 4) % nodeCount];
      const a1 = Math.atan2(p.ty, p.tx);
      const a2 = Math.atan2(n.ty, n.tx);
      let da = a2 - a1;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      nodes[i].curvature = da / (8 * segLen);
      nodes[i].absCurv = Math.abs(nodes[i].curvature);
      // Flag DRS nodes
      for (const [a, b] of (circuit.drs || [])) {
        if (nodes[i].frac >= a && nodes[i].frac <= b) nodes[i].drs = true;
      }
      // Flag Suzuka overpass bridge
      if (circuit.overpass) {
        const idx = circuit.overpass.index;
        const halfSpan = (circuit.overpass.span || 0.045);
        if (Math.abs(nodes[i].frac - idx) <= halfSpan) nodes[i].overpass = true;
      }
    }

    const halfWidth = (circuit.trackWidth || 96) * 0.92; // world half-width
    const palette = THEME_PALETTES[circuit.theme] || THEME_PALETTES['park-day'];
    const rng = seededRandom(circuit.id + '_2027');

    // Generate authentic trackside scenery props (trees, buildings, grandstands, floodlights)
    const props = [];
    const pad = 420;
    const minDistTree = halfWidth + 68;
    const propCount = circuit.wallType === 'street' ? 120 : 155;

    for (let i = 0; i < propCount; i++) {
      const px = minX - pad + rng() * (maxX - minX + pad * 2);
      const py = minY - pad + rng() * (maxY - minY + pad * 2);
      // Check minimum distance to any track node
      let closestD = Infinity;
      for (let k = 0; k < nodeCount; k += 2) {
        const d = Math.hypot(px - nodes[k].x, py - nodes[k].y);
        if (d < closestD) closestD = d;
      }
      if (closestD < minDistTree || closestD > 560) continue;

      if (circuit.wallType === 'street' || circuit.theme.includes('city') || circuit.theme.includes('vegas') || circuit.theme.includes('night')) {
        if (rng() < 0.72) {
          props.push({
            type: 'building',
            x: px, y: py,
            w: 44 + rng() * 68,
            h: 44 + rng() * 68,
            angle: rng() * Math.PI,
            shade: rng(),
            neon: palette.isNight && rng() < 0.55
          });
        } else {
          props.push({
            type: 'tree',
            x: px, y: py,
            r: 16 + rng() * 14,
            shade: rng()
          });
        }
      } else {
        props.push({
          type: 'tree',
          x: px, y: py,
          r: 18 + rng() * 22,
          shade: rng()
        });
      }
    }

    // Grandstands along start/finish straight
    const grandstands = [];
    for (const offsetFrac of [0.02, 0.96, 0.45]) {
      const ni = Math.floor(offsetFrac * nodeCount) % nodeCount;
      const nd = nodes[ni];
      const side = offsetFrac === 0.45 ? 1 : -1;
      grandstands.push({
        x: nd.x + nd.nx * (halfWidth + 58) * side,
        y: nd.y + nd.ny * (halfWidth + 58) * side,
        angle: Math.atan2(nd.ty, nd.tx),
        len: 210,
        depth: 42
      });
    }

    // Floodlight towers for night tracks
    const lights = [];
    if (palette.isNight) {
      for (let i = 0; i < nodeCount; i += 14) {
        const nd = nodes[i];
        const side = (i % 28 === 0) ? 1 : -1;
        lights.push({
          x: nd.x + nd.nx * (halfWidth + 32) * side,
          y: nd.y + nd.ny * (halfWidth + 32) * side
        });
      }
    }

    return {
      circuit,
      nodes,
      nodeCount,
      segLen,
      totalLen,
      halfWidth,
      palette,
      bounds: { minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad },
      props,
      grandstands,
      lights
    };
  }

  // Layer-aware closest node finder: searches around hintIndex first so Suzuka's bridge never confuses physics!
  function findClosestNode(track, x, y, hintIndex) {
    const nodes = track.nodes;
    const n = track.nodeCount;
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (hintIndex !== undefined && hintIndex !== null && hintIndex >= 0) {
      const windowSize = Math.min(28, Math.floor(n / 4));
      for (let d = -windowSize; d <= windowSize; d++) {
        const idx = (hintIndex + d + n) % n;
        const dx = x - nodes[idx].x;
        const dy = y - nodes[idx].y;
        const ds = dx * dx + dy * dy;
        if (ds < bestDistSq) {
          bestDistSq = ds;
          bestIdx = idx;
        }
      }
      // Fallback global search only if wildly far
      if (bestDistSq < (track.halfWidth * 4.5) ** 2) {
        const nd = nodes[bestIdx];
        const signedLat = (x - nd.x) * nd.nx + (y - nd.y) * nd.ny;
        return { index: bestIdx, node: nd, dist: Math.sqrt(bestDistSq), lateral: signedLat };
      }
    }

    for (let i = 0; i < n; i++) {
      const dx = x - nodes[i].x;
      const dy = y - nodes[i].y;
      const ds = dx * dx + dy * dy;
      if (ds < bestDistSq) {
        bestDistSq = ds;
        bestIdx = i;
      }
    }
    const nd = nodes[bestIdx];
    const signedLat = (x - nd.x) * nd.nx + (y - nd.y) * nd.ny;
    return { index: bestIdx, node: nd, dist: Math.sqrt(bestDistSq), lateral: signedLat };
  }

  // Draw the static road segment batch (used for both main layer & Suzuka overpass)
  function strokeCenterline(ctx, nodes, indices, closed) {
    ctx.beginPath();
    for (let k = 0; k < indices.length; k++) {
      const p = nodes[indices[k]];
      if (k === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    if (closed) ctx.closePath();
    ctx.stroke();
  }

  function renderTrackWorld(ctx, track, pass) {
    // pass: 'base' (under bridge) or 'overpass' (Suzuka bridge above)
    const { nodes, nodeCount, halfWidth, palette, circuit } = track;
    const isStreet = circuit.wallType === 'street';
    const isSemi = circuit.wallType === 'semi-street';
    const hw = halfWidth;

    const baseIndices = [];
    const bridgeIndices = [];
    for (let i = 0; i < nodeCount; i++) {
      if (nodes[i].overpass) bridgeIndices.push(i);
      else baseIndices.push(i);
    }

    if (pass === 'base') {
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Build continuous array for non-bridge full loop base pass
      const allIdx = [];
      for (let i = 0; i < nodeCount; i++) allIdx.push(i);

      // Outer runoff / gravel / barriers shadow
      if (isStreet) {
        ctx.strokeStyle = '#64748b'; // concrete wall outer
        ctx.lineWidth = hw * 2 + 26;
        strokeCenterline(ctx, nodes, allIdx, true);
        // Red & white TecPro hint
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = hw * 2 + 16;
        strokeCenterline(ctx, nodes, allIdx, true);
      } else {
        ctx.strokeStyle = palette.runoff;
        ctx.lineWidth = hw * 2 + (isSemi ? 48 : 88);
        strokeCenterline(ctx, nodes, allIdx, true);
        // Outer white/barrier line
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = hw * 2 + (isSemi ? 42 : 82);
        strokeCenterline(ctx, nodes, allIdx, true);
        ctx.strokeStyle = palette.runoff;
        ctx.lineWidth = hw * 2 + (isSemi ? 36 : 74);
        strokeCenterline(ctx, nodes, allIdx, true);
      }

      // Asphalt surface
      ctx.strokeStyle = palette.asphalt;
      ctx.lineWidth = hw * 2;
      strokeCenterline(ctx, nodes, allIdx, true);

      // Crisp white track edges
      ctx.save();
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255,255,255,0.82)';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i < nodeCount; i++) {
          const p = nodes[i];
          const x = p.x + p.nx * (hw - 4) * side;
          const y = p.y + p.ny * (hw - 4) * side;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Authentic apex curbs on curved nodes
      const [curbA, curbB] = circuit.curbColor || ['#dc2626', '#ffffff'];
      for (let i = 0; i < nodeCount; i++) {
        const nd = nodes[i];
        if (nd.absCurv < 0.00145 || nd.overpass) continue;
        const next = nodes[(i + 1) % nodeCount];
        const side = nd.curvature > 0 ? 1 : -1;
        const color = (i % 2 === 0) ? curbA : curbB;
        ctx.strokeStyle = color;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(nd.x + nd.nx * (hw + 2) * side, nd.y + nd.ny * (hw + 2) * side);
        ctx.lineTo(next.x + next.nx * (hw + 2) * side, next.y + next.ny * (hw + 2) * side);
        ctx.stroke();
      }

      // Darker rubbered racing groove along centerline
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = hw * 0.65;
      strokeCenterline(ctx, nodes, allIdx, true);

      // DRS painted green edge lines
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
      ctx.lineWidth = 4;
      ctx.setLineDash([18, 16]);
      for (let i = 0; i < nodeCount; i++) {
        const nd = nodes[i];
        if (!nd.drs) continue;
        const next = nodes[(i + 1) % nodeCount];
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }
      ctx.restore();

      // Start / Finish Checkered Line & Grid Slots
      drawStartFinish(ctx, track);

      // Grandstands
      for (const gs of track.grandstands) {
        ctx.save();
        ctx.translate(gs.x, gs.y);
        ctx.rotate(gs.angle);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(-gs.len / 2 + 6, -gs.depth / 2 + 8, gs.len, gs.depth);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-gs.len / 2, -gs.depth / 2, gs.len, gs.depth);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-gs.len / 2, -gs.depth / 2, gs.len, gs.depth);
        // Tiny colorful crowd dots
        const crowdCols = ['#ef4444', '#facc15', '#38bdf8', '#ffffff', '#ff8000', '#22c55e'];
        for (let r = -gs.depth / 2 + 7; r < gs.depth / 2 - 4; r += 8) {
          for (let c = -gs.len / 2 + 8; c < gs.len / 2 - 6; c += 11) {
            ctx.fillStyle = crowdCols[Math.abs(Math.round(c + r)) % crowdCols.length];
            ctx.fillRect(c, r, 5, 4);
          }
        }
        ctx.restore();
      }

      // Scenery props (sakura trees, pines, yachts & city buildings)
      for (const pr of track.props) {
        if (pr.type === 'tree') {
          if (palette.hasYachts && pr.shade > 0.65) {
            // Luxury white yachts docked in Monaco harbor!
            ctx.save();
            ctx.translate(pr.x, pr.y);
            ctx.rotate(pr.shade * Math.PI * 2);
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.ellipse(3, 5, pr.r * 1.4, pr.r * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(-pr.r * 1.35, -pr.r * 0.42);
            ctx.lineTo(pr.r * 0.85, -pr.r * 0.42);
            ctx.quadraticCurveTo(pr.r * 1.55, 0, pr.r * 0.85, pr.r * 0.42);
            ctx.lineTo(-pr.r * 1.35, pr.r * 0.42);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#93c5fd';
            ctx.fillRect(-pr.r * 0.5, -pr.r * 0.24, pr.r * 0.9, pr.r * 0.48);
            ctx.restore();
          } else if (palette.isSakura) {
            // Lush Japanese Pink Sakura Cherry Blossom Trees!
            ctx.fillStyle = 'rgba(30,20,30,0.2)';
            ctx.beginPath();
            ctx.arc(pr.x + 7, pr.y + 8, pr.r * 1.05, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pr.shade > 0.5 ? '#f472b6' : '#f9a8d4';
            ctx.beginPath();
            ctx.arc(pr.x, pr.y, pr.r * 1.05, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fbcfe8';
            ctx.beginPath();
            ctx.arc(pr.x - pr.r * 0.3, pr.y - pr.r * 0.25, pr.r * 0.62, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.45)';
            ctx.beginPath();
            ctx.arc(pr.x + pr.r * 0.25, pr.y - pr.r * 0.15, pr.r * 0.32, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            ctx.beginPath();
            ctx.arc(pr.x + 6, pr.y + 8, pr.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = palette.tree;
            ctx.beginPath();
            ctx.arc(pr.x, pr.y, pr.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            ctx.beginPath();
            ctx.arc(pr.x - pr.r * 0.28, pr.y - pr.r * 0.28, pr.r * 0.48, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          ctx.save();
          ctx.translate(pr.x, pr.y);
          ctx.rotate(pr.angle);
          ctx.fillStyle = 'rgba(0,0,0,0.4)';
          ctx.fillRect(-pr.w / 2 + 10, -pr.h / 2 + 12, pr.w, pr.h);
          ctx.fillStyle = palette.bldg;
          ctx.fillRect(-pr.w / 2, -pr.h / 2, pr.w, pr.h);
          ctx.strokeStyle = pr.neon ? (palette.glow || '#38bdf8') : 'rgba(255,255,255,0.12)';
          ctx.lineWidth = pr.neon ? 2.8 : 1.5;
          ctx.strokeRect(-pr.w / 2, -pr.h / 2, pr.w, pr.h);
          ctx.restore();
        }
      }

      // Iconic Suzuka Ferris Wheel landmark!
      if (circuit.id === 'suzuka') {
        const fwX = track.nodes[Math.floor(track.nodeCount * 0.14)].x - 195;
        const fwY = track.nodes[Math.floor(track.nodeCount * 0.14)].y - 165;
        ctx.save();
        ctx.translate(fwX, fwY);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.arc(10, 12, 66, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f9a8d4'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); ctx.stroke();
          ctx.fillStyle = k % 2 ? '#f472b6' : '#38bdf8';
          ctx.beginPath(); ctx.arc(Math.cos(a) * 62, Math.sin(a) * 62, 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Night floodlight glows
      if (palette.isNight) {
        for (const lt of track.lights) {
          const g = ctx.createRadialGradient(lt.x, lt.y, 4, lt.x, lt.y, 120);
          g.addColorStop(0, 'rgba(255,250,220,0.22)');
          g.addColorStop(1, 'rgba(255,250,220,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(lt.x, lt.y, 120, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff9d6';
          ctx.beginPath();
          ctx.arc(lt.x, lt.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pass === 'overpass' && bridgeIndices.length > 1) {
      // Draw Suzuka overpass deck cleanly above crossing cars!
      ctx.save();
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = hw * 2 + 30;
      strokeCenterline(ctx, nodes, bridgeIndices, false);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = hw * 2 + 18;
      strokeCenterline(ctx, nodes, bridgeIndices, false);
      ctx.strokeStyle = palette.asphalt;
      ctx.lineWidth = hw * 2;
      strokeCenterline(ctx, nodes, bridgeIndices, false);
      ctx.restore();
    }
  }

  function drawStartFinish(ctx, track) {
    const nd = track.nodes[0];
    const hw = track.halfWidth;
    ctx.save();
    ctx.translate(nd.x, nd.y);
    ctx.rotate(Math.atan2(nd.ty, nd.tx));

    // Checkered line
    const rows = 2;
    const cols = 12;
    const cellW = 14;
    const cellH = (hw * 2 - 8) / cols;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#111317';
        ctx.fillRect(-cellW + r * cellW, -hw + 4 + c * cellH, cellW, cellH);
      }
    }

    // F1 Grid starting boxes behind the line
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3;
    for (let g = 0; g < 12; g++) {
      const gx = -56 - g * 34;
      const gy = (g % 2 === 0 ? -1 : 1) * (hw * 0.42);
      ctx.beginPath();
      ctx.moveTo(gx + 14, gy - 12);
      ctx.lineTo(gx + 22, gy - 12);
      ctx.lineTo(gx + 22, gy + 12);
      ctx.lineTo(gx + 14, gy + 12);
      ctx.stroke();
    }

    // Overhead Start Gantry bar hint
    ctx.fillStyle = 'rgba(225, 6, 0, 0.85)';
    ctx.fillRect(-6, -hw - 12, 12, 10);
    ctx.fillRect(-6, hw + 2, 12, 10);
    ctx.restore();
  }

  return { buildTrack, findClosestNode, renderTrackWorld };
})();
