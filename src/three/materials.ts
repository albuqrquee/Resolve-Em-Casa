import * as THREE from 'three';

export type FinishId = 'orange' | 'navy' | 'steel';

// Pigmentos industriais calibrados (menos saturados que cor de desenho, mais fiéis a ferramentas reais)
export const FINISH_COLORS: Record<FinishId, number> = {
  orange: 0xd9531e,
  navy: 0x1b3a6f,
  steel: 0x525d6b,
};

export interface WorkshopMaterials {
  accentPaint: THREE.MeshPhysicalMaterial;
  navyPolymer: THREE.MeshPhysicalMaterial;
  matteRubber: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshPhysicalMaterial;
  forgedSteel: THREE.MeshPhysicalMaterial;
  chrome: THREE.MeshPhysicalMaterial;
  brass: THREE.MeshPhysicalMaterial;
  nichrome: THREE.MeshPhysicalMaterial;
  whiteCeramic: THREE.MeshPhysicalMaterial;
  whitePtfe: THREE.MeshStandardMaterial;
  pvcGray: THREE.MeshPhysicalMaterial;
  hardwood: THREE.MeshStandardMaterial;
  yellowAluminum: THREE.MeshPhysicalMaterial;
  amberLed: THREE.MeshStandardMaterial;
  bubbleLiquid: THREE.MeshPhysicalMaterial;
  clearBlister: THREE.MeshPhysicalMaterial;
  redLead: THREE.MeshStandardMaterial;
  nylonAnchor: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createWorkshopMaterials(
  brushedBump: THREE.CanvasTexture,
  polymerGrain: THREE.CanvasTexture,
  woodMaps: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  isSoftwareGl = false,
): WorkshopMaterials {
  const accentPaint = new THREE.MeshPhysicalMaterial({
    color: FINISH_COLORS.orange,
    roughness: 0.42,
    metalness: 0.08,
    bumpMap: polymerGrain,
    bumpScale: 0.004,
    clearcoat: 0.28,
    clearcoatRoughness: 0.35,
    envMapIntensity: 1.0,
  });

  const navyPolymer = new THREE.MeshPhysicalMaterial({
    color: 0x192e50,
    roughness: 0.48,
    metalness: 0.05,
    bumpMap: polymerGrain,
    bumpScale: 0.005,
    clearcoat: 0.18,
    clearcoatRoughness: 0.42,
  });

  const matteRubber = new THREE.MeshStandardMaterial({
    color: 0x1c2129,
    roughness: 0.88,
    metalness: 0.02,
    bumpMap: polymerGrain,
    bumpScale: 0.011,
  });

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: 0xb7c1cc,
    roughness: 0.24,
    metalness: 0.94,
    anisotropy: 0.82,
    bumpMap: brushedBump,
    bumpScale: 0.006,
    envMapIntensity: 1.35,
  });

  const forgedSteel = new THREE.MeshPhysicalMaterial({
    color: 0x7e8794,
    roughness: 0.38,
    metalness: 0.88,
    bumpMap: polymerGrain,
    bumpScale: 0.007,
    envMapIntensity: 1.25,
  });

  const chrome = new THREE.MeshPhysicalMaterial({
    color: 0xe3e8ef,
    roughness: 0.09,
    metalness: 0.98,
    clearcoat: 0.4,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.5,
  });

  const brass = new THREE.MeshPhysicalMaterial({
    color: 0xc29338,
    roughness: 0.26,
    metalness: 0.92,
    bumpMap: brushedBump,
    bumpScale: 0.004,
    envMapIntensity: 1.35,
  });

  const nichrome = new THREE.MeshPhysicalMaterial({
    color: 0xa7b0ba,
    roughness: 0.29,
    metalness: 0.91,
    envMapIntensity: 1.3,
  });

  const whiteCeramic = new THREE.MeshPhysicalMaterial({
    color: 0xe8ecf2,
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.82,
    clearcoatRoughness: 0.12,
  });

  const whitePtfe = new THREE.MeshStandardMaterial({
    color: 0xf4f6f9,
    roughness: 0.62,
    metalness: 0.02,
    bumpMap: brushedBump,
    bumpScale: 0.002,
  });

  const pvcGray = new THREE.MeshPhysicalMaterial({
    color: 0xd1d6df,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.25,
    clearcoatRoughness: 0.3,
  });

  const hardwood = new THREE.MeshStandardMaterial({
    map: woodMaps.map,
    bumpMap: woodMaps.bumpMap,
    bumpScale: 0.008,
    roughness: 0.64,
    metalness: 0.02,
  });

  const yellowAluminum = new THREE.MeshPhysicalMaterial({
    color: 0xe0b112,
    roughness: 0.28,
    metalness: 0.42,
    bumpMap: brushedBump,
    bumpScale: 0.003,
    clearcoat: 0.35,
  });

  const amberLed = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.1,
  });

  const bubbleLiquid = new THREE.MeshPhysicalMaterial({
    color: 0x7cb518,
    emissive: 0x365314,
    emissiveIntensity: 0.25,
    roughness: 0.08,
    metalness: 0.04,
    transparent: true,
    opacity: 0.88,
  });

  const clearBlister = new THREE.MeshPhysicalMaterial({
    color: 0xedf5ff,
    roughness: 0.06,
    metalness: 0.02,
    transmission: isSoftwareGl ? 0 : 0.9,
    transparent: true,
    opacity: isSoftwareGl ? 0.32 : 1,
    ior: 1.49,
    thickness: 0.1,
    depthWrite: false,
  });

  const redLead = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.52,
    metalness: 0.04,
    bumpMap: polymerGrain,
    bumpScale: 0.005,
  });

  const nylonAnchor = new THREE.MeshStandardMaterial({
    color: 0x8e99a8,
    roughness: 0.58,
    metalness: 0.04,
    bumpMap: polymerGrain,
    bumpScale: 0.006,
  });

  const all = [
    accentPaint,
    navyPolymer,
    matteRubber,
    brushedSteel,
    forgedSteel,
    chrome,
    brass,
    nichrome,
    whiteCeramic,
    whitePtfe,
    pvcGray,
    hardwood,
    yellowAluminum,
    amberLed,
    bubbleLiquid,
    clearBlister,
    redLead,
    nylonAnchor,
  ];

  return {
    accentPaint,
    navyPolymer,
    matteRubber,
    brushedSteel,
    forgedSteel,
    chrome,
    brass,
    nichrome,
    whiteCeramic,
    whitePtfe,
    pvcGray,
    hardwood,
    yellowAluminum,
    amberLed,
    bubbleLiquid,
    clearBlister,
    redLead,
    nylonAnchor,
    dispose: () => {
      for (const mat of all) {
        mat.dispose();
      }
    },
  };
}
