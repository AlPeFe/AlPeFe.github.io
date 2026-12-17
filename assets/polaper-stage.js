import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const LINES = ['coding...', 'hi.', 'shipping .NET', '42.8°N · self-hosted', 'running local AI'];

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

function buildDeskGroup() {
  const deskGroup = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: 0xe2e0d8, roughness: 0.65, metalness: 0.05 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x262824, roughness: 0.55, metalness: 0.35 });
  const lapMat = new THREE.MeshStandardMaterial({ color: 0x52565c, roughness: 0.32, metalness: 0.65 });
  const keybMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.85 });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.036, 0.44), deskMat);
  deskTop.position.set(0, 0.92, 0.44);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  [-0.38, 0.38].forEach((lxPos) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.91, 0.05), legMat);
    leg.position.set(lxPos, 0.455, 0.44);
    leg.castShadow = true;
    deskGroup.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.32), legMat);
    foot.position.set(lxPos, 0.01, 0.44);
    deskGroup.add(foot);
  });

  const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.016, 0.25), lapMat);
  lapBase.position.set(-0.02, 0.946, 0.40);
  lapBase.castShadow = true;
  deskGroup.add(lapBase);

  const lapKeys = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.004, 0.14), keybMat);
  lapKeys.position.set(-0.02, 0.955, 0.39);
  deskGroup.add(lapKeys);

  const screenTexCanvas = document.createElement('canvas');
  screenTexCanvas.width = 128;
  screenTexCanvas.height = 80;
  const sctx = screenTexCanvas.getContext('2d');
  sctx.fillStyle = '#141513';
  sctx.fillRect(0, 0, 128, 80);
  const codeLines = [
    ['#f2b8d8', 10, 14, 34], ['#7ee0c6', 48, 14, 42],
    ['#d2d4cc', 18, 25, 68], ['#c6b5ff', 18, 36, 52],
    ['#f4d35e', 18, 47, 74], ['#d2d4cc', 10, 58, 44],
    ['#f2b8d8', 58, 58, 10]
  ];
  codeLines.forEach(([col, x, y, w]) => {
    sctx.fillStyle = col;
    sctx.fillRect(x, y, w, 4);
  });
  const screenTex = new THREE.CanvasTexture(screenTexCanvas);

  const lapLid = new THREE.Group();
  lapLid.position.set(-0.02, 0.952, 0.525);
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

  const screenGlow = new THREE.PointLight(0xf2b8d8, 0.55, 1.4);
  screenGlow.position.set(-0.02, 1.08, 0.42);
  deskGroup.add(screenGlow);

  const mugMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ef, roughness: 0.35 });
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.072, 16), mugMat);
  mug.position.set(0.30, 0.974, 0.41);
  mug.castShadow = true;
  deskGroup.add(mug);

  const coffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.031, 0.031, 0.005, 16),
    new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.2 })
  );
  coffee.position.set(0.30, 1.008, 0.41);
  deskGroup.add(coffee);

  const steamPuffs = [];
  const steamBaseMat = new THREE.MeshBasicMaterial({ color: 0xf4f4ef, transparent: true, opacity: 0.55 });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, 0.016), steamBaseMat.clone());
    puff.position.set(0.30, 1.04 + i * 0.05, 0.41);
    deskGroup.add(puff);
    steamPuffs.push(puff);
  }

  deskGroup.position.z = 0.04;
  return { deskGroup, steamPuffs };
}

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
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0.75, 1.24, 3.35);
  camera.lookAt(0, 0.95, 0.12);

  const resize = () => {
    const w = Math.max(200, stageEl.clientWidth);
    const h = Math.max(200, stageEl.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  scene.add(new THREE.HemisphereLight(0xf6f6f2, 0x8a8c84, 1.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.3);
  key.position.set(2.5, 4.2, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.bias = -0.002;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xf2b8d8, 0.65);
  rim.position.set(-2.5, 2.2, -2.0);
  scene.add(rim);

  const isDark = () => document.documentElement.dataset.theme === 'dark';

  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.72, 0.04, 32),
    new THREE.MeshStandardMaterial({ color: isDark() ? 0x262824 : 0xc8cac2, roughness: 0.85 })
  );
  pad.position.y = -0.02;
  pad.receiveShadow = true;
  scene.add(pad);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 3),
    new THREE.ShadowMaterial({ opacity: isDark() ? 0.45 : 0.22 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.001;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const syncTheme = () => {
    const d = isDark();
    pad.material.color.setHex(d ? 0x262824 : 0xc8cac2);
    shadowPlane.material.opacity = d ? 0.45 : 0.22;
  };
  const themeObs = new MutationObserver(syncTheme);
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const { deskGroup, steamPuffs } = buildDeskGroup();

  let rootGroup = null;
  let mixer = null;
  let disposed = false;
  let rafId = 0;
  const bones = {};
  const restQ = {};
  let rotY = -0.22;
  let dragging = false;
  let lx = 0;
  let moved = false;
  let lookX = 0;
  let lookY = 0;
  let greetTime = 0;
  let lineIdx = 0;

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

  function applyTypingPose(t) {
    if (!bones.UpperArm_L || !bones.UpperArm_R || !rootGroup) return;
    bones.UpperArm_L.quaternion.copy(restQ.UpperArm_L);
    bones.UpperArm_R.quaternion.copy(restQ.UpperArm_R);
    if (bones.Forearm_L) bones.Forearm_L.quaternion.copy(restQ.Forearm_L);
    if (bones.Forearm_R) bones.Forearm_R.quaternion.copy(restQ.Forearm_R);

    const burst = Math.sin(t * 1.4) > -0.45 ? 1 : 0.15;
    const tapL = reducedMotion ? 0 : Math.sin(t * 15.0) * 0.022 * burst;
    const tapR = reducedMotion ? 0 : Math.sin(t * 15.0 + 2.3) * 0.022 * burst;

    aimBone(bones.UpperArm_L, bones.Forearm_L, new THREE.Vector3(0.29, 1.03, 0.16));
    aimBone(bones.Forearm_L, bones.Hand_L, new THREE.Vector3(0.06, 0.99 + tapL, 0.40));

    const w = greetTime > 0 ? Math.sin(greetTime * Math.PI) : 0;
    const waveSwing = Math.sin(greetTime * Math.PI * 5) * 0.09 * w;
    const elbowR = new THREE.Vector3(-0.29 - w * 0.08, 1.03 + w * 0.22, 0.16 - w * 0.04);
    const handR = new THREE.Vector3(-0.10 - w * 0.30 + waveSwing, 0.99 + tapR * (1 - w) + w * 0.50, 0.40 - w * 0.18);
    aimBone(bones.UpperArm_R, bones.Forearm_R, elbowR);
    aimBone(bones.Forearm_R, bones.Hand_R, handR);

    if (bones.Head) {
      const basePitch = w > 0.05 ? -0.04 : 0.16;
      const headPitch = basePitch + lookY * 0.14 + (reducedMotion ? 0 : Math.sin(t * 2.2) * 0.025);
      const headYaw = lookX * 0.28 + (reducedMotion ? 0 : Math.sin(t * 0.9) * 0.06);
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
      rootGroup.add(model);
      rootGroup.add(deskGroup);
      rootGroup.rotation.y = rotY;
      scene.add(rootGroup);

      if (bones.Head) {
        scene.updateMatrixWorld(true);
        const eyeWorld = new THREE.Vector3(0, 1.495 * scaleY - box.min.y * scaleY, 0.142 * scaleZ);
        const localPos = bones.Head.worldToLocal(eyeWorld.clone());
        const glasses = makeDoubleBridgeGlasses();
        glasses.position.copy(localPos);
        glasses.scale.set(0.96, 1.06, 0.94);
        bones.Head.add(glasses);
      }

      if (gltf.animations && gltf.animations.length && !reducedMotion) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
      }
      if (statusEl) statusEl.remove();
      applyTypingPose(0);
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
    rotY += dx * 0.012;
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
  const animate = () => {
    if (disposed) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();
    if (mixer) mixer.update(dt);
    if (greetTime > 0) greetTime = Math.max(0, greetTime - dt * 0.9);

    applyTypingPose(t);

    if (!reducedMotion) {
      steamPuffs.forEach((p, idx) => {
        const phase = (t * 0.55 + idx * 0.33) % 1;
        p.position.y = 1.03 + phase * 0.18;
        p.position.x = 0.30 + Math.sin(t * 2 + idx) * 0.012;
        p.material.opacity = Math.sin(phase * Math.PI) * 0.55;
        p.scale.setScalar(0.6 + phase * 0.8);
      });
    }

    if (rootGroup) {
      if (!dragging && !reducedMotion) rotY += Math.sin(t * 0.4) * 0.0008;
      rootGroup.rotation.y += (rotY - rootGroup.rotation.y) * 0.14;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };
  rafId = requestAnimationFrame(animate);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    themeObs.disconnect();
    window.removeEventListener('pointermove', onWindowMove);
    window.removeEventListener('resize', resize);
    stageEl.removeEventListener('pointerdown', onDown);
    stageEl.removeEventListener('pointermove', onMove);
    stageEl.removeEventListener('pointerup', onUp);
    renderer.dispose();
  };
}
