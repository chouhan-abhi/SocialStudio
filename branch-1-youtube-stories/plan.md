# Branch 1: YouTube — Animated Life-Lesson Stories (Reach)

## Channel Concept
- **Platform:** YouTube (Shorts first for rapid reach, expandable to long-form compilations).
- **Format:** Short animated storytelling videos (30–60s Shorts) featuring relatable animated characters and a meaningful life lesson / moral.
- **Production Stack (Free):** Google Antigravity + Gemini 4 Neon + Three.js (no Blender or paid video editor).

---

## Visual Style Options (from Tutorial 1)
Pick **one** primary style to keep the channel visually consistent:
1. **Rick's Clips Style (Recommended to Start — 100% Free):** 2D expressive stickman/illustrated characters inside a warm, painted/textured 3D environment. Fast to render and easy to iterate.
2. **Pixel 3D Explainers:** Stylized pixelated 3D scenes synced to gentle/upbeat background music.
3. **Zelva Studio Cinematic 2D:** Rich cinematic 2D story shorts *(requires a paid Kie.ai API key for Seedance 2.5)*.

---

## 5 Antigravity Skills to Install (Optional but Recommended)
1. `threejs-skills` — https://github.com/CloudAI-X/threejs-skills
2. `watch` — https://github.com/bradautomates/claude-video/tree/main/skills/watch
3. `rea-video` — https://github.com/JuneYaooo/rea-video
4. `shot-director` — https://github.com/AustinZ21/cinematic-skills
5. `webapp-testing` — https://github.com/anthropics/skills/tree/main/skills/webapp-testing

---

## Production Workflow
1. **Collect 2–3 Reference Videos:** Download 2–3 Shorts in your chosen animation style.
2. **Generate Style Guide (`style_guide.md`):** Run the REAS prompt (below) in Antigravity with the reference videos so it documents camera angles, lighting, pacing, and character animation rules.
3. **Write a 30–45s Story Script:**
   - **0–3s (Hook):** Visual/emotional question or relatable dilemma.
   - **3–25s (Story):** Simple 2-character or 1-character arc showing a choice or mistake.
   - **25–40s (Life Lesson):** Quiet twist + clear, memorable moral (avoid preachy clichés; show, don't just tell).
4. **Test with a 10–15s Demo:** Always generate a short demo first, check lighting/movement, and run a **critique pass** to fix clipping or stiff motion before rendering the full Short.

---

## Starter Prompts

### 1. Reverse Engineer Style (REAS) Prompt
```text
I want to be able to recreate this style in Three.js 3D code. Study all frames of the attached reference videos, how they script their stories, the scene transitions, camera movement, and lighting. Create a detailed style guide in an MD file so that it is a 1-to-1 replica of the reference style.
```

### 2. Life-Lesson Story Script Prompt
```text
Write 5 short-form animated story scripts (35–45 seconds each) with a meaningful life lesson.
- Tone: warm, emotional, relatable, not preachy.
- Characters: maximum 2 characters per story so they are easy to animate in 3D/2.5D.
- Structure: 3-second visual hook -> simple conflict/turning point -> quiet emotional payoff -> 1-line life lesson at the end.
- Include scene-by-scene camera notes and lighting mood for each beat.
```
