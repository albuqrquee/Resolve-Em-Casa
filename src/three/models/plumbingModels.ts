import * as THREE from 'three';
import { type WorkshopMaterials } from '../materials';
import { createResistanceCardTexture } from '../textures';
import {
  buildHelicalCoilGeometry,
  enableShadows,
  makeRoundedRectShape,
  trackGeo,
  type BuiltModel,
  type ExplodablePart,
} from './shared';

/**
 * 4. Resistência de chuveiro separada, na embalagem (blister transparente)
 */
export function buildResistancePackModel(
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const parts: ExplodablePart[] = [];

  const cardTex = createResistanceCardTexture(maxAnisotropy);
  extraTextures.push(cardTex);

  const cardFrontMat = new THREE.MeshStandardMaterial({
    map: cardTex,
    roughness: 0.45,
    metalness: 0.04,
  });
  extraMaterials.push(cardFrontMat);

  // Cartela impressa em pé (apoiada em y=0)
  const cardGroup = new THREE.Group();
  cardGroup.position.set(0, 0.96, -0.04);
  const cardGeo = trackGeo(disposables, new THREE.BoxGeometry(1.12, 1.72, 0.03));
  const cardMesh = new THREE.Mesh(cardGeo, [
    mats.navyPolymer,
    mats.navyPolymer,
    mats.navyPolymer,
    mats.navyPolymer,
    cardFrontMat,
    mats.navyPolymer,
  ]);
  cardGroup.add(cardMesh);

  // Base de apoio discreta no chão
  const standGeo = trackGeo(disposables, new THREE.BoxGeometry(1.16, 0.06, 0.48));
  const stand = new THREE.Mesh(standGeo, mats.navyPolymer);
  stand.position.set(0, -0.93, 0.04);
  cardGroup.add(stand);

  root.add(cardGroup);

  // Suporte plástico interno + resistência espiralada com 3 pinos de latão
  const coilGroup = new THREE.Group();
  coilGroup.position.set(0, 0.85, 0.08);
  const supportGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.14, 0.14, 0.08, 28));
  supportGeo.rotateX(Math.PI / 2);
  coilGroup.add(new THREE.Mesh(supportGeo, mats.matteRubber));

  const coilGeo = trackGeo(
    disposables,
    buildHelicalCoilGeometry(0.28, 0.048, 12, Math.PI * 1.72, 0.013),
  );
  coilGeo.rotateX(Math.PI / 2);
  coilGroup.add(new THREE.Mesh(coilGeo, mats.nichrome));

  const pinGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.022, 0.022, 0.12, 14));
  pinGeo.rotateX(Math.PI / 2);
  for (const a of [0.2, 2.7, 5.2]) {
    const pin = new THREE.Mesh(pinGeo, mats.brass);
    pin.position.set(Math.cos(a) * 0.28, Math.sin(a) * 0.28, 0.03);
    coilGroup.add(pin);
  }

  root.add(coilGroup);
  parts.push({
    object: coilGroup,
    basePos: coilGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.32),
  });

  // Bolha transparente do blister frontal
  const blisterGroup = new THREE.Group();
  blisterGroup.position.set(0, 0.85, 0.15);
  const blisterShape = makeRoundedRectShape(0.84, 0.94, 0.08);
  const blisterGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(blisterShape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    }),
  );
  blisterGeo.center();
  const blisterMesh = new THREE.Mesh(blisterGeo, mats.clearBlister);
  blisterMesh.renderOrder = 5;
  blisterGroup.add(blisterMesh);

  root.add(blisterGroup);
  parts.push({
    object: blisterGroup,
    basePos: blisterGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.72),
  });

  enableShadows(root);

  return {
    id: 'resistancePack',
    root,
    parts,
    disposables,
    extraMaterials,
    extraTextures,
    defaultExplode: 0.1,
    cameraTarget: new THREE.Vector3(0, 0.92, 0.05),
    defaultCamPos: new THREE.Vector3(1.55, 1.25, 2.35),
    detailCamPos: new THREE.Vector3(0.7, 0.98, 1.35),
    topCamPos: new THREE.Vector3(0.01, 2.9, 1.1),
  };
}

/**
 * 5. Sifão de pia, aquela peça curvada embaixo da pia
 */
export function buildSiphonModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Curva principal em U / S do sifão (apoiada em y=0 pela base do copo)
  const trapGroup = new THREE.Group();
  const trapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, 1.32, 0),
    new THREE.Vector3(-0.46, 0.65, 0),
    new THREE.Vector3(-0.4, 0.28, 0),
    new THREE.Vector3(-0.1, 0.16, 0),
    new THREE.Vector3(0.22, 0.28, 0),
    new THREE.Vector3(0.28, 0.68, 0),
    new THREE.Vector3(0.36, 0.92, 0),
    new THREE.Vector3(0.88, 0.92, 0),
  ]);
  const trapGeo = trackGeo(disposables, new THREE.TubeGeometry(trapCurve, 64, 0.13, 28, false));
  trapGroup.add(new THREE.Mesh(trapGeo, mats.pvcGray));

  // Porca de limpeza inferior (copo/tampão)
  const cleanoutGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.15, 0.15, 0.1, 24));
  const cleanout = new THREE.Mesh(cleanoutGeo, mats.whiteCeramic);
  cleanout.position.set(-0.1, 0.05, 0);
  trapGroup.add(cleanout);

  root.add(trapGroup);

  // Porca superior de conexão na válvula da pia + anel de borracha
  const topNutGroup = new THREE.Group();
  topNutGroup.position.set(-0.46, 1.44, 0);
  const nutGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.18, 0.17, 0.14, 12));
  topNutGroup.add(new THREE.Mesh(nutGeo, mats.whiteCeramic));

  const gasketGeo = trackGeo(disposables, new THREE.TorusGeometry(0.14, 0.025, 14, 32));
  gasketGeo.rotateX(Math.PI / 2);
  const gasket = new THREE.Mesh(gasketGeo, mats.matteRubber);
  gasket.position.y = 0.08;
  topNutGroup.add(gasket);

  root.add(topNutGroup);
  parts.push({
    object: topNutGroup,
    basePos: topNutGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.36, 0),
  });

  // Trecho sanfonado no tubo vertical
  const ribsGroup = new THREE.Group();
  ribsGroup.position.set(-0.46, 1.02, 0);
  const ribGeo = trackGeo(disposables, new THREE.TorusGeometry(0.142, 0.018, 12, 32));
  ribGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(ribGeo, mats.pvcGray);
    r.position.y = -0.18 + i * 0.065;
    ribsGroup.add(r);
  }
  root.add(ribsGroup);

  // Canopla de saída na parede
  const wallGroup = new THREE.Group();
  wallGroup.position.set(0.92, 0.92, 0);
  const wallFlangeGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.24, 0.24, 0.06, 36));
  wallFlangeGeo.rotateZ(Math.PI / 2);
  wallGroup.add(new THREE.Mesh(wallFlangeGeo, mats.whiteCeramic));

  const sealGeo = trackGeo(disposables, new THREE.TorusGeometry(0.14, 0.024, 14, 32));
  sealGeo.rotateY(Math.PI / 2);
  const seal = new THREE.Mesh(sealGeo, mats.matteRubber);
  seal.position.x = -0.05;
  wallGroup.add(seal);

  root.add(wallGroup);
  parts.push({
    object: wallGroup,
    basePos: wallGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0.35, 0, 0),
  });

  enableShadows(root);

  return {
    id: 'siphon',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    cameraTarget: new THREE.Vector3(0.1, 0.72, 0),
    defaultCamPos: new THREE.Vector3(1.4, 1.3, 2.35),
    detailCamPos: new THREE.Vector3(0.55, 0.85, 1.45),
    topCamPos: new THREE.Vector3(0.1, 3.0, 0.9),
  };
}

/**
 * 6. Torneira de cozinha ou banheiro (bica alta cromada com alavanca 1/4 de volta)
 */
export function buildFaucetModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Base + corpo principal cromado (apoiado em y=0.06 com rosca inferior)
  const baseGroup = new THREE.Group();
  const threadGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.085, 0.085, 0.22, 24));
  const thread = new THREE.Mesh(threadGeo, mats.brass);
  thread.position.y = 0.11;
  baseGroup.add(thread);

  const nutGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.15, 0.15, 0.06, 6));
  const nut = new THREE.Mesh(nutGeo, mats.brass);
  nut.position.y = 0.05;
  baseGroup.add(nut);

  const escutcheonPts = [
    new THREE.Vector2(0.09, 0.22),
    new THREE.Vector2(0.27, 0.22),
    new THREE.Vector2(0.25, 0.27),
    new THREE.Vector2(0.15, 0.31),
    new THREE.Vector2(0.14, 0.88),
    new THREE.Vector2(0.09, 0.88),
  ];
  const bodyGeo = trackGeo(disposables, new THREE.LatheGeometry(escutcheonPts, 48));
  baseGroup.add(new THREE.Mesh(bodyGeo, mats.chrome));

  const ringGeo = trackGeo(disposables, new THREE.TorusGeometry(0.142, 0.015, 12, 36));
  ringGeo.rotateX(Math.PI / 2);
  const ring = new THREE.Mesh(ringGeo, mats.matteRubber);
  ring.position.y = 0.23;
  baseGroup.add(ring);

  root.add(baseGroup);

  // Bica alta curva (pescoço de ganso) + arejador
  const spoutGroup = new THREE.Group();
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.82, 0),
    new THREE.Vector3(0, 1.32, 0.04),
    new THREE.Vector3(0, 1.62, 0.26),
    new THREE.Vector3(0, 1.6, 0.56),
    new THREE.Vector3(0, 1.32, 0.68),
  ]);
  const spoutGeo = trackGeo(disposables, new THREE.TubeGeometry(spoutCurve, 56, 0.062, 24, false));
  spoutGroup.add(new THREE.Mesh(spoutGeo, mats.chrome));

  const aeratorGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.075, 0.07, 0.09, 28));
  const aerator = new THREE.Mesh(aeratorGeo, mats.brushedSteel);
  aerator.position.set(0, 1.29, 0.68);
  spoutGroup.add(aerator);

  root.add(spoutGroup);
  parts.push({
    object: spoutGroup,
    basePos: spoutGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.38, 0),
  });

  // Volante / alavanca lateral de acionamento + cartucho
  const handleGroup = new THREE.Group();
  handleGroup.position.set(0.16, 0.65, 0);
  const stemGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.06, 0.06, 0.14, 24));
  stemGeo.rotateZ(Math.PI / 2);
  handleGroup.add(new THREE.Mesh(stemGeo, mats.brass));

  const capGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.095, 0.095, 0.1, 28));
  capGeo.rotateZ(Math.PI / 2);
  const cap = new THREE.Mesh(capGeo, mats.chrome);
  cap.position.x = 0.08;
  handleGroup.add(cap);

  const leverShape = makeRoundedRectShape(0.06, 0.3, 0.025);
  const leverGeo = trackGeo(
    disposables,
    new THREE.ExtrudeGeometry(leverShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    }),
  );
  leverGeo.center();
  leverGeo.rotateY(Math.PI / 2);
  const lever = new THREE.Mesh(leverGeo, mats.chrome);
  lever.position.set(0.12, 0.12, 0);
  handleGroup.add(lever);

  const accentDotGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.024, 0.024, 0.018, 16));
  accentDotGeo.rotateZ(Math.PI / 2);
  const accentDot = new THREE.Mesh(accentDotGeo, mats.accentPaint);
  accentDot.position.set(0.14, 0, 0);
  handleGroup.add(accentDot);

  root.add(handleGroup);
  parts.push({
    object: handleGroup,
    basePos: handleGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0.36, 0, 0),
  });

  enableShadows(root);

  return {
    id: 'faucet',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    cameraTarget: new THREE.Vector3(0, 0.92, 0.2),
    defaultCamPos: new THREE.Vector3(1.85, 1.45, 1.95),
    detailCamPos: new THREE.Vector3(0.95, 1.05, 1.25),
    topCamPos: new THREE.Vector3(0.01, 3.1, 0.7),
  };
}

/**
 * 7. Registro de pressão, a peça embutida na parede + acabamento cromado
 */
export function buildValveModel(mats: WorkshopMaterials): BuiltModel {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const parts: ExplodablePart[] = [];

  // Base embutida de latão (corpo hidráulico com entradas esquerda/direita)
  const brassBodyGroup = new THREE.Group();
  brassBodyGroup.position.set(0, 0.72, -0.35);

  const standGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.5, 0.56, 0.06, 36));
  const stand = new THREE.Mesh(standGeo, mats.navyPolymer);
  stand.position.set(0, -0.69, 0.35);
  brassBodyGroup.add(stand);

  const pipeGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.16, 0.16, 1.18, 28));
  pipeGeo.rotateZ(Math.PI / 2);
  brassBodyGroup.add(new THREE.Mesh(pipeGeo, mats.brass));

  for (const x of [-0.52, 0.52]) {
    const hexGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.22, 0.22, 0.14, 6));
    hexGeo.rotateZ(Math.PI / 2);
    const hex = new THREE.Mesh(hexGeo, mats.brass);
    hex.position.x = x;
    brassBodyGroup.add(hex);
  }

  const centerHubGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.22, 0.24, 0.42, 28));
  centerHubGeo.rotateX(Math.PI / 2);
  const centerHub = new THREE.Mesh(centerHubGeo, mats.brass);
  centerHub.position.z = 0.16;
  brassBodyGroup.add(centerHub);

  root.add(brassBodyGroup);

  // Castelo / eixo interno (cartucho)
  const spindleGroup = new THREE.Group();
  spindleGroup.position.set(0, 0.72, 0.04);
  const spindleHexGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.14, 0.14, 0.14, 6));
  spindleHexGeo.rotateX(Math.PI / 2);
  spindleGroup.add(new THREE.Mesh(spindleHexGeo, mats.brass));

  const shaftGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.06, 0.06, 0.28, 20));
  shaftGeo.rotateX(Math.PI / 2);
  const shaft = new THREE.Mesh(shaftGeo, mats.chrome);
  shaft.position.z = 0.15;
  spindleGroup.add(shaft);

  root.add(spindleGroup);
  parts.push({
    object: spindleGroup,
    basePos: spindleGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.28),
  });

  // Canopla cromada de parede
  const rosetteGroup = new THREE.Group();
  rosetteGroup.position.set(0, 0.72, 0.22);
  const rosPts = [
    new THREE.Vector2(0.09, 0.08),
    new THREE.Vector2(0.18, 0.06),
    new THREE.Vector2(0.46, 0.01),
    new THREE.Vector2(0.47, 0.0),
    new THREE.Vector2(0.09, 0.0),
  ];
  const rosGeo = trackGeo(disposables, new THREE.LatheGeometry(rosPts, 44));
  rosGeo.rotateX(Math.PI / 2);
  rosetteGroup.add(new THREE.Mesh(rosGeo, mats.chrome));

  root.add(rosetteGroup);
  parts.push({
    object: rosetteGroup,
    basePos: rosetteGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.56),
  });

  // Volante cruceta cromado com detalhe central
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(0, 0.72, 0.42);
  const hubGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.1, 0.11, 0.16, 28));
  hubGeo.rotateX(Math.PI / 2);
  wheelGroup.add(new THREE.Mesh(hubGeo, mats.chrome));

  const barGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.042, 0.034, 0.56, 20));
  const barV = new THREE.Mesh(barGeo, mats.chrome);
  wheelGroup.add(barV);
  const barH = new THREE.Mesh(barGeo, mats.chrome);
  barH.rotation.z = Math.PI / 2;
  wheelGroup.add(barH);

  const capGeo = trackGeo(disposables, new THREE.CylinderGeometry(0.065, 0.065, 0.03, 24));
  capGeo.rotateX(Math.PI / 2);
  const cap = new THREE.Mesh(capGeo, mats.accentPaint);
  cap.position.z = 0.09;
  wheelGroup.add(cap);

  root.add(wheelGroup);
  parts.push({
    object: wheelGroup,
    basePos: wheelGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0, 0.9),
  });

  enableShadows(root);

  return {
    id: 'valve',
    root,
    parts,
    disposables,
    extraMaterials: [],
    extraTextures: [],
    defaultExplode: 0.25,
    cameraTarget: new THREE.Vector3(0, 0.72, 0.05),
    defaultCamPos: new THREE.Vector3(1.85, 1.35, 2.05),
    detailCamPos: new THREE.Vector3(0.85, 0.95, 1.25),
    topCamPos: new THREE.Vector3(0.01, 2.9, 0.8),
  };
}
