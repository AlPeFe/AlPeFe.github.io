import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const LINES = ['coding...', 'coffee break', 'shipping .NET', '42.8°N · self-hosted', 'running local AI'];

function makeWoodTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#c8b69b';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = y % 64 === 0 ? 'rgba(90,65,40,0.08)' : 'rgba(255,250,240,0.06)';
    g.fillRect(0, y, 256, 31);
    g.fillStyle = 'rgba(70,50,30,0.22)';
    g.fillRect(0, y, 256, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

function buildRoom() {
  const room = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xecece4, roughness: 0.9 });
  const sideWallMat = new THREE.MeshStandardMaterial({ color: 0xe4e4dc, roughness: 0.9 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.72 });
  const darkWalnut = new THREE.MeshStandardMaterial({ color: 0x4f3624, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd5d4cc, roughness: 0.8 });

  // Wooden floor + cutaway base
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.08, 2.25),
    new THREE.MeshStandardMaterial({ map: makeWoodTex(), roughness: 0.78 })
  );
  floor.position.set(0, -0.04, 0.08);
  floor.receiveShadow = true;
  room.add(floor);

  // Cozy putty rug with pale pink stripe
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.012, 1.18),
    new THREE.MeshStandardMaterial({ color: 0xd9dad3, roughness: 0.95 })
  );
  rug.position.set(0.05, 0.006, 0.25);
  rug.receiveShadow = true;
  room.add(rug);

  const rugStripe = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.013, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xcf7ca6, roughness: 0.9 })
  );
  rugStripe.position.set(0.05, 0.0065, 0.74);
  room.add(rugStripe);

  // Back & left cutaway walls
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.1, 0.08), wallMat);
  backWall.position.set(0, 1.05, -1.0);
  backWall.receiveShadow = true;
  room.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 2.25), sideWallMat);
  leftWall.position.set(-1.19, 1.05, 0.08);
  leftWall.receiveShadow = true;
  room.add(leftWall);

  // Baseboards
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.09, 0.025), trimMat);
  bbBack.position.set(0, 0.045, -0.95);
  room.add(bbBack);
  const bbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 2.25), trimMat);
  bbLeft.position.set(-1.14, 0.045, 0.08);
  room.add(bbLeft);

  // Window on left wall
  const winMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.5 });
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.78), winMat);
  winFrame.position.set(-1.14, 1.32, 0.16);
  room.add(winFrame);

  const winPane = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.82), new THREE.MeshBasicMaterial({ color: 0xdcebf7 }));
  winPane.rotation.y = Math.PI / 2;
  winPane.position.set(-1.11, 1.32, 0.16);
  room.add(winPane);

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.84, 0.03), winMat);
  mullionV.position.set(-1.11, 1.32, 0.16);
  room.add(mullionV);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.03, 0.70), winMat);
  mullionH.position.set(-1.11, 1.32, 0.16);
  room.add(mullionH);

  // Walnut bookshelf behind Polaper
  const shelf = new THREE.Group();
  shelf.position.set(-0.08, 0, -0.78);
  const sBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.82, 0.02), darkWalnut);
  sBack.position.set(0, 0.91, -0.14);
  shelf.add(sBack);

  [-0.70, 0.0, 0.70].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.82, 0.30), walnutMat);
    side.position.set(sx, 0.91, 0);
    side.castShadow = true;
    side.receiveShadow = true;
    shelf.add(side);
  });
  [0.04, 0.48, 0.92, 1.36, 1.80].forEach((sy) => {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.032, 0.30), walnutMat);
    board.position.set(0, sy, 0);
    board.castShadow = true;
    board.receiveShadow = true;
    shelf.add(board);
  });

  // Top right shelf: 3 yellow plushies
  const pikaMat = new THREE.MeshStandardMaterial({ color: 0xf6cf3e, roughness: 0.75 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.6 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd94848, roughness: 0.6 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x2f74c0, roughness: 0.65 });
  [0.14, 0.32, 0.50].forEach((px, idx) => {
    const p = new THREE.Group();
    p.position.set(px, 1.46, 0.02);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), pikaMat);
    body.scale.set(0.95, 1.15, 0.9);
    p.add(body);
    [-0.038, 0.038].forEach((ex, ei) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.075, 6), pikaMat);
      ear.position.set(ex, 0.088, 0);
      ear.rotation.z = ei === 0 ? 0.35 : -0.35;
      p.add(ear);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.025, 6), blackMat);
      tip.position.set(ex * 1.28, 0.118, 0);
      tip.rotation.z = ei === 0 ? 0.35 : -0.35;
      p.add(tip);
    });
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.048, 0.028, 10),
      idx === 0 ? blueMat : redMat
    );
    cap.position.set(0, 0.076, 0.005);
    p.add(cap);
    shelf.add(p);
  });

  // Mid shelf plushie + manga/artbooks
  const dora = new THREE.Group();
  dora.position.set(0.18, 1.03, 0.02);
  dora.add(new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 12), new THREE.MeshStandardMaterial({ color: 0x3b9468, roughness: 0.75 })));
  const dFace = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.7 }));
  dFace.position.set(0, -0.005, 0.028);
  dora.add(dFace);
  const dNose = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), redMat);
  dNose.position.set(0, 0.015, 0.086);
  dora.add(dNose);
  shelf.add(dora);

  const bookColors = [0xf4f4ef, 0x262824, 0xcf7ca6, 0x3a6ea5, 0xe8d9b5, 0x474a42, 0xd45b5b];
  for (let i = 0; i < 9; i++) {
    const bh = 0.22 + (i % 3) * 0.045;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, bh, 0.19),
      new THREE.MeshStandardMaterial({ color: bookColors[i % bookColors.length], roughness: 0.8 })
    );
    book.position.set(0.32 + i * 0.036, 0.94 + bh / 2, 0.01);
    shelf.add(book);
  }
  for (let i = 0; i < 12; i++) {
    const bh = 0.20 + (i % 4) * 0.035;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, bh, 0.19),
      new THREE.MeshStandardMaterial({ color: bookColors[(i + 2) % bookColors.length], roughness: 0.8 })
    );
    book.position.set(-0.62 + i * 0.042, 0.50 + bh / 2, 0.01);
    shelf.add(book);
  }

  // Hanging red Koinobori
  const koino = new THREE.Group();
  koino.position.set(-0.73, 1.38, 0.14);
  const kBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.020, 0.28, 10),
    new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.7 })
  );
  kBody.position.set(0, -0.14, 0);
  koino.add(kBody);
  const kEye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf4f4ef }));
  kEye.position.set(0.025, -0.04, 0.018);
  koino.add(kEye);
  shelf.add(koino);

  // Potted trailing green ivy on top-right
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.07, 0.12, 12),
    new THREE.MeshStandardMaterial({ color: 0x353733, roughness: 0.7 })
  );
  pot.position.set(0.54, 1.87, 0.02);
  shelf.add(pot);

  const leafMat = new THREE.MeshStandardMaterial({ color: 0x487a45, roughness: 0.72 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x5c9452, roughness: 0.72 });
  for (let i = 0; i < 16; i++) {
    const lf = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.038 + (i % 3) * 0.012, 0),
      i % 2 === 0 ? leafMat : leafMat2
    );
    if (i < 7) {
      lf.position.set(0.54 + Math.cos(i * 1.1) * 0.09, 1.94 + (i % 3) * 0.03, 0.02 + Math.sin(i * 1.1) * 0.08);
    } else {
      const k = i - 7;
      lf.position.set(0.68 + Math.sin(k * 0.9) * 0.04, 1.84 - k * 0.11, 0.12 + Math.cos(k * 0.7) * 0.03);
    }
    shelf.add(lf);
  }
  room.add(shelf);

  // Black ergonomic desk chair
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x262824, roughness: 0.65 });
  const chair = new THREE.Group();
  chair.position.set(0.06, 0, -0.28);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.42), chairMat);
  seat.position.set(0, 0.48, 0);
  chair.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.06), chairMat);
  back.position.set(0, 0.82, -0.18);
  chair.add(back);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 10), chairMat);
  stem.position.set(0, 0.24, 0);
  chair.add(stem);
  room.add(chair);

  // Desk + Laptop + X100VI + Lamp + Movable Coffee Mug
  const deskGroup = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.65 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x262824, roughness: 0.55, metalness: 0.35 });
  const lapMat = new THREE.MeshStandardMaterial({ color: 0x52565c, roughness: 0.32, metalness: 0.65 });
  const keybMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.85 });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.04, 0.52), deskMat);
  deskTop.position.set(0.02, 0.92, 0.48);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  [-0.54, 0.58].forEach((lxPos) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.91, 0.05), legMat);
    leg.position.set(lxPos, 0.455, 0.48);
    leg.castShadow = true;
    deskGroup.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.36), legMat);
    foot.position.set(lxPos, 0.01, 0.48);
    deskGroup.add(foot);
  });

  // Laptop with animated scrolling code screen
  const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.016, 0.25), lapMat);
  lapBase.position.set(-0.02, 0.948, 0.44);
  lapBase.castShadow = true;
  deskGroup.add(lapBase);

  const lapKeys = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.004, 0.14), keybMat);
  lapKeys.position.set(-0.02, 0.957, 0.43);
  deskGroup.add(lapKeys);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 128;
  screenCanvas.height = 80;
  const sctx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  const drawScreen = (tick) => {
    sctx.fillStyle = '#141513';
    sctx.fillRect(0, 0, 128, 80);
    const cols = ['#f2b8d8', '#7ee0c6', '#d2d4cc', '#c6b5ff', '#f4d35e', '#d2d4cc'];
    for (let i = 0; i < 6; i++) {
      const y = 10 + ((i * 11 + Math.floor(tick * 6)) % 64);
      sctx.fillStyle = cols[i];
      sctx.fillRect(10 + (i % 2) * 8, y, 28 + ((i * 19) % 52), 4);
    }
    screenTex.needsUpdate = true;
  };
  drawScreen(0);

  const lapLid = new THREE.Group();
  lapLid.position.set(-0.02, 0.954, 0.565);
  lapLid.rotation.x = 0.24;
  const lidBack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.012), lapMat);
  lidBack.position.set(0, 0.12, 0);
  lidBack.castShadow = true;
  lapLid.add(lidBack);

  const lidLogo = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 0.036, 0.004),
    new THREE.MeshStandardMaterial({ color: 0xf2b8d8, roughness: 0.35 })
  );
  lidLogo.position.set(0, 0.125, 0.007);
  lapLid.add(lidLogo);

  const lidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.35, 0.215),
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      roughness: 0.2
    })
  );
  lidScreen.rotation.y = Math.PI;
  lidScreen.position.set(0, 0.12, -0.007);
  lapLid.add(lidScreen);
  deskGroup.add(lapLid);

  // Mini Fujifilm X100VI on right corner of desk
  const cam = new THREE.Group();
  cam.position.set(0.45, 0.975, 0.36);
  cam.rotation.y = -0.38;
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

  // Warm Desk Lamp on left corner
  const lamp = new THREE.Group();
  lamp.position.set(-0.49, 0.94, 0.52);
  lamp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.02, 14), legMat));
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.34, 8), legMat);
  arm1.position.set(-0.04, 0.16, 0);
  arm1.rotation.z = 0.25;
  lamp.add(arm1);
  const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.26, 8), legMat);
  arm2.position.set(0.02, 0.36, -0.02);
  arm2.rotation.z = -0.75;
  lamp.add(arm2);
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.085, 0.11, 14),
    new THREE.MeshStandardMaterial({ color: 0xcf7ca6, roughness: 0.45 })
  );
  shade.position.set(0.12, 0.39, -0.05);
  shade.rotation.z = -0.55;
  lamp.add(shade);
  const lampLight = new THREE.PointLight(0xffe6c4, 0.95, 2.2);
  lampLight.position.set(0.14, 0.32, -0.06);
  lamp.add(lampLight);
  deskGroup.add(lamp);

  // Movable Coffee Mug + handle + steam
  const mugGroup = new THREE.Group();
  const mugMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.35 });
  const mugMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.076, 16), mugMat);
  mugMesh.castShadow = true;
  mugGroup.add(mugMesh);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 12, Math.PI), mugMat);
  handle.position.set(0.036, 0, 0);
  handle.rotation.z = -Math.PI / 2;
  mugGroup.add(handle);
  const coffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.005, 16),
    new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.2 })
  );
  coffee.position.set(0, 0.035, 0);
  mugGroup.add(coffee);

  const mugRestPos = new THREE.Vector3(0.27, 0.978, 0.42);
  mugGroup.position.copy(mugRestPos);
  deskGroup.add(mugGroup);

  const steamPuffs = [];
  const steamBaseMat = new THREE.MeshBasicMaterial({ color: 0xf4f4ef, transparent: true, opacity: 0.55 });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, 0.016), steamBaseMat.clone());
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
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 40);
  camera.position.set(1.42, 1.62, 3.35);
  camera.lookAt(-0.04, 0.94, 0.0);

  const resize = () => {
    const w = Math.max(200, stageEl.clientWidth);
    const h = Math.max(200, stageEl.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  scene.add(new THREE.HemisphereLight(0xfaf8f2, 0x8e8d84, 1.25));
  const sun = new THREE.DirectionalLight(0xfff9ee, 1.25);
  sun.position.set(-2.6, 4.2, 2.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.0015;
  scene.add(sun);

  const rim = new THREE.DirectionalLight(0xf2b8d8, 0.45);
  rim.position.set(2.5, 2.4, -1.8);
  scene.add(rim);

  const { room, mugGroup, mugRestPos, steamPuffs, koino, drawScreen } = buildRoom();

  let rootGroup = null;
  let mixer = null;
  let disposed = false;
  let rafId = 0;
  const bones = {};
  const restQ = {};
  let rotY = -0.12;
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

  function applyPose(t) {
    if (!bones.UpperArm_L || !bones.UpperArm_R || !rootGroup) return;
    bones.UpperArm_L.quaternion.copy(restQ.UpperArm_L);
    bones.UpperArm_R.quaternion.copy(restQ.UpperArm_R);
    if (bones.Forearm_L) bones.Forearm_L.quaternion.copy(restQ.Forearm_L);
    if (bones.Forearm_R) bones.Forearm_R.quaternion.copy(restQ.Forearm_R);

    // 10s living loop: 0..6.2s typing, 6.2..9.8s coffee sip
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
    const tapL = reducedMotion ? 0 : Math.sin(t * 15.0) * 0.022 * burst * (1 - reach);
    const tapR = reducedMotion ? 0 : Math.sin(t * 15.0 + 2.3) * 0.022 * burst * (1 - lift * 0.6);

    const typeHandL = new THREE.Vector3(0.06, 0.99 + tapL, 0.42);
    const mugGrabPos = new THREE.Vector3(0.27, 1.00, 0.42);
    const mouthPos = new THREE.Vector3(0.05, 1.36, 0.24);
    const handL = typeHandL.clone().lerp(mugGrabPos, reach).lerp(mouthPos, lift);
    const elbowL = new THREE.Vector3(0.29 + reach * 0.06, 1.03 + lift * 0.14, 0.16 + lift * 0.04);

    aimBone(bones.UpperArm_L, bones.Forearm_L, elbowL);
    aimBone(bones.Forearm_L, bones.Hand_L, handL);

    if (lift > 0.01) {
      mugGroup.position.copy(mugRestPos).lerp(new THREE.Vector3(0.02, 1.38, 0.23), lift);
      mugGroup.rotation.z = lift * 0.28 + sipTilt * 0.42;
      mugGroup.rotation.x = -lift * 0.15;
    } else {
      mugGroup.position.copy(mugRestPos);
      mugGroup.rotation.set(0, 0, 0);
    }

    const w = greetTime > 0 ? Math.sin(greetTime * Math.PI) : 0;
    const waveSwing = Math.sin(greetTime * Math.PI * 5) * 0.09 * w;
    const elbowR = new THREE.Vector3(-0.29 - w * 0.08, 1.03 + w * 0.22, 0.16 - w * 0.04);
    const handR = new THREE.Vector3(-0.10 - w * 0.30 + waveSwing, 0.99 + tapR * (1 - w) + w * 0.50, 0.42 - w * 0.18);
    aimBone(bones.UpperArm_R, bones.Forearm_R, elbowR);
    aimBone(bones.Forearm_R, bones.Hand_R, handR);

    if (bones.Head) {
      const basePitch = w > 0.05 ? -0.04 : (0.16 - sipTilt * 0.28);
      const headPitch = basePitch + lookY * 0.12 + (reducedMotion ? 0 : Math.sin(t * 2.2) * 0.02);
      const headYaw = lookX * 0.24 + (reducedMotion ? 0 : Math.sin(t * 0.9) * 0.05);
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
      model.position.set(-center.x * scaleX, -box.min.y * scaleY, -center.z * scaleZ);

      rootGroup = new THREE.Group();
      rootGroup.add(room);
      rootGroup.add(model);
      rootGroup.rotation.y = rotY;
      scene.add(rootGroup);

      if (bones.Head) {
        scene.updateMatrixWorld(true);
        const eyeWorld = new THREE.Vector3(0, 1.495 * scaleY - box.min.y * scaleY, 0.142 * scaleZ);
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
      applyPose(0);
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
    rotY = Math.max(-0.65, Math.min(0.45, rotY + dx * 0.01));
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

    applyPose(t);

    if (!reducedMotion) {
      koino.rotation.z = Math.sin(t * 1.6) * 0.06;
      screenTimer += dt;
      if (screenTimer > 0.25) {
        screenTimer = 0;
        drawScreen(t);
      }
      steamPuffs.forEach((p, idx) => {
        const phase = (t * 0.55 + idx * 0.33) % 1;
        p.position.set(Math.sin(t * 2 + idx) * 0.012, 0.05 + phase * 0.16, 0);
        p.material.opacity = Math.sin(phase * Math.PI) * 0.52;
        p.scale.setScalar(0.6 + phase * 0.75);
      });
    }

    if (rootGroup) {
      if (!dragging && !reducedMotion) rotY += Math.sin(t * 0.35) * 0.0005;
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
