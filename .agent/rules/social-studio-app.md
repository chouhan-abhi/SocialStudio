# Social Studio & Minute Tales Brand Engine Rules

This workspace includes **Social Studio**, an Electron desktop dashboard in `branch-1-youtube-stories/`, and a shared **Minute Tales 3D Brand Engine** in `branch-1-youtube-stories/engine/`.

## Key Files
- `branch-1-youtube-stories/engine/stage.js` — Standard `9:16` Three.js renderer (`camera.aspect = 9 / 16` locked), `exportCanvas` subtitle + flash compositor, and `/api/export-mp4` (`480p` / `720p` / `1080p`).
- `branch-1-youtube-stories/engine/characters.js` — 3D mixed-race character builder with 7 unique face-clearing hairstyles (`waves`, `bob`, `bun`, `fade`, `quiff`, `beanie`, `curls`), blinking, and lip-sync helpers.
- `branch-1-youtube-stories/engine/audio.js` — Unified Web Audio mixer (`masterGain` → `recordDest`), voice-cue scheduler, embedded BGM loader, and foley SFX helpers.
- `branch-1-youtube-stories/engine/hud.js` + `player.css` — Standard zero-scroll `100dvh` Material Symbols HUD overlay.
- `branch-1-youtube-stories/main.js` — Electron main process, local HTTP server, `/api/stories` auto-discovery, and `/api/export-mp4` (`ffmpeg-static`).
- `branch-1-youtube-stories/dashboard/stories.js` — Appendable story catalog (`window.STORY_CATALOG`).

## Mandatory Standards for All New Episodes
1. **Always Use the Shared Engine (`../engine/`):** Never duplicate Three.js setup, character builders, audio mixers, subtitle compositors, or HUD markup in new episodes. Import `createStage`, `createExporter`, `createCharacter`, `createAudioEngine`, and `mountHUD` from `../engine/`.
2. **Enforce Minute Tales Brand Identity:**
   - **Aspect & Export:** Strictly `9:16` (`camera.aspect = 9 / 16`), `pixelRatio = 1` during export, subtitles + `@HeyMinuteTales` bottom copyright watermark composited onto `exportCanvas`, and `/api/export-mp4` for YouTube-ready H.264 `.mp4`.
   - **Characters:** Mixed-race diverse cast; never reuse the same hairstyle on unrelated characters in the same scene; keep front/side hair behind `z <= 0.06` so faces stay 100% clear; use natural one-arm waves/nods in conclusions (no robotic hopping).
   - **Audio & Pacing:** Flexible runtime—do **not** artificially cap stories below 1 minute; let compelling stories span `60–95s+` when needed, while keeping zero `>2s` dead-air gaps, `en-US-AvaNeural` as consistent Narrator voice, and pre-rendered stereo `bgm_*.wav` music matching the full runtime.
   - **Camera:** `3–5s` quick cuts starting with a `0–3s` hero object hook and ending with a slow pull-back finale.
3. **Keep Social Studio in Sync & Bump Versions:**
   - Every new episode folder (`episode-<n>-<slug>/`) must include `index.html`, `audio/`, and `story.json` (or an entry in `dashboard/stories.js`) with `status: "Preview"` until reviewed & published as `"Ready"`, including `id`, `episode`, `version`, `title`, `category`, `theme`, `status` (`Ready` | `Preview` | `Demo` | `Scripted`), `duration`, `date`, `tags`, `playerUrl`, `thumbnail`, `summary`, `socialMedia` (`platform`, `uploadTitle`, `description`, `keywords`), `characters`, `script`, and `changelog`.
   - Every edit to an episode must bump `version` and prepend an entry to `changelog`.
