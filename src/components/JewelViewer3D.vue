<script setup lang="ts">
/**
 * JewelViewer3D
 * Renders a real 3D jewelry object using Three.js procedural geometry.
 * Each product type gets its own geometry + PBR material matched to its metal/gem colors.
 */
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue';
import * as THREE from 'three';

/* ─── Props ────────────────────────────────────────────────── */
interface Props {
  /** Jewelry type determines the 3D shape */
  jewelType: 'ring' | 'necklace' | 'pendant' | 'choker' | 'gem';
  /** Primary metal color (hex string e.g. '#f2ca50') */
  metalColor: string;
  /** Gemstone color (hex string) */
  gemColor: string;
  autoRotate?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  jewelType: 'ring',
  metalColor: '#f2ca50',
  gemColor: '#ffffff',
  autoRotate: true,
});

const emit = defineEmits<{ (e: 'dragging', v: boolean): void }>();
const canvasRef = ref<HTMLDivElement | null>(null);

let renderer: THREE.WebGLRenderer | null = null;
let animId: number | null = null;

/* ─── Studio environment ────────────────────────────────────── */
function buildEnvMap(): THREE.CubeTexture {
  const size = 256;
  const configs = [
    ['#606068','#303038'], // +X
    ['#505058','#282830'], // -X
    ['#ffffff','#c8c8d0'], // +Y top (bright)
    ['#080810','#020208'], // -Y bottom (dark)
    ['#686870','#383840'], // +Z
    ['#585860','#303038'], // -Z
  ];
  const faces = configs.map(([top, bot]) => {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, size);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
    // bright hotspot simulating a key light
    const r = ctx.createRadialGradient(size * 0.5, size * 0.2, 0, size * 0.5, size * 0.2, size * 0.55);
    r.addColorStop(0, 'rgba(255,248,215,0.6)');
    r.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = r; ctx.fillRect(0, 0, size, size);
    return c;
  });
  const cube = new THREE.CubeTexture(faces as any);
  cube.needsUpdate = true;
  return cube;
}

/* ─── Metal material ────────────────────────────────────────── */
function metalMat(color: string, envMap: THREE.CubeTexture, roughness = 0.12, metalness = 0.97): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    envMap,
    envMapIntensity: 2.8,
  });
}

/* ─── Gem material ──────────────────────────────────────────── */
function gemMat(color: string, envMap: THREE.CubeTexture): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.03,
    metalness: 0.0,
    envMap,
    envMapIntensity: 4.0,
    transparent: true,
    opacity: 0.92,
  });
}

/* ─── Build scene objects per jewelry type ──────────────────── */
function buildJewel(
  type: Props['jewelType'],
  mc: string,
  gc: string,
  envMap: THREE.CubeTexture
): THREE.Group {
  const group = new THREE.Group();

  const mm = metalMat(mc, envMap);
  const gm = gemMat(gc, envMap);

  switch (type) {

    /* ══ RING ══════════════════════════════════════════════════ */
    case 'ring': {
      // Band
      const band = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.22, 64, 180), mm);
      group.add(band);

      // Setting prongs (4)
      const prong = new THREE.CylinderGeometry(0.03, 0.02, 0.35, 8);
      const prongMat = metalMat(mc, envMap, 0.1, 0.99);
      for (let i = 0; i < 4; i++) {
        const m = new THREE.Mesh(prong, prongMat);
        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
        m.position.set(Math.cos(angle) * 0.22, 0.18, Math.sin(angle) * 0.22);
        m.rotation.z = Math.cos(angle) * 0.5;
        m.rotation.x = Math.sin(angle) * 0.5;
        group.add(m);
      }

      // Solitaire gem (round brilliant — stacked octahedra)
      const gemTop = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 16), gm);
      gemTop.position.y = 0.4;
      gemTop.rotation.y = Math.PI / 8;
      group.add(gemTop);

      const gemBot = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.18, 16), gm);
      gemBot.position.y = 0.24;
      gemBot.rotation.y = Math.PI / 8;
      gemBot.rotation.z = Math.PI;
      group.add(gemBot);

      // Setting base plate
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 32), mm);
      base.position.y = 0.15;
      group.add(base);

      group.rotation.x = 0.3;
      break;
    }

    /* ══ PENDANT ═══════════════════════════════════════════════ */
    case 'pendant': {
      // Chain link (top)
      const chainLink = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 16, 64), mm);
      chainLink.position.y = 1.55;
      group.add(chainLink);

      // Bail (connector)
      const bail = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 16, 32), mm);
      bail.position.y = 1.3;
      bail.rotation.x = Math.PI / 2;
      group.add(bail);

      // Short chain segment
      const chainSeg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.25, 12), metalMat(mc, envMap, 0.15, 0.96));
      chainSeg.position.y = 1.12;
      group.add(chainSeg);

      // Teardrop pendant body (metal surround)
      const bodyShape = new THREE.LatheGeometry([
        new THREE.Vector2(0, -0.6),
        new THREE.Vector2(0.18, -0.4),
        new THREE.Vector2(0.32, -0.1),
        new THREE.Vector2(0.33, 0.15),
        new THREE.Vector2(0.28, 0.4),
        new THREE.Vector2(0.15, 0.65),
        new THREE.Vector2(0, 0.85),
      ], 48);
      const body = new THREE.Mesh(bodyShape, mm);
      body.position.y = 0.1;
      group.add(body);

      // Center gem (teardrop-ish = cone + sphere)
      const gemS = new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55), gm);
      gemS.position.y = 0.42;
      group.add(gemS);

      const gemC = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 32), gm);
      gemC.rotation.z = Math.PI;
      gemC.position.y = -0.05;
      group.add(gemC);

      group.position.y = -0.4;
      break;
    }

    /* ══ NECKLACE ═══════════════════════════════════════════════ */
    case 'necklace': {
      // Curved chain arc (series of small tori along a curve)
      const chainMat = metalMat(mc, envMap, 0.18, 0.95);
      const totalLinks = 28;
      for (let i = 0; i < totalLinks; i++) {
        const t = (i / (totalLinks - 1)) * Math.PI;
        const radius = 1.5;
        const x = Math.cos(t - Math.PI * 0.5) * radius * 1.2;
        const y = Math.sin(t - Math.PI * 0.5) * radius * 0.5 + 0.5;
        const link = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 12, 24), chainMat);
        link.position.set(x, y, 0);
        link.rotation.z = t + Math.PI / 2;
        group.add(link);
      }

      // Centerpiece: large decorative pendant
      const centerMetal = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 24, 64), mm);
      centerMetal.position.y = -0.6;
      group.add(centerMetal);

      // Inner gem cluster
      const centerGem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), gm);
      centerGem.position.y = -0.6;
      group.add(centerGem);

      // Small satellite gems
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const sg = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), gm);
        sg.position.set(Math.cos(angle) * 0.45, -0.6 + Math.sin(angle) * 0.45, 0);
        group.add(sg);
      }

      group.rotation.x = 0.15;
      break;
    }

    /* ══ CHOKER ═════════════════════════════════════════════════ */
    case 'choker': {
      // Wide choker band (flattened torus)
      const chokerMat = metalMat(mc, envMap, 0.2, 0.94);
      const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.15, 8, 120), chokerMat);
      bandMesh.scale.y = 0.3; // flatten into wide band
      group.add(bandMesh);

      // Decorative gem row along front
      const gemRowCount = 11;
      for (let i = 0; i < gemRowCount; i++) {
        const t = ((i / (gemRowCount - 1)) - 0.5) * Math.PI * 0.9;
        const x = Math.sin(t) * 1.3;
        const z = Math.cos(t) * 1.3;
        const s = i === Math.floor(gemRowCount / 2) ? 1.5 : (1 - Math.abs(i - gemRowCount / 2) / gemRowCount) * 0.8 + 0.5;
        const g = new THREE.Mesh(new THREE.OctahedronGeometry(0.1 * s, 0), gm);
        g.position.set(x, 0, z);
        group.add(g);
      }

      // Clasp (back)
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.08), mm);
      clasp.position.set(0, 0, -1.3);
      group.add(clasp);

      group.rotation.x = 0.4;
      break;
    }

    /* ══ GEM (solitaire / loose stone) ════════════════════════ */
    case 'gem':
    default: {
      // Crown (top of gem) — faceted cone
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.5, 16, 1), gm);
      crown.position.y = 0.55;
      crown.rotation.y = Math.PI / 8;
      group.add(crown);

      // Table (flat top facet)
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 0.06, 16), gm);
      table.position.y = 0.82;
      group.add(table);

      // Girdle (equator band)
      const girdle = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.06, 32), metalMat(mc, envMap, 0.08, 0.99));
      girdle.position.y = 0.52;
      group.add(girdle);

      // Pavilion (bottom — inverted cone, deep cut)
      const pav = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.1, 16, 1), gm);
      pav.rotation.z = Math.PI;
      pav.position.y = -0.03;
      pav.rotation.y = Math.PI / 16;
      group.add(pav);

      // Culet (tiny bottom point)
      const culet = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), metalMat(mc, envMap));
      culet.position.y = -1.12;
      group.add(culet);

      // Prong setting
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.5, 8), metalMat(mc, envMap, 0.1));
        p.position.set(Math.cos(angle) * 0.85, 0.55, Math.sin(angle) * 0.85);
        p.rotation.z = Math.cos(angle) * 0.35;
        p.rotation.x = Math.sin(angle) * 0.35;
        group.add(p);
      }

      group.rotation.x = 0.2;
      break;
    }
  }

  return group;
}

/* ─── Main init ─────────────────────────────────────────────── */
async function init() {
  const container = canvasRef.value;
  if (!container) return;

  const w = container.clientWidth  || 600;
  const h = container.clientHeight || 600;

  /* Scene */
  const scene = new THREE.Scene();
  scene.background = null;

  /* Camera */
  const camera = new THREE.PerspectiveCamera(36, w / h, 0.01, 100);
  camera.position.set(0, 0.3, 5.5);
  camera.lookAt(0, 0, 0);

  /* Renderer */
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  /* Environment */
  const envMap = buildEnvMap();
  scene.environment = envMap;

  /* Lights */
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const key = new THREE.DirectionalLight(0xfff8e7, 5);
  key.position.set(3, 6, 5);
  key.castShadow = true;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xc8d8ff, 2);
  fill.position.set(-4, 2, -3);
  scene.add(fill);

  const top = new THREE.DirectionalLight(0xffffff, 2.5);
  top.position.set(0, 8, 0);
  scene.add(top);

  const rim = new THREE.PointLight(new THREE.Color(props.gemColor).multiplyScalar(1.5), 3, 15);
  rim.position.set(0, -3, -4);
  scene.add(rim);

  /* Jewel group */
  const jewel = buildJewel(props.jewelType, props.metalColor, props.gemColor, envMap);
  scene.add(jewel);

  /* Ground reflection */
  const discGeo = new THREE.CircleGeometry(2.2, 64);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a10,
    roughness: 0.04,
    metalness: 0.85,
    envMap, envMapIntensity: 1.5,
    transparent: true, opacity: 0.45,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = -1.8;
  scene.add(disc);

  /* ── Drag control ─────────────────────────────────────────── */
  let dragging = false, px = 0, py = 0, vx = 0, vy = 0, autoY = 0;

  const onDown = (e: PointerEvent) => { dragging = true; px = e.clientX; py = e.clientY; vx = vy = 0; emit('dragging', true); };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    vy = (e.clientX - px) * 0.016; vx = (e.clientY - py) * 0.009;
    jewel.rotation.y += vy; jewel.rotation.x = Math.max(-0.7, Math.min(0.7, jewel.rotation.x + vx));
    px = e.clientX; py = e.clientY;
  };
  const onUp = () => { dragging = false; emit('dragging', false); };

  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('pointerup', onUp);
  renderer.domElement.addEventListener('pointerleave', onUp);

  /* Resize */
  const ro = new ResizeObserver(() => {
    const nw = container.clientWidth, nh = container.clientHeight;
    camera.aspect = nw / nh; camera.updateProjectionMatrix();
    renderer!.setSize(nw, nh);
  });
  ro.observe(container);

  /* Animate */
  let t = 0;
  function animate() {
    animId = requestAnimationFrame(animate);
    t += 0.008;

    if (!dragging) {
      if (props.autoRotate) { autoY += 0.007; jewel.rotation.y = autoY; }
      vx *= 0.9; vy *= 0.9;
      jewel.rotation.y += vy;
      jewel.rotation.x = Math.max(-0.7, Math.min(0.7, jewel.rotation.x + vx));
    }

    // Gentle levitation
    jewel.position.y = Math.sin(t * 0.9) * 0.07;

    // Gem rim pulse
    rim.intensity = 3 + Math.sin(t * 1.5) * 1.2;

    renderer!.render(scene, camera);
  }
  animate();

  /* Cleanup */
  (container as any)._cleanup3D = () => {
    if (animId !== null) cancelAnimationFrame(animId);
    ro.disconnect();
    renderer?.domElement.removeEventListener('pointerdown', onDown);
    renderer?.domElement.removeEventListener('pointermove', onMove);
    renderer?.domElement.removeEventListener('pointerup', onUp);
    renderer?.domElement.removeEventListener('pointerleave', onUp);
    renderer?.dispose();
    envMap.dispose();
    discGeo.dispose(); discMat.dispose();
    while (container.firstChild) container.removeChild(container.firstChild);
  };
}

/* ── Vue lifecycle ────────────────────────────────────────── */
onMounted(async () => { await nextTick(); init(); });
onBeforeUnmount(() => { (canvasRef.value as any)?._cleanup3D?.(); });
watch([() => props.jewelType, () => props.metalColor, () => props.gemColor], async () => {
  (canvasRef.value as any)?._cleanup3D?.();
  await nextTick();
  init();
});
</script>

<template>
  <div ref="canvasRef" class="w-full h-full cursor-grab active:cursor-grabbing" />
</template>
