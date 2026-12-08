import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface SimoneModelViewerProps {
  modelUrl?: string;
  lodUrl?: string;
  label?: string;
}

const TEXTURE_KEYS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'aoMap',
  'emissiveMap',
  'alphaMap',
  'bumpMap',
  'lightMap',
] as const;

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    obj.geometry?.dispose();
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (!mat) continue;
      for (const key of TEXTURE_KEYS) {
        const tex = (mat as Record<string, unknown>)[key];
        if (tex instanceof THREE.Texture) tex.dispose();
      }
      mat.dispose();
    }
  });
}

function fitModelToFrame(model: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 1.75 / maxDim;

  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
}

function isSaveDataEnabled(): boolean {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData);
}

/**
 * Interactive Three.js GLB viewer for the Home hero with 2-stage progressive LOD
 * (fast Meshopt LOD0 first, then full-detail Meshopt model in background).
 */
export default function SimoneModelViewer({
  modelUrl = '/media/Simone.glb',
  lodUrl = modelUrl === '/media/Simone.glb' ? '/media/Simone-lod0.glb' : undefined,
  label = '3D Avatar — Drag to rotate',
}: SimoneModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setStatus('error');
      return;
    }

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 3.2);

    // Studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbe2f0, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(2.5, 4, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8b6dff, 0.9);
    rimLight.position.set(-3, 2, -2.5);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI / 3;
    controls.maxPolarAngle = Math.PI / 1.75;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 1.5;

    let activeModel: THREE.Object3D | null = null;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    const loadScene = (url: string) =>
      new Promise<THREE.Object3D>((resolve, reject) => {
        loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
      });

    const mountModel = (nextModel: THREE.Object3D) => {
      if (disposed) {
        disposeObject3D(nextModel);
        return;
      }
      fitModelToFrame(nextModel);
      scene.add(nextModel);
      if (activeModel) {
        scene.remove(activeModel);
        disposeObject3D(activeModel);
      }
      activeModel = nextModel;
      setStatus('ready');
    };

    void (async () => {
      if (lodUrl && lodUrl !== modelUrl) {
        try {
          const lodModel = await loadScene(lodUrl);
          mountModel(lodModel);
          if (disposed || isSaveDataEnabled()) return;
          try {
            const hdModel = await loadScene(modelUrl);
            mountModel(hdModel);
          } catch {
            // Keep LOD0 active if HD upgrade fails
          }
          return;
        } catch {
          if (disposed) return;
        }
      }

      try {
        const hdModel = await loadScene(modelUrl);
        mountModel(hdModel);
      } catch {
        if (!disposed) setStatus('error');
      }
    })();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let inView = true;
    const animate = () => {
      if (disposed || !inView) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    const visibilityObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              if (inView && !rafId && !disposed) {
                animate();
              } else if (!inView && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { rootMargin: '100px' },
          )
        : null;
    visibilityObserver?.observe(container);

    animate();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      visibilityObserver?.disconnect();
      resizeObserver.disconnect();
      controls.dispose();
      if (activeModel) {
        scene.remove(activeModel);
        disposeObject3D(activeModel);
        activeModel = null;
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [modelUrl, lodUrl]);

  return (
    <div className={`home-model-card ${status === 'ready' ? 'home-model-card--ready' : ''}`}>
      <div ref={containerRef} className="home-model-canvas-wrap" aria-label={label} />
      {status === 'loading' && (
        <div className="home-model-overlay" aria-hidden="true">
          <span>3D…</span>
        </div>
      )}
      {status === 'error' && (
        <div className="home-model-overlay">
          <span>3D unavailable</span>
        </div>
      )}
      <span className="home-model-hint">{label}</span>
    </div>
  );
}
