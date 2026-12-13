import * as THREE from 'three';
import { type WorkshopMaterials } from '../materials';
import { createLevelScaleTexture, createPtfeLabelTexture } from '../textures';
import {
  enableShadows,
  makeRoundedRectShape,
  trackGeo,
  type BuiltModel,
  type ExplodablePart,
} from './shared';

/**
 * 10. Bucha de nylon S10 com fenda expansiva e parafuso Philips escareado grande lado a lado
 */
export function buildAnchorScrewModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Bucha de nylon S10 realista (à esquerda, apoiada em y=0)
  const anchorGroup = new THREE.Group();
  anchorGroup.position.set(-0.42, 0.82, 0);

  const bodyPts = [
    new THREE.Vector2(0.045, -0.78),
    new THREE.Vector2(0.095, -0.68),
    new THREE.Vector2(0.14, -0.2),
    new THREE.Vector2(0.148, 0.68),
    new THREE.Vector2(0.225, 0.72),
    new THREE.Vector2(0.225, 0.78),
    new THREE.Vector2(0.085, 0.78),
    new THREE.Vector2(0.075, 0.0),
  ];
  const anchorGeo = trackGeo(disposables, new THREE.LatheGeometry(bodyPts, 44));
  anchorGroup.add(new THREE.Mesh(anchorGeo, mats.nylonAnchor));

  // Dentes de trava na parede + fenda longitudinal escura
  const toothGeo = trackGeo(disposables, new THREE.TorusGeometry(0.15, 0.017, 12, 36));
  toothGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const tooth = new THREE.Mesh(toothGeo, mats.nylonAnchor);
    tooth.position.y = -0.46 + i * 0.16;
    anchorGroup.add(tooth);
  }
  const finGeo = trackGeo(disposables, new THREE.BoxGeometry(0.35, 0.56, 0.036));
  const fin = new THREE.Mesh(finGeo, mats.nylonAnchor);
  fin.position.y = 0.2;
  anchorGroup.add(fin);

  const slitGeo = trackGeo(disposables, new THREE.BoxGeometry(0.026, 0.92, 0.31));
  const slit = new THREE.Mesh(slitGeo, mats.matteRubber);
  slit.position.y = -0.24;
  anchorGroup.add(slit);

  root.add(anchorGroup);
  parts.push({
    object: anchorGroup,
    basePos: anchorGroup.position.clone(),
    explodeOffset: new THREE.Vector3(-0.24, 0, 0),
  });

  // Parafuso grande Phillips escareado em aço zincado/inox (ao lado direito)
  const screwGroup = new THREE.Group();
  screwGroup.position.set(0.42, 0.82, 0);

  const screwPts = [
    new THREE.Vector2(0.0, -0.78),
    new THREE.Vector2(0.09, -0.4),
    new THREE.Vector2(0.09, 0.62),
    new THREE.Vector2(0.225, 0.74),
    new THREE.Vector2(0.225, 0.78),
    new THREE.Vector2(0.0, 0.78),
  ];
  const screwGeo = trackGeo(disposables, new THREE.LatheGeometry(screwPts, 44));
  screwGroup.add(new THREE.Mesh(screwGeo, mats.brushedSteel));

  const threadPts: THREE.Vector3[] = [];
  const total = 180;
  for (let i = 0; i <= total; i++) {
    const t = i / total;
    const y = -0.68 + t * 1.15;
    const radius = t < 0.22 ? 0.02 + (t / 0.22) * 0.092 : 0.112;
    const a = t * Math.PI * 26;
    threadPts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
  }
  const threadGeo = trackGeo(
    disposables,
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(threadPts), 192, 0.015, 10, false),
  );
  screwGroup.add(new THREE.Mesh(threadGeo, mats.chrome));

  const crossGeo = trackGeo(disposables, new THREE.BoxGeometry(0.18, 0.02, 0.036));
  const c1 = new THREE.Mesh(crossGeo, mats.matteRubber);
  c1.position.y = 0.782;
  screwGroup.add(c1);
  const c2 = new THREE.Mesh(crossGeo, mats.matteRubber);
  c2.position.y = 0.782;
  c2.rotation.y = Math.PI / 2;
  screwGroup.add(c2);

  root.add(screwGroup);
  parts.push({
    object: screwGroup,
    basePos: screwGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0.24, 0, 0),
  });

  enableShadows(root);

  return {
    id: 'anchorScrew',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    cameraTarget: new THREE.Vector3(0, 0.82, 0),
    defaultCamPos: new THREE.Vector3(1.55, 1.4, 2.35),
    detailCamPos: new THREE.Vector3(0.8, 1.3, 1.25),
    topCamPos: new THREE.Vector3(0.01, 2.9, 0.75),
  };
}

/**
 * 11. Suporte de TV de parede articulado em aço carbono pintado a pó
 */
export function buildTvMountModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  const wallGroup = new THREE.Group();
  wallGroup.position.set(0, 0.85, -0.45);
  const standGeo = trackGeo(disposables, new THREE.BoxGeometry(0.75, 0.05, 0.9));
  const stand = new THREE.Mesh(standGeo, mats.matteRubber);
  stand.position.set(0, -0.825, 0.45);
  wallGroup.add(stand);

  const wallShape = makeRoundedRectShape(0.42, 0.94, 0.045);
  const wallGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(wallShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    }),
  );
  wallGeo.center();
  wallGroup.add(new THREE.Mesh(wallGeo, mats.matteRubber));

  const boltGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.036, 0.036, 0.08, 6));
  boltGeo.rotateX(Math.PI / 2);
  const washerGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.055, 0.055, 0.014, 24));
  washerGeo.rotateX(Math.PI / 2);
  for (const [x, y] of [
    [-0.12, 0.34],
    [0.12, 0.34],
    [-0.12, -0.34],
    [0.12, -0.34],
  ]) {
    const washer = new THREE.Mesh(washerGeo, mats.brushedSteel);
    washer.position.set(x, y, 0.035);
    wallGroup.add(washer);
    const bolt = new THREE.Mesh(boltGeo, mats.chrome);
    bolt.position.set(x, y, 0.05);
    wallGroup.add(bolt);
  }
  root.add(wallGroup);

  const armGroup = new THREE.Group();
  armGroup.position.set(0, 0.85, -0.1);
  const armShape = makeRoundedRectShape(0.14, 0.22, 0.03);
  const armGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(armShape, {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    }),
  );
  armGeo.center();

  const arm1 = new THREE.Mesh(armGeo, mats.forgedSteel);
  arm1.position.set(-0.1, 0, -0.12);
  arm1.rotation.y = 0.35;
  armGroup.add(arm1);

  const arm2 = new THREE.Mesh(armGeo, mats.forgedSteel);
  arm2.position.set(0.06, 0, 0.24);
  arm2.rotation.y = -0.35;
  armGroup.add(arm2);

  const hingeGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.044, 0.044, 0.32, 24));
  const hinge = new THREE.Mesh(hingeGeo, mats.chrome);
  hinge.position.set(-0.02, 0, 0.06);
  armGroup.add(hinge);

  root.add(armGroup);
  parts.push({
    object: armGroup,
    basePos: armGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.36),
  });

  const vesaGroup = new THREE.Group();
  vesaGroup.position.set(0, 0.85, 0.36);

  const plateShape = makeRoundedRectShape(0.56, 0.56, 0.05);
  const plateGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(plateShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    }),
  );
  plateGeo.center();
  vesaGroup.add(new THREE.Mesh(plateGeo, mats.matteRubber));

  const xBarGeo = trackGeo(disposables, new THREE.BoxGeometry(1.18, 0.095, 0.036));
  for (const ang of [Math.PI / 4, -Math.PI / 4]) {
    const bar = new THREE.Mesh(xBarGeo, mats.forgedSteel);
    bar.rotation.z = ang;
    bar.position.z = 0.03;
    vesaGroup.add(bar);
  }

  const levelVialGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.024, 0.024, 0.2, 20));
  levelVialGeo.rotateZ(Math.PI / 2);
  const vial = new THREE.Mesh(levelVialGeo, mats.bubbleLiquid);
  vial.position.set(0, 0.22, 0.045);
  vesaGroup.add(vial);

  root.add(vesaGroup);
  parts.push({
    object: vesaGroup,
    basePos: vesaGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.78),
  });

  enableShadows(root);

  return {
    id: 'tvMount',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    defaultExplode: 0.2,
    cameraTarget: new THREE.Vector3(0, 0.85, 0.05),
    defaultCamPos: new THREE.Vector3(1.95, 1.45, 2.15),
    detailCamPos: new THREE.Vector3(0.95, 1.05, 1.35),
    topCamPos: new THREE.Vector3(0.01, 3.0, 0.8),
  };
}

/**
 * 12. Desentupidor de pia (cabo de madeira natural torneado + ventosa de borracha)
 */
export function buildPlungerModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  const cupGroup = new THREE.Group();
  const cupPts = [
    new THREE.Vector2(0.42, 0.0),
    new THREE.Vector2(0.43, 0.055),
    new THREE.Vector2(0.35, 0.16),
    new THREE.Vector2(0.4, 0.26),
    new THREE.Vector2(0.3, 0.36),
    new THREE.Vector2(0.14, 0.48),
    new THREE.Vector2(0.1, 0.56),
    new THREE.Vector2(0.0, 0.56),
  ];
  const cupGeo = trackGeo(disposables, new THREE.LatheGeometry(cupPts, 56));
  cupGroup.add(new THREE.Mesh(cupGeo, mats.matteRubber));

  const ringGeo = trackGeo(disposables, new THREE.TorusGeometry(0.4, 0.02, 16, 48));
  ringGeo.rotateX(Math.PI / 2);
  const ring = new THREE.Mesh(ringGeo, mats.accentPaint);
  ring.position.y = 0.055;
  cupGroup.add(ring);

  root.add(cupGroup);

  const handleGroup = new THREE.Group();
  handleGroup.position.set(0, 1.18, 0);
  const handleGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.048, 0.044, 1.32, 28));
  handleGroup.add(new THREE.Mesh(handleGeo, mats.hardwood));

  const ferruleGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.068, 0.075, 0.1, 28));
  const ferrule = new THREE.Mesh(ferruleGeo, mats.forgedSteel);
  ferrule.position.y = -0.62;
  handleGroup.add(ferrule);

  const tipGeo = trackGeo(disposables, new THREE.SphereGeometry(0.054, 24, 18));
  const tip = new THREE.Mesh(tipGeo, mats.matteRubber);
  tip.position.y = 0.66;
  handleGroup.add(tip);

  root.add(handleGroup);
  parts.push({
    object: handleGroup,
    basePos: handleGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.42, 0),
  });

  enableShadows(root);

  return {
    id: 'plunger',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    cameraTarget: new THREE.Vector3(0, 0.85, 0),
    defaultCamPos: new THREE.Vector3(1.75, 1.35, 2.15),
    detailCamPos: new THREE.Vector3(0.95, 0.6, 1.15),
    topCamPos: new THREE.Vector3(0.01, 3.0, 0.7),
  };
}

/**
 * 13. Fita veda-rosca, o rolinho branco no carretel protetor
 */
export function buildPtfeTapeModel(
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const parts: ExplodablePart[] = [];

  const labelTex = createPtfeLabelTexture(maxAnisotropy);
  extraTextures.push(labelTex);
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    roughness: 0.38,
    metalness: 0.05,
  });
  extraMaterials.push(labelMat);

  const spoolGroup = new THREE.Group();
  spoolGroup.position.set(0, 0.62, 0);

  const standGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.35, 0.4, 0.05, 40));
  const stand = new THREE.Mesh(standGeo, mats.matteRubber);
  stand.position.y = -0.595;
  spoolGroup.add(stand);

  const sideGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.58, 0.58, 0.04, 56));
  sideGeo.rotateX(Math.PI / 2);
  const backFlange = new THREE.Mesh(sideGeo, mats.navyPolymer);
  backFlange.position.z = -0.15;
  spoolGroup.add(backFlange);

  const coreGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.22, 0.22, 0.34, 40));
  coreGeo.rotateX(Math.PI / 2);
  spoolGroup.add(new THREE.Mesh(coreGeo, mats.accentPaint));

  root.add(spoolGroup);

  const tapeGroup = new THREE.Group();
  tapeGroup.position.set(0, 0.62, 0);

  const tapePts = [
    new THREE.Vector2(0.23, -0.12),
    new THREE.Vector2(0.5, -0.12),
    new THREE.Vector2(0.5, 0.12),
    new THREE.Vector2(0.23, 0.12),
  ];
  const tapeGeo = trackGeo(disposables, new THREE.LatheGeometry(tapePts, 56));
  tapeGeo.rotateX(Math.PI / 2);
  tapeGroup.add(new THREE.Mesh(tapeGeo, mats.whitePtfe));

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.49, 0.05, 0),
    new THREE.Vector3(0.62, -0.22, 0.02),
    new THREE.Vector3(0.75, -0.45, 0.06),
  ]);
  const tailGeo = trackGeo(disposables, new THREE.TubeGeometry(tailCurve, 28, 0.012, 6, false));
  tailGeo.scale(1, 1, 9);
  tapeGroup.add(new THREE.Mesh(tailGeo, mats.whitePtfe));

  root.add(tapeGroup);
  parts.push({
    object: tapeGroup,
    basePos: tapeGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.28),
  });

  const frontCapGroup = new THREE.Group();
  frontCapGroup.position.set(0, 0.62, 0.15);
  frontCapGroup.add(new THREE.Mesh(sideGeo, [mats.navyPolymer, labelMat, labelMat]));

  root.add(frontCapGroup);
  parts.push({
    object: frontCapGroup,
    basePos: frontCapGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.56),
  });

  enableShadows(root);

  return {
    id: 'ptfeTape',
    root,
    parts,
    disposables,
    extraMaterials,
    extraTextures,
    defaultExplode: 0.2,
    cameraTarget: new THREE.Vector3(0, 0.62, 0.05),
    defaultCamPos: new THREE.Vector3(1.55, 1.25, 2.05),
    detailCamPos: new THREE.Vector3(0.75, 0.85, 1.25),
    topCamPos: new THREE.Vector3(0.01, 2.7, 0.75),
  };
}

/**
 * 14. Chave de fenda e chave Phillips cruzadas com cabos ergonômicos torneados e pontas usinadas
 */
export function buildCrossedDriversModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  const standGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.55, 0.6, 0.05, 48));
  const stand = new THREE.Mesh(standGeo, mats.matteRubber);
  stand.position.y = 0.025;
  root.add(stand);

  function makeDriver(isPhillips: boolean, gripMat: THREE.Material) {
    const g = new THREE.Group();
    const gripPts = [
      new THREE.Vector2(0.0, -0.32),
      new THREE.Vector2(0.068, -0.31),
      new THREE.Vector2(0.098, -0.23),
      new THREE.Vector2(0.105, -0.09),
      new THREE.Vector2(0.075, 0.03),
      new THREE.Vector2(0.095, 0.14),
      new THREE.Vector2(0.088, 0.25),
      new THREE.Vector2(0.044, 0.29),
      new THREE.Vector2(0.0, 0.29),
    ];
    const gripGeo = trackGeo(disposables, new THREE.LatheGeometry(gripPts, 36));
    const grip = new THREE.Mesh(gripGeo, gripMat);
    grip.position.y = -0.38;
    g.add(grip);

    // 6 nervuras emborrachadas longitudinais no cabo
    const ribGeo = trackGeo(disposables, new THREE.BoxGeometry(0.022, 0.36, 0.022));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rib = new THREE.Mesh(ribGeo, mats.matteRubber);
      rib.position.set(Math.cos(a) * 0.092, -0.45, Math.sin(a) * 0.092);
      rib.rotation.y = -a;
      g.add(rib);
    }

    const shaftGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.024, 0.024, 0.88, 24));
    const shaft = new THREE.Mesh(shaftGeo, mats.chrome);
    shaft.position.y = 0.34;
    g.add(shaft);

    if (isPhillips) {
      const tipConeGeo = trackGeo(disposables, new THREE.ConeGeometry(0.026, 0.09, 16));
      const tipCone = new THREE.Mesh(tipConeGeo, mats.forgedSteel);
      tipCone.position.y = 0.82;
      g.add(tipCone);

      const wingGeo = trackGeo(disposables, new THREE.BoxGeometry(0.048, 0.075, 0.012));
      const w1 = new THREE.Mesh(wingGeo, mats.forgedSteel);
      w1.position.y = 0.8;
      g.add(w1);
      const w2 = new THREE.Mesh(wingGeo, mats.forgedSteel);
      w2.position.y = 0.8;
      w2.rotation.y = Math.PI / 2;
      g.add(w2);
    } else {
      const flatTipGeo = trackGeo(disposables, new THREE.BoxGeometry(0.068, 0.085, 0.014));
      const flatTip = new THREE.Mesh(flatTipGeo, mats.forgedSteel);
      flatTip.position.y = 0.82;
      g.add(flatTip);
    }
    return g;
  }

  const flatDriver = makeDriver(false, mats.accentPaint);
  flatDriver.position.set(-0.04, 0.78, 0.04);
  flatDriver.rotation.z = -0.62;
  root.add(flatDriver);
  parts.push({
    object: flatDriver,
    basePos: flatDriver.position.clone(),
    explodeOffset: new THREE.Vector3(-0.22, 0.12, 0.14),
  });

  const phillipsDriver = makeDriver(true, mats.navyPolymer);
  phillipsDriver.position.set(0.04, 0.78, -0.04);
  phillipsDriver.rotation.z = 0.62;
  root.add(phillipsDriver);
  parts.push({
    object: phillipsDriver,
    basePos: phillipsDriver.position.clone(),
    explodeOffset: new THREE.Vector3(0.22, 0.12, -0.14),
  });

  enableShadows(root);

  return {
    id: 'crossedDrivers',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    cameraTarget: new THREE.Vector3(0, 0.78, 0),
    defaultCamPos: new THREE.Vector3(0.35, 1.1, 2.35),
    detailCamPos: new THREE.Vector3(0.15, 1.05, 1.25),
    topCamPos: new THREE.Vector3(0.01, 2.8, 0.75),
  };
}

/**
 * 15. Nível de bolha amarelo profissional em alumínio perfil I com bolhas acrílicas reais
 */
export function buildSpiritLevelModel(
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const parts: ExplodablePart[] = [];

  const scaleTex = createLevelScaleTexture(maxAnisotropy);
  extraTextures.push(scaleTex);
  const scaleMat = new THREE.MeshStandardMaterial({
    map: scaleTex,
    roughness: 0.32,
    metalness: 0.32,
  });
  extraMaterials.push(scaleMat);

  // Perfil I real em alumínio extrudado amarelo
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 0.22, 0);

  const iBeamShape = new THREE.Shape();
  iBeamShape.moveTo(-0.075, -0.18);
  iBeamShape.lineTo(0.075, -0.18);
  iBeamShape.lineTo(0.075, -0.125);
  iBeamShape.lineTo(0.032, -0.125);
  iBeamShape.lineTo(0.032, 0.125);
  iBeamShape.lineTo(0.075, 0.125);
  iBeamShape.lineTo(0.075, 0.18);
  iBeamShape.lineTo(-0.075, 0.18);
  iBeamShape.lineTo(-0.075, 0.125);
  iBeamShape.lineTo(-0.032, 0.125);
  iBeamShape.lineTo(-0.032, -0.125);
  iBeamShape.lineTo(-0.075, -0.125);
  iBeamShape.closePath();

  const beamGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(iBeamShape, {
      depth: 2.08,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
    }),
  );
  beamGeo.center();
  beamGeo.rotateY(Math.PI / 2);
  beamGroup.add(new THREE.Mesh(beamGeo, mats.yellowAluminum));

  // Régua superior graduada
  const rulerGeo = trackGeo(disposables, new THREE.PlaneGeometry(1.96, 0.13));
  const ruler = new THREE.Mesh(rulerGeo, scaleMat);
  ruler.rotation.x = -Math.PI / 2;
  ruler.position.y = 0.189;
  beamGroup.add(ruler);

  // Empunhaduras emborrachadas nos vãos
  const gripGeo = trackGeo(disposables, new THREE.BoxGeometry(0.34, 0.16, 0.155));
  for (const x of [-0.5, 0.5]) {
    const grip = new THREE.Mesh(gripGeo, mats.matteRubber);
    grip.position.x = x;
    beamGroup.add(grip);
  }

  root.add(beamGroup);

  // Ponteiras protetoras antichoque nas extremidades
  const capsGroup = new THREE.Group();
  capsGroup.position.set(0, 0.22, 0);
  const capShape = makeRoundedRectShape(0.175, 0.39, 0.03);
  const capGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(capShape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    }),
  );
  capGeo.center();
  capGeo.rotateY(Math.PI / 2);
  for (const x of [-1.08, 1.08]) {
    const cap = new THREE.Mesh(capGeo, mats.matteRubber);
    cap.position.x = x;
    capsGroup.add(cap);
  }
  root.add(capsGroup);
  parts.push({
    object: capsGroup,
    basePos: capsGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.22, 0),
  });

  // 3 ampolas acrílicas com líquido verde-limão e bolha de ar visível
  const vialsGroup = new THREE.Group();
  vialsGroup.position.set(0, 0.22, 0);

  const windowGeo = trackGeo(disposables, new THREE.BoxGeometry(0.22, 0.12, 0.16));
  const vialGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.036, 0.036, 0.18, 24));
  const bubbleGeo = trackGeo(disposables, new THREE.SphereGeometry(0.024, 16, 12));

  const centerWin = new THREE.Mesh(windowGeo, mats.matteRubber);
  centerWin.position.y = 0.14;
  vialsGroup.add(centerWin);
  const centerVial = new THREE.Mesh(vialGeo, mats.bubbleLiquid);
  centerVial.rotation.z = Math.PI / 2;
  centerVial.position.y = 0.14;
  vialsGroup.add(centerVial);
  const centerBubble = new THREE.Mesh(bubbleGeo, mats.whiteCeramic);
  centerBubble.position.set(0, 0.155, 0.01);
  vialsGroup.add(centerBubble);

  for (const [x, rotZ] of [
    [-0.84, 0],
    [0.84, Math.PI / 4],
  ] as const) {
    const win = new THREE.Mesh(windowGeo, mats.matteRubber);
    win.position.x = x;
    win.rotation.z = rotZ;
    vialsGroup.add(win);

    const v = new THREE.Mesh(vialGeo, mats.bubbleLiquid);
    v.position.x = x;
    v.rotation.z = rotZ;
    vialsGroup.add(v);
  }

  root.add(vialsGroup);
  parts.push({
    object: vialsGroup,
    basePos: vialsGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.42, 0),
  });

  enableShadows(root);

  return {
    id: 'spiritLevel',
    root,
    parts,
    disposables,
    extraMaterials,
    extraTextures,
    cameraTarget: new THREE.Vector3(0, 0.28, 0),
    defaultCamPos: new THREE.Vector3(0.95, 1.15, 2.35),
    detailCamPos: new THREE.Vector3(0.2, 0.72, 1.05),
    topCamPos: new THREE.Vector3(0.01, 2.5, 0.45),
  };
}
