import * as THREE from 'three';

/**
 * Creates a standardized Three.js stage (9:16 default, or 16:9 for YouTube Kids).
 */
export function createStage(mountEl, { bgColor = '#142329', fogDensity = 0.032, fov = 42, exposure = 1.15, aspect = 9 / 16 } = {}) {
  const width = mountEl.clientWidth || (aspect > 1 ? 693 : 390);
  const height = mountEl.clientHeight || (aspect > 1 ? 390 : 693);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  mountEl.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(bgColor);
  if (fogDensity > 0) scene.fog = new THREE.FogExp2(bgColor, fogDensity);

  // Lock camera aspect to target ratio so exports never stretch
  const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 100);

  return { renderer, scene, camera };
}

/**
 * Draws crisp, word-wrapped minimal bottom subtitles onto an export 2D canvas.
 */
export function drawWrappedSubtitle(ctx, text, w, h) {
  if (!text) return;
  const fontSize = Math.max(16, Math.round(h * 0.024));
  ctx.save();
  ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
  ctx.shadowBlur = Math.round(fontSize * 0.45);
  ctx.shadowOffsetY = 2;

  const maxW = w * 0.84;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  const lineHeight = fontSize * 1.32;
  const baseBottom = h * 0.875;
  lines.forEach((ln, idx) => {
    const y = baseBottom - (lines.length - 1 - idx) * lineHeight;
    ctx.fillText(ln, w / 2, y);
  });
  ctx.restore();
}

/**
 * Draws the subtle @HeyMinuteTales brand tag at the top-mid of exported frames.
 */
export function drawBrandTag(ctx, tag, w, h) {
  if (!tag) return;
  const fontSize = Math.max(11, Math.round(h * 0.016));
  ctx.save();
  ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(255, 251, 235, 0.76)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
  ctx.shadowBlur = 5;
  ctx.fillText(tag, w / 2, h * 0.028);
  ctx.restore();
}

/**
 * Manages composited 9:16 recording + /api/export-mp4 transcoding.
 */
export function createExporter({ renderer, camera, mountEl, duration, audioEngine, filenameBase, brandTag = '@HeyMinuteTales', aspect = 9 / 16 }) {
  let isRecording = false;
  let exportCanvas = null;
  let exportCtx = null;

  function compositeFrame(flashVal, activeCaption) {
    if (!isRecording || !exportCtx || !exportCanvas) return;
    const ew = exportCanvas.width;
    const eh = exportCanvas.height;
    exportCtx.drawImage(renderer.domElement, 0, 0, ew, eh);

    if (flashVal > 0) {
      const grad = exportCtx.createRadialGradient(ew * 0.5, eh * 0.45, 0, ew * 0.5, eh * 0.45, eh * 0.55);
      grad.addColorStop(0, `rgba(255, 208, 133, ${(flashVal * 0.28).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 208, 133, 0)');
      exportCtx.fillStyle = grad;
      exportCtx.fillRect(0, 0, ew, eh);
    }
    drawWrappedSubtitle(exportCtx, activeCaption, ew, eh);
    drawBrandTag(exportCtx, brandTag, ew, eh);
  }

  function startExport({ width, height, fps, bps, tag, onStart, onDone }) {
    if (isRecording) return;
    audioEngine.init();
    isRecording = true;
    onStart?.();

    const prevW = mountEl.clientWidth || 390;
    const prevH = mountEl.clientHeight || 693;
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    exportCanvas = document.createElement('canvas');
    exportCanvas.width = width;
    exportCanvas.height = height;
    exportCtx = exportCanvas.getContext('2d');

    const videoStream = exportCanvas.captureStream(fps);
    const tracks = [...videoStream.getVideoTracks()];
    const audioTracks = audioEngine.getRecordAudioTracks();
    if (audioTracks.length) tracks.push(...audioTracks);

    const combined = new MediaStream(tracks);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
      ? 'video/webm;codecs=vp9,opus'
      : 'video/webm';
    const recorder = new MediaRecorder(combined, { mimeType: mime, videoBitsPerSecond: bps, audioBitsPerSecond: 192000 });
    const chunks = [];

    recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = async () => {
      exportCanvas = null;
      exportCtx = null;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(prevW, prevH, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();

      const webmBlob = new Blob(chunks, { type: 'video/webm' });
      let outBlob = webmBlob;
      let outExt = 'webm';
      const outName = `${filenameBase}-${tag}`;

      if (window.location.protocol !== 'file:') {
        try {
          const res = await fetch(`/api/export-mp4?filename=${encodeURIComponent(outName + '.mp4')}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/octet-stream' },
            body: webmBlob
          });
          if (res.ok) {
            outBlob = await res.blob();
            outExt = 'mp4';
          }
        } catch (_) {}
      }

      const url = URL.createObjectURL(outBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${outName}.${outExt}`;
      a.click();
      URL.revokeObjectURL(url);
      isRecording = false;
      onDone?.();
    };

    recorder.start();
    setTimeout(() => {
      if (recorder.state === 'recording') recorder.stop();
    }, (duration + 0.3) * 1000);
  }

  function captureThumbnail(onDone) {
    const prevW = mountEl.clientWidth || (aspect > 1 ? 693 : 390);
    const prevH = mountEl.clientHeight || (aspect > 1 ? 390 : 693);
    const tw = aspect > 1 ? 1280 : 720;
    const th = aspect > 1 ? 720 : 1280;
    renderer.setPixelRatio(1);
    renderer.setSize(tw, th, false);
    camera.aspect = tw / th;
    camera.updateProjectionMatrix();

    // Caller should render one frame or wait one animation tick; capture current buffer after render
    requestAnimationFrame(() => {
      const snapCanvas = document.createElement('canvas');
      snapCanvas.width = tw;
      snapCanvas.height = th;
      const sctx = snapCanvas.getContext('2d');
      sctx.drawImage(renderer.domElement, 0, 0, tw, th);
      drawBrandTag(sctx, brandTag, tw, th);

      snapCanvas.toBlob(async blob => {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(prevW, prevH, false);
        camera.aspect = 9 / 16;
        camera.updateProjectionMatrix();

        if (!blob) { onDone?.(false); return; }
        const parts = window.location.pathname.split('/').filter(Boolean);
        const folder = parts.length >= 2 ? parts[parts.length - 2] : '';

        if (window.location.protocol !== 'file:' && folder) {
          try {
            const res = await fetch(`/api/save-thumbnail?folder=${encodeURIComponent(folder)}`, {
              method: 'POST',
              headers: { 'Content-Type': 'image/jpeg' },
              body: blob
            });
            if (res.ok) { onDone?.(true); return; }
          } catch (_) {}
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filenameBase}-thumbnail.jpg`;
        a.click();
        URL.revokeObjectURL(url);
        onDone?.(true);
      }, 'image/jpeg', 0.92);
    });
  }

  return {
    get isRecording() { return isRecording; },
    compositeFrame,
    startExport,
    captureThumbnail
  };
}
