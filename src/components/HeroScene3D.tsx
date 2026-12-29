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

function createAmbientGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.02,
      size / 2,
      size / 2,
      size * 0.46
    );
    grad.addColorStop(0, 'rgba(168, 85, 247, 0.26)');
    grad.addColorStop(0.4, 'rgba(255, 59, 107, 0.12)');
    grad.addColorStop(0.72, 'rgba(0, 240, 255, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNexusNShape(): THREE.Shape {
  // Sharp angular NEXUS "N" silhouette matching the institutional emblem (parallel -1.0 diagonals)
  const s = new THREE.Shape();
  s.moveTo(-0.72, -0.84);
  s.lineTo(-0.42, -0.62);
  s.lineTo(-0.42, 0.28);
  s.lineTo(0.72, -0.86);
  s.lineTo(0.72, 0.84);
  s.lineTo(0.42, 0.62);
  s.lineTo(0.42, -0.28);
  s.lineTo(-0.72, 0.86);
  s.closePath();
  return s;
}

function LiteNexusMonogram({ reducedMotion }: { reducedMotion: boolean }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none bg-transparent"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      aria-label="Emblema interactivo minimalista de AULEVORA — Academia Digital"
    >
      <svg
        viewBox="0 0 420 420"
        className="w-[74%] max-w-[330px] h-auto overflow-visible"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${pointer.x * 10}px, ${pointer.y * 10}px, 0)`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <radialGradient id="nAmbient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.24" />
            <stop offset="48%" stopColor="#FF3B6B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#090B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="48%" stopColor="#E9D5FF" />
            <stop offset="100%" stopColor="#FF3B6B" />
          </linearGradient>
          <linearGradient id="nFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#26174D" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#171430" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38132B" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="nOrbitGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="46%" stopColor="#22F3FF" />
            <stop offset="100%" stopColor="#FF3B6B" />
          </linearGradient>
          <filter id="nGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="210" cy="210" r="155" fill="url(#nAmbient)" />

        {/* Tilted neon orbital ring echoing the NEXUS logo */}
        <ellipse
          cx="210"
          cy="214"
          rx="150"
          ry="44"
          fill="none"
          stroke="url(#nOrbitGrad)"
          strokeWidth="3.2"
          filter="url(#nGlow)"
          transform="rotate(-24 210 214)"
        />

        {/* Sharp angular NEXUS "N" monogram */}
        <polygon
          points="138,294 168,272 168,182 282,296 282,126 252,148 252,238 138,124"
          fill="url(#nFillGrad)"
          stroke="url(#nStrokeGrad)"
          strokeWidth="3"
          strokeLinejoin="miter"
          filter="url(#nGlow)"
        />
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

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();

    // Compact framing so the 3D NEXUS "N" monogram floats immersively with wide breathing room
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.08, 6.8);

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
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Logo-matched dual-tone studio lighting: electric violet left, crimson-magenta right, cool white key
    const ambient = new THREE.AmbientLight(0x6e68a8, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4f0ff, 1.9);
    keyLight.position.set(1.5, 4.0, 5.2);
    scene.add(keyLight);

    const violetLeft = new THREE.PointLight(0xa855f7, 34, 16, 1.35);
    violetLeft.position.set(-3.2, 1.2, 2.8);
    scene.add(violetLeft);

    const crimsonRight = new THREE.PointLight(0xff3b6b, 34, 16, 1.35);
    crimsonRight.position.set(3.2, -0.6, 2.8);
    scene.add(crimsonRight);

    const cyanTop = new THREE.PointLight(0x22f3ff, 14, 14, 1.4);
    cyanTop.position.set(0, 3.4, -2.0);
    scene.add(cyanTop);

    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    // 1. Soft ambient neon aura sprite melted cleanly into the dark background (zero box edges)
    const glowTex = createAmbientGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ambientSprite = new THREE.Sprite(glowMat);
    ambientSprite.scale.set(4.4, 4.4, 1);
    ambientSprite.position.set(0, 0, -1.1);
    scene.add(ambientSprite);

    // 2. Sculpted 3D Beveled NEXUS "N" Monogram (matches the logo's angular obsidian-metallic N)
    const nShape = createNexusNShape();
    const nGeo = new THREE.ExtrudeGeometry(nShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.048,
      bevelSize: 0.036,
      bevelSegments: 2,
    });
    nGeo.center();

    const nBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x221b46,
      metalness: 0.86,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color(0x25124a),
      emissiveIntensity: 0.55,
    });
    const nBodyMesh = new THREE.Mesh(nGeo, nBodyMat);
    emblemGroup.add(nBodyMesh);

    // 3. Razor-sharp glowing neon contour edges along the beveled N (violet left -> crimson right)
    const nEdgesGeo = new THREE.EdgesGeometry(nGeo, 24);
    const nEdgesMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uViolet: { value: new THREE.Color(0xc084fc) },
        uCyan: { value: new THREE.Color(0x38f6ff) },
        uCrimson: { value: new THREE.Color(0xff477e) },
      },
      vertexShader: `
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uViolet;
        uniform vec3 uCyan;
        uniform vec3 uCrimson;
        varying vec3 vLocalPos;
        void main() {
          float t = clamp((vLocalPos.x + 0.82) / 1.64, 0.0, 1.0);
          float pulse = 0.88 + 0.18 * sin(uTime * 1.8 - vLocalPos.x * 2.5);
          vec3 col = mix(uViolet, uCrimson, smoothstep(0.18, 0.86, t));
          col = mix(col, uCyan, 0.22 * smoothstep(0.3, 0.65, 1.0 - abs(vLocalPos.x)));
          gl_FragColor = vec4(col * 1.35 * pulse, 0.95);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });
    const nEdgesLines = new THREE.LineSegments(nEdgesGeo, nEdgesMat);
    emblemGroup.add(nEdgesLines);

    // 4. Signature tilted Neon Orbital Ring wrapping the "N" (violet -> cyan shimmer -> crimson flare)
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(Math.PI * 0.39, -0.34, 0.32);
    emblemGroup.add(orbitGroup);

    const orbitCoreGeo = new THREE.TorusGeometry(1.44, 0.024, 20, 144);
    const orbitShaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uViolet: { value: new THREE.Color(0xb45eff) },
        uCrimson: { value: new THREE.Color(0xff3b6b) },
        uWhiteHot: { value: new THREE.Color(0xfff1f6) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uViolet;
        uniform vec3 uCrimson;
        uniform vec3 uWhiteHot;
        varying vec2 vUv;
        void main() {
          float sweep = 0.5 + 0.5 * sin(vUv.x * 6.283185 - uTime * 1.1);
          vec3 col = mix(uViolet, uCrimson, smoothstep(0.15, 0.85, sweep));
          float flare = pow(max(0.0, sin(vUv.x * 6.283185 - uTime * 1.1 + 0.6)), 8.0);
          col = mix(col, uWhiteHot, flare * 0.65);
          gl_FragColor = vec4(col * (1.2 + flare * 0.7), 0.96);
        }
      `,
      transparent: true,
    });
    const orbitCoreMesh = new THREE.Mesh(orbitCoreGeo, orbitShaderMat);
    orbitGroup.add(orbitCoreMesh);

    const orbitHaloGeo = new THREE.TorusGeometry(1.44, 0.064, 16, 128);
    const orbitHaloMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uViolet: { value: new THREE.Color(0xa855f7) },
        uCrimson: { value: new THREE.Color(0xff3b6b) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uViolet;
        uniform vec3 uCrimson;
        varying vec2 vUv;
        void main() {
          float sweep = 0.5 + 0.5 * sin(vUv.x * 6.283185 - uTime * 1.1);
          vec3 col = mix(uViolet, uCrimson, smoothstep(0.15, 0.85, sweep));
          gl_FragColor = vec4(col, 0.24);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const orbitHaloMesh = new THREE.Mesh(orbitHaloGeo, orbitHaloMat);
    orbitGroup.add(orbitHaloMesh);

    // Subtle secondary razor-thin hairline arc for spatial depth
    const accentArcGeo = new THREE.TorusGeometry(1.66, 0.007, 10, 128);
    const accentArcMat = new THREE.MeshBasicMaterial({
      color: 0x22f3ff,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const accentArcMesh = new THREE.Mesh(accentArcGeo, accentArcMat);
    accentArcMesh.rotation.set(-Math.PI * 0.34, 0.42, -0.22);
    emblemGroup.add(accentArcMesh);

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

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4.4, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4.4, delta);

      nEdgesMat.uniforms.uTime.value = elapsed;
      orbitShaderMat.uniforms.uTime.value = elapsed;
      orbitHaloMat.uniforms.uTime.value = elapsed;

      // Gentle dignified sway around front-facing N so the emblem stays legible + interactive
      emblemGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.32 + pointerCurrent.x * 0.45;
      emblemGroup.rotation.x = Math.sin(elapsed * 0.38) * 0.08 + pointerCurrent.y * 0.25;
      emblemGroup.position.y = Math.sin(elapsed * 0.85) * 0.08;

      orbitGroup.rotation.z = 0.32 + elapsed * 0.22;
      accentArcMesh.rotation.z = -0.22 - elapsed * 0.14;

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

      nGeo.dispose();
      nBodyMat.dispose();
      nEdgesGeo.dispose();
      nEdgesMat.dispose();
      orbitCoreGeo.dispose();
      orbitShaderMat.dispose();
      orbitHaloGeo.dispose();
      orbitHaloMat.dispose();
      accentArcGeo.dispose();
      accentArcMat.dispose();
      glowTex.dispose();
      glowMat.dispose();
      renderer.dispose();
    };
  }, [useLite]);

  if (useLite) {
    return <LiteNexusMonogram reducedMotion={reducedMotion} />;
  }

  // 100% borderless transparent viewport — fully immersed into the hero background
  return (
    <div
      ref={mountRef}
      className="w-full h-full bg-transparent cursor-grab active:cursor-grabbing"
      aria-label="Emblema 3D interactivo de AULEVORA — Academia Digital con anillo orbital"
    />
  );
}
