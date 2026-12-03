import * as THREE from 'three';

/**
 * Shared 7-style hair builder with face-clearing geometry (z <= 0.06).
 */
export function buildHair(headGroup, hairStyle, hairColor, beanieColor = '#81b29a') {
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.82 });

  if (hairStyle === 'waves') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.23, 22, 18), hairMat);
    crown.scale.set(1.03, 0.98, 1.02);
    crown.position.set(0, 0.065, -0.055);
    crown.castShadow = true;
    headGroup.add(crown);

    [
      [-0.08, 0.195, 0.055,  0.15,  0.2,  0.35, 0.09, 0.04, 0.07],
      [ 0.08, 0.195, 0.055,  0.15, -0.2, -0.35, 0.09, 0.04, 0.07],
      [-0.20, 0.04, -0.05,   0.0,   0.0,  0.12, 0.048, 0.15, 0.08],
      [ 0.20, 0.04, -0.05,   0.0,   0.0, -0.12, 0.048, 0.15, 0.08],
      [-0.15,-0.12, -0.13,   0.1,   0.0,  0.12, 0.07,  0.15, 0.08],
      [ 0.15,-0.12, -0.13,   0.1,   0.0, -0.12, 0.07,  0.15, 0.08],
      [ 0.0, -0.10, -0.20,  -0.08,  0.0,  0.0,  0.17,  0.17, 0.08]
    ].forEach(([x, y, z, rx, ry, rz, sx, sy, sz]) => {
      const w = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), hairMat);
      w.scale.set(sx, sy, sz); w.position.set(x, y, z); w.rotation.set(rx, ry, rz);
      w.castShadow = true; headGroup.add(w);
    });
  } else if (hairStyle === 'bob') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.228, 20, 18), hairMat);
    crown.position.set(0, 0.06, -0.05); crown.castShadow = true; headGroup.add(crown);
    [
      [-0.07, 0.19, 0.06, 0.2, 0.2, 0.3, 0.095, 0.04, 0.07],
      [ 0.07, 0.19, 0.06, 0.2,-0.2,-0.3, 0.095, 0.04, 0.07],
      [-0.195,-0.02,-0.06, 0, 0, 0.1, 0.05, 0.13, 0.09],
      [ 0.195,-0.02,-0.06, 0, 0,-0.1, 0.05, 0.13, 0.09],
      [ 0.0,  -0.05,-0.19, 0, 0, 0,   0.17, 0.14, 0.075]
    ].forEach(([x, y, z, rx, ry, rz, sx, sy, sz]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), hairMat);
      b.scale.set(sx, sy, sz); b.position.set(x, y, z); b.rotation.set(rx, ry, rz);
      b.castShadow = true; headGroup.add(b);
    });
  } else if (hairStyle === 'bun') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.224, 20, 16), hairMat);
    crown.position.set(0, 0.055, -0.045); crown.castShadow = true; headGroup.add(crown);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), hairMat);
    bun.position.set(0, 0.18, -0.21); bun.castShadow = true; headGroup.add(bun);
  } else if (hairStyle === 'braid') {
    // Sculpted crown + parted hairline + cascading segmented braid down the back/shoulder
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.228, 20, 18), hairMat);
    crown.position.set(0, 0.055, -0.045); crown.castShadow = true; headGroup.add(crown);
    [
      [-0.075, 0.19, 0.055, 0.09, 0.04, 0.065, 0.3],
      [ 0.075, 0.19, 0.055, 0.09, 0.04, 0.065,-0.3]
    ].forEach(([x, y, z, sx, sy, sz, rz]) => {
      const part = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), hairMat);
      part.scale.set(sx, sy, sz); part.position.set(x, y, z); part.rotation.z = rz;
      headGroup.add(part);
    });
    // Braid segments tapering down the back
    for (let i = 0; i < 6; i++) {
      const r = 0.068 - i * 0.007;
      const seg = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), hairMat);
      seg.position.set(0.04 + i * 0.015, 0.02 - i * 0.085, -0.21 - i * 0.008);
      seg.castShadow = true;
      headGroup.add(seg);
    }
    const tie = new THREE.Mesh(
      new THREE.TorusGeometry(0.036, 0.012, 8, 12),
      new THREE.MeshStandardMaterial({ color: beanieColor, roughness: 0.7 })
    );
    tie.position.set(0.11, -0.43, -0.245); tie.rotation.x = Math.PI / 2;
    headGroup.add(tie);
  } else if (hairStyle === 'ponytail') {
    // Swept crown + hair band + flowing curved ponytail
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.226, 20, 16), hairMat);
    crown.position.set(0, 0.055, -0.045); crown.castShadow = true; headGroup.add(crown);
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.015, 8, 14),
      new THREE.MeshStandardMaterial({ color: beanieColor, roughness: 0.7 })
    );
    band.position.set(0, 0.09, -0.23); band.rotation.x = 0.4;
    headGroup.add(band);
    [
      [0,  0.04, -0.27, 0.065, 0.14, 0.065, 0.35],
      [0, -0.10, -0.29, 0.075, 0.18, 0.075, 0.15],
      [0, -0.26, -0.28, 0.055, 0.14, 0.055, -0.1]
    ].forEach(([x, y, z, sx, sy, sz, rx]) => {
      const tail = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), hairMat);
      tail.scale.set(sx, sy, sz); tail.position.set(x, y, z); tail.rotation.x = rx;
      tail.castShadow = true; headGroup.add(tail);
    });
  } else if (hairStyle === 'open') {
    // Long open flowing hair draping past shoulders while keeping face 100% clear
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.232, 22, 18), hairMat);
    crown.position.set(0, 0.06, -0.05); crown.castShadow = true; headGroup.add(crown);
    [
      [-0.08, 0.195, 0.05,  0.09, 0.04, 0.065,  0.35],
      [ 0.08, 0.195, 0.05,  0.09, 0.04, 0.065, -0.35],
      [-0.19, -0.06, -0.06, 0.06, 0.24, 0.085,  0.08],
      [ 0.19, -0.06, -0.06, 0.06, 0.24, 0.085, -0.08],
      [-0.14, -0.22, -0.14, 0.08, 0.22, 0.085,  0.05],
      [ 0.14, -0.22, -0.14, 0.08, 0.22, 0.085, -0.05],
      [ 0.0,  -0.20, -0.21, 0.19, 0.28, 0.085,  0.0]
    ].forEach(([x, y, z, sx, sy, sz, rz]) => {
      const flow = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), hairMat);
      flow.scale.set(sx, sy, sz); flow.position.set(x, y, z); flow.rotation.z = rz;
      flow.castShadow = true; headGroup.add(flow);
    });
  } else if (hairStyle === 'fade') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.222, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    cap.position.set(0, 0.04, -0.02); cap.rotation.x = -0.22; cap.castShadow = true; headGroup.add(cap);
  } else if (hairStyle === 'quiff') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.225, 18, 16), hairMat);
    crown.position.set(0, 0.05, -0.04); crown.castShadow = true; headGroup.add(crown);
    const quiff = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), hairMat);
    quiff.scale.set(0.11, 0.06, 0.09); quiff.position.set(-0.02, 0.21, 0.08);
    quiff.rotation.set(-0.2, 0.2, 0.15); headGroup.add(quiff);
  } else if (hairStyle === 'beanie') {
    const beanieMat = new THREE.MeshStandardMaterial({ color: beanieColor, roughness: 0.92 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.232, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), beanieMat);
    dome.position.set(0, 0.05, -0.02); dome.rotation.x = -0.2; headGroup.add(dome);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.036, 10, 22), beanieMat);
    rim.rotation.x = Math.PI / 2 - 0.2; rim.position.set(0, 0.08, -0.01); headGroup.add(rim);
  } else {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.228, 20, 16), hairMat);
    crown.position.set(0, 0.055, -0.035); crown.castShadow = true; headGroup.add(crown);
    [
      [-0.08, 0.205, 0.09, 0.055], [0.0, 0.22, 0.10, 0.06], [0.08, 0.205, 0.09, 0.055],
      [-0.14, 0.165, 0.06, 0.05],  [0.14, 0.165, 0.06, 0.05]
    ].forEach(([x, y, z, r]) => {
      const curl = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), hairMat);
      curl.position.set(x, y, z); curl.castShadow = true; headGroup.add(curl);
    });
  }
}

/**
 * Creates a Minute Tales 3D stylized storybook character.
 */
function createFabricTexture(baseHex) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 2) {
    for (let x = 0; x < 64; x += 2) {
      const a = ((x + y) % 4 === 0) ? 0.045 : -0.035;
      ctx.fillStyle = a > 0 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${-a})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createCharacter(scene, {
  coatColor,
  pantsColor,
  accentColor,
  skinColor,
  hairStyle = 'curls',
  hairColor = '#261b16',
  isFemale = false,
  hasBag = false,
  hasSatchel = false,
  hasBeard = false
}) {
  const root = new THREE.Group();
  const coatTex = createFabricTexture(coatColor);
  const pantsTex = createFabricTexture(pantsColor);
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, map: coatTex, roughness: 0.84 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, map: pantsTex, roughness: 0.9 });
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.68 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#241a16', roughness: 0.45 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#3b2b23', roughness: 0.8 });

  function makeLeg(xOffset) {
    const hip = new THREE.Group(); hip.position.set(xOffset, 0.52, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.36, 6, 10), pantsMat);
    leg.position.y = -0.22; leg.castShadow = true; hip.add(leg);
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), shoeMat);
    shoe.scale.set(0.95, 0.58, 1.45); shoe.position.set(0, -0.46, 0.04); shoe.castShadow = true; hip.add(shoe);
    return hip;
  }
  const leftLeg = makeLeg(-0.105);
  const rightLeg = makeLeg(0.105);
  root.add(leftLeg, rightLeg);

  const torsoGroup = new THREE.Group(); torsoGroup.position.set(0, 0.52, 0);
  const coat = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.155 : 0.17, 0.26, 0.62, 16), coatMat);
  coat.position.y = 0.28; coat.castShadow = true; torsoGroup.add(coat);
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.185 : 0.20, 16, 12), coatMat);
  shoulders.scale.set(1.08, 0.62, 0.82); shoulders.position.y = 0.56; torsoGroup.add(shoulders);
  const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.048, 10, 20), accentMat);
  scarfRing.rotation.x = Math.PI / 2; scarfRing.position.y = 0.63; torsoGroup.add(scarfRing);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.235, 0.055, 16), accentMat);
  belt.position.y = 0.14; torsoGroup.add(belt);

  if (hasSatchel) {
    const leatherMat = new THREE.MeshStandardMaterial({ color: '#7a4e32', roughness: 0.75 });
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.02, 8, 20), leatherMat);
    strap.rotation.y = 0.35; strap.rotation.z = 0.65; strap.position.set(0, 0.36, 0.02);
    torsoGroup.add(strap);
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.065), leatherMat);
    bag.position.set(0.23, 0.12, 0.02); bag.castShadow = true; torsoGroup.add(bag);
  }

  const headGroup = new THREE.Group(); headGroup.position.set(0, 0.84, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.212, 24, 22), skinMat);
  head.scale.set(isFemale ? 0.96 : 1.0, 1.03, 0.95);
  head.castShadow = true; headGroup.add(head);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.024 : 0.032, 10, 10), skinMat);
  nose.position.set(0, -0.015, 0.20); headGroup.add(nose);

  [-0.202, 0.202].forEach(ex => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), skinMat);
    ear.scale.set(0.55, 0.95, 0.75);
    ear.position.set(ex, -0.01, -0.015);
    headGroup.add(ear);
  });

  const blushMat = new THREE.MeshStandardMaterial({ color: '#e07a5f', transparent: true, opacity: isFemale ? 0.34 : 0.22, roughness: 0.9 });
  [-0.10, 0.10].forEach(bx => {
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), blushMat);
    blush.scale.set(1.2, 0.65, 0.35);
    blush.position.set(bx, -0.045, 0.175);
    headGroup.add(blush);
  });

  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', roughness: 0.28 });
  const browMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.8 });
  const eyes = [];
  const brows = [];
  [-0.072, 0.072].forEach((ex, idx) => {
    const ew = new THREE.Group(); ew.position.set(ex, 0.032, 0.178);
    const sc = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.036 : 0.033, 12, 12), eyeWhiteMat);
    sc.scale.set(0.95, 1.15, 0.6); ew.add(sc);
    const pu = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.023 : 0.021, 12, 12), darkMat);
    pu.position.z = 0.013; ew.add(pu);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 6), eyeWhiteMat);
    glint.position.set(0.008, 0.009, 0.030); ew.add(glint);
    headGroup.add(ew); eyes.push(ew);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.013, 0.016), browMat);
    brow.position.set(ex, 0.088, 0.185);
    brow.rotation.z = idx === 0 ? 0.08 : -0.08;
    headGroup.add(brow);
    brows.push(brow);
  });

  const lipMat = new THREE.MeshStandardMaterial({ color: isFemale ? '#b56357' : '#241a16', roughness: 0.55 });
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), lipMat);
  mouth.scale.set(1.35, 0.42, 0.5);
  mouth.position.set(0, -0.088, 0.19);
  headGroup.add(mouth);

  buildHair(headGroup, hairStyle, hairColor);
  if (hasBeard) {
    const beardMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.88 });
    const chinBeard = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), beardMat);
    chinBeard.scale.set(0.92, 1.15, 0.72);
    chinBeard.position.set(0, -0.145, 0.075);
    chinBeard.castShadow = true;
    headGroup.add(chinBeard);
    [-0.045, 0.045].forEach((mx, idx) => {
      const stache = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), beardMat);
      stache.scale.set(1.35, 0.6, 0.65);
      stache.position.set(mx, -0.062, 0.185);
      stache.rotation.z = idx === 0 ? 0.22 : -0.22;
      headGroup.add(stache);
    });
  }
  torsoGroup.add(headGroup);

  function makeArm(xOffset) {
    const sh = new THREE.Group(); sh.position.set(xOffset, 0.54, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.3, 6, 10), coatMat);
    arm.position.y = -0.18; arm.castShadow = true; sh.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), skinMat);
    hand.position.y = -0.37; sh.add(hand);
    return sh;
  }
  const leftArm = makeArm(-0.22);
  const rightArm = makeArm(0.22);
  torsoGroup.add(leftArm, rightArm);

  if (hasBag) {
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.24, 0.14),
      new THREE.MeshStandardMaterial({ color: '#b58d63', roughness: 0.92 })
    );
    bag.position.set(0.02, -0.44, 0.08); bag.castShadow = true; leftArm.add(bag);
  }

  root.add(torsoGroup);
  scene.add(root);
  return { root, torsoGroup, headGroup, leftLeg, rightLeg, leftArm, rightArm, eyes, brows, mouth };
}

export function blinkEyes(char, t, period = 3.4) {
  const isBlink = (t % period) > (period - 0.14);
  char.eyes.forEach(e => { e.scale.y = isBlink ? 0.12 : 1.0; });
}

export function animateSpeak(char, t, isSpeaking) {
  char.mouth.scale.y = isSpeaking ? 0.45 + Math.abs(Math.sin(t * 17)) * 0.7 : 0.35;
}

/**
 * Chibi toy-style 3D animal critter for Jolly Sprouts (under-6 kids channel).
 * Supports 'bunny', 'bear', 'duck', and 'frog' with squash-and-stretch friendliness.
 */
export function createCritter(scene, {
  type = 'bunny',
  bodyColor = '#FFF8F0',
  bellyColor = '#FFE5EC',
  accentColor = '#FF6B6B',
  scale = 1.0
} = {}) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: bellyColor, roughness: 0.5 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.4 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.15 });
  const catchMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  const cheekMat = new THREE.MeshBasicMaterial({ color: '#FF8FA3', transparent: true, opacity: 0.65 });

  // Stubby cute legs
  function makeStubbyLeg(x) {
    const leg = new THREE.Group();
    leg.position.set(x, 0.24, 0);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), type === 'duck' ? accentMat : bodyMat);
    foot.scale.set(1.0, 0.75, 1.35);
    foot.position.set(0, -0.14, 0.04);
    foot.castShadow = true;
    leg.add(foot);
    return leg;
  }
  const leftLeg = makeStubbyLeg(-0.14);
  const rightLeg = makeStubbyLeg(0.14);
  root.add(leftLeg, rightLeg);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.26;

  // Chubby round tummy
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 18), bodyMat);
  torso.scale.set(1.02, 1.12, 0.96);
  torso.position.y = 0.28;
  torso.castShadow = true;
  torsoGroup.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), bellyMat);
  belly.scale.set(0.95, 1.0, 0.5);
  belly.position.set(0, 0.26, 0.17);
  torsoGroup.add(belly);

  // Cute bow-tie or collar accent
  const bow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), accentMat);
  bow.scale.set(1.5, 0.8, 0.7);
  bow.position.set(0, 0.53, 0.22);
  torsoGroup.add(bow);

  // Oversized chibi head
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.76;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 26, 22), bodyMat);
  head.scale.set(1.08, 0.98, 1.0);
  head.castShadow = true;
  headGroup.add(head);

  // Big glossy eyes + white catchlights
  const eyes = [];
  [-0.125, 0.125].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 14), eyeMat);
    eye.position.set(x, 0.04, 0.285);
    const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), catchMat);
    catchlight.position.set(0.015, 0.018, 0.036);
    eye.add(catchlight);
    headGroup.add(eye);
    eyes.push(eye);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), cheekMat);
    cheek.scale.set(1.2, 0.75, 0.4);
    cheek.position.set(x * 1.55, -0.055, 0.27);
    headGroup.add(cheek);
  });

  // Species-specific ears, nose / bill
  const ears = [];
  let mouth;
  if (type === 'duck') {
    const bill = new THREE.Mesh(new THREE.SphereGeometry(0.10, 16, 12), accentMat);
    bill.scale.set(1.2, 0.52, 1.35);
    bill.position.set(0, -0.04, 0.33);
    headGroup.add(bill);
    mouth = bill;

    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), bodyMat);
    tuft.scale.set(0.8, 1.4, 0.8);
    tuft.position.set(0, 0.34, 0.04);
    headGroup.add(tuft);
  } else {
    const nose = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 12, 10),
      new THREE.MeshStandardMaterial({ color: type === 'bunny' ? '#FF758F' : '#3E2723', roughness: 0.35 })
    );
    nose.scale.set(1.2, 0.9, 0.8);
    nose.position.set(0, -0.02, 0.315);
    headGroup.add(nose);

    mouth = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 12, 10),
      new THREE.MeshStandardMaterial({ color: '#E11D48', roughness: 0.4 })
    );
    mouth.scale.set(1.25, 0.35, 0.5);
    mouth.position.set(0, -0.09, 0.30);
    headGroup.add(mouth);

    if (type === 'bunny') {
      [-0.12, 0.12].forEach((x, idx) => {
        const earPivot = new THREE.Group();
        earPivot.position.set(x, 0.28, -0.02);
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.26, 8, 12), bodyMat);
        ear.position.y = 0.16;
        ear.castShadow = true;
        const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.18, 6, 10), bellyMat);
        inner.position.set(0, 0.16, 0.03);
        earPivot.add(ear, inner);
        earPivot.rotation.z = idx === 0 ? 0.16 : -0.16;
        headGroup.add(earPivot);
        ears.push(earPivot);
      });
    } else if (type === 'bear') {
      [-0.22, 0.22].forEach(x => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), bodyMat);
        ear.position.set(x, 0.25, -0.02);
        const inner = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), bellyMat);
        inner.position.set(x, 0.25, 0.045);
        headGroup.add(ear, inner);
        ears.push(ear);
      });
    } else if (type === 'frog') {
      [-0.16, 0.16].forEach(x => {
        const bump = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), bodyMat);
        bump.position.set(x, 0.25, 0.08);
        headGroup.add(bump);
        ears.push(bump);
      });
    }
  }

  torsoGroup.add(headGroup);

  function makeStubbyArm(x) {
    const sh = new THREE.Group();
    sh.position.set(x, 0.42, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.16, 8, 12), bodyMat);
    arm.position.y = -0.11;
    arm.castShadow = true;
    sh.add(arm);
    return sh;
  }
  const leftArm = makeStubbyArm(-0.27);
  const rightArm = makeStubbyArm(0.27);
  torsoGroup.add(leftArm, rightArm);

  root.add(torsoGroup);
  scene.add(root);
  return { root, torsoGroup, headGroup, leftLeg, rightLeg, leftArm, rightArm, eyes, mouth, ears };
}

/**
 * Rhythmic squash-and-stretch bounce for kids characters synced to music.
 */
export function bounceSquash(char, t, speed = 6.0, jumpHeight = 0.18, squashAmp = 0.14) {
  const s = Math.abs(Math.sin(t * speed));
  char.root.position.y = s * jumpHeight;
  const stretch = 1 + (s - 0.35) * squashAmp;
  const inv = 1 / Math.sqrt(Math.max(0.65, stretch));
  char.torsoGroup.scale.set(inv, stretch, inv);
  if (char.ears && char.ears.length === 2 && char.ears[0].isGroup) {
    char.ears[0].rotation.x = Math.sin(t * speed * 2) * 0.18;
    char.ears[1].rotation.x = Math.cos(t * speed * 2) * 0.18;
  }
}

/**
 * Detailed, expressive 3D Rainbow Bear-Cub Mascot with articulated ears, eyebrows,
 * snout, overalls, paws, tail, and spinning rainbow propeller hat.
 */
export function createRainbowMascot(scene, { scale = 1.0 } = {}) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const furMat = new THREE.MeshStandardMaterial({ color: '#FFF8F0', roughness: 0.48 });
  const snoutMat = new THREE.MeshStandardMaterial({ color: '#FFE8D6', roughness: 0.52 });
  const overallMat = new THREE.MeshStandardMaterial({ color: '#3A86FF', roughness: 0.42 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.35 });
  const scleraMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  const pupilMat = new THREE.MeshBasicMaterial({ color: '#111827' });
  const cheekMat = new THREE.MeshBasicMaterial({ color: '#FF8FA3', transparent: true, opacity: 0.7 });
  const browMat = new THREE.MeshStandardMaterial({ color: '#4A3728', roughness: 0.6 });

  // Stubby Legs & Feet with Paw Pads
  function makeFoot(x) {
    const leg = new THREE.Group();
    leg.position.set(x, 0.22, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.12, 8, 12), overallMat);
    thigh.position.y = -0.06;
    thigh.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12), furMat);
    shoe.scale.set(1.0, 0.72, 1.35);
    shoe.position.set(0, -0.15, 0.05);
    shoe.castShadow = true;
    leg.add(thigh, shoe);
    return leg;
  }
  const leftLeg = makeFoot(-0.18);
  const rightLeg = makeFoot(0.18);
  root.add(leftLeg, rightLeg);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.24;

  // Plump Fur Torso + Overalls
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 20), furMat);
  torso.scale.set(1.05, 1.12, 0.96);
  torso.position.y = 0.34;
  torso.castShadow = true;
  torsoGroup.add(torso);

  const overalls = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.36, 22), overallMat);
  overalls.position.y = 0.24;
  overalls.castShadow = true;
  torsoGroup.add(overalls);

  const bib = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.12), overallMat);
  bib.position.set(0, 0.44, 0.27);
  torsoGroup.add(bib);

  // Shiny Gold Overall Buttons
  [-0.12, 0.12].forEach(x => {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.025, 12), trimMat);
    btn.rotation.x = Math.PI / 2;
    btn.position.set(x, 0.52, 0.34);
    torsoGroup.add(btn);
  });

  // Bouncy Round Tail
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), furMat);
  tail.position.set(0, 0.22, -0.36);
  tail.castShadow = true;
  torsoGroup.add(tail);

  // Detailed Expressive Head
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.92;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 28, 24), furMat);
  head.scale.set(1.08, 0.98, 1.02);
  head.castShadow = true;
  headGroup.add(head);

  // 3D Sculpted Snout + Glossy Nose + Smile
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), snoutMat);
  snout.scale.set(1.2, 0.88, 0.9);
  snout.position.set(0, -0.06, 0.33);
  headGroup.add(snout);

  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 14, 12),
    new THREE.MeshStandardMaterial({ color: '#FF4D6D', roughness: 0.22 })
  );
  nose.scale.set(1.25, 0.9, 0.9);
  nose.position.set(0, -0.01, 0.45);
  headGroup.add(nose);

  const mouth = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 14, 10),
    new THREE.MeshBasicMaterial({ color: '#9F1239' })
  );
  mouth.scale.set(1.3, 0.45, 0.45);
  mouth.position.set(0, -0.11, 0.42);
  headGroup.add(mouth);

  // Big Glossy Eyes + Dual Catchlights + Animated Eyebrows
  const eyes = [];
  const brows = [];
  [-0.145, 0.145].forEach((x, idx) => {
    const eye = new THREE.Group();
    eye.position.set(x, 0.07, 0.32);
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 14), scleraMat);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 14), pupilMat);
    pupil.position.set(0, 0, 0.052);
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), scleraMat);
    c1.position.set(0.018, 0.02, 0.088);
    const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), scleraMat);
    c2.position.set(-0.014, -0.014, 0.09);
    eye.add(sclera, pupil, c1, c2);
    headGroup.add(eye);
    eyes.push(eye);

    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.08, 6, 8), browMat);
    brow.rotation.z = idx === 0 ? 1.42 : -1.42;
    brow.position.set(x, 0.19, 0.34);
    headGroup.add(brow);
    brows.push(brow);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), cheekMat);
    cheek.scale.set(1.2, 0.75, 0.4);
    cheek.position.set(x * 1.55, -0.05, 0.31);
    headGroup.add(cheek);
  });

  // Articulated Round Ears with Pastel Inner Pads
  const ears = [];
  [-0.28, 0.28].forEach((x, idx) => {
    const earPivot = new THREE.Group();
    earPivot.position.set(x, 0.28, -0.02);
    const outer = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), furMat);
    outer.castShadow = true;
    const inner = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 12, 10),
      new THREE.MeshStandardMaterial({ color: '#FFB3C6', roughness: 0.5 })
    );
    inner.position.set(0, 0, 0.055);
    earPivot.add(outer, inner);
    earPivot.rotation.z = idx === 0 ? 0.25 : -0.25;
    headGroup.add(earPivot);
    ears.push(earPivot);
  });

  // Colorful Rainbow Propeller Hat
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.35, 0.02);
  const hatBrim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.30, 0.045, 22),
    new THREE.MeshStandardMaterial({ color: '#FFD60A', roughness: 0.35 })
  );
  const hatDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#FF4D6D', roughness: 0.35 })
  );
  hatDome.position.y = 0.02;
  const propHub = new THREE.Group();
  propHub.position.y = 0.24;
  const blade1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.015, 0.045),
    new THREE.MeshStandardMaterial({ color: '#06D6A0', roughness: 0.3 })
  );
  const blade2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.015, 0.28),
    new THREE.MeshStandardMaterial({ color: '#3A86FF', roughness: 0.3 })
  );
  propHub.add(blade1, blade2);
  hatGroup.add(hatBrim, hatDome, propHub);
  headGroup.add(hatGroup);

  torsoGroup.add(headGroup);

  // Articulated Arms & Paws
  function makeArm(x) {
    const sh = new THREE.Group();
    sh.position.set(x, 0.52, 0.04);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.20, 8, 12), furMat);
    arm.position.y = -0.14;
    arm.castShadow = true;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), snoutMat);
    paw.position.y = -0.27;
    sh.add(arm, paw);
    return sh;
  }
  const leftArm = makeArm(-0.37);
  const rightArm = makeArm(0.37);
  torsoGroup.add(leftArm, rightArm);

  root.add(torsoGroup);
  scene.add(root);

  return {
    root, torsoGroup, headGroup, leftLeg, rightLeg, leftArm, rightArm,
    eyes, brows, mouth, ears, tail, propHub,
    furMat, snoutMat, overallMat
  };
}
