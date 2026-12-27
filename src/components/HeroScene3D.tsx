import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  forceLite?: boolean;
}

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

function createGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.42, midHex);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function LiteOrbitalVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none rounded-3xl border border-[#A855F7]/30 bg-[#0B0F20]/95 shadow-[0_0_60px_-16px_rgba(168,85,247,0.42),0_0_36px_-14px_rgba(0,240,255,0.28)]"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      aria-label="Esfera orbital neón minimalista de NEXUS ACADEMY"
    >
      {/* Subtle architectural stage separation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(168,85,247,0.18) 0%, rgba(0,240,255,0.08) 38%, rgba(9,11,20,0.88) 78%)',
        }}
      />

      <svg
        viewBox="0 0 600 600"
        className="relative z-10 w-[88%] max-w-[480px] h-auto"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${pointer.x * 12}px, ${pointer.y * 12}px, 0)`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <radialGradient id="minOrbFill" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#262E5A" />
            <stop offset="58%" stopColor="#121633" />
            <stop offset="100%" stopColor="#090B1A" />
          </radialGradient>
          <linearGradient id="minRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22F3FF" />
            <stop offset="52%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#FF3B7F" />
          </linearGradient>
          <linearGradient id="minRingCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22F3FF" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#22F3FF" />
          </linearGradient>
          <linearGradient id="minRingPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3B7F" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <filter id="minNeonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Back orbital ring */}
        <ellipse
          cx="300"
          cy="300"
          rx="222"
          ry="66"
          fill="none"
          stroke="url(#minRingPink)"
          strokeWidth="2"
          strokeOpacity="0.85"
          filter="url(#minNeonGlow)"
          transform="rotate(28 300 300)"
        />

        {/* Minimalist smooth sphere with crisp neon rim */}
        <circle
          cx="300"
          cy="300"
          r="116"
          fill="url(#minOrbFill)"
          stroke="url(#minRimGrad)"
          strokeWidth="3.2"
          filter="url(#minNeonGlow)"
        />

        {/* Front primary neon ring */}
        <ellipse
          cx="300"
          cy="300"
          rx="236"
          ry="74"
          fill="none"
          stroke="url(#minRingCyan)"
          strokeWidth="2.8"
          filter="url(#minNeonGlow)"
          transform="rotate(-22 300 300)"
        />

        {/* 2 clean minimalist orbital light nodes */}
        <circle cx="88" cy="368" r="6" fill="#22F3FF" filter="url(#minNeonGlow)" />
        <circle cx="496" cy="218" r="5.5" fill="#FF3B7F" filter="url(#minNeonGlow)" />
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

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseLite(true);
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Clean minimalist studio lighting for smooth sculptural contrast
    const ambient = new THREE.AmbientLight(0x6b7bb8, 0.55);
    scene.add(ambient);

    const keyCyan = new THREE.PointLight(0x22f3ff, 26, 18, 1.4);
    keyCyan.position.set(-3.6, 2.8, 4.2);
    scene.add(keyCyan);

    const rimCrimson = new THREE.PointLight(0xff3b7f, 24, 18, 1.4);
    rimCrimson.position.set(3.8, -1.8, 3.6);
    scene.add(rimCrimson);

    const topViolet = new THREE.PointLight(0xa855f7, 20, 16, 1.4);
    topViolet.position.set(0, 4.2, -2.5);
    scene.add(topViolet);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Soft neon volumetric backdrop sprite behind the orb so it pops cleanly off the stage
    const backGlowTex = createGlowTexture(
      'rgba(168, 85, 247, 0.42)',
      'rgba(0, 240, 255, 0.16)'
    );
    const backGlowMat = new THREE.SpriteMaterial({
      map: backGlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const backGlow = new THREE.Sprite(backGlowMat);
    backGlow.scale.set(5.4, 5.4, 1);
    backGlow.position.set(0, 0, -1.2);
    scene.add(backGlow);

    // 2. Smooth minimalist obsidian core sphere (no busy facets)
    const sphereGeo = new THREE.SphereGeometry(1.16, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x151a38,
      metalness: 0.42,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color(0x1b1240),
      emissiveIntensity: 0.65,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    orbGroup.add(sphereMesh);

    // 3. Crisp Fresnel Neon Rim Shell (keeps the sphere's outline luminous & unmistakable)
    const rimGeo = new THREE.SphereGeometry(1.185, 64, 64);
    const rimMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorCyan: { value: new THREE.Color(0x22f3ff) },
        uColorViolet: { value: new THREE.Color(0xa855f7) },
        uColorCrimson: { value: new THREE.Color(0xff3b7f) },
      },
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vPos;
        void main() {
          vPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorCyan;
        uniform vec3 uColorViolet;
        uniform vec3 uColorCrimson;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vPos;
        void main() {
          float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.35);
          float sweep = 0.5 + 0.5 * sin(vPos.x * 1.6 - vPos.y * 1.1 + uTime * 0.7);
          vec3 grad = mix(uColorCyan, uColorViolet, smoothstep(0.0, 0.55, sweep));
          grad = mix(grad, uColorCrimson, smoothstep(0.5, 1.0, sweep));
          float alpha = clamp(fresnel * 1.35, 0.0, 0.95);
          gl_FragColor = vec4(grad * (1.15 + fresnel * 0.7), alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    orbGroup.add(rimMesh);

    // Subtle thin meridian accent on the sphere surface for quiet rotation readability
    const equatorGeo = new THREE.TorusGeometry(1.19, 0.008, 12, 96);
    const equatorMat = new THREE.MeshBasicMaterial({
      color: 0x22f3ff,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const equatorRing = new THREE.Mesh(equatorGeo, equatorMat);
    equatorRing.rotation.x = Math.PI * 0.5;
    orbGroup.add(equatorRing);

    // 4. Primary sleek Neon Cyan orbital ring + soft additive halo tube
    const ring1CoreGeo = new THREE.TorusGeometry(2.02, 0.024, 20, 128);
    const ring1CoreMat = new THREE.MeshBasicMaterial({
      color: 0x5df8ff,
    });
    const ring1Core = new THREE.Mesh(ring1CoreGeo, ring1CoreMat);

    const ring1GlowGeo = new THREE.TorusGeometry(2.02, 0.068, 20, 128);
    const ring1GlowMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring1Glow = new THREE.Mesh(ring1GlowGeo, ring1GlowMat);

    const ring1Group = new THREE.Group();
    ring1Group.add(ring1Core, ring1Glow);
    ring1Group.rotation.set(Math.PI * 0.38, 0.24, -0.18);
    orbGroup.add(ring1Group);

    // 5. Secondary ultra-thin Neon Violet-Crimson counter-orbital ring + soft halo
    const ring2CoreGeo = new THREE.TorusGeometry(2.34, 0.017, 16, 128);
    const ring2CoreMat = new THREE.MeshBasicMaterial({
      color: 0xff5a9c,
    });
    const ring2Core = new THREE.Mesh(ring2CoreGeo, ring2CoreMat);

    const ring2GlowGeo = new THREE.TorusGeometry(2.34, 0.052, 16, 128);
    const ring2GlowMat = new THREE.MeshBasicMaterial({
      color: 0xc83dff,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring2Glow = new THREE.Mesh(ring2GlowGeo, ring2GlowMat);

    const ring2Group = new THREE.Group();
    ring2Group.add(ring2Core, ring2Glow);
    ring2Group.rotation.set(-Math.PI * 0.32, -0.38, 0.34);
    orbGroup.add(ring2Group);

    // 6. Two minimalist glowing neon satellite pearls riding the rings
    const satGeo = new THREE.SphereGeometry(0.075, 24, 24);
    const satCyanMat = new THREE.MeshBasicMaterial({ color: 0x8efaff });
    const satPinkMat = new THREE.MeshBasicMaterial({ color: 0xff7eb3 });

    const sat1 = new THREE.Mesh(satGeo, satCyanMat);
    const sat1GlowTex = createGlowTexture('rgba(34, 243, 255, 0.95)', 'rgba(0, 229, 255, 0.3)');
    const sat1GlowMat = new THREE.SpriteMaterial({
      map: sat1GlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sat1Glow = new THREE.Sprite(sat1GlowMat);
    sat1Glow.scale.set(0.55, 0.55, 1);
    sat1.add(sat1Glow);
    ring1Group.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, satPinkMat);
    const sat2GlowTex = createGlowTexture('rgba(255, 59, 127, 0.95)', 'rgba(168, 85, 247, 0.3)');
    const sat2GlowMat = new THREE.SpriteMaterial({
      map: sat2GlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sat2Glow = new THREE.Sprite(sat2GlowMat);
    sat2Glow.scale.set(0.5, 0.5, 1);
    sat2.add(sat2Glow);
    ring2Group.add(sat2);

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
        frameId = window.setTimeout(cb, 70);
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
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4.5, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4.5, delta);

      rimMat.uniforms.uTime.value = elapsed;

      orbGroup.rotation.y = elapsed * 0.16 + pointerCurrent.x * 0.42;
      orbGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.06 + pointerCurrent.y * 0.24;
      orbGroup.position.y = Math.sin(elapsed * 0.75) * 0.09;

      equatorRing.rotation.z = elapsed * 0.25;

      // Smooth orbital motion for the two minimalist satellites along each ring
      const a1 = elapsed * 0.55;
      sat1.position.set(Math.cos(a1) * 2.02, Math.sin(a1) * 2.02, 0);

      const a2 = -elapsed * 0.42 + 1.8;
      sat2.position.set(Math.cos(a2) * 2.34, Math.sin(a2) * 2.34, 0);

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

      sphereGeo.dispose();
      sphereMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      equatorGeo.dispose();
      equatorMat.dispose();
      ring1CoreGeo.dispose();
      ring1CoreMat.dispose();
      ring1GlowGeo.dispose();
      ring1GlowMat.dispose();
      ring2CoreGeo.dispose();
      ring2CoreMat.dispose();
      ring2GlowGeo.dispose();
      ring2GlowMat.dispose();
      satGeo.dispose();
      satCyanMat.dispose();
      satPinkMat.dispose();
      sat1GlowTex.dispose();
      sat1GlowMat.dispose();
      sat2GlowTex.dispose();
      sat2GlowMat.dispose();
      backGlowTex.dispose();
      backGlowMat.dispose();
      renderer.dispose();
    };
  }, [useLite]);

  if (useLite) {
    return <LiteOrbitalVisual reducedMotion={reducedMotion} />;
  }

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#A855F7]/30 bg-[#0B0F20]/92 shadow-[0_0_65px_-18px_rgba(168,85,247,0.45),0_0_36px_-14px_rgba(0,240,255,0.28)]">
      {/* Subtle dark-stage depth & neon rim highlight so the orb stays visually distinct from the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(168,85,247,0.16) 0%, rgba(0,240,255,0.07) 42%, rgba(8,10,20,0.88) 82%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(34,243,255,0.75) 35%, rgba(168,85,247,0.85) 65%, rgba(255,59,127,0.75) 85%, transparent 100%)',
        }}
      />
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Esfera orbital neón minimalista de NEXUS ACADEMY"
      />
    </div>
  );
}
