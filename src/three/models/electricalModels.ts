import * as THREE from 'three';
import { type WorkshopMaterials } from '../materials';
import { createBreakerFaceTexture, createMultimeterScreenTexture } from '../textures';
import {
  enableShadows,
  makeRoundedRectShape,
  trackGeo,
  type BuiltModel,
  type ExplodablePart,
} from './shared';

/**
 * 8. Disjuntor DIN do quadro de energia
 */
export function buildBreakerModel(
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const parts: ExplodablePart[] = [];

  const faceTex = createBreakerFaceTexture(maxAnisotropy);
  extraTextures.push(faceTex);

  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.35,
    metalness: 0.05,
  });
  extraMaterials.push(faceMat);

  // Carcaça DIN branca moldada (apoiada em y=0)
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, 0.76, 0);

  const mainGeo = trackGeo(disposables, new THREE.BoxGeometry(0.46, 1.52, 0.74));
  bodyGroup.add(new THREE.Mesh(mainGeo, mats.whiteCeramic));

  // Degrau frontal do disjuntor
  const noseGeo = trackGeo(disposables, new THREE.BoxGeometry(0.45, 0.72, 0.32));
  const nose = new THREE.Mesh(noseGeo, [
    mats.whiteCeramic,
    mats.whiteCeramic,
    mats.whiteCeramic,
    mats.whiteCeramic,
    faceMat,
    mats.whiteCeramic,
  ]);
  nose.position.set(0, 0.02, 0.38);
  bodyGroup.add(nose);

  // Trava traseira para trilho DIN
  const clipGeo = trackGeo(disposables, new THREE.BoxGeometry(0.32, 0.36, 0.12));
  const clip = new THREE.Mesh(clipGeo, mats.navyPolymer);
  clip.position.set(0, -0.45, -0.4);
  bodyGroup.add(clip);

  root.add(bodyGroup);

  // Alavanca laranja de acionamento (ON / OFF)
  const toggleGroup = new THREE.Group();
  toggleGroup.position.set(0, 0.78, 0.56);
  const toggleShape = makeRoundedRectShape(0.32, 0.14, 0.04);
  const toggleGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(toggleShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    }),
  );
  toggleGeo.center();
  const toggleMesh = new THREE.Mesh(toggleGeo, mats.accentPaint);
  toggleMesh.rotation.x = -0.35;
  toggleMesh.position.z = 0.06;
  toggleGroup.add(toggleMesh);

  root.add(toggleGroup);
  parts.push({
    object: toggleGroup,
    basePos: toggleGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.32),
  });

  // Bornes metálicos superior e inferior com parafusos de latão
  const terminalsGroup = new THREE.Group();
  terminalsGroup.position.set(0, 0.76, 0.22);
  const blockGeo = trackGeo(disposables, new THREE.BoxGeometry(0.28, 0.18, 0.24));
  const screwGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.065, 0.065, 0.1, 20));
  screwGeo.rotateX(Math.PI / 2);

  const slotGeo = trackGeo(disposables, new THREE.BoxGeometry(0.11, 0.016, 0.02));
  for (const y of [0.58, -0.58]) {
    const block = new THREE.Mesh(blockGeo, mats.brushedSteel);
    block.position.set(0, y, 0);
    terminalsGroup.add(block);

    const screw = new THREE.Mesh(screwGeo, mats.brass);
    screw.position.set(0, y, 0.14);
    terminalsGroup.add(screw);

    const slot = new THREE.Mesh(slotGeo, mats.matteRubber);
    slot.position.set(0, y, 0.19);
    terminalsGroup.add(slot);
  }

  root.add(terminalsGroup);
  parts.push({
    object: terminalsGroup,
    basePos: terminalsGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.44),
  });

  enableShadows(root);

  return {
    id: 'breaker',
    root,
    parts,
    disposables,
    extraMaterials,
    extraTextures,
    cameraTarget: new THREE.Vector3(0, 0.76, 0.1),
    defaultCamPos: new THREE.Vector3(1.65, 1.25, 2.05),
    detailCamPos: new THREE.Vector3(0.85, 0.95, 1.3),
    topCamPos: new THREE.Vector3(0.01, 2.9, 0.75),
  };
}

/**
 * 9. Multímetro digital para a parte elétrica (com visor LCD, seletor e pontas de prova)
 */
export function buildMultimeterModel(
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const parts: ExplodablePart[] = [];

  const screenTex = createMultimeterScreenTexture(maxAnisotropy);
  extraTextures.push(screenTex);
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    roughness: 0.22,
    metalness: 0.04,
  });
  extraMaterials.push(screenMat);

  // Capa emborrachada laranja + corpo azul-marinho (apoiado em y=0)
  const holsterGroup = new THREE.Group();
  holsterGroup.position.set(0, 0.88, 0);

  const holsterShape = makeRoundedRectShape(0.96, 1.72, 0.14);
  const holsterGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(holsterShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    }),
  );
  holsterGeo.center();
  holsterGroup.add(new THREE.Mesh(holsterGeo, mats.accentPaint));

  const bodyShape = makeRoundedRectShape(0.82, 1.56, 0.09);
  const bodyGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    }),
  );
  bodyGeo.center();
  const body = new THREE.Mesh(bodyGeo, mats.navyPolymer);
  body.position.z = 0.04;
  holsterGroup.add(body);

  // Visor LCD nítido + acrílico protetor
  const lcdGeo = trackGeo(disposables, new THREE.PlaneGeometry(0.64, 0.4));
  const lcd = new THREE.Mesh(lcdGeo, screenMat);
  lcd.position.set(0, 0.44, 0.223);
  holsterGroup.add(lcd);

  const lcdLensGeo = trackGeo(disposables, new THREE.PlaneGeometry(0.65, 0.41));
  const lcdLens = new THREE.Mesh(lcdLensGeo, mats.clearBlister);
  lcdLens.position.set(0, 0.44, 0.229);
  lcdLens.renderOrder = 3;
  holsterGroup.add(lcdLens);

  // 3 entradas de bornes (10A, COM, VΩmA) com anel metálico interno
  const jackRingGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.062, 0.062, 0.04, 24));
  jackRingGeo.rotateX(Math.PI / 2);
  const jackCoreGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.032, 0.032, 0.046, 18));
  jackCoreGeo.rotateX(Math.PI / 2);
  for (const [x, mat] of [
    [-0.24, mats.redLead],
    [0, mats.matteRubber],
    [0.24, mats.redLead],
  ] as const) {
    const jack = new THREE.Mesh(jackRingGeo, mat);
    jack.position.set(x, -0.56, 0.21);
    holsterGroup.add(jack);

    const jackCore = new THREE.Mesh(jackCoreGeo, mats.brass);
    jackCore.position.set(x, -0.56, 0.212);
    holsterGroup.add(jackCore);
  }

  root.add(holsterGroup);

  // Botão seletor rotativo central com ponteiro recartilhado
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0, 0.82, 0.23);
  const dialDiscGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.24, 0.26, 0.08, 36));
  dialDiscGeo.rotateX(Math.PI / 2);
  dialGroup.add(new THREE.Mesh(dialDiscGeo, mats.matteRubber));

  const dialNotchGeo = trackGeo(disposables, new THREE.BoxGeometry(0.018, 0.028, 0.07));
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const notch = new THREE.Mesh(dialNotchGeo, mats.forgedSteel);
    notch.position.set(Math.cos(angle) * 0.245, Math.sin(angle) * 0.245, 0);
    notch.rotation.z = angle;
    dialGroup.add(notch);
  }

  const pointerGeo = trackGeo(disposables, new THREE.BoxGeometry(0.065, 0.42, 0.075));
  const pointer = new THREE.Mesh(pointerGeo, mats.accentPaint);
  pointer.position.z = 0.04;
  pointer.rotation.z = -0.55;
  dialGroup.add(pointer);

  root.add(dialGroup);
  parts.push({
    object: dialGroup,
    basePos: dialGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.3),
  });

  // Pontas de prova vermelha e preta com cabos curvos
  const probesGroup = new THREE.Group();
  probesGroup.position.set(0, 0.32, 0.24);

  for (const [side, mat, jackX] of [
    [-1, mats.matteRubber, 0],
    [1, mats.redLead, 0.24],
  ] as const) {
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(jackX, 0, 0),
      new THREE.Vector3(jackX + side * 0.3, -0.25, 0.14),
      new THREE.Vector3(side * 0.72, -0.1, 0.1),
      new THREE.Vector3(side * 0.75, 0.35, 0.05),
    ]);
    const cableGeo = trackGeo(
      disposables,
      new THREE.TubeGeometry(cableCurve, 36, 0.018, 10, false),
    );
    probesGroup.add(new THREE.Mesh(cableGeo, mat));

    const gripGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.036, 0.042, 0.44, 18));
    const grip = new THREE.Mesh(gripGeo, mat);
    grip.position.set(side * 0.75, 0.56, 0.05);
    probesGroup.add(grip);

    const tipGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.004, 0.014, 0.16, 12));
    const tip = new THREE.Mesh(tipGeo, mats.chrome);
    tip.position.set(side * 0.75, 0.85, 0.05);
    probesGroup.add(tip);
  }

  root.add(probesGroup);
  parts.push({
    object: probesGroup,
    basePos: probesGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.48),
  });

  enableShadows(root);

  return {
    id: 'multimeter',
    root,
    parts,
    disposables,
    extraMaterials,
    extraTextures,
    cameraTarget: new THREE.Vector3(0, 0.86, 0.08),
    defaultCamPos: new THREE.Vector3(1.55, 1.32, 2.4),
    detailCamPos: new THREE.Vector3(0.65, 1.15, 1.35),
    topCamPos: new THREE.Vector3(0.01, 3.0, 0.9),
  };
}
