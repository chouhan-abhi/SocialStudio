# Branch 2: Instagram — Indian Woman OOTD & Amazon Affiliate

## Channel Concept
- **Platform:** Instagram (Reels + Bio Link Funnel).
- **Persona:** Indian woman, age **20–27**, relatable everyday fashion & **OOTD (Outfit of the Day)** creator.
- **Voice Needed?** **No** (visual try-on / OOTD transitions with trending audio).
- **Monetization:** **Amazon Associates** (India) via **Linktree** in bio — active from **Day 1** (0 followers needed).

---

## Day-1 Monetization Funnel Setup
1. **Create Instagram Account:** Clean handle (e.g., `@ootdwith<name>` or `@<name>styles`), bio mentioning daily OOTDs + *"Shop today's look 👇"*.
2. **Set Up Free Linktree:**
   - Add a **"Today's OOTD"** section at the top + collections by category (Kurtis, Co-ord Sets, Tops & Jeans, Footwear/Bags).
3. **Sign Up for Amazon Associates (India):**
   - Submit your Instagram URL + Linktree URL during signup.
   - Generate affiliate links for each OOTD piece (kurti/top, bottoms, bag/earrings — multiple items per Reel = more cart clicks!).
4. **Why This Works:** Amazon pays commission on **everything** a user adds to their cart within the session after clicking your link, not just the outfit shown.

---

## Content Workflow (Claude + OpenArt)
*(Connect OpenArt MCP in Claude: Customize → Connectors → Add custom connector)*

### Step 1: Create Persona & Character Sheet
1. Run the **Character Profile Prompt** (below) to lock in her name, city, vibe, and look.
2. Run the **Character Sheet Prompt** to generate a 2-panel studio reference (full body left, chest-up portrait right).
3. In **OpenArt**: `Characters → Create a Character → Start from an Image` and upload the character sheet so her face/body stay consistent across every Reel.

### Step 2: Daily OOTD Reel Production (Target: 3–5 Reels/day)
1. **Pick Trending Amazon Products:** Choose 1 hero outfit (or 2–3 pieces: e.g., kurti + jhumkas + juttis) with clean product photos.
2. **Crop Product Images:** Crop so **only the garment/item** is visible (no model's face/head).
3. **Generate OOTD Reel in OpenArt (9:16):**
   - **Format A (Single-Look OOTD — 7–9s):** 0–2s casual/before mirror check → hard cut → 2–9s full OOTD reveal with subtle turn, hair/dupatta touch, and natural smile.
   - **Format B (4-Outfit Haul — 11s):** 0–3s holding 4 folded outfits → 4 × 2s hard-cut reveals with slow zoom-in.
4. **Post & Link:** Add trending IG audio, caption with *"Comment 'LINK' or check bio for today's OOTD ✨"*, and update Linktree immediately.

---

## Ready-to-Use Prompts

### 1. Character Profile Prompt (Indian Woman, 20–27, OOTD)
```text
Create a character profile for an AI fashion influencer who is an Indian woman aged 23–25. Her niche is everyday OOTD (Outfit of the Day) featuring affordable Amazon Fashion finds (kurtis, co-ord sets, casual chic, college/office wear). She does not need a speaking voice. Give her a realistic Indian name, an Instagram handle, a city backdrop (e.g., Jaipur, Mumbai, or Bengaluru), a distinct natural look, and a unique selling point.
```

### 2. Character Sheet Prompt
```text
Make a prompt character sheet for her: full body on the left, a close chest-up portrait on the right. Use the distinct look we gave her. White studio background, photorealism, real unretouched skin, natural hair, calm serious gaze, no smile, the exact same identical face in both panels.
```

### 3. Single-Outfit OOTD Reel Prompt (OpenArt — 8 Seconds)
```text
Keep this exact same face and body consistent across the entire video.

BASE LOOK (0:00–0:02): She stands in a softly lit, aesthetic Indian bedroom/dressing corner (neutral wall, warm bedside lamp, tall arched mirror partially visible) wearing a plain fitted white tee and relaxed jeans, looking at the camera with an excited "ready to get dressed" expression.

IMPORTANT: The attached reference image(s) are cropped to show ONLY the clothing/accessories (no face/head present). Use them strictly for garment details — exact color, print, embroidery, fabric, silhouette, and fit.

TRANSITION (0:02): Hard, clean straight cut (no fade or blur) with a subtle camera push-in.

OOTD REVEAL (0:02–0:08): Straight cut to her standing in the exact same room setting, now wearing the full outfit from the reference image(s), styled naturally with matching everyday accessories (small jhumkas/studs, watch, footwear). She does one natural, effortless movement — a slight turn, adjusting her hair or sleeve, and a warm confident smile at the camera, like a real iPhone-shot OOTD Reel.

STYLE: Hyper-realistic, photorealistic skin texture and natural fabric draping, warm indoor daylight/ambient lighting, shallow depth of field. No text, no logos, no watermarks, no extra people.
```

*(For 4-outfit haul Reels, use the 11-second haul prompt saved in `../tutorial_playbook.md`.)*
