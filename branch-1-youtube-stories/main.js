const { app, BrowserWindow, shell, dialog } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const { execFile } = require('child_process');

let ffmpegPath = null;
try { ffmpegPath = require('ffmpeg-static'); } catch (_) {}

function transcodeToSocialMp4(inputPath, mp4Path) {
  return new Promise((resolve, reject) => {
    if (!ffmpegPath) return reject(new Error('ffmpeg-static not available'));
    const args = [
      '-y',
      '-i', inputPath,
      '-c:v', 'libx264',
      '-profile:v', 'high',
      '-level:v', '4.2',
      '-preset', 'slow',
      '-crf', '16',
      '-pix_fmt', 'yuv420p',
      '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
      '-r', '30',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '48000',
      '-movflags', '+faststart',
      mp4Path
    ];
    execFile(ffmpegPath, args, { windowsHide: true }, err => {
      if (err) reject(err);
      else resolve(mp4Path);
    });
  });
}

const ROOT_DIR = __dirname;
const VIDEO_EXTENSIONS = new Set(['.webm', '.mp4', '.mov', '.mkv', '.avi', '.m4v']);

function getSettingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

function loadSettings() {
  try {
    const raw = fs.readFileSync(getSettingsPath(), 'utf8');
    return JSON.parse(raw);
  } catch (_) {
    return {};
  }
}

function getDownloadDir() {
  const settings = loadSettings();
  if (settings.downloadDir && typeof settings.downloadDir === 'string') {
    return settings.downloadDir;
  }
  return app.getPath('downloads');
}

function saveDownloadDir(downloadDir) {
  const settings = loadSettings();
  settings.downloadDir = downloadDir;
  fs.mkdirSync(path.dirname(getSettingsPath()), { recursive: true });
  fs.writeFileSync(getSettingsPath(), JSON.stringify(settings, null, 2), 'utf8');
}

function listVideoFiles(dir) {
  try {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir, { withFileTypes: true })
      .filter(e => e.isFile() && VIDEO_EXTENSIONS.has(path.extname(e.name).toLowerCase()))
      .map(e => e.name);
  } catch (_) {
    return [];
  }
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getDownloadedFileDetails(dir, filenames) {
  return filenames.map(name => {
    let sizeBytes = 0;
    try { sizeBytes = fs.statSync(path.join(dir, name)).size; } catch (_) {}
    return { name, sizeBytes, sizeLabel: formatBytes(sizeBytes) };
  });
}

function findDownloadedFiles(story, videoFiles) {
  if (!videoFiles.length) return [];
  const tokens = new Set();
  if (story.id) tokens.add(slugify(story.id));
  if (story.title) tokens.add(slugify(story.title));
  if (story.playerUrl) {
    const folder = story.playerUrl.replace(/^\.\.\//, '').split('/')[0];
    const folderSlug = slugify(folder);
    if (folderSlug && folderSlug !== 'demo') tokens.add(folderSlug);
  }

  return videoFiles.filter(filename => {
    const norm = slugify(path.basename(filename, path.extname(filename)));
    for (const token of tokens) {
      if (token.length >= 4 && norm.includes(token)) return true;
    }
    return false;
  });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

function detectEpisodeThumbnail(folderName) {
  if (!folderName) return null;
  for (const name of ['thumbnail.jpg', 'thumbnail.jpeg', 'thumbnail.png', 'thumbnail.webp']) {
    if (fs.existsSync(path.join(ROOT_DIR, folderName, name))) {
      return `../${folderName}/${name}`;
    }
  }
  return null;
}

// Parse ## Episode / ## Script headings from markdown files so new scripts appear automatically
function discoverMarkdownScripts(knownTitles) {
  const found = [];
  const mdFiles = fs.readdirSync(ROOT_DIR, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md') && /script/i.test(e.name));

  for (const file of mdFiles) {
    const content = fs.readFileSync(path.join(ROOT_DIR, file.name), 'utf8');
    const sections = content.split(/^##\s+/m).slice(1);
    for (const sec of sections) {
      const firstLine = sec.split(/\r?\n/)[0].trim();
      const match = firstLine.match(/^(Episode\s+\d+|Script\s+\d+):\s*\*(.+?)\*\s*(?:\((.+?)\))?/i)
        || firstLine.match(/^(Episode\s+\d+|Script\s+\d+):\s*(.+)/i);
      if (!match) continue;

      const episodeLabel = match[1].trim();
      const rawTitle = match[2].replace(/\*/g, '').trim();
      const theme = (match[3] || 'Life Lesson').trim();

      if (knownTitles.has(rawTitle.toLowerCase())) continue;

      const charLine = (sec.match(/\*\*Characters:\*\*\s*(.+)/i) || [])[1] || 'To be cast';
      const beats = [];
      const beatRegex = /\*\s+\*\*(\d+:\d+[^\n*]*)\*\*[\s\S]*?(?=\n\*\s+\*\*|\n---|$)/g;
      let bm;
      while ((bm = beatRegex.exec(sec)) !== null && beats.length < 6) {
        const cleanBody = bm[0].replace(/\*\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
        beats.push({ time: bm[1].split('|')[0].trim(), speaker: 'Beat', line: cleanBody });
      }

      found.push({
        id: `auto-script-${rawTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        episode: episodeLabel,
        title: rawTitle,
        category: 'YouTube Shorts',
        theme,
        status: 'Scripted',
        duration: '58s',
        date: new Date().toISOString().slice(0, 10),
        tags: ['Auto-Pulled Script', file.name],
        playerUrl: null,
        summary: `Automatically pulled from ${file.name}.`,
        characters: [{ name: 'Cast', role: charLine.replace(/\*\*/g, '') }],
        script: beats.length ? beats : [{ time: '0:00', speaker: 'Script', line: `See ${file.name} for full details.` }]
      });
      knownTitles.add(rawTitle.toLowerCase());
    }
  }
  return found;
}

// Reads dashboard/stories.js, discovers new video folders, and discovers new markdown scripts
function getMergedStories() {
  const storiesPath = path.join(ROOT_DIR, 'dashboard', 'stories.js');
  let catalog = [];
  if (fs.existsSync(storiesPath)) {
    const code = fs.readFileSync(storiesPath, 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox);
    if (Array.isArray(sandbox.window.STORY_CATALOG)) {
      catalog = [...sandbox.window.STORY_CATALOG];
    }
  }

  const knownUrls = new Set(
    catalog.map(s => (s.playerUrl || '').replace(/^\.\.\//, '').toLowerCase())
  );
  const knownTitles = new Set(
    catalog.map(s => (s.title || '').toLowerCase())
  );

  // 1. Auto-scan ROOT_DIR for any new video folders containing index.html (and optional story.json)
  const entries = fs.readdirSync(ROOT_DIR, { withFileTypes: true });
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    if (['dashboard', 'node_modules', '.git'].includes(ent.name)) continue;
    const idxFile = path.join(ROOT_DIR, ent.name, 'index.html');
    const relUrl = `${ent.name}/index.html`.toLowerCase();
    if (fs.existsSync(idxFile) && !knownUrls.has(relUrl)) {
      const metaFile = path.join(ROOT_DIR, ent.name, 'story.json');
      let meta = {};
      if (fs.existsSync(metaFile)) {
        try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch (_) {}
      }
      const prettyTitle = meta.title || ent.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      const thumbName = ['thumbnail.jpg', 'thumbnail.png', 'thumbnail.webp'].find(f =>
        fs.existsSync(path.join(ROOT_DIR, ent.name, f))
      );
      catalog.unshift({
        id: meta.id || ent.name,
        episode: meta.episode || 'New Video',
        title: prettyTitle,
        category: meta.category || 'YouTube Shorts',
        theme: meta.theme || 'Auto-Detected',
        status: meta.status || 'Ready',
        duration: meta.duration || '60s',
        date: meta.date || new Date().toISOString().slice(0, 10),
        tags: meta.tags || ['Auto-Pulled Video', '3D Storybook'],
        playerUrl: `../${ent.name}/index.html`,
        thumbnail: meta.thumbnail || detectEpisodeThumbnail(ent.name),
        summary: meta.summary || `Automatically pulled from folder "${ent.name}/index.html".`,
        characters: meta.characters || [{ name: 'Cast', role: 'Auto-detected episode folder' }],
        script: meta.script || [{ time: '0:00', speaker: 'Auto', line: 'Add detailed script beats in story.json or dashboard/stories.js.' }]
      });
      knownTitles.add(prettyTitle.toLowerCase());
    }
  }

  // 2. Auto-scan *.md script files for any new unbuilt scripts
  const mdScripts = discoverMarkdownScripts(knownTitles);
  catalog.push(...mdScripts);

  // 3. Mark stories as downloaded if matching video file exists in configured download folder & auto-detect thumbnails
  const downloadDir = getDownloadDir();
  const videoFiles = listVideoFiles(downloadDir);
  const parseTs = (val, fallback = 0) => {
    if (!val) return fallback;
    const ts = Date.parse(val);
    return Number.isFinite(ts) ? ts : fallback;
  };

  return catalog.map((story, idx) => {
    const downloadedFiles = findDownloadedFiles(story, videoFiles);
    const downloadedFileDetails = getDownloadedFileDetails(downloadDir, downloadedFiles);
    const downloadedSizeLabel = downloadedFileDetails.length ? downloadedFileDetails[0].sizeLabel : null;
    let thumbnail = story.thumbnail || null;
    let folderMtime = 0;
    if (story.playerUrl) {
      const folder = story.playerUrl.replace(/^\.\.\//, '').split('/')[0];
      const detected = detectEpisodeThumbnail(folder);
      if (detected) thumbnail = detected;
      try {
        folderMtime = fs.statSync(path.join(ROOT_DIR, folder, 'index.html')).mtimeMs || 0;
      } catch (_) {}
    }
    const thumbFile = thumbnail ? path.join(ROOT_DIR, thumbnail.replace(/^\.\.\//, '')) : null;
    const thumbnailExists = Boolean(thumbFile && fs.existsSync(thumbFile));

    const createdAt = parseTs(story.createdAt || story.date, 0);
    const latestChangelogTs = Array.isArray(story.changelog) && story.changelog.length
      ? Math.max(...story.changelog.map(c => parseTs(c.date, 0)))
      : 0;
    const updatedAt = Math.max(parseTs(story.updatedAt, 0), latestChangelogTs, createdAt, folderMtime);

    return {
      ...story,
      thumbnail,
      thumbnailExists,
      downloaded: downloadedFiles.length > 0,
      downloadedFiles,
      downloadedFileDetails,
      downloadedSizeLabel,
      createdAt,
      updatedAt,
      _order: idx
    };
  }).sort((a, b) => (b.updatedAt - a.updatedAt) || (a._order - b._order));
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise(resolve => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (_) { resolve({}); }
    });
  });
}

function startLocalServer(getWin) {
  return new Promise(resolve => {
    const server = http.createServer(async (req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

      if (urlPath === '/api/stories') {
        sendJson(res, 200, getMergedStories());
        return;
      }

      if (urlPath === '/api/settings') {
        sendJson(res, 200, { downloadDir: getDownloadDir() });
        return;
      }

      if (urlPath === '/api/download-folder/select' && req.method === 'POST') {
        const win = getWin();
        const result = await dialog.showOpenDialog(win || undefined, {
          title: 'Select Download Folder',
          defaultPath: getDownloadDir(),
          properties: ['openDirectory', 'createDirectory']
        });
        if (!result.canceled && result.filePaths.length > 0) {
          saveDownloadDir(result.filePaths[0]);
        }
        sendJson(res, 200, { canceled: result.canceled, downloadDir: getDownloadDir() });
        return;
      }

      if (urlPath === '/api/download-folder/open' && req.method === 'POST') {
        const dir = getDownloadDir();
        try { fs.mkdirSync(dir, { recursive: true }); } catch (_) {}
        const err = await shell.openPath(dir);
        sendJson(res, 200, { ok: !err, error: err || null, downloadDir: dir });
        return;
      }

      if (urlPath === '/api/download-folder/reveal' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const dir = getDownloadDir();
        const file = body.filename ? path.join(dir, path.basename(String(body.filename))) : dir;
        if (body.filename && fs.existsSync(file)) {
          shell.showItemInFolder(file);
        } else {
          await shell.openPath(dir);
        }
        sendJson(res, 200, { ok: true });
        return;
      }

      if (urlPath === '/api/stories/status' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const targetId = String(body.id || '');
        const newStatus = String(body.status || 'Ready');
        const storiesPath = path.join(ROOT_DIR, 'dashboard', 'stories.js');
        if (!targetId || !fs.existsSync(storiesPath)) {
          sendJson(res, 400, { error: 'Invalid story id' });
          return;
        }
        let code = fs.readFileSync(storiesPath, 'utf8');
        const idRegex = new RegExp(`(id:\\s*["']${targetId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][\\s\\S]*?status:\\s*["'])([^"']+)(["'])`);
        if (!idRegex.test(code)) {
          sendJson(res, 404, { error: 'Story not found in stories.js' });
          return;
        }
        code = code.replace(idRegex, `$1${newStatus}$3`);
        fs.writeFileSync(storiesPath, code, 'utf8');
        sendJson(res, 200, { ok: true, id: targetId, status: newStatus });
        return;
      }

      if (urlPath === '/api/save-thumbnail' && req.method === 'POST') {
        const urlObj = new URL(req.url, 'http://127.0.0.1');
        const folder = path.basename(urlObj.searchParams.get('folder') || '');
        if (!folder || ['dashboard', 'engine', 'node_modules', '.git'].includes(folder)) {
          sendJson(res, 400, { error: 'Invalid episode folder' });
          return;
        }
        const targetDir = path.join(ROOT_DIR, folder);
        if (!fs.existsSync(targetDir)) {
          sendJson(res, 404, { error: 'Episode folder not found' });
          return;
        }
        const outPath = path.join(targetDir, 'thumbnail.jpg');
        const ws = fs.createWriteStream(outPath);
        req.pipe(ws);
        ws.on('finish', () => sendJson(res, 200, { ok: true, path: `../${folder}/thumbnail.jpg` }));
        ws.on('error', err => sendJson(res, 500, { error: err.message }));
        return;
      }

      if (urlPath === '/api/export-mp4' && req.method === 'POST') {
        if (!ffmpegPath) {
          sendJson(res, 500, { error: 'ffmpeg-static not installed' });
          return;
        }
        const urlObj = new URL(req.url, 'http://127.0.0.1');
        const rawName = urlObj.searchParams.get('filename') || 'export.mp4';
        const safeName = path.basename(rawName).replace(/\.[^.]+$/, '') + '.mp4';
        const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const tmpWebm = path.join(os.tmpdir(), `social-studio-${stamp}.webm`);
        const tmpMp4 = path.join(os.tmpdir(), `social-studio-${stamp}.mp4`);
        const cleanup = () => {
          try { fs.unlinkSync(tmpWebm); } catch (_) {}
          try { fs.unlinkSync(tmpMp4); } catch (_) {}
        };

        const ws = fs.createWriteStream(tmpWebm);
        req.pipe(ws);
        ws.on('finish', async () => {
          try {
            await transcodeToSocialMp4(tmpWebm, tmpMp4);
            const stat = fs.statSync(tmpMp4);
            res.writeHead(200, {
              'Content-Type': 'video/mp4',
              'Content-Length': stat.size,
              'Content-Disposition': `attachment; filename="${safeName}"`,
              'Cache-Control': 'no-store'
            });
            const rs = fs.createReadStream(tmpMp4);
            rs.on('close', cleanup);
            rs.on('error', () => { cleanup(); if (!res.headersSent) res.writeHead(500); res.end(); });
            rs.pipe(res);
          } catch (err) {
            cleanup();
            sendJson(res, 500, { error: err.message || 'MP4 transcode failed' });
          }
        });
        ws.on('error', err => {
          cleanup();
          sendJson(res, 500, { error: err.message || 'Failed to read upload stream' });
        });
        return;
      }

      const safePath = urlPath === '/' ? 'dashboard/index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.join(ROOT_DIR, safePath);

      if (!fullPath.startsWith(ROOT_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      fs.readFile(fullPath, (err, content) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(content);
      });
    });

    server.listen(0, '127.0.0.1', () => {
      resolve(server.address().port);
    });
  });
}

let mainWindow = null;

async function createWindow() {
  const port = await startLocalServer(() => mainWindow);
  mainWindow = new BrowserWindow({
    width: 1340,
    height: 880,
    minWidth: 820,
    minHeight: 620,
    title: 'Social Studio',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      backgroundThrottling: false
    }
  });

  mainWindow.webContents.session.on('will-download', (_event, item) => {
    const dir = getDownloadDir();
    try { fs.mkdirSync(dir, { recursive: true }); } catch (_) {}
    const origName = item.getFilename();
    const ext = path.extname(origName).toLowerCase();
    const shouldTranscode = ext === '.webm' && Boolean(ffmpegPath);
    const baseName = path.basename(origName, ext);
    const tmpPath = path.join(dir, `.${baseName}.${Date.now()}.tmp.webm`);
    const finalPath = shouldTranscode ? path.join(dir, `${baseName}.mp4`) : path.join(dir, origName);

    item.setSavePath(shouldTranscode ? tmpPath : finalPath);
    item.once('done', async (_e, state) => {
      if (state !== 'completed') {
        if (shouldTranscode) { try { fs.unlinkSync(tmpPath); } catch (_) {} }
        return;
      }

      if (shouldTranscode) {
        try {
          await transcodeToSocialMp4(tmpPath, finalPath);
          try { fs.unlinkSync(tmpPath); } catch (_) {}
        } catch (_) {
          try { fs.renameSync(tmpPath, path.join(dir, origName)); } catch (_) {}
        }
      }

      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.executeJavaScript('if (typeof syncFromServer === "function") syncFromServer(true);').catch(() => {});
      }
    });
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.loadURL(`http://127.0.0.1:${port}/dashboard/index.html`);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
