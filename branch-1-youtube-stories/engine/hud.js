/**
 * Builds and wires the standard Material Symbols 9:16 overlay HUD.
 */
export function mountHUD({
  stageEl,
  title,
  duration,
  chapters = [],
  soundOptions = [],
  audioEngine,
  exporter,
  onJumpTo,
  brandTag = '@HeyMinuteTales',
  aspect = '9:16'
}) {
  const isLandscape = aspect === '16:9';
  const dlPresets = isLandscape
    ? [
        { w: 854, h: 480, fps: 24, bps: 2200000, tag: '480p', label: '480p Fast' },
        { w: 1280, h: 720, fps: 30, bps: 5000000, tag: '720p', label: '720p HD' },
        { w: 1920, h: 1080, fps: 30, bps: 9000000, tag: '1080p', label: '1080p Kids TV' }
      ]
    : [
        { w: 480, h: 854, fps: 24, bps: 2000000, tag: '480p', label: '480p Fast' },
        { w: 720, h: 1280, fps: 30, bps: 4500000, tag: '720p', label: '720p HD' },
        { w: 1080, h: 1920, fps: 30, bps: 8500000, tag: '1080p', label: '1080p Shorts' }
      ];

  stageEl.insertAdjacentHTML('beforeend', `
    <div id="flashFx" class="flash-fx"></div>
    <div id="minSub" class="min-sub"></div>
    <div class="brand-tag">${brandTag}</div>
    <div id="startOverlay" class="start-overlay">
      <div class="play-circle"><span class="material-symbols-rounded">play_arrow</span></div>
      <div class="hint">${title}</div>
    </div>
    <div class="hud-overlay">
      <div id="chapPopover" class="chap-popover">
        ${chapters.map(c => `<button class="chap-btn" data-t="${c.t}">${c.label}</button>`).join('')}
      </div>
      <div id="soundPopover" class="chap-popover">
        ${soundOptions.map((s, i) => `<button class="chap-btn sound-opt" data-sound="${s.id}" ${i === 0 ? 'style="background:#e07a5f"' : ''}>${s.label}</button>`).join('')}
      </div>
      <div id="dlPopover" class="chap-popover">
        ${dlPresets.map(p => `<button class="chap-btn dl-opt" data-w="${p.w}" data-h="${p.h}" data-fps="${p.fps}" data-bps="${p.bps}" data-tag="${p.tag}">${p.label}</button>`).join('')}
      </div>
      <input id="scrubber" type="range" min="0" max="${duration}" step="0.1" value="0" />
      <div class="hud-row">
        <div class="hud-left">
          <button id="pauseBtn" class="icon-btn primary" title="Play / Pause"><span id="pauseIcon" class="material-symbols-rounded">play_arrow</span></button>
          <button id="replayBtn" class="icon-btn" title="Replay"><span class="material-symbols-rounded">replay</span></button>
          <button id="muteBtn" class="icon-btn" title="Mute / Unmute"><span id="muteIcon" class="material-symbols-rounded">volume_up</span></button>
          <span class="time-pill" id="timeLabel">0.0s / ${duration.toFixed(1)}s</span>
        </div>
        <div class="hud-right">
          ${soundOptions.length ? `<button id="soundToggle" class="icon-btn" title="Background Sound"><span class="material-symbols-rounded">music_note</span></button>` : ''}
          ${chapters.length ? `<button id="chapToggle" class="icon-btn" title="Chapters"><span class="material-symbols-rounded">bookmarks</span></button>` : ''}
          <button id="snapBtn" class="icon-btn" title="Save Frame as Thumbnail"><span id="snapIcon" class="material-symbols-rounded">photo_camera</span></button>
          <button id="dlBtn" class="icon-btn dl" title="Download MP4"><span id="dlIcon" class="material-symbols-rounded">download</span></button>
        </div>
      </div>
    </div>
  `);

  const minSub = stageEl.querySelector('#minSub');
  const flashFx = stageEl.querySelector('#flashFx');
  const startOverlay = stageEl.querySelector('#startOverlay');
  const scrubber = stageEl.querySelector('#scrubber');
  const timeLabel = stageEl.querySelector('#timeLabel');
  const pauseBtn = stageEl.querySelector('#pauseBtn');
  const pauseIcon = stageEl.querySelector('#pauseIcon');
  const replayBtn = stageEl.querySelector('#replayBtn');
  const muteBtn = stageEl.querySelector('#muteBtn');
  const muteIcon = stageEl.querySelector('#muteIcon');
  const chapToggle = stageEl.querySelector('#chapToggle');
  const chapPopover = stageEl.querySelector('#chapPopover');
  const soundToggle = stageEl.querySelector('#soundToggle');
  const soundPopover = stageEl.querySelector('#soundPopover');
  const dlBtn = stageEl.querySelector('#dlBtn');
  const dlIcon = stageEl.querySelector('#dlIcon');
  const dlPopover = stageEl.querySelector('#dlPopover');
  const snapBtn = stageEl.querySelector('#snapBtn');
  const snapIcon = stageEl.querySelector('#snapIcon');

  let isPlaying = false;
  let isPaused = false;
  let isMuted = false;

  function closeAll(except) {
    [chapPopover, soundPopover, dlPopover].forEach(p => { if (p && p !== except) p.classList.remove('open'); });
  }

  function jump(sec) {
    isPlaying = true;
    isPaused = false;
    pauseIcon.textContent = 'pause';
    startOverlay.classList.add('hidden');
    onJumpTo(sec);
  }

  startOverlay.addEventListener('click', () => jump(0));
  replayBtn.addEventListener('click', () => jump(0));
  pauseBtn.addEventListener('click', () => {
    if (!isPlaying) { jump(0); return; }
    isPaused = !isPaused;
    pauseIcon.textContent = isPaused ? 'play_arrow' : 'pause';
    if (isPaused) audioEngine.stopAll();
    else audioEngine.scheduleFrom(parseFloat(scrubber.value));
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteIcon.textContent = isMuted ? 'volume_off' : 'volume_up';
    audioEngine.setMuted(isMuted, parseFloat(scrubber.value), isPlaying, isPaused);
  });

  scrubber.addEventListener('input', () => jump(parseFloat(scrubber.value)));
  chapToggle?.addEventListener('click', () => { closeAll(chapPopover); chapPopover.classList.toggle('open'); });
  soundToggle?.addEventListener('click', () => { closeAll(soundPopover); soundPopover.classList.toggle('open'); });
  dlBtn.addEventListener('click', () => { if (!exporter.isRecording) { closeAll(dlPopover); dlPopover.classList.toggle('open'); } });

  snapBtn?.addEventListener('click', () => {
    if (exporter.isRecording) return;
    snapIcon.textContent = 'hourglass_top';
    exporter.captureThumbnail(ok => {
      snapIcon.textContent = ok ? 'check' : 'photo_camera';
      setTimeout(() => { snapIcon.textContent = 'photo_camera'; }, 1800);
    });
  });

  stageEl.querySelectorAll('.chap-btn[data-t]').forEach(b => {
    b.addEventListener('click', () => { chapPopover.classList.remove('open'); jump(parseFloat(b.dataset.t)); });
  });

  stageEl.querySelectorAll('.sound-opt').forEach(b => {
    b.addEventListener('click', () => {
      stageEl.querySelectorAll('.sound-opt').forEach(x => { x.style.background = 'rgba(255,255,255,0.12)'; });
      b.style.background = '#e07a5f';
      soundPopover.classList.remove('open');
      audioEngine.setSoundMode(b.dataset.sound, parseFloat(scrubber.value), isPlaying, isPaused);
    });
  });

  stageEl.querySelectorAll('.dl-opt').forEach(b => {
    b.addEventListener('click', () => {
      dlPopover.classList.remove('open');
      jump(0);
      exporter.startExport({
        width: parseInt(b.dataset.w, 10),
        height: parseInt(b.dataset.h, 10),
        fps: parseInt(b.dataset.fps, 10),
        bps: parseInt(b.dataset.bps, 10),
        tag: b.dataset.tag,
        onStart: () => { dlBtn.disabled = true; dlIcon.textContent = 'hourglass_top'; },
        onDone: () => { dlBtn.disabled = false; dlIcon.textContent = 'download'; }
      });
    });
  });

  return {
    get isPlaying() { return isPlaying; },
    get isPaused() { return isPaused; },
    update(t, captionText, flashVal) {
      scrubber.value = t.toFixed(1);
      timeLabel.textContent = `${t.toFixed(1)}s / ${duration.toFixed(1)}s`;
      minSub.textContent = captionText || '';
      minSub.style.opacity = captionText ? '1' : '0';
      flashFx.style.opacity = (flashVal || 0).toFixed(2);
    }
  };
}
