# Social Media Experiment Playbook (Scraped from Tutorials)

**Your Setup:**
- **Channel 1 — Reach (YouTube Shorts / Long-form + IG Reels):** Code-based 3D/2.5D viral animations using **Google Antigravity** (Video 1).
- **Channel 2 — Affiliate Marketing (Instagram):** AI Influencer outfit hauls monetized from Day 1 via **Amazon Associates + Linktree** (Video 2).

---

## Video 1: Viral 3D/2D Shorts for Free with Antigravity (Reach Strategy)
- **Source:** [How I Make ANY Style of Viral 3D Shorts with Antigravity for Free](https://www.youtube.com/watch?v=JmR5zS42Bt8) — *Goretska AI* (22m 24s)
- **Core Idea:** Replicate viral YouTube/Instagram animation styles using **Google Antigravity** + **Gemini 4 Neon** (free plan) and **Three.js** code—no Blender, no GPU rendering, and no paid video editor required.

### 1. Tools & Skills to Install
- **Google Antigravity:** https://antigravity.google (use **Gemini 4 Neon** for free, fast generation)
- **5 Antigravity / Agent Skills (from video description):**
  1. **Three.js Skills:** https://github.com/CloudAI-X/threejs-skills *(builds 3D scenes, cameras, lighting)*
  2. **Watch:** https://github.com/bradautomates/claude-video/tree/main/skills/watch *(lets the agent watch reference videos frame by frame)*
  3. **REA Video:** https://github.com/JuneYaooo/rea-video *(reverse-engineers any video shot by shot)*
  4. **Shot Director:** https://github.com/AustinZ21/cinematic-skills *(real camera language for shots)*
  5. **Webapp Testing:** https://github.com/anthropics/skills/tree/main/skills/webapp-testing *(agent checks its own renders)*
- **Optional Paid Tools:**
  - **Kie.ai** (https://kie.ai): Needed *only* for the **Zelva Studio** style (provides API access to **Seedance 2.5** and image models).
  - **ElevenLabs:** Optional paid voiceover.

### 2. The "Reverse Engineer Any Style" (REAS) Workflow
1. **Pick a winning style & download 2–5 reference videos** from that channel.
2. **Generate a Style Guide (`.md` file) + Reference Folder:** Feed the reference videos to Antigravity with the REAS prompt (below) so it analyzes frames, script structure, camera movement, lighting, and pacing.
3. **Run a short test first (8–20 sec demo):** Open a fresh conversation, attach the `.md` guide + reference folder, and ask for a 10–15s demo before committing to a full video.
4. **Iterate with a Critique Agent:** Fix motion/lighting issues (e.g., *"make characters move more"*, *"match lighting to reference"*). For complex 3D scenes, run a critique agent pass to catch clipping/physics errors.

**REAS Prompt (from the video's Google Doc):**
```text
I want to be able to recreate this style in just 3d code, take note of the reference can create a very detailed prompt, together with the reference. Take a look at all frames of the reference video, how they script their videos, the scenes and direction of scenes. I want the prompt to be detailed and to ensure it is a one of one replica of the reference style.
In an MD file.

Paste ref here
I want to be able to replicate this video in three.js code, how the characters are in stickman 2d style, while the back ground and every object is in paintered textured 3d. How the script is structured from an idea, how the camera moves, and how the videos are directed, how actions of the stickman takes place. It must ensure it is a 1 of 1 style

you study the videos, come up with a proper prompt to ENSURE gemini gets it right, must be well dtailed, even the lightning aswell
```
*(Swap the middle description to match whichever style you're cloning.)*

### 3. The 7 Viral Styles Covered
| Style | Benchmark / Reach | Key Technical Notes |
| :--- | :--- | :--- |
| **1. Rick's Clips** | 220k subs, 12M views on 1 Short | 2D stickman characters + painted/textured 3D background; match contact sheet frames. |
| **2. Vox / Netflix Docs** | 12.7M subs, ~4B views | Agent handles research + visuals automatically; unique style avoids demonetization. |
| **3. Pixel 3D Explainers** *(Engineered Within)* | 8 IG posts → 106k followers (1.5M–5.6M views/reel) | Pixelated 3D explainers synced to upbeat music pace. Great for IG reach. |
| **4. "In This Town" Roblox Story** | ~5M views/reel | Funny meme script + realistic Roblox lighting. |
| **5. Zack D. Films Photoreal 3D** | ~30M subs | Download free **HDRI**, **PBR textures**, and **rigged human GLBs** instead of building from scratch. |
| **6. Fern Long-Form 3D Docs** | 5.7M subs, 760M+ views | Long-form 3D; use a **critique agent** to fix object clipping and hand/action realism. |
| **7. Zelva Studio Cinematic 2D** | 6.2M views in 1 week | Needs **Kie.ai** API key (**Seedance 2.5** + image models) + top 5 reference videos. |

---

## Video 2: AI Influencer for Affiliate Marketing & Digital Products
- **Source:** [I Tried A Zero Skill AI Side Hustle For Indians (Copy Me)](https://www.youtube.com/watch?v=iwt6GrHESfE) — *Aaisha Lately* (18m 30s)
- **Prompt Guide:** https://aaishalately.com/guides/ai-influencer.html
- **Core Idea:** Build consistent AI influencers on Instagram using **Claude** + **OpenArt** (connected via **OpenArt MCP** in Claude: *Customize → Connectors → Add custom connector*). Monetize **from Day 1** even with 0 followers.

### 1. Best-Performing Niches
- **Health**, **Wealth**, and **Relationships** (high-ticket / digital products), or **Fashion Hauls** (high-intent affiliate clicks).

### 2. Track A: Indian Market — Affiliate Marketing (No Voice Needed)
*Case study: "Meher Kapoor" (`@stylewalimeher`), 25yo based in Jaipur posting Amazon/Myntra/Meesho outfit hauls.*
- **7-Day Results:** Posted **4–5 Reels/day** → **197 followers** → **~₹3,400** in Amazon Affiliate commissions (Amazon pays commission on *everything* a user adds to cart after clicking your link).
- **Step-by-Step Setup:**
  1. **Character Profile & Sheet:** Generate character profile + 2-panel character sheet (full body left, chest-up portrait right, white studio background, unretouched skin, no smile) via Claude + OpenArt.
  2. **Save Character in OpenArt:** `Characters → Create a Character → Start from an Image`.
  3. **Source Trending Products:** Pick trending items (e.g., *Farshi salwars*, festive wear) on Amazon and download **cropped garment-only images** (no faces).
  4. **Generate 11s Haul Reel in OpenArt:** 0–3s hook (holding folded stack in base outfit) → 4 × 2s hard-cut outfit reveals with subtle zoom-in and natural movement.
  5. **Day-1 Monetization Funnel:**
     - Create a free **Linktree** and add a collection of the 4 product links.
     - Sign up for **Amazon Associates** (submit your Linktree + Instagram URLs).
     - Put the Linktree URL in your Instagram bio **before** posting.

### 3. Track B: US Market — Digital Products (With Voice & Lip-Sync)
*Case study: "Grandma Dot" (bougie widow, wealth/dating advice).*
- **7-Day Results:** **1.3k followers** in 6 days → 2 sales of an **$8.99** PDF (*"90 Day Standards Journal"*, 18 pages generated via Claude + OpenArt, sold on **Gumroad** with $0 upfront cost) = **$17.98 (~₹1,600)**.
- **Lesson Learned:** Have the digital product live in the bio on **Day 1** (she waited until Day 3 and missed early traffic).
- **Extra Steps:** Generate filming locations → Use OpenArt `Design a Voice` → Use OpenArt `Character Video` (9:16, Audio on, lip-sync prompt).

### 4. Exact Prompts from the Guide

#### A. Indian Fashion Haul Influencer (Affiliate)
1. **Character Profile:**
```text
Create a character profile for an AI influencer who's Indian, around 25 years old. She shows her outfits and haul picks and doesn't need a voice, like Amazon kurtis, Myntra dresses etc. Give her a name, a distinct look, and a unique selling point.
```
2. **Character Sheet:**
```text
Make a prompt character sheet for her, full body on the left, a close chest-up portrait on the right. Use the distinct look we gave her. White studio background, photorealism, real unretouched skin, a calm, serious gaze, no smile, the same identical face in both panels.
```
3. **Final 11-Second Haul Video Prompt (paste into OpenArt with 4 cropped garment images):**
```text
Keep this exact same face and body consistent across the entire video.

BASE LOOK (hook only): She is wearing a simple, neutral casual outfit (plain fitted top and pants) — this is only her "before" look for the hook, not one of the 4 featured outfits.

BACKGROUND / ROOM SETTING (consistent throughout): A cozy bedroom corner, softly lit with warm ambient lighting. Behind her, a fluted wood-panel accent wall in a solid color (e.g. muted teal, dusty blush, or terracotta — pick one consistent tone), with a small hanging bubble-style pendant light fixture mounted on it. To one side, a tall arched decorative mirror leans against the wall, partially reflecting her. A wooden bedside table with a small warm table lamp sits nearby. Simple, uncluttered, aesthetic home-decor styling, nothing overly busy.

IMPORTANT: The 4 attached reference images are cropped to show ONLY the garments (no face/head present). Use them strictly for clothing details — color, fabric, print, embroidery, silhouette, and fit for each of the 4 outfit segments. Do not introduce any other identity, face, or body type from these references.

VIDEO LENGTH: 11 seconds total, structured as:
- 0:00–0:03 (3 sec): HOOK
- 0:03–0:05 (2 sec): OUTFIT 1
- 0:05–0:07 (2 sec): OUTFIT 2
- 0:07–0:09 (2 sec): OUTFIT 3
- 0:09–0:11 (2 sec): OUTFIT 4

HOOK (0:00–0:03): She stands in the room setting described above, at roughly chest-up-to-waist framing, wearing her BASE LOOK, holding all 4 outfits neatly folded in a stack in her arms, looking directly at camera with an excited, warm, "wait till you see these" expression, a small natural sway as she holds them up slightly toward camera.

TRANSITION STYLE: Hard, clean straight cut between each segment (no fade, no dissolve, no blur wipe). On each cut, the camera does a subtle, slow zoom-in (push in slightly closer) as the new outfit is revealed.

OUTFIT 1 (0:03–0:05): Straight cut to her now standing in the same room setting, wearing the full outfit from reference image 1 (folded stack gone, fully changed), styled accurately — exact color, print, embroidery, silhouette, and fit. Accessorized to match: jhumkas/earrings, bangles or necklace if appropriate, matching juttis/heels, dupatta styled naturally if included. She does one small natural movement — a slight turn, a gentle hand touch to the dupatta or hair, or shifting weight to one hip — smiling warmly at camera, similar to a natural influencer "reveal turn."

OUTFIT 2 (0:05–0:07): Straight cut, same room setting, wearing outfit from reference image 2, same styling accuracy and accessory rules. Camera zoomed in slightly more. One small natural movement, warm smile.

OUTFIT 3 (0:07–0:09): Straight cut, same room setting, wearing outfit from reference image 3, same styling accuracy and accessory rules. Camera zoomed in slightly more. One small natural movement, warm smile.

OUTFIT 4 (0:09–0:11): Straight cut, same room setting, wearing outfit from reference image 4, same styling accuracy and accessory rules. Camera at the closest zoom of the sequence. One small natural movement, confident closing smile directly at camera.

POSE/EXPRESSION THROUGHOUT: Natural, warm, approachable influencer energy. Genuine smiles, relaxed body language, light playful turns — similar to a typical "outfit try-on haul" reel.

STYLE: Hyper-realistic, photorealistic skin texture and fabric detail, natural warm indoor lighting, realistic fabric movement and draping, shallow depth of field on the zoom, cozy home-bedroom aesthetic, iPhone-shot "outfit reveal" look. No text, no logos, no watermark, no extra people, no props other than the folded outfits in the hook, the mirror, and the bedside lamp already described.
```

#### B. US Talking AI Influencer (Digital Products)
1. **Character Profile:**
```text
Create 3 character profiles for an AI influencer across ages, in the wealth niche. Give them a name, a backstory, a distinct look, and a unique selling point each.
```
2. **Character Sheet:**
```text
Now make a prompt character sheet for Grandma Dot, full body on the left, a close chest-up portrait on the right. Use the distinct look we gave her. White studio background, photorealism, real unretouched skin, a calm, serious gaze, no smile, the same identical face in both panels.
```
3. **Filming Locations:**
```text
Now generate locations where she will film her content.
```
4. **Digital Product Ideas:**
```text
Now give me digital product ideas Grandma Dot can sell (like a worksheet etc).
```
5. **Lip-Sync Video Prompt (OpenArt):**
   - Key rules: Use character image + location + exact script; include a subtle opening gesture (e.g., adjusting sunglasses); enforce exact phoneme lip-sync, natural blinking/breathing, realistic skin pores/lighting, and explicitly forbid CGI/plastic skin/warped hands/background morphing. *(Full ~450-word template is in the guide link above.)*
