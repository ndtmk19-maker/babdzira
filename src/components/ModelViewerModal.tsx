import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RotateCcw, X } from 'lucide-react';
import { COPY } from '../data/i18n';
import { Locale, MenuItem } from '../data/menuData';

interface ModelViewerModalProps {
  item: MenuItem;
  locale: Locale;
  onClose: () => void;
}

export default function ModelViewerModal({ item, locale, onClose }: ModelViewerModalProps) {
  const t = COPY[locale].menu;
  const mountRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !item.model3d) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 50);
    camera.position.set(0, 1.35, 2.75);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm Mediterranean studio lighting
    scene.add(new THREE.HemisphereLight('#f4ebda', '#0b2535', 1.35));
    const keyLight = new THREE.DirectionalLight('#fff2d6', 2.4);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#7eb2d8', 1.1);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const goldFill = new THREE.PointLight('#c9a84c', 1.4, 8);
    goldFill.position.set(2, 0.8, -2);
    scene.add(goldFill);

    // Subtle brushed brass plinth disc
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.18, 0.045, 64),
      new THREE.MeshStandardMaterial({
        color: '#0e324a',
        metalness: 0.45,
        roughness: 0.35,
      })
    );
    plinth.position.y = -0.025;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.012, 16, 96),
      new THREE.MeshStandardMaterial({
        color: '#c9a84c',
        metalness: 0.85,
        roughness: 0.25,
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0;
    scene.add(ring);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.6;
    controls.minDistance = 1.1;
    controls.maxDistance = 5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0.25, 0);

    resetRef.current = () => {
      camera.position.set(0, 1.35, 2.75);
      controls.target.set(0, 0.25, 0);
      controls.update();
    };

    const loader = new GLTFLoader();
    let disposed = false;

    loader.load(
      item.model3d,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.45 / maxDim;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -box.min.y * scale + 0.01, -center.z * scale);
        model.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });
        scene.add(model);
        controls.target.set(0, (size.y * scale) * 0.45, 0);
        controls.update();
        setLoaded(true);
      },
      (ev) => {
        if (ev.total > 0) setProgress(Math.round((ev.loaded / ev.total) * 100));
      },
      () => {
        if (!disposed) setError('Impossible de charger le modèle 3D pour le moment.');
      }
    );

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
    };
  }, [item.model3d]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04121D]/90 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#C9A84C]/35 bg-[#061A29] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#C9A84C]/20 px-6 py-4">
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#C9A84C]">
              {t.badge3d} · Bab Dzira
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#F4EBDA]">{item.name}</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#C9A84C]/40 bg-[#082B45] px-4 py-1.5 font-ui text-sm font-semibold text-[#F0D992]">
              {item.priceLabel}
            </span>
            <button
              type="button"
              onClick={() => resetRef.current()}
              title="Reset view"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A84C]/30 text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A84C]/30 text-[#F4EBDA] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Canvas Stage */}
        <div className="relative h-[380px] sm:h-[450px] w-full bg-[radial-gradient(circle_at_50%_40%,#103958_0%,#061A29_72%)]">
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

          {!loaded && !error && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#061A29]/60">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#C9A84C]/25 border-t-[#E5C878]" />
              <p className="font-ui text-xs tracking-wider text-[#F4EBDA]/80">
                {t.loading3d} {progress > 0 ? `${progress}%` : ''}
              </p>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <p className="text-sm text-[#F4EBDA]/80">{error}</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#C9A84C]/18 px-6 py-4 text-xs">
          <p className="text-[#F4EBDA]/75">{item.desc}</p>
          <p className="shrink-0 font-ui text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]/85">
            {t.dragHint}
          </p>
        </div>
      </div>
    </div>
  );
}
