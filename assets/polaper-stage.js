import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const LINES = ['coding...', 'coffee break', 'shipping .NET', '42.8°N · self-hosted', 'running local AI'];

function makeWoodTex(base = '#b89b78', dark = '#7a5c3c', plankH = 28) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += plankH) {
    const mod = (y / plankH) % 3;
    g.fillStyle = mod === 0 ? 'rgba(60,40,20,0.09)' : (mod === 1 ? 'rgba(255,248,235,0.07)' : 'rgba(40,25,10,0.04)');
    g.fillRect(0, y, 256, plankH - 1);
    for (let s = 0; s < 5; s++) {
      g.fillStyle = 'rgba(70,46,24,0.06)';
      g.fillRect(0, y + 3 + s * 5, 256, 1.5);
    }
    g.fillStyle = dark;
    g.globalAlpha = 0.35;
    g.fillRect(0, y, 256, 1.5);
    const jx = ((y * 37) % 200) + 24;
    g.fillRect(jx, y, 1.5, plankH);
    g.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeWalnutTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#5e412b';
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 42; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(35,20,10,0.16)' : 'rgba(145,102,68,0.12)';
    g.fillRect(0, (i * 3.1) % 128, 128, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRugTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#d7d8d0';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(27,28,25,0.04)';
  for (let i = 0; i < 256; i += 4) {
    g.fillRect(i, 0, 1, 256);
    g.fillRect(0, i, 256, 1);
  }
  g.strokeStyle = '#cf7ca6';
  g.lineWidth = 8;
  g.strokeRect(14, 14, 228, 228);
  g.strokeStyle = 'rgba(27,28,25,0.22)';
  g.lineWidth = 2;
  g.strokeRect(24, 24, 208, 208);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWallTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#ecebe3';
  g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 256, 0, 0);
  gr.addColorStop(0, 'rgba(60,58,52,0.14)');
  gr.addColorStop(0.25, 'rgba(60,58,52,0.02)');
  gr.addColorStop(1, 'rgba(255,255,255,0.04)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePosterTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = '#1b1c19';
  g.fillRect(0, 0, 128, 160);
  const dot = 16;
  const gap = 24;
  const ox = 32;
  const oy = 32;
  for (let r = 0; r < 3; r++) {
    for (let col = 0; col < 3; col++) {
      const pink = (r === 0 && col === 2) || (r === 1 && col === 1);
      g.fillStyle = pink ? '#f2b8d8' : (r === 0 && col === 0 ? '#555852' : '#f4f4ef');
      g.fillRect(ox + col * gap, oy + r * gap, dot, dot);
    }
  }
  g.fillStyle = '#f2b8d8';
  g.fillRect(28, 120, 72, 4);
  g.fillStyle = '#a6a99f';
  g.fillRect(36, 132, 56, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePikaFaceTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#f5cc38';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#1b1c19';
  g.beginPath(); g.arc(46, 56, 7, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(82, 56, 7, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(48, 53, 2.5, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(84, 53, 2.5, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e04842';
  g.beginPath(); g.arc(32, 74, 9, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(96, 74, 9, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1b1c19';
  g.fillRect(62, 64, 4, 3);
  g.strokeStyle = '#1b1c19';
  g.lineWidth = 2.5;
  g.beginPath(); g.arc(58, 72, 6, 0.2, Math.PI - 0.2); g.stroke();
  g.beginPath(); g.arc(70, 72, 6, 0.2, Math.PI - 0.2); g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeKoinoTex() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#d84a45';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#f8f5ee';
  g.lineWidth = 3;
  for (let y = 38; y < 120; y += 16) {
    for (let x = 0; x < 128; x += 22) {
      g.beginPath();
      g.arc(x + ((y / 16) % 2) * 11, y, 10, 0, Math.PI);
      g.stroke();
    }
  }
  g.fillStyle = '#f8f5ee';
  g.beginPath(); g.arc(34, 22, 10, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1b1c19';
  g.beginPath(); g.arc(34, 22, 5, 0, Math.PI * 2); g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDropShadowTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 28, 128, 128, 124);
  gr.addColorStop(0, 'rgba(27,28,25,0.22)');
  gr.addColorStop(0.65, 'rgba(27,28,25,0.10)');
  gr.addColorStop(1, 'rgba(27,28,25,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function makeDoubleBridgeGlasses() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.22, metalness: 0.88 });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f4ff, roughness: 0.05, metalness: 0.05, transparent: true, opacity: 0.18, clearcoat: 1
  });

  function makeRim(cx) {
    const s = new THREE.Shape();
    const w = 0.043, h = 0.034, r = 0.009;
    s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r);
    s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r);
    s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const hole = new THREE.Path();
    const t = 0.0042;
    const iw = w - t, ih = h - t, ir = Math.max(0.003, r - t);
    hole.moveTo(-iw + ir, -ih); hole.lineTo(iw - ir, -ih); hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
    hole.lineTo(iw, ih - ir); hole.quadraticCurveTo(iw, ih, iw - ir, ih);
    hole.lineTo(-iw + ir, ih); hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
    hole.lineTo(-iw, -ih + ir); hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
    s.holes.push(hole);
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), metal);
    frame.position.set(cx, 0, 0);
    g.add(frame);

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(iw * 2, ih * 2), lensMat);
    glass.position.set(cx, 0, 0.003);
    g.add(glass);
  }
  makeRim(-0.052);
  makeRim(0.052);

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.0045, 0.005), metal);
  topBar.position.set(0, 0.028, 0.003);
  g.add(topBar);
  const midBridge = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.0045, 0.005), metal);
  midBridge.position.set(0, 0.011, 0.003);
  g.add(midBridge);

  const templeGeo = new THREE.BoxGeometry(0.004, 0.0045, 0.135);
  const tL = new THREE.Mesh(templeGeo, metal);
  tL.position.set(-0.095, 0.012, -0.066);
  g.add(tL);
  const tR = tL.clone();
  tR.position.x = 0.095;
  g.add(tR);

  return g;
}

function buildErgonomicChair() {
  const g = new THREE.Group();
  const leather = new THREE.MeshStandardMaterial({ color: 0x222422, roughness: 0.58, metalness: 0.08 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x3a3d39, roughness: 0.35, metalness: 0.65 });

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.024, 0.27), metal);
    leg.position.set(Math.sin(a) * 0.13, 0.055, Math.cos(a) * 0.13);
    leg.rotation.y = a;
    leg.castShadow = true;
    g.add(leg);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 10), leather);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.25, 0.022, Math.cos(a) * 0.25);
    g.add(wheel);
  }
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.36, 12), metal);
  piston.position.set(0, 0.24, 0);
  g.add(piston);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.075, 0.44), leather);
  seat.position.set(0, 0.43, 0.02);
  seat.castShadow = true;
  seat.receiveShadow = true;
  g.add(seat);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.035), metal);
  spine.position.set(0, 0.62, -0.20);
  spine.rotation.x = -0.08;
  g.add(spine);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.54, 0.065), leather);
  back.position.set(0, 0.74, -0.18);
  back.rotation.x = -0.08;
  back.castShadow = true;
  back.receiveShadow = true;
  g.add(back);

  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.06), leather);
  headrest.position.set(0, 1.07, -0.21);
  headrest.rotation.x = 0.08;
  headrest.castShadow = true;
  g.add(headrest);

  [-0.25, 0.25].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.20, 0.035), metal);
    post.position.set(ax, 0.54, 0.01);
    g.add(post);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.026, 0.24), leather);
    pad.position.set(ax, 0.64, 0.04);
    pad.castShadow = true;
    g.add(pad);
  });

  return g;
}

function buildPothosPlant() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.062, 0.12, 14),
    new THREE.MeshStandardMaterial({ color: 0x2c2e2a, roughness: 0.65 })
  );
  pot.position.y = 0.06;
  pot.castShadow = true;
  g.add(pot);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.078, 0.078, 0.01, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b2c1e, roughness: 1 })
  );
  soil.position.y = 0.116;
  g.add(soil);

  const ls = new THREE.Shape();
  ls.moveTo(0, 0);
  ls.bezierCurveTo(0.038, 0.02, 0.042, 0.075, 0, 0.115);
  ls.bezierCurveTo(-0.042, 0.075, -0.038, 0.02, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(ls, 5);
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0x3e723d, roughness: 0.62, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x518b4a, roughness: 0.58, side: THREE.DoubleSide })
  ];

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const lf = new THREE.Mesh(leafGeo, leafMats[i % 2]);
    lf.position.set(Math.cos(a) * 0.045, 0.12 + (i % 3) * 0.02, Math.sin(a) * 0.045);
    lf.rotation.set(0.65 + (i % 3) * 0.25, a, 0.2);
    lf.scale.setScalar(0.85 + (i % 3) * 0.18);
    g.add(lf);
  }
  [0, 1].forEach((v) => {
    for (let k = 0; k < 8; k++) {
      const lf = new THREE.Mesh(leafGeo, leafMats[(k + v) % 2]);
      lf.position.set(
        0.07 + v * 0.05 + Math.sin(k * 0.9) * 0.025,
        0.08 - k * 0.095,
        0.06 + v * 0.04 + Math.cos(k * 0.8) * 0.02
      );
      lf.rotation.set(2.2, k * 0.7 + v, 0.3);
      lf.scale.setScalar(0.95 - k * 0.04);
      g.add(lf);
    }
  });
  return g;
}

function buildRoom() {
  const room = new THREE.Group();
  const woodTex = makeWoodTex();
  const walnutTex = makeWalnutTex();
  const wallTex = makeWallTex();
  const walnutMat = new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.62 });
  const darkWalnut = new THREE.MeshStandardMaterial({ color: 0x452e1e, roughness: 0.75 });
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.88 });
  const sideWallMat = new THREE.MeshStandardMaterial({ color: 0xe3e2da, roughness: 0.88 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd4d2c8, roughness: 0.78 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x262824, roughness: 0.6 });

  // Soft ground shadow directly beneath the floating cutaway plinth
  const dropShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.1),
    new THREE.MeshBasicMaterial({ map: makeDropShadowTex(), transparent: true, depthWrite: false })
  );
  dropShadow.rotation.x = -Math.PI / 2;
  dropShadow.position.set(0.06, -0.115, 0.12);
  room.add(dropShadow);

  // Isometric Cutaway Floor + Dark Plinth Trim
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(2.50, 0.06, 2.30),
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72 })
  );
  floor.position.set(0, -0.03, 0.10);
  floor.receiveShadow = true;
  room.add(floor);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.05, 2.34), plinthMat);
  plinth.position.set(0, -0.085, 0.10);
  room.add(plinth);

  // Woven Putty & Pink Rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.012, 1.32),
    new THREE.MeshStandardMaterial({ map: makeRugTex(), roughness: 0.96 })
  );
  rug.position.set(0.05, 0.006, 0.24);
  rug.receiveShadow = true;
  room.add(rug);

  // Cutaway Back & Left Walls
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.50, 2.05, 0.08), wallMat);
  backWall.position.set(0, 1.025, -1.01);
  backWall.receiveShadow = true;
  room.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.05, 2.30), sideWallMat);
  leftWall.position.set(-1.21, 1.025, 0.10);
  leftWall.receiveShadow = true;
  room.add(leftWall);

  // Baseboards
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.09, 0.025), trimMat);
  bbBack.position.set(0, 0.045, -0.96);
  room.add(bbBack);
  const bbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 2.30), trimMat);
  bbLeft.position.set(-1.16, 0.045, 0.10);
  room.add(bbLeft);

  // Framed Window on Left Wall + Sill + Warm Sunbeam Shaft
  const winMat = new THREE.MeshStandardMaterial({ color: 0xf6f6f0, roughness: 0.45 });
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.96, 0.84), winMat);
  winFrame.position.set(-1.16, 1.24, 0.18);
  room.add(winFrame);

  const winSill = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.03, 0.90), winMat);
  winSill.position.set(-1.13, 0.76, 0.18);
  winSill.castShadow = true;
  room.add(winSill);

  const winPane = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.86), new THREE.MeshBasicMaterial({ color: 0xd6eaf8 }));
  winPane.rotation.y = Math.PI / 2;
  winPane.position.set(-1.125, 1.24, 0.18);
  room.add(winPane);

  const mV = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.88, 0.028), winMat);
  mV.position.set(-1.12, 1.24, 0.18);
  room.add(mV);
  const mH = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.028, 0.76), winMat);
  mH.position.set(-1.12, 1.24, 0.18);
  room.add(mH);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff6e0, transparent: true, opacity: 0.065, depthWrite: false, side: THREE.DoubleSide
  });
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), beamMat);
  beam.position.set(-0.62, 0.95, 0.18);
  beam.rotation.z = -0.45;
  room.add(beam);

  // Framed Matrix 3x3 Poster on Back Wall
  const posterGroup = new THREE.Group();
  posterGroup.position.set(-0.92, 1.38, -0.96);
  posterGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.40, 0.02), plinthMat));
  const posterArt = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.35), new THREE.MeshBasicMaterial({ map: makePosterTex() }));
  posterArt.position.z = 0.012;
  posterGroup.add(posterArt);
  room.add(posterGroup);

  // Walnut Bookshelf
  const shelf = new THREE.Group();
  shelf.position.set(0.16, 0, -0.78);
  const sBack = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.78, 0.02), darkWalnut);
  sBack.position.set(0, 0.89, -0.14);
  shelf.add(sBack);

  [-0.68, 0.0, 0.68].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.034, 1.78, 0.30), walnutMat);
    side.position.set(sx, 0.89, 0);
    side.castShadow = true;
    side.receiveShadow = true;
    shelf.add(side);
  });
  [0.04, 0.46, 0.88, 1.32, 1.76].forEach((sy) => {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.03, 0.30), walnutMat);
    board.position.set(0, sy, 0);
    board.castShadow = true;
    board.receiveShadow = true;
    shelf.add(board);
  });

  // Top-right shelf: 3 Pikachu plushies with painted faces & caps
  const pikaFaceTex = makePikaFaceTex();
  const pikaBodyMat = new THREE.MeshStandardMaterial({ color: 0xf5cc38, roughness: 0.72 });
  const pikaHeadMat = new THREE.MeshStandardMaterial({ map: pikaFaceTex, roughness: 0.7 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.55 });
  const capMats = [
    new THREE.MeshStandardMaterial({ color: 0x2b6cb0, roughness: 0.65 }),
    new THREE.MeshStandardMaterial({ color: 0xd94848, roughness: 0.65 }),
    new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.65 })
  ];
  [0.14, 0.34, 0.52].forEach((px, idx) => {
    const p = new THREE.Group();
    p.position.set(px, 1.34, 0.03);
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pikaBodyMat);
    torso.scale.set(1, 1.15, 0.9);
    torso.position.y = 0.055;
    p.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 14), pikaHeadMat);
    head.position.y = 0.135;
    head.rotation.y = -Math.PI / 2;
    p.add(head);
    [-0.036, 0.036].forEach((ex, ei) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.072, 8), pikaBodyMat);
      ear.position.set(ex, 0.20, 0);
      ear.rotation.z = ei === 0 ? 0.38 : -0.38;
      p.add(ear);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.024, 8), blackMat);
      tip.position.set(ex * 1.32, 0.228, 0);
      tip.rotation.z = ei === 0 ? 0.38 : -0.38;
      p.add(tip);
    });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 0.024, 12), capMats[idx]);
    cap.position.set(0, 0.188, 0.005);
    p.add(cap);
    shelf.add(p);
  });

  // Mid shelf: Doraemon plushie + manga volumes
  const dora = new THREE.Group();
  dora.position.set(0.14, 0.98, 0.04);
  dora.add(new THREE.Mesh(new THREE.SphereGeometry(0.074, 14, 14), new THREE.MeshStandardMaterial({ color: 0x3b9468, roughness: 0.72 })));
  const dFace = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.68 }));
  dFace.position.set(0, -0.006, 0.028);
  dora.add(dFace);
  const dNose = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), new THREE.MeshStandardMaterial({ color: 0xd94848, roughness: 0.4 }));
  dNose.position.set(0, 0.016, 0.084);
  dora.add(dNose);
  const dCollar = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 16), new THREE.MeshStandardMaterial({ color: 0xd94848 }));
  dCollar.rotation.x = Math.PI / 2;
  dCollar.position.y = -0.058;
  dora.add(dCollar);
  shelf.add(dora);

  const bookColors = [0xf4f4ef, 0x262824, 0xcf7ca6, 0x3a6ea5, 0xe8d9b5, 0x474a42, 0xd45b5b, 0x5c7c58];
  for (let i = 0; i < 10; i++) {
    const bh = 0.21 + (i % 3) * 0.045;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, bh, 0.19),
      new THREE.MeshStandardMaterial({ color: bookColors[i % bookColors.length], roughness: 0.78 })
    );
    book.position.set(0.28 + i * 0.036, 0.90 + bh / 2, 0.01);
    book.castShadow = true;
    shelf.add(book);
  }
  for (let i = 0; i < 14; i++) {
    const bh = 0.19 + (i % 4) * 0.035;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.034, bh, 0.19),
      new THREE.MeshStandardMaterial({ color: bookColors[(i + 2) % bookColors.length], roughness: 0.78 })
    );
    book.position.set(-0.62 + i * 0.04, 0.48 + bh / 2, 0.01);
    shelf.add(book);
  }

  // Bottom-right shelf: retro game boxes + PS1 console
  for (let i = 0; i < 6; i++) {
    const gbox = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, 0.17, 0.16),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xf4f4ef : 0xcf7ca6, roughness: 0.65 })
    );
    gbox.position.set(0.08 + i * 0.028, 0.145, 0.02);
    shelf.add(gbox);
  }
  const retroBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.055, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xc8cac2, roughness: 0.6 })
  );
  retroBox.position.set(0.46, 0.085, 0.02);
  shelf.add(retroBox);
  const retroDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.008, 16),
    new THREE.MeshStandardMaterial({ color: 0xb6b8b0, roughness: 0.5 })
  );
  retroDisc.position.set(0.46, 0.116, 0.02);
  shelf.add(retroDisc);

  // Hanging red Koinobori
  const koino = new THREE.Group();
  koino.position.set(-0.71, 1.38, 0.14);
  const kBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.018, 0.28, 12),
    new THREE.MeshStandardMaterial({ map: makeKoinoTex(), roughness: 0.68 })
  );
  kBody.position.set(0, -0.14, 0);
  koino.add(kBody);
  shelf.add(koino);

  // Pothos plant
  const plant = buildPothosPlant();
  plant.position.set(0.54, 1.77, 0.02);
  shelf.add(plant);
  room.add(shelf);

  // Ergonomic Chair
  const chair = buildErgonomicChair();
  chair.position.set(0, 0, -0.02);
  room.add(chair);

  // Seated Desk (y = 0.74)
  const deskGroup = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ map: makeWoodTex('#d9cbb4', '#9c8668', 32), roughness: 0.58 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x242623, roughness: 0.45, metalness: 0.55 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0x262824, roughness: 0.92 });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.038, 0.62), deskMat);
  deskTop.position.set(0.04, 0.74, 0.52);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  [-0.58, 0.66].forEach((lx) => {
    const legF = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.72, 0.038), steelMat);
    legF.position.set(lx, 0.36, 0.76);
    legF.castShadow = true;
    deskGroup.add(legF);
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.72, 0.038), steelMat);
    legB.position.set(lx, 0.36, 0.28);
    legB.castShadow = true;
    deskGroup.add(legB);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.03, 0.52), steelMat);
    bar.position.set(lx, 0.03, 0.52);
    deskGroup.add(bar);
  });

  const deskPad = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.004, 0.34), padMat);
  deskPad.position.set(0.0, 0.761, 0.46);
  deskPad.receiveShadow = true;
  deskGroup.add(deskPad);

  // 27" Monitor angled slightly left-back
  const monGroup = new THREE.Group();
  monGroup.position.set(-0.16, 0.76, 0.72);
  monGroup.rotation.y = -0.22;
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, 0.14), steelMat);
  standBase.position.y = 0.006;
  monGroup.add(standBase);
  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.03), steelMat);
  standNeck.position.set(0, 0.12, 0.03);
  monGroup.add(standNeck);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.022), steelMat);
  bezel.position.set(0, 0.31, 0);
  bezel.castShadow = true;
  monGroup.add(bezel);
  const monBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.042, 0.042, 0.004),
    new THREE.MeshStandardMaterial({ color: 0xf2b8d8, roughness: 0.35 })
  );
  monBadge.position.set(0, 0.31, 0.012);
  monGroup.add(monBadge);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 256;
  screenCanvas.height = 144;
  const sctx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  const drawScreen = (tick) => {
    sctx.fillStyle = '#141513';
    sctx.fillRect(0, 0, 256, 144);
    sctx.fillStyle = '#1e201d';
    sctx.fillRect(0, 0, 48, 144);
    sctx.fillStyle = '#f2b8d8';
    sctx.fillRect(8, 12, 24, 5);
    for (let i = 0; i < 6; i++) {
      sctx.fillStyle = i === 1 ? '#f2b8d8' : '#5b5e55';
      sctx.fillRect(8, 28 + i * 14, 28 - (i % 2) * 8, 4);
    }
    const cols = ['#f2b8d8', '#7ee0c6', '#d2d4cc', '#c6b5ff', '#f4d35e', '#d2d4cc', '#7ee0c6'];
    for (let i = 0; i < 8; i++) {
      const y = 14 + ((i * 14 + Math.floor(tick * 8)) % 112);
      sctx.fillStyle = cols[i % cols.length];
      sctx.fillRect(60 + (i % 3) * 12, y, 42 + ((i * 29) % 110), 5);
    }
    sctx.fillStyle = '#252723';
    sctx.fillRect(0, 130, 256, 14);
    sctx.fillStyle = '#49d18e';
    sctx.fillRect(8, 135, 6, 4);
    screenTex.needsUpdate = true;
  };
  drawScreen(0);

  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.30),
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.78,
      roughness: 0.18
    })
  );
  monScreen.rotation.y = Math.PI;
  monScreen.position.set(0, 0.31, -0.012);
  monGroup.add(monScreen);
  const monGlow = new THREE.PointLight(0xeef6ff, 0.42, 1.3);
  monGlow.position.set(0, 0.28, -0.22);
  monGroup.add(monGlow);
  deskGroup.add(monGroup);

  // Mechanical 65% Keyboard
  const kb = new THREE.Group();
  kb.position.set(-0.02, 0.768, 0.43);
  const kbCase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.016, 0.115), new THREE.MeshStandardMaterial({ color: 0x353733, roughness: 0.5 }));
  kbCase.castShadow = true;
  kb.add(kbCase);
  const keyAlpha = new THREE.MeshStandardMaterial({ color: 0xecece4, roughness: 0.6 });
  const keyMod = new THREE.MeshStandardMaterial({ color: 0x474a42, roughness: 0.6 });
  const keyPink = new THREE.MeshStandardMaterial({ color: 0xcf7ca6, roughness: 0.55 });
  const alphas = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.009, 0.088), keyAlpha);
  alphas.position.set(-0.01, 0.011, 0);
  kb.add(alphas);
  const escKey = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.011, 0.018), keyPink);
  escKey.position.set(0.135, 0.011, 0.038);
  kb.add(escKey);
  const enterKey = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.011, 0.018), keyPink);
  enterKey.position.set(-0.12, 0.011, -0.005);
  kb.add(enterKey);
  const spaceBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.01, 0.018), keyMod);
  spaceBar.position.set(0.0, 0.011, -0.038);
  kb.add(spaceBar);
  deskGroup.add(kb);

  // Wireless Mouse
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.022, 0.092), new THREE.MeshStandardMaterial({ color: 0x2c2e2a, roughness: 0.45 }));
  mouse.position.set(-0.24, 0.772, 0.43);
  mouse.castShadow = true;
  deskGroup.add(mouse);

  // Mini PC / Homelab Tower
  const pc = new THREE.Group();
  pc.position.set(-0.56, 0.87, 0.58);
  const pcBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.28), new THREE.MeshStandardMaterial({ color: 0x202220, roughness: 0.45, metalness: 0.35 }));
  pcBody.castShadow = true;
  pc.add(pcBody);
  const pcLed = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.06, 0.004), new THREE.MeshBasicMaterial({ color: 0x49d18e }));
  pcLed.position.set(0.05, 0.06, -0.142);
  pc.add(pcLed);
  const pcPinkBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.008, 0.004), new THREE.MeshBasicMaterial({ color: 0xf2b8d8 }));
  pcPinkBar.position.set(-0.02, -0.08, -0.142);
  pc.add(pcPinkBar);
  deskGroup.add(pc);

  // Fujifilm X100VI on right corner of desk
  const cam = new THREE.Group();
  cam.position.set(0.49, 0.79, 0.44);
  cam.rotation.y = -0.45;
  cam.add(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.062, 0.042), blackMat));
  const topPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.112, 0.018, 0.044),
    new THREE.MeshStandardMaterial({ color: 0xd4d6d2, metalness: 0.75, roughness: 0.28 })
  );
  topPlate.position.set(0, 0.032, 0);
  cam.add(topPlate);
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.024, 0.026, 14),
    new THREE.MeshStandardMaterial({ color: 0xc8cac6, metalness: 0.7, roughness: 0.3 })
  );
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0.01, -0.002, 0.03);
  cam.add(lens);
  deskGroup.add(cam);

  // Articulated Warm Desk Lamp
  const lamp = new THREE.Group();
  lamp.position.set(-0.44, 0.76, 0.72);
  lamp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.018, 14), steelMat));
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.36, 8), steelMat);
  arm1.position.set(-0.04, 0.17, 0);
  arm1.rotation.z = 0.24;
  lamp.add(arm1);
  const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.26, 8), steelMat);
  arm2.position.set(0.02, 0.37, -0.04);
  arm2.rotation.z = -0.72;
  lamp.add(arm2);
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.082, 0.105, 16),
    new THREE.MeshStandardMaterial({ color: 0xcf7ca6, roughness: 0.42 })
  );
  shade.position.set(0.12, 0.40, -0.08);
  shade.rotation.z = -0.58;
  lamp.add(shade);
  const lampLight = new THREE.PointLight(0xffe1b5, 1.15, 2.4);
  lampLight.position.set(0.14, 0.33, -0.10);
  lamp.add(lampLight);
  deskGroup.add(lamp);

  // Wooden Coaster + Movable Ceramic Coffee Mug
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.054, 0.008, 16), walnutMat);
  coaster.position.set(0.28, 0.763, 0.42);
  deskGroup.add(coaster);

  const mugGroup = new THREE.Group();
  const mugMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.32 });
  const mugMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.078, 16), mugMat);
  mugMesh.castShadow = true;
  mugGroup.add(mugMesh);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 12, Math.PI), mugMat);
  handle.position.set(0.036, 0, 0);
  handle.rotation.z = -Math.PI / 2;
  mugGroup.add(handle);
  const coffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.005, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.2 })
  );
  coffee.position.set(0, 0.036, 0);
  mugGroup.add(coffee);

  const mugRestPos = new THREE.Vector3(0.28, 0.806, 0.42);
  mugGroup.position.copy(mugRestPos);
  deskGroup.add(mugGroup);

  const steamPuffs = [];
  const steamBaseMat = new THREE.MeshBasicMaterial({ color: 0xf4f4ef, transparent: true, opacity: 0.55 });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.015), steamBaseMat.clone());
    mugGroup.add(puff);
    steamPuffs.push(puff);
  }

  room.add(deskGroup);
  return { room, mugGroup, mugRestPos, steamPuffs, koino, drawScreen };
}

const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function mountPolaperStage(stageEl) {
  const mount = stageEl.querySelector('#polaperMount');
  const bubble = stageEl.querySelector('#polaperBubble');
  const statusEl = stageEl.querySelector('#polaperStatus');
  if (!mount) return () => {};

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    if (statusEl) statusEl.textContent = '3D unavailable';
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // Framed so the entire cutaway diorama floats cleanly without touching canvas edges!
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(2.12, 1.82, 3.62);
  camera.lookAt(-0.02, 0.84, 0.04);

  const resize = () => {
    const w = Math.max(200, stageEl.clientWidth);
    const h = Math.max(200, stageEl.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  scene.add(new THREE.HemisphereLight(0xfdfbf5, 0x8e8c82, 1.15));
  const sun = new THREE.DirectionalLight(0xfff5e4, 1.45);
  sun.position.set(-2.6, 3.8, 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 10;
  sun.shadow.camera.left = -2.2;
  sun.shadow.camera.right = 2.2;
  sun.shadow.camera.top = 2.2;
  sun.shadow.camera.bottom = -1.6;
  sun.shadow.bias = -0.0008;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xe6eef8, 0.42);
  fill.position.set(2.4, 2.0, 1.8);
  scene.add(fill);

  const { room, mugGroup, mugRestPos, steamPuffs, koino, drawScreen } = buildRoom();

  let rootGroup = null;
  let mixer = null;
  let disposed = false;
  let rafId = 0;
  const bones = {};
  const restQ = {};
  let rotY = -0.08;
  let dragging = false;
  let lx = 0;
  let moved = false;
  let lookX = 0;
  let lookY = 0;
  let greetTime = 0;
  let lineIdx = 0;
  let lastWasSipping = false;

  if (bubble) bubble.textContent = LINES[0];

  const qTmp = new THREE.Quaternion();
  const qParent = new THREE.Quaternion();
  const qWorld = new THREE.Quaternion();
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vTarget = new THREE.Vector3();
  const eTmp = new THREE.Euler();

  function aimBone(bone, childBone, localTarget) {
    if (!bone || !childBone || !rootGroup) return;
    rootGroup.updateMatrixWorld(true);
    bone.getWorldPosition(vA);
    childBone.getWorldPosition(vB);
    const curDir = vB.sub(vA).normalize();
    vTarget.copy(localTarget);
    rootGroup.localToWorld(vTarget);
    const desDir = vTarget.sub(vA).normalize();
    if (curDir.lengthSq() < 1e-6 || desDir.lengthSq() < 1e-6) return;
    qTmp.setFromUnitVectors(curDir, desDir);
    bone.parent.getWorldQuaternion(qParent);
    bone.getWorldQuaternion(qWorld);
    qWorld.premultiply(qTmp);
    bone.quaternion.copy(qParent.invert().multiply(qWorld));
    bone.updateMatrixWorld(true);
  }

  function applySeatedPose(t) {
    if (!bones.UpperArm_L || !bones.UpperArm_R || !rootGroup) return;
    ['Thigh_L', 'Thigh_R', 'Shin_L', 'Shin_R', 'UpperArm_L', 'UpperArm_R', 'Forearm_L', 'Forearm_R'].forEach((n) => {
      if (bones[n] && restQ[n]) bones[n].quaternion.copy(restQ[n]);
    });

    if (bones.Thigh_L && bones.Shin_L && bones.Foot_L) {
      aimBone(bones.Thigh_L, bones.Shin_L, new THREE.Vector3(0.13, 0.49, 0.36));
      aimBone(bones.Shin_L, bones.Foot_L, new THREE.Vector3(0.13, 0.06, 0.36));
    }
    if (bones.Thigh_R && bones.Shin_R && bones.Foot_R) {
      aimBone(bones.Thigh_R, bones.Shin_R, new THREE.Vector3(-0.13, 0.49, 0.36));
      aimBone(bones.Shin_R, bones.Foot_R, new THREE.Vector3(-0.13, 0.06, 0.36));
    }

    const cycle = reducedMotion ? 0 : (t % 10.0);
    let reach = 0;
    let lift = 0;
    let sipTilt = 0;
    if (cycle > 6.2 && cycle < 9.8) {
      if (cycle < 7.0) reach = smoothstep(6.2, 7.0, cycle);
      else if (cycle < 7.7) { reach = 1; lift = smoothstep(7.0, 7.7, cycle); }
      else if (cycle < 8.5) {
        reach = 1;
        lift = 1;
        sipTilt = smoothstep(7.7, 8.0, cycle) * (1 - smoothstep(8.2, 8.5, cycle));
      } else if (cycle < 9.2) { reach = 1; lift = 1 - smoothstep(8.5, 9.2, cycle); }
      else { reach = 1 - smoothstep(9.2, 9.8, cycle); }
    }

    const sippingNow = lift > 0.35;
    if (bubble && greetTime <= 0 && sippingNow !== lastWasSipping) {
      lastWasSipping = sippingNow;
      bubble.textContent = sippingNow ? 'coffee break' : LINES[lineIdx];
    }

    const burst = Math.sin(t * 1.4) > -0.45 ? 1 : 0.15;
    const tapL = reducedMotion ? 0 : Math.sin(t * 15.0) * 0.018 * burst * (1 - reach);
    const tapR = reducedMotion ? 0 : Math.sin(t * 15.0 + 2.3) * 0.018 * burst * (1 - lift * 0.6);

    const typeHandL = new THREE.Vector3(0.06, 0.825 + tapL, 0.39);
    const mugGrabPos = new THREE.Vector3(0.28, 0.83, 0.42);
    const mouthPos = new THREE.Vector3(0.05, 1.09, 0.22);
    const handL = typeHandL.clone().lerp(mugGrabPos, reach).lerp(mouthPos, lift);
    const elbowL = new THREE.Vector3(0.28 + reach * 0.06, 0.80 + lift * 0.12, 0.15 + lift * 0.05);

    aimBone(bones.UpperArm_L, bones.Forearm_L, elbowL);
    aimBone(bones.Forearm_L, bones.Hand_L, handL);

    if (lift > 0.01) {
      mugGroup.position.copy(mugRestPos).lerp(new THREE.Vector3(0.02, 1.09, 0.21), lift);
      mugGroup.rotation.z = lift * 0.28 + sipTilt * 0.42;
      mugGroup.rotation.x = -lift * 0.16;
    } else {
      mugGroup.position.copy(mugRestPos);
      mugGroup.rotation.set(0, 0, 0);
    }

    const w = greetTime > 0 ? Math.sin(greetTime * Math.PI) : 0;
    const waveSwing = Math.sin(greetTime * Math.PI * 5) * 0.09 * w;
    const elbowR = new THREE.Vector3(-0.28 - w * 0.08, 0.80 + w * 0.20, 0.15 - w * 0.04);
    const handR = new THREE.Vector3(-0.09 - w * 0.28 + waveSwing, 0.825 + tapR * (1 - w) + w * 0.44, 0.39 - w * 0.18);
    aimBone(bones.UpperArm_R, bones.Forearm_R, elbowR);
    aimBone(bones.Forearm_R, bones.Hand_R, handR);

    if (bones.Head) {
      const basePitch = w > 0.05 ? -0.06 : (0.08 - sipTilt * 0.26);
      const headPitch = basePitch + lookY * 0.12 + (reducedMotion ? 0 : Math.sin(t * 2.1) * 0.018);
      const headYaw = lookX * 0.24 + (reducedMotion ? 0 : Math.sin(t * 0.85) * 0.05);
      eTmp.set(headPitch, headYaw, 0);
      qTmp.setFromEuler(eTmp);
      bones.Head.quaternion.copy(restQ.Head).multiply(qTmp);
    }
  }

  const loader = new GLTFLoader();
  const modelUrl = new URL('./polaper-3ds.glb?v=1', import.meta.url).href;
  loader.load(
    modelUrl,
    (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      model.traverse((o) => {
        if (o.name && o.name.startsWith('NagoyaAdult_HairLayer')) {
          o.visible = false;
        }
        if (o.name === 'NagoyaAdult_HairMain' && o.geometry) {
          const pos = o.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
            const cx = 0, cy = 1.495, cz = -0.005;
            let sx = 0.94, sy = 0.95, sz = 0.92;
            if (y < 1.47) { sx = 0.88; sz = 0.86; }
            x = cx + (x - cx) * sx;
            y = cy + (y - cy) * sy;
            z = cz + (z - cz) * sz;
            if (y < 1.445) y = 1.445 + (y - 1.445) * 0.25;
            pos.setXYZ(i, x, y, z);
          }
          pos.needsUpdate = true;
          o.geometry.computeVertexNormals();
        }
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
        if (o.isBone) {
          bones[o.name] = o;
          restQ[o.name] = o.quaternion.clone();
        }
      });

      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const scale = 1.62 / (size.y || 1);
      const scaleX = scale * 1.22;
      const scaleY = scale * 0.98;
      const scaleZ = scale * 1.28;
      model.scale.set(scaleX, scaleY, scaleZ);
      model.position.set(-center.x * scaleX, -box.min.y * scaleY - 0.32, -center.z * scaleZ - 0.02);

      rootGroup = new THREE.Group();
      rootGroup.add(room);
      rootGroup.add(model);
      rootGroup.rotation.y = rotY;
      scene.add(rootGroup);

      if (bones.Head) {
        scene.updateMatrixWorld(true);
        const eyeWorld = new THREE.Vector3(0, 1.495 * scaleY - box.min.y * scaleY - 0.32, 0.142 * scaleZ - 0.02);
        const glasses = makeDoubleBridgeGlasses();
        glasses.position.copy(bones.Head.worldToLocal(eyeWorld));
        glasses.scale.set(0.96, 1.06, 0.94);
        bones.Head.add(glasses);
      }

      if (gltf.animations && gltf.animations.length && !reducedMotion) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
      }
      if (statusEl) statusEl.remove();
      applySeatedPose(0);
      renderer.render(scene, camera);
    },
    undefined,
    () => {
      if (statusEl) statusEl.textContent = 'offline';
    }
  );

  const onWindowMove = (e) => {
    const rect = stageEl.getBoundingClientRect();
    lookX = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 260));
    lookY = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 220));
  };
  const onDown = (e) => {
    dragging = true;
    moved = false;
    lx = e.clientX;
    stageEl.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lx;
    if (Math.abs(dx) > 3) moved = true;
    rotY = Math.max(-0.55, Math.min(0.45, rotY + dx * 0.01));
    lx = e.clientX;
  };
  const onUp = () => {
    dragging = false;
    if (!moved) {
      greetTime = 1.0;
      lineIdx = (lineIdx + 1) % LINES.length;
      if (bubble) bubble.textContent = LINES[lineIdx];
    }
  };

  window.addEventListener('pointermove', onWindowMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  stageEl.addEventListener('pointerdown', onDown);
  stageEl.addEventListener('pointermove', onMove);
  stageEl.addEventListener('pointerup', onUp);

  const clock = new THREE.Clock();
  let screenTimer = 0;
  const animate = () => {
    if (disposed) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();
    if (mixer) mixer.update(dt);
    if (greetTime > 0) greetTime = Math.max(0, greetTime - dt * 0.9);

    applySeatedPose(t);

    if (!reducedMotion) {
      koino.rotation.z = Math.sin(t * 1.6) * 0.06;
      screenTimer += dt;
      if (screenTimer > 0.25) {
        screenTimer = 0;
        drawScreen(t);
      }
      steamPuffs.forEach((p, idx) => {
        const phase = (t * 0.55 + idx * 0.33) % 1;
        p.position.set(Math.sin(t * 2 + idx) * 0.012, 0.05 + phase * 0.14, 0);
        p.material.opacity = Math.sin(phase * Math.PI) * 0.52;
        p.scale.setScalar(0.6 + phase * 0.72);
      });
    }

    if (rootGroup) {
      if (!dragging && !reducedMotion) rotY += Math.sin(t * 0.35) * 0.0004;
      rootGroup.rotation.y += (rotY - rootGroup.rotation.y) * 0.12;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };
  rafId = requestAnimationFrame(animate);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onWindowMove);
    window.removeEventListener('resize', resize);
    stageEl.removeEventListener('pointerdown', onDown);
    stageEl.removeEventListener('pointermove', onMove);
    stageEl.removeEventListener('pointerup', onUp);
    renderer.dispose();
  };
}
