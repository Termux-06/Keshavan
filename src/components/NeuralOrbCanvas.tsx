import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface NeuralOrbCanvasProps {
  isDark: boolean;
  reducedMotion: boolean;
  className?: string;
}

const _vec3 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function NeuralOrbCanvas({ isDark, reducedMotion, className = '' }: NeuralOrbCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(isDark);
  const motionRef = useRef(reducedMotion);
  const [contextLost, setContextLost] = useState(false);

  themeRef.current = isDark;
  motionRef.current = reducedMotion;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 260);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 6.2);

    // Studio environment map for physical glass & brushed metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0xeef2ff, 0xd9d6fe, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
    keyLight.position.set(4, 4.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9b72f2, 1.6);
    rimLight.position.set(-4.5, -2, -3.5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x5577ff, 2.4, 10, 1.4);
    accentLight.position.set(2.2, 1.4, 2.4);
    scene.add(accentLight);

    // Composite procedural subject: Futuristic AI Neural Glass Orb
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Inner faceted neural core
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x5577ff,
      metalness: 0.25,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: 0x5577ff,
      emissiveIntensity: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(coreMesh);

    // 2. Inner geodesic wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x5577ff,
      transparent: true,
      opacity: 0.34,
    });
    const wireLines = new THREE.LineSegments(wireEdges, wireMat);
    orbGroup.add(wireLines);

    // 3. Instanced neural nodes around Fibonacci sphere
    const nodeCount = 38;
    const nodePositions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radialShell = i % 3 === 0 ? 1.42 : i % 2 === 0 ? 1.18 : 0.94;
      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * radialShell,
          y * radialShell,
          Math.sin(theta) * radiusAtY * radialShell,
        ),
      );
    }

    const nodeGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.2,
      emissive: 0x5577ff,
      emissiveIntensity: 0.7,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const colorBlue = new THREE.Color(0x5577ff);
    const colorViolet = new THREE.Color(0x9b72f2);
    for (let i = 0; i < nodeCount; i += 1) {
      const s = 0.8 + ((i * 7) % 5) * 0.1;
      _scale.set(s, s, s);
      _mat4.compose(nodePositions[i], _quat, _scale);
      nodeInstances.setMatrixAt(i, _mat4);
      nodeInstances.setColorAt(i, i % 2 === 0 ? colorBlue : colorViolet);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor) nodeInstances.instanceColor.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    orbGroup.add(nodeInstances);

    // 4. Fine neural connection filaments between nearby nodes
    const lineCoords: number[] = [];
    for (let i = 0; i < nodeCount; i += 1) {
      for (let j = i + 1; j < nodeCount; j += 1) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 0.96) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z,
          );
        }
      }
    }
    const connGeo = new THREE.BufferGeometry();
    connGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const connMat = new THREE.LineBasicMaterial({
      color: 0x9b72f2,
      transparent: true,
      opacity: 0.36,
    });
    const connections = new THREE.LineSegments(connGeo, connMat);
    orbGroup.add(connections);

    // 5. Three precision tilted orbital rings (varied roughness/metalness)
    const ringGroup = new THREE.Group();
    const ringSpecs = [
      { radius: 1.92, tube: 0.018, rx: Math.PI / 2.6, ry: 0.25, color: 0x5577ff, metal: 0.82, rough: 0.22 },
      { radius: 2.18, tube: 0.012, rx: Math.PI / 1.9, ry: -0.65, color: 0x9b72f2, metal: 0.65, rough: 0.32 },
      { radius: 1.72, tube: 0.01, rx: 0.55, ry: 1.1, color: 0xb6c4ff, metal: 0.88, rough: 0.16 },
    ];
    const ringDisposables: Array<THREE.BufferGeometry | THREE.Material> = [];
    const ringMeshes: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 14, 96);
      const rMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: spec.metal,
        roughness: spec.rough,
        transparent: true,
        opacity: 0.78,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(spec.rx, spec.ry, 0);
      ringGroup.add(ring);
      ringMeshes.push(ring);
      ringDisposables.push(rGeo, rMat);
    });
    orbGroup.add(ringGroup);

    // 6. Outer orbiting satellite markers on primary ring
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.14,
      emissive: 0x9b72f2,
      emissiveIntensity: 0.45,
    });
    const satA = new THREE.Mesh(satGeo, satMat);
    satA.position.set(1.92, 0, 0);
    ringMeshes[0].add(satA);
    const satB = new THREE.Mesh(satGeo, satMat);
    satB.position.set(-2.18, 0, 0);
    ringMeshes[1].add(satB);

    // 7. Outer optical glass shell (depthWrite: false, renderOrder sorted)
    const shellGeo = new THREE.SphereGeometry(1.58, 36, 28);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f6ff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      ior: 1.48,
      thickness: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: isSoftwareGl ? 0.2 : 0.85,
      depthWrite: false,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.renderOrder = 3;
    orbGroup.add(shellMesh);

    const applyThemeColors = (dark: boolean) => {
      coreMat.color.setHex(dark ? 0x7a96ff : 0x5577ff);
      coreMat.emissive.setHex(dark ? 0x6f8cff : 0x5577ff);
      coreMat.emissiveIntensity = dark ? 0.55 : 0.28;
      wireMat.opacity = dark ? 0.42 : 0.28;
      connMat.opacity = dark ? 0.46 : 0.34;
      shellMat.color.setHex(dark ? 0x1c2440 : 0xf4f6ff);
      shellMat.opacity = isSoftwareGl ? (dark ? 0.18 : 0.2) : dark ? 0.72 : 0.85;
      hemiLight.intensity = dark ? 1.05 : 1.45;
      keyLight.intensity = dark ? 1.9 : 2.15;
    };
    applyThemeColors(themeRef.current);

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;
    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastAppliedDark = themeRef.current;

    const onPointerMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (motionRef.current) {
        renderer.render(scene, camera);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };

    const onContextRestored = () => {
      setContextLost(false);
    };

    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 85);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 85);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } catch {
        frameId = window.setTimeout(cb, 100);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (themeRef.current !== lastAppliedDark) {
        lastAppliedDark = themeRef.current;
        applyThemeColors(lastAppliedDark);
      }

      if (isVisible) {
        const speed = motionRef.current ? 0.12 : 1;
        elapsed += dt * speed;

        smoothX = THREE.MathUtils.damp(smoothX, pointerX, 3.2, dt);
        smoothY = THREE.MathUtils.damp(smoothY, pointerY, 3.2, dt);

        orbGroup.rotation.y = elapsed * 0.28 + smoothX * 0.45;
        orbGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.12 - smoothY * 0.28;
        orbGroup.position.y = Math.sin(elapsed * 0.85) * 0.11;

        coreMesh.rotation.y = -elapsed * 0.52;
        coreMesh.rotation.x = elapsed * 0.3;
        ringMeshes[0].rotation.z = elapsed * 0.38;
        ringMeshes[1].rotation.z = -elapsed * 0.28;
        ringMeshes[2].rotation.y = 1.1 + elapsed * 0.22;

        _vec3.set(smoothX * 0.35, 0.15 + smoothY * 0.22, 6.2);
        camera.position.lerp(_vec3, 1 - Math.exp(-3 * dt));
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    renderer.render(scene, camera);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireEdges.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      connGeo.dispose();
      connMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      ringDisposables.forEach((d) => d.dispose());
      envTarget.texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#5577FF]/15 via-[#EAE6FF]/60 to-[#9B72F2]/15 ${className}`}
        aria-hidden="true"
      >
        <div className="h-28 w-28 rounded-full border border-[#5577FF]/30 bg-white/40 dark:bg-white/5" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="neural-orb-canvas"
      className={`relative w-full h-full ${className}`}
    />
  );
}
