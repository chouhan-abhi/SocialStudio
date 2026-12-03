# Branch 1 — Brand, Color & Character Style Bible

**Channel Positioning:** Short, soulful animated life-lesson stories (55–60s YouTube Shorts) that feel like a warm 1-minute breather in someone's feed.
**Technical Inspiration:** *Rick's Clips* (characters inside a painterly 3D Three.js world), evolved into **3D sculpted storybook characters** with an original **warm storybook** palette, **neural voiceovers**, and **quick-cut cinematography**.

---

## 1. Target Audience & Emotional Tone
- **Audience:** Global audience (young adults & adults, 18–40) who resonate with quiet wisdom, patience, kindness, and perspective.
- **Character Diversity:** Use globally relatable, **mixed-race characters** with varied warm skin tones, unique outfits, and distinct hairstyles so every episode feels fresh and universal.

---

## 2. Custom Color Palette (Warm Storybook)
| Mood / Beat | Background / Sky | Midground / Props | Lighting & Glow |
| :--- | :--- | :--- | :--- |
| **Everyday / Neutral** | Warm Cream (`#F5EFE6`) to Soft Sage (`#C9D6C8`) | Muted Terracotta (`#C87D65`), Walnut Wood (`#6E4F3A`) | Soft diffused daylight (`#FFF4E0`) |
| **Struggle / Heavy Moment** | Dusty Slate (`#344050`) to Muted Indigo (`#2D3748`) | Cool Stone (`#718096`), Desaturated Pine (`#3B4D47`) | Low-angle cool fill + tiny warm focal lamp (`#F6AD55`) |
| **Turning Point / Hope** | Golden Hour Amber (`#E8A35D`) to Soft Peach (`#FBD38D`) | Warm Ochre (`#D69E2E`), Olive (`#748E63`) | Rim light + floating warm dust motes (`#FFFBEB`) |
| **Quiet Night / Reflection** | Deep Midnight Teal (`#142329` → `#28414A`) | Charcoal Bark (`#2C3E45`), Soft Moss (`#4A6B5D`) | Warm lantern glow (`#FFB347`) + soft moon rim (`#BEE3F8`) |

---

## 3. Character Design & Hair Rules (Updated from Production)
1. **Every Unrelated Character Must Be Unique:**
   - Never reuse the same hairstyle or exact silhouette on unrelated background/side characters.
   - Use distinct hairstyles per character: **side-parted waves** (tucked behind ears), **short textured curls**, **chignon bun**, **tapered fade**, **chin-length bob**, **side-parted quiff**, or **knit beanie**.
2. **Keep Faces 100% Clear (No Hair Covering Eyes/Cheeks):**
   - Place front hairline high (`y >= 0.175`) and side hair behind the temples/ears (`z <= 0.05`) so eyes, eyebrows, cheek blush, and smiles are never obscured.
   - Give female characters softer sculpted proportions (gentle nose, curved smile, subtle lashes/brows, and warm cheek blush).
3. **Natural Body Language (No Robotic Cheering):**
   - Avoid vertical bouncing or synchronized double-arm waving in finales.
   - Use **grounded, natural human gestures**: relaxed one-arm waves, gentle head nods, slight torso leans, and varied timing per character.

---

## 4. Cinematography, Audio & Technical Learnings
1. **Quick-Cut Attention Pacing:** Cut between distinct camera angles every **3–5 seconds** (hero close-ups, low tracking shots, over-the-shoulder, whip-pans, and pull-back finales) with subtle micro-shake on physical impacts.
2. **Minimal Bottom Subtitles:** Keep captions to **1 short phrase** at `bottom: 13%` (above the HUD) with clean text shadow and no bulky background box.
3. **Flexible Story-First Runtime:** Do **not** artificially force a story under 60 seconds if the narrative needs more room (`60–95s+`); keep every second engaging with zero `>2s` dead-air gaps.
4. **Real Neural Voiceovers (`edge-tts`):** Never rely on mechanical browser `speechSynthesis`; generate `.mp3` voice tracks (`en-US-AvaNeural`, `en-US-AndrewNeural`, `en-US-JennyNeural`, `en-US-BrianNeural`, `en-GB-SoniaNeural`).
4. **Uplifting Multi-Layered Audio:** Pair action-synced foley SFX (footsteps, lantern ignition, stumble/bag rustle) with an **uplifting soundtrack** (felt piano + swelling warm strings + celesta sparkles) and selectable background modes (`Inspiring`, `Night Rain`, `Warm Lofi`).
5. **Zero-Scroll `9:16` Player & Multi-Quality Export:** Lock players to `100dvh` (`overflow: hidden`) with a translucent Material Symbols HUD overlay and **480p / 720p / 1080p** `.webm` download presets.
