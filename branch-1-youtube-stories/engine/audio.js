/**
 * Unified Web Audio mixer for Minute Tales episodes.
 * Routes voiceovers, embedded BGM tracks, and foley SFX into masterGain -> recordDest.
 */
export function createAudioEngine({
  duration,
  voiceClips = {},
  bgmTracks = {},
  voiceCues = [],
  onScheduleSFX = null
}) {
  let audioCtx = null;
  let masterGain = null;
  let reverbNode = null;
  let recordDest = null;
  let noiseBuffer = null;
  let wired = false;
  let isMuted = false;
  let soundMode = Object.keys(bgmTracks)[0] || 'inspiring';

  Object.values(voiceClips).forEach(a => { a.preload = 'auto'; a.volume = 0.96; });
  Object.values(bgmTracks).forEach(a => { a.preload = 'auto'; a.volume = 0.55; });

  function createImpulse(ctx, seconds = 2.6, decay = 2.8) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function createNoise(ctx, seconds = 4.0) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      data[i] = (last + 0.04 * w) / 1.04;
      last = data[i];
    }
    return buf;
  }

  function init() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.72;
      masterGain.connect(audioCtx.destination);

      recordDest = audioCtx.createMediaStreamDestination();
      masterGain.connect(recordDest);

      reverbNode = audioCtx.createConvolver();
      reverbNode.buffer = createImpulse(audioCtx);
      const wet = audioCtx.createGain();
      wet.gain.value = 0.38;
      reverbNode.connect(wet);
      wet.connect(masterGain);

      noiseBuffer = createNoise(audioCtx);
    }
    if (!wired && window.location.protocol !== 'file:') {
      wired = true;
      [...Object.values(voiceClips), ...Object.values(bgmTracks)].forEach(el => {
        try {
          const src = audioCtx.createMediaElementSource(el);
          src.connect(masterGain);
        } catch (_) {}
      });
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
  }

  function stopAll() {
    Object.values(voiceClips).forEach(a => { a.pause(); a.currentTime = 0; });
    Object.values(bgmTracks).forEach(a => { a.pause(); a.currentTime = 0; });
  }

  function playBell(freq, delaySec, vol = 0.06) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    osc.connect(env); env.connect(masterGain); env.connect(reverbNode);
    osc.start(now); osc.stop(now + 1.9);
  }

  function playStep(delaySec, vol = 0.11) {
    if (!audioCtx || isMuted || !noiseBuffer || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(860 + Math.random() * 200, now);
    bp.Q.value = 1.4;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    src.connect(bp); bp.connect(g); g.connect(masterGain);
    src.start(now); src.stop(now + 0.13);
  }

  function playChimeSFX(delaySec, pitch = 1.0) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    playBell(1420 * pitch, delaySec, 0.04);
  }

  // --- Cartoon Comedy & Kids Learning SFX ---
  function playBoing(delaySec, vol = 0.22) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.34);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.46);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.54);
  }

  function playSlideWhistle(delaySec, up = true, vol = 0.13) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(up ? 420 : 1280, now);
    osc.frequency.exponentialRampToValueAtTime(up ? 1360 : 340, now + 0.36);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.40);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.42);
  }

  function playPop(delaySec, freq = 520, vol = 0.20) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 2.2, now + 0.07);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.12);
  }

  function playSqueak(delaySec, vol = 0.14) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1150, now);
    osc.frequency.exponentialRampToValueAtTime(1850, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.14);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.18);
  }

  function playBonk(delaySec, vol = 0.22) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.21);
  }

  function playQuack(delaySec, vol = 0.13) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    [0, 0.14].forEach(offset => {
      const now = audioCtx.currentTime + delaySec + offset;
      const osc = audioCtx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.09);
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(950, now);
      bp.Q.value = 3.2;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
      osc.connect(bp); bp.connect(g); g.connect(masterGain);
      osc.start(now); osc.stop(now + 0.12);
    });
  }

  function playXyloGliss(delaySec, vol = 0.12) {
    if (!audioCtx || isMuted || delaySec < 0) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    notes.forEach((freq, i) => {
      playBell(freq, delaySec + i * 0.06, vol);
    });
  }

  function scheduleFrom(offsetSec) {
    stopAll();
    voiceCues.forEach(c => { c.fired = c.time < offsetSec; });
    if (!isMuted && bgmTracks[soundMode]) {
      const bgm = bgmTracks[soundMode];
      bgm.currentTime = offsetSec;
      bgm.play().catch(() => {});
    }
    onScheduleSFX?.(offsetSec, {
      playStep, playBell, playChimeSFX,
      playBoing, playSlideWhistle, playPop, playSqueak, playBonk, playQuack, playXyloGliss,
      audioCtx, masterGain, reverbNode, noiseBuffer
    });
  }

  function tickVoiceCues(t, isPlaying, isPaused) {
    if (!isPlaying || isPaused || isMuted) return;
    voiceCues.forEach(cue => {
      if (!cue.fired && t >= cue.time && t < cue.time + 0.5) {
        cue.fired = true;
        const clip = voiceClips[cue.key];
        if (clip) { clip.currentTime = 0; clip.play().catch(() => {}); }
      }
    });
  }

  function setMuted(muted, currentTime, isPlaying, isPaused) {
    isMuted = muted;
    if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.72, audioCtx.currentTime, 0.05);
    if (isMuted) {
      Object.values(voiceClips).forEach(a => a.pause());
      Object.values(bgmTracks).forEach(a => a.pause());
    } else if (isPlaying && !isPaused && bgmTracks[soundMode]) {
      bgmTracks[soundMode].currentTime = currentTime;
      bgmTracks[soundMode].play().catch(() => {});
    }
  }

  function setSoundMode(mode, currentTime, isPlaying, isPaused) {
    soundMode = mode;
    if (isPlaying && !isPaused) scheduleFrom(currentTime);
  }

  function getRecordAudioTracks() {
    return recordDest ? recordDest.stream.getAudioTracks() : [];
  }

  return {
    init,
    stopAll,
    scheduleFrom,
    tickVoiceCues,
    setMuted,
    setSoundMode,
    getRecordAudioTracks,
    playStep,
    playBell,
    playChimeSFX,
    playBoing,
    playSlideWhistle,
    playPop,
    playSqueak,
    playBonk,
    playQuack,
    playXyloGliss
  };
}
