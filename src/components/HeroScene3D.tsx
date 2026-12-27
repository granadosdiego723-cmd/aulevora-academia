import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  forceLite?: boolean;
}

// Pre-allocated scratch helpers outside render loop (zero per-frame GC)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _vA = new THREE.Vector3();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function LiteOrbitalVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      aria-label="Escultura neuronal orbital de conocimiento y conexión de NEXUS ACADEMY"
    >
      <svg
        viewBox="0 0 640 640"
        className="w-[94%] max-w-[540px] h-auto"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${pointer.x * 14}px, ${pointer.y * 14}px, 0)`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <radialGradient id="nexusVolumetricCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.28" />
            <stop offset="38%" stopColor="#7653D6" stopOpacity="0.24" />
            <stop offset="74%" stopColor="#C83DFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#090B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nexusOrbitA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#7653D6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C83DFF" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="nexusPrismFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B2348" />
            <stop offset="55%" stopColor="#7653D6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0E1328" />
          </linearGradient>
        </defs>

        <circle cx="320" cy="320" r="280" fill="url(#nexusVolumetricCore)" />

        {/* Orbital rings */}
        <ellipse
          cx="320"
          cy="320"
          rx="238"
          ry="82"
          fill="none"
          stroke="url(#nexusOrbitA)"
          strokeWidth="1.5"
          transform="rotate(-24 320 320)"
        />
        <ellipse
          cx="320"
          cy="320"
          rx="196"
          ry="196"
          fill="none"
          stroke="rgba(244, 245, 250, 0.14)"
          strokeWidth="1"
          strokeDasharray="4 9"
        />
        <ellipse
          cx="320"
          cy="320"
          rx="222"
          ry="72"
          fill="none"
          stroke="#C83DFF"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          transform="rotate(34 320 320)"
        />

        {/* Synaptic connection lines from 5 school nodes to core */}
        <g stroke="#00E5FF" strokeOpacity="0.32" strokeWidth="1">
          <line x1="320" y1="320" x2="118" y2="232" />
          <line x1="320" y1="320" x2="514" y2="394" />
          <line x1="320" y1="320" x2="472" y2="174" />
          <line x1="320" y1="320" x2="188" y2="462" />
          <line x1="320" y1="320" x2="320" y2="124" />
          <line x1="118" y1="232" x2="320" y2="124" stroke="#7653D6" strokeOpacity="0.35" />
          <line x1="320" y1="124" x2="472" y2="174" stroke="#C83DFF" strokeOpacity="0.35" />
          <line x1="472" y1="174" x2="514" y2="394" stroke="#00E5FF" strokeOpacity="0.28" />
        </g>

        {/* Faceted central crystal core */}
        <g transform="translate(320,320)">
          <polygon
            points="0,-102 88,-26 56,86 -56,86 -88,-26"
            fill="url(#nexusPrismFill)"
            stroke="#00E5FF"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <polygon
            points="0,-102 44,8 0,86 -44,8"
            fill="rgba(118, 83, 214, 0.34)"
            stroke="rgba(244, 245, 250, 0.42)"
            strokeWidth="0.95"
          />
          <line x1="-88" y1="-26" x2="88" y2="-26" stroke="rgba(0, 229, 255, 0.42)" strokeWidth="1" />
          <polygon
            points="0,-24 20,0 0,24 -20,0"
            fill="#00E5FF"
            fillOpacity="0.26"
            stroke="#00E5FF"
            strokeWidth="1.2"
          />
        </g>

        {/* Five School Constellation Nodes */}
        <circle cx="118" cy="232" r="6" fill="#00E5FF" />
        <circle cx="514" cy="394" r="5.5" fill="#C83DFF" />
        <circle cx="472" cy="174" r="5" fill="#F4F5FA" />
        <circle cx="188" cy="462" r="5.5" fill="#7653D6" />
        <circle cx="320" cy="124" r="5" fill="#00E5FF" />
      </svg>
    </div>
  );
}

export function HeroScene3D({ forceLite = false }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [useLite, setUseLite] = useState(forceLite);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');

    const evaluateMode = () => {
      const prefersReduced = mqReduced.matches;
      const isMobileViewport = mqMobile.matches;
      setReducedMotion(prefersReduced);

      if (forceLite || prefersReduced || isMobileViewport) {
        setUseLite(true);
        return;
      }

      const glCheck = detectSoftwareWebGL();
      setUseLite(!glCheck.supported);
    };

    evaluateMode();
    mqReduced.addEventListener('change', evaluateMode);
    mqMobile.addEventListener('change', evaluateMode);

    return () => {
      mqReduced.removeEventListener('change', evaluateMode);
      mqMobile.removeEventListener('change', evaluateMode);
    };
  }, [forceLite]);

  useEffect(() => {
    if (useLite) return;
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setUseLite(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090b14, 0.048);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseLite(true);
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Mandatory studio environment reflection map (PMREM RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Sculptural 3-point + volumetric color-temperature lighting rig
    const hemiLight = new THREE.HemisphereLight(0x9ac4ff, 0x090b14, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ec, 2.3);
    keyLight.position.set(5.5, 6.5, 6.2);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight(0x7653d6, 18, 20, 1.5);
    violetRim.position.set(-4.6, 2.6, 2.8);
    scene.add(violetRim);

    const cyanRim = new THREE.PointLight(0x00e5ff, 16, 18, 1.5);
    cyanRim.position.set(4.8, -1.6, 3.2);
    scene.add(cyanRim);

    const magentaFill = new THREE.PointLight(0xc83dff, 11, 16, 1.5);
    magentaFill.position.set(0.4, 4.4, -3.6);
    scene.add(magentaFill);

    // Composite 10-part NEXUS Neural Knowledge Sculpture
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Part 1: Faceted obsidian-optical crystal nucleus
    const coreGeo = new THREE.IcosahedronGeometry(1.26, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x10162e,
      metalness: 0.28,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.48,
      ior: 1.75,
      thickness: 1.5,
      attenuationColor: new THREE.Color(0x7653d6),
      attenuationDistance: 2.1,
      emissive: new THREE.Color(0x1f1450),
      emissiveIntensity: 0.72,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // Part 2: Inner luminous Electric Cyan intelligence prism
    const kernelGeo = new THREE.OctahedronGeometry(0.62, 0);
    const kernelMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 1.5,
      roughness: 0.18,
      metalness: 0.15,
    });
    const kernelMesh = new THREE.Mesh(kernelGeo, kernelMat);
    sculptureGroup.add(kernelMesh);

    // Part 3: Precision geodesic architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.54, 1);
    const cageWire = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x7653d6,
      transparent: true,
      opacity: 0.52,
    });
    const cageLines = new THREE.LineSegments(cageWire, cageMat);
    sculptureGroup.add(cageLines);

    // Part 4: Subtle volumetric aura shell
    const haloGeo = new THREE.SphereGeometry(1.86, 32, 24);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x7653d6,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
      side: THREE.BackSide,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    sculptureGroup.add(haloMesh);

    // Part 5: Brushed titanium primary equatorial ring
    const ring1Geo = new THREE.TorusGeometry(2.14, 0.048, 24, 112);
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4dcf4,
      metalness: 0.94,
      roughness: 0.2,
      clearcoat: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geo, titaniumMat);
    ring1.rotation.set(Math.PI * 0.36, 0.26, 0);
    sculptureGroup.add(ring1);

    // Part 6: Electric Cyan precision luminous inlay on Ring 1
    const ring1InlayGeo = new THREE.TorusGeometry(2.14, 0.016, 12, 112);
    const cyanEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 1.9,
      roughness: 0.22,
      metalness: 0.2,
    });
    const ring1Inlay = new THREE.Mesh(ring1InlayGeo, cyanEmissiveMat);
    ring1Inlay.rotation.copy(ring1.rotation);
    ring1Inlay.scale.setScalar(1.028);
    sculptureGroup.add(ring1Inlay);

    // Part 7: Counter-rotating matte obsidian outer knowledge ring + Neon Magenta trace
    const ring2Geo = new THREE.TorusGeometry(2.64, 0.032, 20, 112);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x161c34,
      metalness: 0.68,
      roughness: 0.52,
    });
    const ring2 = new THREE.Mesh(ring2Geo, obsidianMat);
    ring2.rotation.set(-Math.PI * 0.28, -0.44, 0.38);
    sculptureGroup.add(ring2);

    const ring2AccentGeo = new THREE.TorusGeometry(2.64, 0.013, 12, 112);
    const magentaEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0xc83dff,
      emissive: 0xc83dff,
      emissiveIntensity: 1.65,
      roughness: 0.28,
      metalness: 0.2,
    });
    const ring2Accent = new THREE.Mesh(ring2AccentGeo, magentaEmissiveMat);
    ring2Accent.rotation.copy(ring2.rotation);
    ring2Accent.scale.setScalar(0.976);
    sculptureGroup.add(ring2Accent);

    // Part 8: 5 Orbital School Constellation Nodes (representing the 5 NEXUS Schools)
    const schoolNodeSpecs = [
      { radius: 2.14, speed: 0.32, tiltX: 0.42, phase: 0.0, color: 0x00e5ff },
      { radius: 2.42, speed: -0.24, tiltX: -0.58, phase: 1.25, color: 0xc83dff },
      { radius: 2.64, speed: 0.22, tiltX: 0.65, phase: 2.5, color: 0x7653d6 },
      { radius: 2.28, speed: -0.29, tiltX: -0.32, phase: 3.76, color: 0xf4f5fa },
      { radius: 2.55, speed: 0.26, tiltX: 0.18, phase: 5.02, color: 0x00e5ff },
    ];
    const nodeGeo = new THREE.OctahedronGeometry(0.115, 0);
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeMats: THREE.MeshPhysicalMaterial[] = [];

    for (const spec of schoolNodeSpecs) {
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xf4f5fa,
        emissive: spec.color,
        emissiveIntensity: 0.85,
        metalness: 0.82,
        roughness: 0.18,
      });
      nodeMats.push(mat);
      const mesh = new THREE.Mesh(nodeGeo, mat);
      sculptureGroup.add(mesh);
      nodeMeshes.push(mesh);
    }

    // Part 9: Dynamic synaptic neural filaments connecting all 5 school nodes + central nucleus
    // 5 node->core links + 5 inter-node ring links = 10 segments (20 vertices * 3 floats)
    const synapsePositions = new Float32Array(10 * 2 * 3);
    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute('position', new THREE.BufferAttribute(synapsePositions, 3));
    const synapseMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.34,
    });
    const synapseLines = new THREE.LineSegments(synapseGeo, synapseMat);
    sculptureGroup.add(synapseLines);

    // Part 10: Atmospheric instanced particle field (190 geometric light nodes)
    const particleCount = 190;
    const particleGeo = new THREE.OctahedronGeometry(0.024, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.82,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;

    const palette = [0x00e5ff, 0x7653d6, 0xc83dff, 0xf4f5fa];
    const particleMeta: Array<{
      radius: number;
      theta: number;
      phi: number;
      speed: number;
      scale: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 2.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 0.06 + Math.random() * 0.15;
      const scale = 0.6 + Math.random() * 0.9;
      particleMeta.push({ radius, theta, phi, speed, scale });

      _dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.72,
        radius * Math.sin(phi) * Math.sin(theta)
      );
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);
      _color.setHex(palette[i % palette.length]);
      particles.setColorAt(i, _color);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext | null;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4.2, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4.2, delta);

      sculptureGroup.rotation.y = elapsed * 0.14 + pointerCurrent.x * 0.45;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.08 + pointerCurrent.y * 0.28;
      sculptureGroup.position.y = Math.sin(elapsed * 0.65) * 0.11;

      coreMesh.rotation.y = -elapsed * 0.22;
      coreMesh.rotation.z = elapsed * 0.1;
      kernelMesh.rotation.x = elapsed * 0.52;
      kernelMesh.rotation.y = elapsed * 0.38;
      const kernelBreath = 1 + Math.sin(elapsed * 1.4) * 0.05;
      kernelMesh.scale.setScalar(kernelBreath);
      cageLines.rotation.y = elapsed * 0.11;

      ring1.rotation.z = elapsed * 0.26;
      ring1Inlay.rotation.z = elapsed * 0.26;
      ring2.rotation.z = -elapsed * 0.19;
      ring2Accent.rotation.z = -elapsed * 0.19;

      // Update 5 school constellation nodes + synaptic connection filaments in-place
      for (let i = 0; i < schoolNodeSpecs.length; i++) {
        const spec = schoolNodeSpecs[i];
        const angle = spec.phase + elapsed * spec.speed;
        const x = Math.cos(angle) * spec.radius;
        const y = Math.sin(angle) * spec.radius * Math.sin(spec.tiltX);
        const z = Math.sin(angle) * spec.radius * Math.cos(spec.tiltX);
        nodeMeshes[i].position.set(x, y, z);
        nodeMeshes[i].rotation.set(elapsed * 0.7 + i, elapsed * 0.5, 0);
      }

      const posArr = synapseGeo.attributes.position.array as Float32Array;
      let ptr = 0;
      for (let i = 0; i < nodeMeshes.length; i++) {
        const n = nodeMeshes[i].position;
        // Core -> Node
        posArr[ptr++] = 0;
        posArr[ptr++] = 0;
        posArr[ptr++] = 0;
        posArr[ptr++] = n.x;
        posArr[ptr++] = n.y;
        posArr[ptr++] = n.z;
        // Node -> Next Node
        const next = nodeMeshes[(i + 1) % nodeMeshes.length].position;
        posArr[ptr++] = n.x;
        posArr[ptr++] = n.y;
        posArr[ptr++] = n.z;
        posArr[ptr++] = next.x;
        posArr[ptr++] = next.y;
        posArr[ptr++] = next.z;
      }
      synapseGeo.attributes.position.needsUpdate = true;

      // Update atmospheric particles
      for (let i = 0; i < particleCount; i++) {
        const p = particleMeta[i];
        const t = p.theta + elapsed * p.speed;
        _vA.set(
          p.radius * Math.sin(p.phi) * Math.cos(t) + pointerCurrent.x * 0.28,
          p.radius * Math.cos(p.phi) * 0.72 - pointerCurrent.y * 0.24,
          p.radius * Math.sin(p.phi) * Math.sin(t)
        );
        _dummy.position.copy(_vA);
        _dummy.rotation.set(t * 0.45, t * 0.3, 0);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        particles.setMatrixAt(i, _dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      kernelGeo.dispose();
      kernelMat.dispose();
      cageGeo.dispose();
      cageWire.dispose();
      cageMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      ring1Geo.dispose();
      ring1InlayGeo.dispose();
      ring2Geo.dispose();
      ring2AccentGeo.dispose();
      titaniumMat.dispose();
      obsidianMat.dispose();
      cyanEmissiveMat.dispose();
      magentaEmissiveMat.dispose();
      nodeGeo.dispose();
      nodeMats.forEach((m) => m.dispose());
      synapseGeo.dispose();
      synapseMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [useLite]);

  if (useLite) {
    return <LiteOrbitalVisual reducedMotion={reducedMotion} />;
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Escultura 3D interactiva de conocimiento y conexión de NEXUS ACADEMY"
    />
  );
}
