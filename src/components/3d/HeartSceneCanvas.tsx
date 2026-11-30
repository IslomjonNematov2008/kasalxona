import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useTranslation } from 'react-i18next';
import { Activity, ChevronDown, ChevronUp, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type HeartViewMode = 'pulse' | 'wireframe' | 'vascular';

const _vec3 = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const HeartSceneCanvas: React.FC = () => {
  const { t } = useTranslation();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [mode, setMode] = useState<HeartViewMode>('pulse');
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [webglFailed, setWebglFailed] = useState<boolean>(() => !hasWebGLSupport());

  const modeRef = useRef<HeartViewMode>(mode);
  const reducedRef = useRef<boolean>(reducedMotion);
  const resetCameraFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || webglFailed) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0.4, 0.45, 5.4);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.2;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.8;
    controls.target.set(0, 0.05, 0);

    let resetActive = false;
    controls.addEventListener('start', () => {
      resetActive = false;
    });
    resetCameraFnRef.current = () => {
      resetActive = true;
    };

    // Three-point studio lighting with warm medical red-orange key & cool fill
    const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x1a0808, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffb38a, 2.2);
    keyLight.position.set(4, 5, 4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe52535, 8, 14, 1.8);
    rimLight.position.set(-3.2, -1.2, -2.5);
    scene.add(rimLight);

    const accentOrangeLight = new THREE.PointLight(0xff641f, 6, 12, 1.8);
    accentOrangeLight.position.set(2.8, 1.6, -1.8);
    scene.add(accentOrangeLight);

    // Materials
    const myocardiumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b81828'),
      emissive: new THREE.Color('#2a0408'),
      emissiveIntensity: 0.5,
      roughness: 0.28,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.2,
    });

    const atriumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8f1422'),
      emissive: new THREE.Color('#1d0306'),
      emissiveIntensity: 0.4,
      roughness: 0.36,
      metalness: 0.1,
      clearcoat: 0.65,
    });

    const vesselMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#d92b3a'),
      emissive: new THREE.Color('#3b070c'),
      emissiveIntensity: 0.45,
      roughness: 0.32,
      metalness: 0.12,
      clearcoat: 0.7,
    });

    const pulmonaryMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6b1d2f'),
      roughness: 0.4,
      metalness: 0.18,
      clearcoat: 0.5,
    });

    const coronaryMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ff7a33'),
      emissive: new THREE.Color('#ff4d12'),
      emissiveIntensity: 1.35,
      roughness: 0.22,
      metalness: 0.35,
    });

    const wireframeOverlayMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ff8a3d'),
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c4c9d4'),
      roughness: 0.22,
      metalness: 0.88,
    });

    const orangeAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ff641f'),
      emissive: new THREE.Color('#ff641f'),
      emissiveIntensity: 0.7,
      roughness: 0.3,
      metalness: 0.4,
    });

    // Procedural Anatomical Heart Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const heartGroup = new THREE.Group();
    heartGroup.rotation.z = -0.18;
    rootGroup.add(heartGroup);

    const disposables: Array<{ dispose: () => void }> = [
      myocardiumMat,
      atriumMat,
      vesselMat,
      pulmonaryMat,
      coronaryMat,
      wireframeOverlayMat,
      titaniumMat,
      orangeAccentMat,
    ];

    // Helper to sculpt organic heart ventricles
    function createVentricleGeometry(radius: number, taperX: number, stretchY: number, skewX: number) {
      const geo = new THREE.SphereGeometry(radius, 40, 32);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        const normY = y / radius; // -1 to 1
        // Taper toward apex (-Y)
        const apexFactor = normY < 0 ? 1 + normY * 0.48 : 1 - normY * 0.12;
        x = x * taperX * apexFactor + (normY < 0 ? normY * skewX : 0);
        y = y * stretchY;
        z = z * (apexFactor * 0.92);
        // Subtle organic groove ripple
        const groove = Math.sin(y * 3.5 + x * 2.2) * 0.025;
        pos.setXYZ(i, x + groove, y, z + groove);
      }
      geo.computeVertexNormals();
      disposables.push(geo);
      return geo;
    }

    // 1. Left Ventricle (Main muscular body)
    const lvGeo = createVentricleGeometry(0.88, 0.86, 1.24, 0.28);
    const lvMesh = new THREE.Mesh(lvGeo, myocardiumMat);
    lvMesh.position.set(-0.18, -0.22, 0.02);
    heartGroup.add(lvMesh);

    const lvWire = new THREE.Mesh(lvGeo, wireframeOverlayMat);
    lvWire.scale.setScalar(1.015);
    lvWire.visible = false;
    lvMesh.add(lvWire);

    // 2. Right Ventricle (Anterior-right chamber)
    const rvGeo = createVentricleGeometry(0.74, 0.88, 1.12, 0.12);
    const rvMesh = new THREE.Mesh(rvGeo, myocardiumMat);
    rvMesh.position.set(0.32, -0.14, 0.24);
    rvMesh.rotation.z = 0.22;
    heartGroup.add(rvMesh);

    const rvWire = new THREE.Mesh(rvGeo, wireframeOverlayMat);
    rvWire.scale.setScalar(1.015);
    rvWire.visible = false;
    rvMesh.add(rvWire);

    // 3. Left Atrium & 4. Right Atrium
    const atriumGeo = new THREE.SphereGeometry(0.46, 28, 22);
    disposables.push(atriumGeo);

    const leftAtrium = new THREE.Mesh(atriumGeo, atriumMat);
    leftAtrium.scale.set(1.05, 0.88, 0.92);
    leftAtrium.position.set(-0.46, 0.58, -0.14);
    heartGroup.add(leftAtrium);

    const rightAtrium = new THREE.Mesh(atriumGeo, atriumMat);
    rightAtrium.scale.set(0.98, 0.94, 0.95);
    rightAtrium.position.set(0.52, 0.56, 0.08);
    heartGroup.add(rightAtrium);

    // 5. Ascending Aorta & Aortic Arch
    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.45, 0.05),
      new THREE.Vector3(-0.02, 1.05, 0.08),
      new THREE.Vector3(-0.22, 1.48, -0.02),
      new THREE.Vector3(-0.56, 1.38, -0.24),
      new THREE.Vector3(-0.62, 0.65, -0.45),
      new THREE.Vector3(-0.52, -0.55, -0.48),
    ]);
    const aortaGeo = new THREE.TubeGeometry(aortaCurve, 48, 0.21, 18, false);
    disposables.push(aortaGeo);
    const aortaMesh = new THREE.Mesh(aortaGeo, vesselMat);
    heartGroup.add(aortaMesh);

    // Aortic arch superior branches (3 arterial trunks)
    const branchOffsets = [
      [new THREE.Vector3(-0.14, 1.44, 0.02), new THREE.Vector3(-0.05, 1.85, 0.06)],
      [new THREE.Vector3(-0.30, 1.48, -0.05), new THREE.Vector3(-0.28, 1.88, -0.06)],
      [new THREE.Vector3(-0.46, 1.44, -0.15), new THREE.Vector3(-0.52, 1.82, -0.2)],
    ];
    branchOffsets.forEach(([start, end]) => {
      const bCurve = new THREE.CatmullRomCurve3([start, start.clone().lerp(end, 0.55), end]);
      const bGeo = new THREE.TubeGeometry(bCurve, 14, 0.072, 12, false);
      disposables.push(bGeo);
      heartGroup.add(new THREE.Mesh(bGeo, vesselMat));
    });

    // 6. Pulmonary Artery Trunk & Bifurcation
    const pulmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.35, 0.34),
      new THREE.Vector3(0.14, 0.85, 0.26),
      new THREE.Vector3(-0.18, 1.08, 0.06),
      new THREE.Vector3(-0.72, 1.04, -0.08),
    ]);
    const pulmGeo = new THREE.TubeGeometry(pulmCurve, 28, 0.17, 16, false);
    disposables.push(pulmGeo);
    heartGroup.add(new THREE.Mesh(pulmGeo, pulmonaryMat));

    const rightPulmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, 0.96, 0.18),
      new THREE.Vector3(0.45, 0.98, -0.04),
      new THREE.Vector3(0.84, 0.94, -0.18),
    ]);
    const rightPulmGeo = new THREE.TubeGeometry(rightPulmCurve, 18, 0.13, 14, false);
    disposables.push(rightPulmGeo);
    heartGroup.add(new THREE.Mesh(rightPulmGeo, pulmonaryMat));

    // 7. Superior Vena Cava
    const svcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.62, 0.02),
      new THREE.Vector3(0.58, 1.2, -0.04),
      new THREE.Vector3(0.62, 1.65, -0.08),
    ]);
    const svcGeo = new THREE.TubeGeometry(svcCurve, 18, 0.16, 14, false);
    disposables.push(svcGeo);
    heartGroup.add(new THREE.Mesh(svcGeo, pulmonaryMat));

    // 8. Coronary Artery Network (Glowing fire-orange surface vessels)
    const coronaryPaths = [
      [
        new THREE.Vector3(0.04, 0.42, 0.62),
        new THREE.Vector3(0.08, 0.05, 0.76),
        new THREE.Vector3(-0.02, -0.45, 0.72),
        new THREE.Vector3(-0.22, -0.98, 0.45),
      ],
      [
        new THREE.Vector3(0.06, 0.18, 0.74),
        new THREE.Vector3(-0.28, -0.08, 0.72),
        new THREE.Vector3(-0.56, -0.46, 0.48),
        new THREE.Vector3(-0.68, -0.78, 0.18),
      ],
      [
        new THREE.Vector3(0.32, 0.32, 0.56),
        new THREE.Vector3(0.62, 0.02, 0.52),
        new THREE.Vector3(0.68, -0.48, 0.34),
        new THREE.Vector3(0.38, -0.82, 0.28),
      ],
    ];
    coronaryPaths.forEach((pts) => {
      const cCurve = new THREE.CatmullRomCurve3(pts);
      const cGeo = new THREE.TubeGeometry(cCurve, 26, 0.028, 10, false);
      disposables.push(cGeo);
      heartGroup.add(new THREE.Mesh(cGeo, coronaryMat));
    });

    // 9. Orbital Diagnostic Rings & Floating Medical Crosses
    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);

    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.012, 12, 96);
    const ringGeo2 = new THREE.TorusGeometry(2.38, 0.009, 12, 96);
    disposables.push(ringGeo1, ringGeo2);

    const ringMesh1 = new THREE.Mesh(ringGeo1, titaniumMat);
    ringMesh1.rotation.set(Math.PI * 0.38, 0.35, 0);
    orbitGroup.add(ringMesh1);

    const ringMesh2 = new THREE.Mesh(ringGeo2, orangeAccentMat);
    ringMesh2.rotation.set(-Math.PI * 0.32, -0.45, 0.2);
    orbitGroup.add(ringMesh2);

    // Beveled medical cross shape
    const crossShape = new THREE.Shape();
    const w = 0.065;
    const arm = 0.18;
    crossShape.moveTo(-w, arm);
    crossShape.lineTo(w, arm);
    crossShape.lineTo(w, w);
    crossShape.lineTo(arm, w);
    crossShape.lineTo(arm, -w);
    crossShape.lineTo(w, -w);
    crossShape.lineTo(w, -arm);
    crossShape.lineTo(-w, -arm);
    crossShape.lineTo(-w, -w);
    crossShape.lineTo(-arm, -w);
    crossShape.lineTo(-arm, w);
    crossShape.lineTo(-w, w);
    crossShape.closePath();

    const crossGeo = new THREE.ExtrudeGeometry(crossShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    crossGeo.center();
    disposables.push(crossGeo);

    const floatingCrosses: Array<{ mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; phase: number }> = [];
    const crossPositions = [
      new THREE.Vector3(-1.85, 0.95, 0.4),
      new THREE.Vector3(1.92, -0.65, 0.55),
      new THREE.Vector3(1.45, 1.35, -0.6),
    ];
    crossPositions.forEach((pos, idx) => {
      const m = new THREE.Mesh(crossGeo, idx === 1 ? orangeAccentMat : titaniumMat);
      m.position.copy(pos);
      m.scale.setScalar(0.9 - idx * 0.1);
      orbitGroup.add(m);
      floatingCrosses.push({ mesh: m, basePos: pos.clone(), speed: 0.9 + idx * 0.25, phase: idx * 2.1 });
    });

    // 10. Instanced Particle Field (Blood micro-corpuscles / diagnostic telemetry nodes)
    const particleCount = 72;
    const particleGeo = new THREE.SphereGeometry(0.025, 8, 8);
    const particleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    disposables.push(particleGeo, particleMat);

    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;
    const particleMeta = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 1.65 + Math.random() * 1.45;
      const yOffset = (Math.random() - 0.5) * 2.8;
      const speed = 0.12 + Math.random() * 0.18;
      const scale = 0.55 + Math.random() * 0.95;
      return { angle, radius, yOffset, speed, scale };
    });

    const colorA = new THREE.Color('#E52535');
    const colorB = new THREE.Color('#FF8A3D');
    for (let i = 0; i < particleCount; i++) {
      particles.setColorAt(i, i % 2 === 0 ? colorA : colorB);
    }
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    scene.add(particles);

    // Pre-warm shaders if hardware WebGL
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let isVisible = true;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              if (visible && !isVisible && !disposed) {
                isVisible = true;
                clock.getDelta();
                tick();
              } else {
                isVisible = visible;
              }
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

    const onResize = () => {
      if (!container || disposed) return;
      const wNew = container.clientWidth || 600;
      const hNew = container.clientHeight || 520;
      camera.aspect = wNew / hNew;
      camera.updateProjectionMatrix();
      renderer.setSize(wNew, hNew);
    };
    window.addEventListener('resize', onResize);

    function tick() {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const currentMode = modeRef.current;
      const isReduced = reducedRef.current;

      // Update mode visual state smoothly
      const isWire = currentMode === 'wireframe';
      const isVascular = currentMode === 'vascular';

      lvWire.visible = isWire;
      rvWire.visible = isWire;
      myocardiumMat.opacity = isWire ? 0.45 : isVascular ? 0.58 : 1;
      myocardiumMat.transparent = isWire || isVascular;
      coronaryMat.emissiveIntensity = isVascular ? 2.4 : 1.35;

      // Realistic dual-peak cardiac pulse (lub-dub)
      if (!isReduced) {
        const beatCycle = (elapsed * 1.15) % 1;
        const lub = Math.exp(-Math.pow((beatCycle - 0.16) / 0.055, 2));
        const dub = Math.exp(-Math.pow((beatCycle - 0.34) / 0.045, 2)) * 0.65;
        const pulseScale = 1 + (lub + dub) * (currentMode === 'pulse' ? 0.055 : 0.028);

        heartGroup.scale.setScalar(pulseScale);
        heartGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.28;
        heartGroup.position.y = Math.sin(elapsed * 0.85) * 0.06;

        ringMesh1.rotation.z += delta * 0.18;
        ringMesh2.rotation.z -= delta * 0.14;

        floatingCrosses.forEach((item) => {
          item.mesh.position.y = item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * 0.14;
          item.mesh.rotation.y = elapsed * 0.5 + item.phase;
        });

        for (let i = 0; i < particleCount; i++) {
          const p = particleMeta[i];
          const a = p.angle + elapsed * p.speed;
          _dummy.position.set(
            Math.cos(a) * p.radius,
            p.yOffset + Math.sin(elapsed * 0.7 + i) * 0.18,
            Math.sin(a) * p.radius
          );
          _dummy.scale.setScalar(p.scale);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;
      } else {
        for (let i = 0; i < particleCount; i++) {
          const p = particleMeta[i];
          _dummy.position.set(Math.cos(p.angle) * p.radius, p.yOffset, Math.sin(p.angle) * p.radius);
          _dummy.scale.setScalar(p.scale);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;
      }

      if (resetActive) {
        const damp = 1 - Math.exp(-6 * delta);
        camera.position.lerp(defaultCamPos, damp);
        _vec3.set(0, 0.05, 0);
        controls.target.lerp(_vec3, damp);
        if (camera.position.distanceTo(defaultCamPos) < 0.03) {
          camera.position.copy(defaultCamPos);
          resetActive = false;
        }
      }

      controls.update();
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
      observer?.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      envTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [webglFailed]);

  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[560px] select-none">
      {/* Subtle radial red-orange glow behind 3D subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(229, 37, 53, 0.22) 0%, rgba(255, 100, 31, 0.11) 36%, rgba(8, 8, 8, 0) 70%)',
        }}
      />

      {webglFailed ? (
        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#121212] p-8 text-center">
          <svg
            viewBox="0 0 180 180"
            className="h-44 w-44 drop-shadow-[0_0_24px_rgba(229,37,53,0.45)]"
            aria-label="Anatomical heart illustration"
          >
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E52535" />
                <stop offset="100%" stopColor="#FF641F" />
              </linearGradient>
            </defs>
            <path
              d="M90 152C90 152 34 114 34 68C34 45 52 28 73 28C85 28 94 34 90 46C86 34 95 28 107 28C128 28 146 45 146 68C146 114 90 152 90 152Z"
              fill="url(#heartGrad)"
              opacity="0.92"
            />
            <path
              d="M90 50V22M106 34L122 18M74 34L58 18"
              stroke="#FF8A3D"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-4 text-sm text-[#A1A1A1]">{t('hero.heartHint')}</p>
        </div>
      ) : (
        <div ref={mountRef} className="relative h-full w-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Ergonomic Bottom Control Dock (Zero Viewport Occlusion) */}
      {!webglFailed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex flex-col items-center px-3">
          <button
            type="button"
            onClick={() => setControlsCollapsed((c) => !c)}
            className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#121212]/90 px-3 py-1 text-xs font-medium text-[#A1A1A1] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F]"
          >
            {controlsCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span>{controlsCollapsed ? t('hero.showControls') : t('hero.hideControls')}</span>
          </button>

          {!controlsCollapsed && (
            <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#121212]/92 p-1.5 shadow-2xl">
              <button
                type="button"
                onClick={() => setMode('pulse')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'pulse'
                    ? 'bg-[#E52535] text-white'
                    : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Activity className="h-3.5 w-3.5" />
                <span>{t('hero.modePulse')}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('vascular')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'vascular'
                    ? 'bg-[#FF641F] text-white'
                    : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('hero.modeVascular')}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('wireframe')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'wireframe'
                    ? 'bg-white/15 text-white'
                    : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{t('hero.modeWireframe')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('pulse');
                  resetCameraFnRef.current?.();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#A1A1A1] whitespace-nowrap shrink-0 transition-colors hover:bg-white/5 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t('hero.modeReset')}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HeartSceneCanvas;
