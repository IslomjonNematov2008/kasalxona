import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ScannerPreset = 'perspective' | 'bore' | 'side';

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

export const DiagnosticScanner3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [scanning, setScanning] = useState(true);
  const [preset, setPreset] = useState<ScannerPreset>('perspective');
  const [fallback, setFallback] = useState(false);

  const scanningRef = useRef(scanning);
  const presetRef = useRef<ScannerPreset>(preset);
  const presetTriggerRef = useRef(false);

  useEffect(() => {
    scanningRef.current = scanning;
  }, [scanning]);

  const selectPreset = (next: ScannerPreset) => {
    setPreset(next);
    presetRef.current = next;
    presetTriggerRef.current = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 520;
    const h = container.clientHeight || 360;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x121212, 0.045);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    const camPresets: Record<ScannerPreset, THREE.Vector3> = {
      perspective: new THREE.Vector3(3.6, 2.1, 4.4),
      bore: new THREE.Vector3(0.0, 1.35, 5.1),
      side: new THREE.Vector3(5.2, 1.4, 0.4),
    };
    camera.position.copy(camPresets.perspective);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 8.5;
    controls.target.set(0, 1.0, 0.25);

    controls.addEventListener('start', () => {
      presetTriggerRef.current = false;
    });

    // Studio lighting
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x18181b, 0.75);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffcfad, 1.8);
    key.position.set(4, 6, 4);
    scene.add(key);

    const rim = new THREE.PointLight(0xff641f, 6, 12, 1.6);
    rim.position.set(-2.5, 2.2, -2.5);
    scene.add(rim);

    // Materials
    const housingMat = new THREE.MeshStandardMaterial({
      color: '#1e2024',
      roughness: 0.35,
      metalness: 0.55,
    });
    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: '#aeb6c2',
      roughness: 0.22,
      metalness: 0.88,
    });
    const glowRingMat = new THREE.MeshStandardMaterial({
      color: '#ff641f',
      emissive: '#ff5214',
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: '#121212',
      roughness: 0.7,
      metalness: 0.08,
    });
    const scanLaserMat = new THREE.MeshBasicMaterial({
      color: '#E52535',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#141416',
      roughness: 0.8,
      metalness: 0.15,
    });

    const disposables: Array<{ dispose: () => void }> = [
      housingMat,
      brushedMetalMat,
      glowRingMat,
      cushionMat,
      scanLaserMat,
      floorMat,
    ];

    const machineGroup = new THREE.Group();
    scene.add(machineGroup);

    // Floor grounding disc
    const floorGeo = new THREE.CircleGeometry(3.8, 48);
    disposables.push(floorGeo);
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    machineGroup.add(floorMesh);

    // 1. Gantry Pedestal Base
    const baseGeo = new THREE.BoxGeometry(2.4, 0.36, 1.45);
    disposables.push(baseGeo);
    const baseMesh = new THREE.Mesh(baseGeo, housingMat);
    baseMesh.position.set(0, 0.18, -0.4);
    machineGroup.add(baseMesh);

    // 2. Sculpted Gantry Ring (Outer torus-like extruded housing)
    const outerRadius = 1.38;
    const innerRadius = 0.68;
    const gantryShape = new THREE.Shape();
    gantryShape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);
    const boreHole = new THREE.Path();
    boreHole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
    gantryShape.holes.push(boreHole);

    const gantryGeo = new THREE.ExtrudeGeometry(gantryShape, {
      depth: 1.15,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 5,
      curveSegments: 48,
    });
    gantryGeo.center();
    disposables.push(gantryGeo);
    const gantryMesh = new THREE.Mesh(gantryGeo, housingMat);
    gantryMesh.position.set(0, 1.42, -0.4);
    machineGroup.add(gantryMesh);

    // 3. Brushed Titanium Inner Bore Sleeve
    const sleeveGeo = new THREE.CylinderGeometry(innerRadius + 0.02, innerRadius + 0.02, 1.25, 40, 1, true);
    disposables.push(sleeveGeo);
    const sleeveMesh = new THREE.Mesh(sleeveGeo, brushedMetalMat);
    sleeveMesh.rotation.x = Math.PI / 2;
    sleeveMesh.position.set(0, 1.42, -0.4);
    machineGroup.add(sleeveMesh);

    // 4. Illuminated Fire-Orange Bore Accent Ring
    const boreRingGeo = new THREE.TorusGeometry(0.84, 0.025, 16, 64);
    disposables.push(boreRingGeo);
    const boreRing = new THREE.Mesh(boreRingGeo, glowRingMat);
    boreRing.position.set(0, 1.42, 0.27);
    machineGroup.add(boreRing);

    // 5. Rotating Internal Detector Array (12 Instanced Coils)
    const coilGeo = new THREE.BoxGeometry(0.11, 0.22, 0.35);
    disposables.push(coilGeo);
    const coilCount = 12;
    const coils = new THREE.InstancedMesh(coilGeo, brushedMetalMat, coilCount);
    coils.position.set(0, 1.42, -0.4);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < coilCount; i++) {
      const a = (i / coilCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      coils.setMatrixAt(i, dummy.matrix);
    }
    coils.instanceMatrix.needsUpdate = true;
    machineGroup.add(coils);

    // 6. Patient Table Pedestal & Sliding Cradle
    const tablePedestalGeo = new THREE.BoxGeometry(0.75, 0.84, 1.35);
    disposables.push(tablePedestalGeo);
    const tablePedestal = new THREE.Mesh(tablePedestalGeo, brushedMetalMat);
    tablePedestal.position.set(0, 0.42, 1.55);
    machineGroup.add(tablePedestal);

    const cradleGroup = new THREE.Group();
    cradleGroup.position.set(0, 0.9, 1.1);
    machineGroup.add(cradleGroup);

    const boardGeo = new THREE.BoxGeometry(0.82, 0.09, 2.75);
    const padGeo = new THREE.BoxGeometry(0.72, 0.07, 2.55);
    disposables.push(boardGeo, padGeo);

    const boardMesh = new THREE.Mesh(boardGeo, housingMat);
    const padMesh = new THREE.Mesh(padGeo, cushionMat);
    padMesh.position.y = 0.07;
    cradleGroup.add(boardMesh, padMesh);

    // 7. Laser Alignment Scan Plane inside Bore
    const scanRingGeo = new THREE.RingGeometry(0.12, innerRadius - 0.04, 48);
    disposables.push(scanRingGeo);
    const scanPlane = new THREE.Mesh(scanRingGeo, scanLaserMat);
    scanPlane.position.set(0, 1.42, -0.15);
    machineGroup.add(scanPlane);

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

    const onResize = () => {
      if (!container || disposed) return;
      const nw = container.clientWidth || 520;
      const nh = container.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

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
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (scanningRef.current && !reducedMotion) {
        coils.rotation.z += delta * 0.9;
        cradleGroup.position.z = 1.05 - Math.sin(elapsed * 0.7) * 0.55;
        scanPlane.position.z = -0.4 + Math.sin(elapsed * 1.4) * 0.45;
      }

      if (presetTriggerRef.current) {
        const targetPos = camPresets[presetRef.current];
        const damp = 1 - Math.exp(-6 * delta);
        camera.position.lerp(targetPos, damp);
        if (camera.position.distanceTo(targetPos) < 0.04) {
          camera.position.copy(targetPos);
          presetTriggerRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      envTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [reducedMotion]);

  return (
    <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#121212]">
      {fallback ? (
        <div className="flex h-full items-center justify-center p-6 text-sm text-[#A1A1A1]">
          3.0 Tesla MRI Interactive Visualization
        </div>
      ) : (
        <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Compact Bottom Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-[#080808]/90 p-1">
          <button
            type="button"
            onClick={() => setScanning((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#E52535] px-2.5 py-1 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#c81e2d]"
          >
            {scanning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{scanning ? 'Pause' : 'Scan'}</span>
          </button>
          {(['perspective', 'bore', 'side'] as ScannerPreset[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => selectPreset(p)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize whitespace-nowrap shrink-0 transition-colors ${
                preset === p ? 'bg-white/15 text-white' : 'text-[#A1A1A1] hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={() => selectPreset('perspective')}
            aria-label="Reset camera"
            className="rounded-md p-1.5 text-[#A1A1A1] transition-colors hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticScanner3D;
