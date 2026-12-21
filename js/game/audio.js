// Procedural Web Audio API sound engine for F1 V6 Hybrid Engine, Shifts, Curbs, DRS, Countdown & Flag

window.F1_AUDIO = (function () {
  let ctx = null;
  let masterGain = null;
  let engineOsc1 = null;
  let engineOsc2 = null;
  let engineGain = null;
  let engineFilter = null;
  let noiseBuf = null;
  let muted = false;
  let running = false;

  try {
    muted = localStorage.getItem('apex2027_muted') === '1';
  } catch (e) {}

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.35;
      masterGain.connect(ctx.destination);

      // White noise buffer for curbs, tire scrub & sparks
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  function startEngine() {
    if (!ensureContext() || running) return;
    running = true;

    engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 600;
    engineFilter.Q.value = 3;

    engineGain = ctx.createGain();
    engineGain.gain.value = 0.001;

    engineOsc1 = ctx.createOscillator();
    engineOsc1.type = 'sawtooth';
    engineOsc1.frequency.value = 90;

    engineOsc2 = ctx.createOscillator();
    engineOsc2.type = 'triangle';
    engineOsc2.frequency.value = 180;

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.45;

    engineOsc1.connect(engineFilter);
    engineOsc2.connect(osc2Gain);
    osc2Gain.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(masterGain);

    engineOsc1.start();
    engineOsc2.start();
  }

  function stopEngine() {
    if (!running) return;
    running = false;
    try {
      engineOsc1.stop();
      engineOsc2.stop();
    } catch (e) {}
    engineOsc1 = null;
    engineOsc2 = null;
    engineGain = null;
    engineFilter = null;
  }

  function updateEngine(speedRatio, rpmRatio, throttling, boosting) {
    if (!running || !ctx || !engineOsc1) return;
    const now = ctx.currentTime;
    const baseFreq = 72 + rpmRatio * 210 + (boosting ? 32 : 0);
    engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.04);
    engineOsc2.frequency.setTargetAtTime(baseFreq * 1.98, now, 0.04);
    engineFilter.frequency.setTargetAtTime(380 + speedRatio * 1400 + (boosting ? 500 : 0), now, 0.05);
    const vol = (throttling ? 0.14 : 0.075) + speedRatio * 0.09 + (boosting ? 0.04 : 0);
    engineGain.gain.setTargetAtTime(muted ? 0 : vol, now, 0.05);
  }

  function playTone(freq, duration, type, gainVal, slideTo) {
    if (muted || !ensureContext()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    g.gain.setValueAtTime(gainVal || 0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise(duration, filterFreq, gainVal) {
    if (muted || !ensureContext() || !noiseBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = filterFreq || 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gainVal || 0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filt);
    filt.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      try { localStorage.setItem('apex2027_muted', muted ? '1' : '0'); } catch (e) {}
      if (masterGain && ctx) masterGain.gain.value = muted ? 0 : 0.35;
      return muted;
    },
    unlock: () => ensureContext(),
    startEngine,
    stopEngine,
    updateEngine,
    playBeep: () => playTone(520, 0.14, 'square', 0.16),
    playLightsOut: () => {
      playTone(880, 0.35, 'sawtooth', 0.2, 1180);
      playTone(440, 0.35, 'triangle', 0.15, 587);
    },
    playShift: () => playNoise(0.06, 260, 0.1),
    playWallHit: (strength) => {
      const s = Math.min(1, Math.max(0.2, strength || 0.5));
      playNoise(0.16, 480, 0.22 * s);
      playTone(110, 0.12, 'sawtooth', 0.18 * s, 45);
    },
    playCurb: () => playNoise(0.05, 180, 0.065),
    playLap: () => {
      playTone(660, 0.14, 'triangle', 0.18);
      setTimeout(() => playTone(880, 0.24, 'triangle', 0.18), 110);
    },
    playFinish: () => {
      const notes = [523, 659, 784, 1046];
      notes.forEach((f, idx) => {
        setTimeout(() => playTone(f, 0.28, 'triangle', 0.22), idx * 120);
      });
    },
    playClick: () => playTone(680, 0.04, 'sine', 0.08)
  };
})();
