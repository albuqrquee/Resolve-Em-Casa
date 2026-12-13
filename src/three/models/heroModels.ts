import * as THREE from 'three';
import { type WorkshopMaterials } from '../materials';
import {
  buildHelicalCoilGeometry,
  enableShadows,
  makeRoundedRectShape,
  trackGeo,
  type BuiltModel,
  type ExplodablePart,
} from './shared';

/**
 * Perfil real de cabeça de martelo de orelha forjada (ExtrudeGeometry com chanfro)
 */
function createHammerHeadGeometry(disposables: THREE.BufferGeometry[]): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.06, -0.045);
  s.lineTo(0.05, -0.045);
  s.lineTo(0.09, -0.032);
  s.lineTo(0.155, -0.052);
  s.lineTo(0.155, 0.052);
  s.lineTo(0.09, 0.032);
  s.lineTo(0.05, 0.048);
  s.lineTo(-0.045, 0.048);
  // Curva da orelha saca-pregos
  s.quadraticCurveTo(-0.135, 0.048, -0.185, -0.058);
  s.lineTo(-0.155, -0.068);
  s.quadraticCurveTo(-0.105, 0.01, -0.06, -0.005);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.072,
    bevelEnabled: true,
    bevelThickness: 0.009,
    bevelSize: 0.009,
    bevelSegments: 3,
  });
  geo.center();
  return trackGeo(disposables, geo);
}

/**
 * Perfil real de mordente e cabo de alicate forjado
 */
function createPliersHalfGeometry(disposables: THREE.BufferGeometry[]): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // Mordente fino até a articulação
  s.moveTo(0.24, 0.004);
  s.lineTo(0.24, 0.024);
  s.lineTo(0.09, 0.048);
  s.lineTo(-0.02, 0.046);
  s.lineTo(-0.04, 0.022);
  s.lineTo(0.08, 0.014);
  s.lineTo(0.15, 0.004);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
  });
  geo.center();
  return trackGeo(disposables, geo);
}

/**
 * Cabo ergonômico torneado de chave de fenda
 */
function createScrewdriverHandleGeometry(
  disposables: THREE.BufferGeometry[],
  scale = 1,
): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, -0.15 * scale),
    new THREE.Vector2(0.032 * scale, -0.145 * scale),
    new THREE.Vector2(0.048 * scale, -0.11 * scale),
    new THREE.Vector2(0.052 * scale, -0.04 * scale),
    new THREE.Vector2(0.038 * scale, 0.01 * scale),
    new THREE.Vector2(0.049 * scale, 0.07 * scale),
    new THREE.Vector2(0.045 * scale, 0.125 * scale),
    new THREE.Vector2(0.024 * scale, 0.145 * scale),
    new THREE.Vector2(0.0, 0.145 * scale),
  ];
  return trackGeo(disposables, new THREE.LatheGeometry(pts, 32));
}

/**
 * 1. Chuveiro elétrico completo, com a resistência aparecendo claramente
 */
export function buildShowerModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Suporte de parede + cano cromado
  const standGroup = new THREE.Group();
  const baseDiscGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.56, 0.6, 0.055, 56));
  const baseDisc = new THREE.Mesh(baseDiscGeo, mats.matteRubber);
  baseDisc.position.y = 0.0275;
  standGroup.add(baseDisc);

  const poleGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.04, 0.04, 2.04, 24));
  const pole = new THREE.Mesh(poleGeo, mats.forgedSteel);
  pole.position.set(0, 1.02, -1.24);
  standGroup.add(pole);

  const flangePts = [
    new THREE.Vector2(0.075, 0),
    new THREE.Vector2(0.28, 0),
    new THREE.Vector2(0.26, 0.045),
    new THREE.Vector2(0.11, 0.085),
    new THREE.Vector2(0.075, 0.14),
  ];
  const flangeGeo = trackGeo(disposables, new THREE.LatheGeometry(flangePts, 48));
  flangeGeo.rotateX(Math.PI / 2);
  const flange = new THREE.Mesh(flangeGeo, mats.chrome);
  flange.position.set(0, 2.02, -1.22);
  standGroup.add(flange);

  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.02, -1.2),
    new THREE.Vector3(0, 2.02, -0.35),
    new THREE.Vector3(0, 1.98, -0.1),
    new THREE.Vector3(0, 1.78, 0.0),
  ]);
  const armGeo = trackGeo(disposables, new THREE.TubeGeometry(armCurve, 44, 0.064, 24, false));
  standGroup.add(new THREE.Mesh(armGeo, mats.chrome));
  root.add(standGroup);

  // Domo superior do chuveiro + seletor de temperatura + LED piloto
  const domeGroup = new THREE.Group();
  domeGroup.position.set(0, 1.4, 0);
  const domePts = [
    new THREE.Vector2(0.068, 0.43),
    new THREE.Vector2(0.14, 0.37),
    new THREE.Vector2(0.49, 0.25),
    new THREE.Vector2(0.69, 0.1),
    new THREE.Vector2(0.72, 0.0),
    new THREE.Vector2(0.66, 0.0),
    new THREE.Vector2(0.63, 0.08),
    new THREE.Vector2(0.068, 0.08),
  ];
  const domeGeo = trackGeo(disposables, new THREE.LatheGeometry(domePts, 64));
  domeGroup.add(new THREE.Mesh(domeGeo, mats.whiteCeramic));

  const collarGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.145, 0.165, 0.14, 40));
  const collar = new THREE.Mesh(collarGeo, mats.brass);
  collar.position.y = 0.37;
  domeGroup.add(collar);

  const dialShape = makeRoundedRectShape(0.24, 0.075, 0.025);
  const dialGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(dialShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    }),
  );
  dialGeo.center();
  const dial = new THREE.Mesh(dialGeo, mats.accentPaint);
  dial.position.set(0.37, 0.28, 0.18);
  dial.rotation.set(0, 0.45, -0.25);
  domeGroup.add(dial);

  const wireRedGeo = trackGeo(
    disposables,
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.08, 0.38, -0.14),
        new THREE.Vector3(-0.14, 0.44, -0.34),
      ]),
      18,
      0.015,
      12,
      false,
    ),
  );
  const wireBlueGeo = trackGeo(
    disposables,
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.08, 0.38, -0.14),
        new THREE.Vector3(0.14, 0.44, -0.34),
      ]),
      18,
      0.015,
      12,
      false,
    ),
  );
  domeGroup.add(new THREE.Mesh(wireRedGeo, mats.redLead));
  domeGroup.add(new THREE.Mesh(wireBlueGeo, mats.navyPolymer));

  root.add(domeGroup);
  parts.push({
    object: domeGroup,
    basePos: domeGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.38, 0),
  });

  // Câmara interna recortada + anel de vedação em borracha nitrílica
  const chamberGroup = new THREE.Group();
  chamberGroup.position.set(0, 1.32, 0);
  const chamberGeo = trackGeo(
    disposables,
    new THREE.CylinderGeometry(0.58, 0.56, 0.18, 48, 1, true, Math.PI * 0.25, Math.PI * 1.5),
  );
  chamberGroup.add(new THREE.Mesh(chamberGeo, mats.navyPolymer));

  const oringGeo = trackGeo(disposables, new THREE.TorusGeometry(0.62, 0.022, 18, 56));
  oringGeo.rotateX(Math.PI / 2);
  const oring = new THREE.Mesh(oringGeo, mats.matteRubber);
  oring.position.y = -0.08;
  chamberGroup.add(oring);

  root.add(chamberGroup);
  parts.push({
    object: chamberGroup,
    basePos: chamberGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.12, 0),
  });

  // Resistência espiralada em níquel-cromo com terminais de latão usinados
  const coilGroup = new THREE.Group();
  coilGroup.position.set(0, 1.15, 0);
  const coilGeo = trackGeo(
    disposables,
    buildHelicalCoilGeometry(0.36, 0.056, 14, Math.PI * 1.72, 0.015),
  );
  coilGroup.add(new THREE.Mesh(coilGeo, mats.nichrome));

  const postGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.026, 0.026, 0.18, 20));
  const nutGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.038, 0.038, 0.03, 6));
  for (const angle of [0, 2.65, 5.25]) {
    const post = new THREE.Mesh(postGeo, mats.brass);
    post.position.set(Math.cos(angle) * 0.36, 0.07, Math.sin(angle) * 0.36);
    coilGroup.add(post);

    const nut = new THREE.Mesh(nutGeo, mats.brass);
    nut.position.set(Math.cos(angle) * 0.36, 0.14, Math.sin(angle) * 0.36);
    coilGroup.add(nut);
  }

  root.add(coilGroup);
  parts.push({
    object: coilGroup,
    basePos: coilGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.18, 0),
  });

  // Espalhador inferior com 36 bicos de silicone
  const plateGroup = new THREE.Group();
  plateGroup.position.set(0, 0.92, 0);
  const plateGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.69, 0.63, 0.065, 56));
  plateGroup.add(new THREE.Mesh(plateGeo, mats.whiteCeramic));

  const bezelGeo = trackGeo(disposables, new THREE.TorusGeometry(0.67, 0.025, 18, 56));
  bezelGeo.rotateX(Math.PI / 2);
  const bezel = new THREE.Mesh(bezelGeo, mats.chrome);
  bezel.position.y = 0.02;
  plateGroup.add(bezel);

  const nozzleGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.014, 0.019, 0.038, 12));
  const nozzles = new THREE.InstancedMesh(nozzleGeo, mats.matteRubber, 36);
  const dummy = new THREE.Object3D();
  let idx = 0;
  for (let ring = 0; ring < 3; ring++) {
    const count = ring === 0 ? 6 : ring === 1 ? 12 : 18;
    const radius = ring === 0 ? 0.16 : ring === 1 ? 0.34 : 0.51;
    for (let j = 0; j < count && idx < 36; j++) {
      const a = (j / count) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * radius, -0.042, Math.sin(a) * radius);
      dummy.updateMatrix();
      nozzles.setMatrixAt(idx++, dummy.matrix);
    }
  }
  nozzles.instanceMatrix.needsUpdate = true;
  nozzles.computeBoundingSphere();
  plateGroup.add(nozzles);

  root.add(plateGroup);
  parts.push({
    object: plateGroup,
    basePos: plateGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.52, 0),
  });

  enableShadows(root);

  return {
    id: 'shower',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    defaultExplode: 0.45,
    cameraTarget: new THREE.Vector3(0, 1.15, -0.1),
    defaultCamPos: new THREE.Vector3(2.2, 1.55, 2.45),
    detailCamPos: new THREE.Vector3(1.1, 1.05, 1.2),
    topCamPos: new THREE.Vector3(0.01, 3.5, 0.8),
  };
}

/**
 * 2. Furadeira profissional laranja, com ventilação real, empunhadura TPE e broca helicoidal dupla
 */
export function buildDrillModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, 1.15, 0);

  // Carcaça do motor torneada com degraus ergonômicos
  const barrelPts = [
    new THREE.Vector2(0.0, -0.58),
    new THREE.Vector2(0.18, -0.56),
    new THREE.Vector2(0.235, -0.46),
    new THREE.Vector2(0.245, -0.15),
    new THREE.Vector2(0.235, 0.22),
    new THREE.Vector2(0.215, 0.36),
    new THREE.Vector2(0.168, 0.43),
    new THREE.Vector2(0.0, 0.43),
  ];
  const barrelGeo = trackGeo(disposables, new THREE.LatheGeometry(barrelPts, 48));
  barrelGeo.rotateX(Math.PI / 2);
  bodyGroup.add(new THREE.Mesh(barrelGeo, mats.accentPaint));

  // Frisos laterais e proteção traseira em borracha TPE
  const overmoldShape = makeRoundedRectShape(0.42, 0.14, 0.05);
  const overmoldGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(overmoldShape, {
      depth: 0.495,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    }),
  );
  overmoldGeo.center();
  overmoldGeo.rotateY(Math.PI / 2);
  const overmold = new THREE.Mesh(overmoldGeo, mats.matteRubber);
  overmold.position.set(0, -0.02, -0.18);
  bodyGroup.add(overmold);

  // Aletas de ventilação do motor (InstancedMesh)
  const ventGeo = trackGeo(disposables, new THREE.BoxGeometry(0.51, 0.018, 0.04));
  const vents = new THREE.InstancedMesh(ventGeo, mats.matteRubber, 8);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 8; i++) {
    dummy.position.set(0, 0.04 + (i % 2) * 0.045, -0.44 + Math.floor(i / 2) * 0.06);
    dummy.updateMatrix();
    vents.setMatrixAt(i, dummy.matrix);
  }
  vents.instanceMatrix.needsUpdate = true;
  vents.computeBoundingSphere();
  bodyGroup.add(vents);

  // Empunhadura ergonômica com revestimento emborrachado
  const gripShape = makeRoundedRectShape(0.19, 0.72, 0.055);
  const gripGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(gripShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.024,
      bevelSegments: 3,
    }),
  );
  gripGeo.center();
  gripGeo.rotateY(Math.PI / 2);
  const grip = new THREE.Mesh(gripGeo, mats.matteRubber);
  grip.position.set(0, -0.46, -0.14);
  grip.rotation.x = 0.21;
  bodyGroup.add(grip);

  // Gatilho + seletor de sentido
  const trigShape = makeRoundedRectShape(0.11, 0.15, 0.025);
  const trigGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(trigShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    }),
  );
  trigGeo.center();
  trigGeo.rotateY(Math.PI / 2);
  const trigger = new THREE.Mesh(trigGeo, mats.forgedSteel);
  trigger.position.set(0, -0.22, 0.05);
  bodyGroup.add(trigger);

  const revGeo = trackGeo(disposables, new THREE.BoxGeometry(0.28, 0.045, 0.055));
  const rev = new THREE.Mesh(revGeo, mats.navyPolymer);
  rev.position.set(0, -0.11, -0.05);
  bodyGroup.add(rev);

  root.add(bodyGroup);
  parts.push({
    object: bodyGroup,
    basePos: bodyGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.14, 0),
  });

  // Colar de ajuste de torque (24 ranhuras usinadas)
  const clutchGroup = new THREE.Group();
  clutchGroup.position.set(0, 1.15, 0.56);
  const clutchGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.185, 0.205, 0.22, 44));
  clutchGeo.rotateX(Math.PI / 2);
  clutchGroup.add(new THREE.Mesh(clutchGeo, mats.matteRubber));

  const ribGeo = trackGeo(disposables, new THREE.BoxGeometry(0.018, 0.018, 0.18));
  const ribs = new THREE.InstancedMesh(ribGeo, mats.brushedSteel, 24);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.195, Math.sin(a) * 0.195, 0);
    dummy.rotation.set(0, 0, a);
    dummy.updateMatrix();
    ribs.setMatrixAt(i, dummy.matrix);
  }
  ribs.instanceMatrix.needsUpdate = true;
  ribs.computeBoundingSphere();
  clutchGroup.add(ribs);

  root.add(clutchGroup);
  parts.push({
    object: clutchGroup,
    basePos: clutchGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.14, 0.3),
  });

  // Mandril metálico recartilhado com 3 castanhas
  const chuckGroup = new THREE.Group();
  chuckGroup.position.set(0, 1.15, 0.85);
  const chuckPts = [
    new THREE.Vector2(0.04, -0.18),
    new THREE.Vector2(0.165, -0.16),
    new THREE.Vector2(0.172, 0.05),
    new THREE.Vector2(0.128, 0.18),
    new THREE.Vector2(0.048, 0.22),
    new THREE.Vector2(0.04, 0.22),
  ];
  const chuckGeo = trackGeo(disposables, new THREE.LatheGeometry(chuckPts, 44));
  chuckGeo.rotateX(Math.PI / 2);
  chuckGroup.add(new THREE.Mesh(chuckGeo, mats.forgedSteel));

  const ringGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.175, 0.175, 0.06, 40));
  ringGeo.rotateX(Math.PI / 2);
  const ring = new THREE.Mesh(ringGeo, mats.brushedSteel);
  ring.position.z = -0.02;
  chuckGroup.add(ring);

  const jawGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.018, 0.03, 0.14, 16));
  jawGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const jaw = new THREE.Mesh(jawGeo, mats.chrome);
    jaw.position.set(Math.cos(a) * 0.042, Math.sin(a) * 0.042, 0.21);
    chuckGroup.add(jaw);
  }

  root.add(chuckGroup);
  parts.push({
    object: chuckGroup,
    basePos: chuckGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.14, 0.6),
  });

  // Broca helicoidal dupla em aço rápido (HSS)
  const bitGroup = new THREE.Group();
  bitGroup.position.set(0, 1.15, 1.38);
  const shankGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.028, 0.028, 0.72, 24));
  shankGeo.rotateX(Math.PI / 2);
  bitGroup.add(new THREE.Mesh(shankGeo, mats.forgedSteel));

  const tipGeo = trackGeo(disposables, new THREE.ConeGeometry(0.028, 0.065, 24));
  tipGeo.rotateX(Math.PI / 2);
  const tip = new THREE.Mesh(tipGeo, mats.chrome);
  tip.position.z = 0.39;
  bitGroup.add(tip);

  for (const phase of [0, Math.PI]) {
    const flutePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const z = -0.15 + t * 0.5;
      const a = phase + t * Math.PI * 9;
      flutePts.push(new THREE.Vector3(Math.cos(a) * 0.03, Math.sin(a) * 0.03, z));
    }
    const fluteGeo = trackGeo(
      disposables,
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(flutePts), 96, 0.0085, 8, false),
    );
    bitGroup.add(new THREE.Mesh(fluteGeo, mats.chrome));
  }

  root.add(bitGroup);
  parts.push({
    object: bitGroup,
    basePos: bitGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.14, 1.0),
  });

  // Bateria Li-Ion encaixada na base (y=0) com travas laterais e indicador de carga
  const batteryGroup = new THREE.Group();
  batteryGroup.position.set(0, 0.17, -0.18);
  const batShape = makeRoundedRectShape(0.42, 0.56, 0.06);
  const batGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(batShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    }),
  );
  batGeo.center();
  batGeo.rotateX(Math.PI / 2);
  batteryGroup.add(new THREE.Mesh(batGeo, mats.matteRubber));

  const ledGeo = trackGeo(disposables, new THREE.BoxGeometry(0.12, 0.025, 0.03));
  const led = new THREE.Mesh(ledGeo, mats.amberLed);
  led.position.set(0, 0.13, 0.295);
  batteryGroup.add(led);

  const latchGeo = trackGeo(disposables, new THREE.BoxGeometry(0.47, 0.065, 0.11));
  const latch = new THREE.Mesh(latchGeo, mats.accentPaint);
  latch.position.set(0, 0.08, 0.05);
  batteryGroup.add(latch);

  root.add(batteryGroup);
  parts.push({
    object: batteryGroup,
    basePos: batteryGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.15, -0.12),
  });

  enableShadows(root);

  return {
    id: 'drill',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    defaultExplode: 0,
    cameraTarget: new THREE.Vector3(0, 0.9, 0.35),
    defaultCamPos: new THREE.Vector3(2.35, 1.55, 2.45),
    detailCamPos: new THREE.Vector3(1.15, 1.25, 1.65),
    topCamPos: new THREE.Vector3(0.01, 3.5, 0.7),
  };
}

/**
 * 3. Caixa de ferramentas aberta com ferramentas forjadas realistas (martelo, alicate e chave de fenda)
 */
export function buildToolboxModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Base reforçada com nervuras estruturais
  const tubGroup = new THREE.Group();
  tubGroup.position.set(0, 0.27, 0);
  const tubShape = makeRoundedRectShape(1.66, 0.84, 0.06);
  const tubGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(tubShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    }),
  );
  tubGeo.center();
  tubGeo.rotateX(Math.PI / 2);
  tubGroup.add(new THREE.Mesh(tubGeo, mats.navyPolymer));

  // Nervuras verticais externas de reforço
  const ribGeo = trackGeo(disposables, new THREE.BoxGeometry(0.05, 0.38, 0.89));
  for (const x of [-0.62, -0.22, 0.22, 0.62]) {
    const rib = new THREE.Mesh(ribGeo, mats.matteRubber);
    rib.position.set(x, -0.02, 0);
    tubGroup.add(rib);
  }

  const innerGeo = trackGeo(disposables, new THREE.BoxGeometry(1.52, 0.14, 0.7));
  const inner = new THREE.Mesh(innerGeo, mats.matteRubber);
  inner.position.y = 0.22;
  tubGroup.add(inner);

  // Fechos de pressão metálicos frontais
  const latchGeo = trackGeo(disposables, new THREE.BoxGeometry(0.14, 0.19, 0.05));
  for (const x of [-0.46, 0.46]) {
    const latch = new THREE.Mesh(latchGeo, mats.brushedSteel);
    latch.position.set(x, 0.15, 0.455);
    tubGroup.add(latch);
  }
  root.add(tubGroup);

  // Bandeja interna organizadora com divisórias
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, 0.56, 0);
  const trayShape = makeRoundedRectShape(1.5, 0.68, 0.04);
  const trayGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(trayShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    }),
  );
  trayGeo.center();
  trayGeo.rotateX(Math.PI / 2);
  trayGroup.add(new THREE.Mesh(trayGeo, mats.matteRubber));
  root.add(trayGroup);
  parts.push({
    object: trayGroup,
    basePos: trayGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.34, 0),
  });

  // Ferramentas reais dentro da caixa aberta: Martelo forjado, Alicate articulado e Chave de fenda
  const toolsGroup = new THREE.Group();
  toolsGroup.position.set(0, 0.69, 0);

  // A) Martelo de orelha real (cabo torneado em madeira + cabeça forjada curva)
  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(-0.22, 0.02, -0.2);
  hammerGroup.rotation.z = Math.PI / 2;
  hammerGroup.rotation.y = 0.1;
  const handlePts = [
    new THREE.Vector2(0.0, -0.44),
    new THREE.Vector2(0.042, -0.42),
    new THREE.Vector2(0.045, -0.28),
    new THREE.Vector2(0.032, -0.05),
    new THREE.Vector2(0.036, 0.34),
    new THREE.Vector2(0.039, 0.44),
    new THREE.Vector2(0.0, 0.44),
  ];
  const hHandleGeo = trackGeo(disposables, new THREE.LatheGeometry(handlePts, 24));
  hammerGroup.add(new THREE.Mesh(hHandleGeo, mats.hardwood));

  const headGeo = createHammerHeadGeometry(disposables);
  const hHead = new THREE.Mesh(headGeo, mats.forgedSteel);
  hHead.position.y = 0.39;
  hammerGroup.add(hHead);
  toolsGroup.add(hammerGroup);

  // B) Alicate universal forjado (mordentes perfilados + cabos isolados curvos)
  const pliersGroup = new THREE.Group();
  pliersGroup.position.set(0.06, 0.04, 0.02);
  pliersGroup.rotation.y = -0.18;
  const jawHalfGeo = createPliersHalfGeometry(disposables);
  for (const side of [-1, 1]) {
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0, side * 0.092),
      new THREE.Vector3(-0.15, 0, side * 0.068),
      new THREE.Vector3(0.02, 0, side * 0.024),
    ]);
    const pHandleGeo = trackGeo(
      disposables,
      new THREE.TubeGeometry(handleCurve, 24, 0.025, 14, false),
    );
    pliersGroup.add(new THREE.Mesh(pHandleGeo, mats.accentPaint));

    const jaw = new THREE.Mesh(jawHalfGeo, mats.forgedSteel);
    jaw.position.set(0.11, 0, side * 0.014);
    if (side === -1) jaw.scale.y = -1;
    jaw.rotation.x = Math.PI / 2;
    pliersGroup.add(jaw);
  }
  const pivotGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.03, 0.03, 0.054, 20));
  const pivot = new THREE.Mesh(pivotGeo, mats.chrome);
  pivot.position.set(0.02, 0, 0);
  pliersGroup.add(pivot);
  toolsGroup.add(pliersGroup);

  // C) Chave de fenda ergonômica com cabo torneado e ponta usinada
  const driverGroup = new THREE.Group();
  driverGroup.position.set(0.05, 0.045, 0.22);
  driverGroup.rotation.z = Math.PI / 2;
  driverGroup.rotation.y = -0.06;
  const dGripGeo = createScrewdriverHandleGeometry(disposables, 1.05);
  const dGrip = new THREE.Mesh(dGripGeo, mats.accentPaint);
  dGrip.position.y = -0.22;
  driverGroup.add(dGrip);

  const dBandGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.052, 0.052, 0.05, 24));
  const dBand = new THREE.Mesh(dBandGeo, mats.matteRubber);
  dBand.position.y = -0.19;
  driverGroup.add(dBand);

  const dShaftGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.015, 0.015, 0.44, 18));
  const dShaft = new THREE.Mesh(dShaftGeo, mats.chrome);
  dShaft.position.y = 0.14;
  driverGroup.add(dShaft);

  const dTipGeo = trackGeo(disposables, new THREE.BoxGeometry(0.032, 0.05, 0.008));
  const dTip = new THREE.Mesh(dTipGeo, mats.forgedSteel);
  dTip.position.y = 0.375;
  driverGroup.add(dTip);
  toolsGroup.add(driverGroup);

  root.add(toolsGroup);
  parts.push({
    object: toolsGroup,
    basePos: toolsGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.68, 0),
  });

  // Tampa articulada aberta com alça reforçada e dobradiça metálica
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.56, -0.44);

  const hingePinGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.025, 0.025, 1.28, 16));
  hingePinGeo.rotateZ(Math.PI / 2);
  lidPivot.add(new THREE.Mesh(hingePinGeo, mats.brushedSteel));

  const lidShape = makeRoundedRectShape(1.68, 0.86, 0.06);
  const lidGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.022,
      bevelSegments: 3,
    }),
  );
  lidGeo.center();
  lidGeo.rotateX(Math.PI / 2);
  const lidMesh = new THREE.Mesh(lidGeo, mats.accentPaint);
  lidMesh.position.set(0, 0.09, 0.44);
  lidPivot.add(lidMesh);

  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.36, 0.18, 0.44),
    new THREE.Vector3(-0.3, 0.37, 0.44),
    new THREE.Vector3(0.3, 0.37, 0.44),
    new THREE.Vector3(0.36, 0.18, 0.44),
  ]);
  const handleGeo = trackGeo(disposables, new THREE.TubeGeometry(handleCurve, 36, 0.032, 16, false));
  lidPivot.add(new THREE.Mesh(handleGeo, mats.matteRubber));

  root.add(lidPivot);
  parts.push({
    object: lidPivot,
    basePos: lidPivot.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.25, -0.14),
    baseRotX: -1.12,
    explodeRotX: -1.42,
  });

  enableShadows(root);

  return {
    id: 'toolbox',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    defaultExplode: 0.12,
    cameraTarget: new THREE.Vector3(0, 0.62, 0),
    defaultCamPos: new THREE.Vector3(2.25, 1.75, 2.35),
    detailCamPos: new THREE.Vector3(0.95, 1.45, 1.15),
    topCamPos: new THREE.Vector3(0.01, 3.1, 0.55),
  };
}
