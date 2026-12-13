import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Box, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  createWorkshopMaterials,
  FINISH_COLORS,
  type FinishId,
} from '../three/materials';
import {
  buildWorkshopModel,
  MODEL_CATALOG,
  MODEL_CATEGORIES,
  type BuiltModel,
  type ModelCategory,
  type ModelId,
} from '../three/models/index';
import {
  createBrushedMetalBumpTexture,
  createContactShadowTexture,
  createPolymerMicroGrainTexture,
  createWoodGrainTextures,
  createWorkshopFloorTexture,
} from '../three/textures';

type CameraPreset = 'default' | 'detail' | 'top';

interface Workshop3DModalProps {
  isOpen: boolean;
  initialModel?: ModelId;
  onClose: () => void;
}

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: 'default', label: 'Frente' },
  { id: 'detail', label: 'Detalhe' },
  { id: 'top', label: 'Topo' },
];

const FINISH_SWATCHES: { id: FinishId; label: string; hex: string }[] = [
  { id: 'orange', label: 'Laranja', hex: '#E85A0C' },
  { id: 'navy', label: 'Azul', hex: '#1D4ED8' },
  { id: 'steel', label: 'Aço', hex: '#64748B' },
];

const _scratchPos = new THREE.Vector3();
const _scratchCamPos = new THREE.Vector3();
const _scratchTarget = new THREE.Vector3();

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

function disposeBuiltModel(model: BuiltModel, scene: THREE.Scene) {
  scene.remove(model.root);
  for (const geo of model.disposables) geo.dispose();
  for (const mat of model.extraMaterials) mat.dispose();
  for (const tex of model.extraTextures) tex.dispose();
}

export function Workshop3DModal({
  isOpen,
  initialModel = 'shower',
  onClose,
}: Workshop3DModalProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const initialCategory =
    MODEL_CATALOG.find((item) => item.id === initialModel)?.category ?? 'destaques';

  const [activeCategory, setActiveCategory] = useState<ModelCategory>(initialCategory);
  const [activeModel, setActiveModel] = useState<ModelId>(initialModel);
  const [explodeFactor, setExplodeFactor] = useState<number>(0.45);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('default');
  const [finish, setFinish] = useState<FinishId>('orange');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const categoryItems = useMemo(
    () => MODEL_CATALOG.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const activeItemInfo = useMemo(
    () => MODEL_CATALOG.find((item) => item.id === activeModel) ?? MODEL_CATALOG[0],
    [activeModel],
  );

  const controllerRef = useRef<{
    setModel: (id: ModelId) => number;
    setExplode: (val: number) => void;
    setPreset: (preset: CameraPreset) => void;
    setFinish: (f: FinishId) => void;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      const cat = MODEL_CATALOG.find((item) => item.id === initialModel)?.category ?? 'destaques';
      setActiveCategory(cat);
      setActiveModel(initialModel);
      setCameraPreset('default');
    }
  }, [isOpen, initialModel]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key.toLowerCase() === 'h') setDockCollapsed((prev) => !prev);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const container = mountRef.current;
    if (!container) return;

    setWebglError(false);

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c121c);
    scene.fog = new THREE.FogExp2(0x0c121c, 0.048);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Estúdio industrial 3 pontos + softboxes RectAreaLight para reflexos realistas em metais e chanfros
    const hemiLight = new THREE.HemisphereLight(0xbcd4f7, 0x0e1522, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 2.25);
    keyLight.position.set(3.4, 5.2, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    const d = 2.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.018;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc7dcff, 0.65);
    fillLight.position.set(-3.2, 2.2, 2.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.0);
    rimLight.position.set(-2.8, 3.2, -3.8);
    scene.add(rimLight);

    const rectLights: THREE.RectAreaLight[] = [];
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxKey = new THREE.RectAreaLight(0xfff7ed, 2.6, 3.2, 2.2);
      softboxKey.position.set(2.4, 3.4, 2.2);
      softboxKey.lookAt(0, 0.65, 0);
      scene.add(softboxKey);
      rectLights.push(softboxKey);

      const softboxRim = new THREE.RectAreaLight(0xdbeafe, 2.0, 2.8, 1.8);
      softboxRim.position.set(-2.6, 2.2, -2.6);
      softboxRim.lookAt(0, 0.65, 0);
      scene.add(softboxRim);
      rectLights.push(softboxRim);
    }

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorMaps = createWorkshopFloorTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    const brushedBump = createBrushedMetalBumpTexture(maxAniso);
    const polymerGrain = createPolymerMicroGrainTexture(maxAniso);
    const woodMaps = createWoodGrainTextures(maxAniso);

    // Bancada em ardósia mineral escura + disco giratório acetinado
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      roughnessMap: floorMaps.roughnessMap,
      roughness: 0.9,
      metalness: 0.05,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.03;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const plinthGeo = new THREE.CylinderGeometry(1.45, 1.52, 0.03, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x131b27,
      roughness: 0.56,
      metalness: 0.24,
      bumpMap: brushedBump,
      bumpScale: 0.003,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.015;
    plinthMesh.receiveShadow = true;
    scene.add(plinthMesh);

    const contactGeo = new THREE.PlaneGeometry(2.6, 2.6);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.58,
    });
    const contactMesh = new THREE.Mesh(contactGeo, contactMat);
    contactMesh.rotation.x = -Math.PI / 2;
    contactMesh.position.y = 0.002;
    scene.add(contactMesh);

    const mats = createWorkshopMaterials(brushedBump, polymerGrain, woodMaps, isSoftwareGl);
    mats.accentPaint.color.setHex(FINISH_COLORS[finish]);

    let currentBuiltModel = buildWorkshopModel(initialModel, mats, maxAniso);
    scene.add(currentBuiltModel.root);

    const startExplode = currentBuiltModel.defaultExplode ?? 0;
    setExplodeFactor(startExplode);
    let currentExplode = startExplode;
    let targetExplode = startExplode;

    let camTransitionActive = false;
    const desiredCamPos = currentBuiltModel.defaultCamPos.clone();
    const desiredCamTarget = currentBuiltModel.cameraTarget.clone();

    camera.position.copy(desiredCamPos);
    camera.lookAt(desiredCamTarget);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.05;
    controls.maxDistance = 7.5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.copy(desiredCamTarget);
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function applyExplode(model: BuiltModel, value: number) {
      for (const part of model.parts) {
        _scratchPos.copy(part.basePos).addScaledVector(part.explodeOffset, value);
        part.object.position.copy(_scratchPos);
        if (part.baseRotX !== undefined && part.explodeRotX !== undefined) {
          part.object.rotation.x = THREE.MathUtils.lerp(part.baseRotX, part.explodeRotX, value);
        }
      }
    }

    applyExplode(currentBuiltModel, currentExplode);

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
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
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderDirty = false;

        let needsMoreFrames = false;

        if (Math.abs(targetExplode - currentExplode) > 0.001) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 9, dt);
          applyExplode(currentBuiltModel, currentExplode);
          needsMoreFrames = true;
        } else if (currentExplode !== targetExplode) {
          currentExplode = targetExplode;
          applyExplode(currentBuiltModel, currentExplode);
        }

        if (camTransitionActive) {
          const factor = isSoftwareGl ? 1 : 1 - Math.exp(-7.5 * dt);
          camera.position.lerp(_scratchCamPos.copy(desiredCamPos), factor);
          controls.target.lerp(_scratchTarget.copy(desiredCamTarget), factor);

          if (
            camera.position.distanceTo(desiredCamPos) < 0.012 &&
            controls.target.distanceTo(desiredCamTarget) < 0.012
          ) {
            camera.position.copy(desiredCamPos);
            controls.target.copy(desiredCamTarget);
            camTransitionActive = false;
          } else {
            needsMoreFrames = true;
          }
        }

        const controlsMoved = controls.update();
        if (controlsMoved && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    const onControlStart = () => {
      camTransitionActive = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    controllerRef.current = {
      setModel: (id: ModelId) => {
        if (id === currentBuiltModel.id) return targetExplode;
        disposeBuiltModel(currentBuiltModel, scene);
        currentBuiltModel = buildWorkshopModel(id, mats, maxAniso);
        scene.add(currentBuiltModel.root);

        const nextExplode = currentBuiltModel.defaultExplode ?? 0;
        currentExplode = nextExplode;
        targetExplode = nextExplode;
        applyExplode(currentBuiltModel, currentExplode);

        desiredCamPos.copy(currentBuiltModel.defaultCamPos);
        desiredCamTarget.copy(currentBuiltModel.cameraTarget);
        camTransitionActive = true;
        requestRender();
        return nextExplode;
      },
      setExplode: (val: number) => {
        targetExplode = val;
        requestRender();
      },
      setPreset: (preset: CameraPreset) => {
        if (preset === 'detail') desiredCamPos.copy(currentBuiltModel.detailCamPos);
        else if (preset === 'top') desiredCamPos.copy(currentBuiltModel.topCamPos);
        else desiredCamPos.copy(currentBuiltModel.defaultCamPos);
        desiredCamTarget.copy(currentBuiltModel.cameraTarget);
        camTransitionActive = true;
        requestRender();
      },
      setFinish: (f: FinishId) => {
        mats.accentPaint.color.setHex(FINISH_COLORS[f]);
        requestRender();
      },
    };

    requestRender();

    return () => {
      disposed = true;
      controllerRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      controls.dispose();
      disposeBuiltModel(currentBuiltModel, scene);
      floorGeo.dispose();
      floorMat.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      floorMaps.map.dispose();
      floorMaps.roughnessMap.dispose();
      shadowTex.dispose();
      brushedBump.dispose();
      polymerGrain.dispose();
      woodMaps.map.dispose();
      woodMaps.bumpMap.dispose();
      for (const rl of rectLights) {
        rl.dispose();
      }
      mats.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isOpen]);

  const handleCategoryChange = (cat: ModelCategory) => {
    setActiveCategory(cat);
    const firstInCat = MODEL_CATALOG.find((item) => item.category === cat);
    if (firstInCat && firstInCat.id !== activeModel) {
      setActiveModel(firstInCat.id);
      setCameraPreset('default');
      const nextExp = controllerRef.current?.setModel(firstInCat.id);
      if (typeof nextExp === 'number') setExplodeFactor(nextExp);
    }
  };

  const handleModelChange = (id: ModelId) => {
    setActiveModel(id);
    setCameraPreset('default');
    const nextExp = controllerRef.current?.setModel(id);
    if (typeof nextExp === 'number') setExplodeFactor(nextExp);
  };

  const handleExplodeChange = (val: number) => {
    setExplodeFactor(val);
    controllerRef.current?.setExplode(val);
  };

  const handlePresetChange = (preset: CameraPreset) => {
    setCameraPreset(preset);
    controllerRef.current?.setPreset(preset);
  };

  const handleFinishChange = (f: FinishId) => {
    setFinish(f);
    controllerRef.current?.setFinish(f);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#0C121C] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Oficina 3D Interativa Resolve em Casa"
    >
      {/* Container WebGL isolado */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Fallback se WebGL indisponível */}
      {webglError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#091326] p-6 text-center">
          <Box className="h-10 w-10 text-[#FBBF24]" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold text-white">Visualizador 3D indisponível</h3>
          <p className="mt-2 max-w-sm text-sm text-slate-300">
            Seu navegador ou dispositivo suspendeu o contexto WebGL. Tente recarregar a página para
            abrir a Oficina 3D.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 min-h-[44px] rounded-xl bg-[#E85A0C] px-5 py-2.5 text-sm font-bold text-white"
          >
            Voltar ao site
          </button>
        </div>
      )}

      {/* Barra superior minimalista (sem backdrop-filter sobre WebGL) */}
      <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-center justify-between gap-4">
        <div className="pointer-events-auto flex items-center gap-3 rounded-xl bg-[#0A1428]/92 px-3.5 py-2 ring-1 ring-white/15">
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Voltar</span>
          </button>
          <span className="h-4 w-px bg-white/15" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-white">
              {activeItemInfo.name}
            </p>
            <p className="hidden truncate text-[11px] text-slate-300 sm:block">
              {activeItemInfo.shortNote}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handlePresetChange('default')}
          aria-label="Centralizar câmera"
          className="pointer-events-auto flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0A1428]/92 px-3.5 py-2 text-xs font-semibold text-slate-200 ring-1 ring-white/15 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Recentralizar</span>
        </button>
      </div>

      {/* Dock inferior retrátil (superfície rgba sólida, sem backdrop-filter) */}
      <div className="pointer-events-none fixed bottom-3 left-1/2 w-[min(960px,95vw)] -translate-x-1/2">
        <div className="mb-1.5 flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className="pointer-events-auto inline-flex min-h-[32px] items-center gap-1.5 rounded-lg bg-[#0A1428]/94 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/15 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mostrar controles</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Recolher controles</span>
              </>
            )}
          </button>
        </div>

        {!dockCollapsed && (
          <div className="pointer-events-auto space-y-2.5 rounded-2xl bg-[#0A1428]/94 px-4 py-3 shadow-2xl ring-1 ring-white/15">
            {/* Linha 1: Categorias + Lista das peças da categoria */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-1 rounded-xl bg-[#102E63]/65 p-1">
                {MODEL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeCategory === cat.id
                        ? 'bg-[#E85A0C] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {categoryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleModelChange(item.id)}
                    className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeModel === item.id
                        ? 'bg-[#FBBF24] text-[#0A1428]'
                        : 'bg-[#0F1E38] text-slate-200 ring-1 ring-white/10 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Linha 2: Vista explodida + Câmera + Acabamento */}
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <label className="flex min-w-[180px] flex-1 items-center gap-2.5 text-xs font-semibold text-slate-200">
                <span className="whitespace-nowrap">Vista explodida</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeFactor}
                  onChange={(e) => handleExplodeChange(parseFloat(e.target.value))}
                  aria-label="Vista explodida das peças"
                  className="h-1.5 w-full cursor-pointer accent-[#FBBF24]"
                />
                <span className="w-9 text-right font-mono text-[11px] text-[#FBBF24] tabular-nums">
                  {Math.round(explodeFactor * 100)}%
                </span>
              </label>

              <div className="flex items-center gap-1 rounded-xl bg-[#0F1E38] p-1 ring-1 ring-white/10">
                {CAMERA_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetChange(preset.id)}
                    className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      cameraPreset === preset.id
                        ? 'bg-[#102E63] text-[#FBBF24]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label="Cor de destaque">
                {FINISH_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => handleFinishChange(swatch.id)}
                    aria-label={`Acabamento ${swatch.label}`}
                    title={swatch.label}
                    className={`h-6 w-6 rounded-lg transition-transform ${
                      finish === swatch.id
                        ? 'scale-110 ring-2 ring-[#FBBF24] ring-offset-2 ring-offset-[#0A1428]'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
