import * as THREE from 'three';

export type ModelId =
  | 'shower'
  | 'drill'
  | 'toolbox'
  | 'resistancePack'
  | 'siphon'
  | 'faucet'
  | 'valve'
  | 'breaker'
  | 'multimeter'
  | 'anchorScrew'
  | 'tvMount'
  | 'plunger'
  | 'ptfeTape'
  | 'crossedDrivers'
  | 'spiritLevel';

export interface ExplodablePart {
  object: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  baseRotX?: number;
  explodeRotX?: number;
}

export interface BuiltModel {
  id: ModelId;
  root: THREE.Group;
  parts: ExplodablePart[];
  disposables: THREE.BufferGeometry[];
  extraMaterials: THREE.Material[];
  extraTextures: THREE.Texture[];
  defaultExplode?: number;
  cameraTarget: THREE.Vector3;
  defaultCamPos: THREE.Vector3;
  detailCamPos: THREE.Vector3;
  topCamPos: THREE.Vector3;
}

export function trackGeo<T extends THREE.BufferGeometry>(
  list: THREE.BufferGeometry[],
  geo: T,
): T {
  list.push(geo);
  return geo;
}

export function makeRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

export function enableShadows(group: THREE.Object3D) {
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export function buildHelicalCoilGeometry(
  mainRadius: number,
  minorRadius: number,
  turns: number,
  arcAngle: number,
  tubeRadius: number,
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const totalPts = 180;
  for (let i = 0; i <= totalPts; i++) {
    const t = i / totalPts;
    const baseAngle = t * arcAngle;
    const loopAngle = t * turns * Math.PI * 2;
    const r = mainRadius + Math.cos(loopAngle) * minorRadius;
    pts.push(
      new THREE.Vector3(
        Math.cos(baseAngle) * r,
        Math.sin(loopAngle) * minorRadius,
        Math.sin(baseAngle) * r,
      ),
    );
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 192, tubeRadius, 10, false);
}
