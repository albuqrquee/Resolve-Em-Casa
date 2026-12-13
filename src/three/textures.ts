import * as THREE from 'three';

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.5,
    );
    grad.addColorStop(0, 'rgba(2, 5, 12, 0.85)');
    grad.addColorStop(0.42, 'rgba(2, 5, 12, 0.42)');
    grad.addColorStop(1, 'rgba(2, 5, 12, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Textura micro-granulada para polímeros injetados e borracha TPE (elimina aspecto plástico liso)
 */
export function createPolymerMicroGrainTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < data.length; i += 4) {
      const v = 112 + Math.floor(rand() * 36);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createBrushedMetalBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, width, height);

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < height; y++) {
      const base = 116 + Math.floor(rand() * 26);
      ctx.fillStyle = `rgb(${base},${base},${base})`;
      ctx.fillRect(0, y, width, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createWoodGrainTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 512;
  const height = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    cCtx.fillStyle = '#8D5B34';
    cCtx.fillRect(0, 0, width, height);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, width, height);

    for (let x = 0; x < width; x++) {
      const wave =
        Math.sin(x * 0.14) * 0.5 + Math.sin(x * 0.37 + 1.4) * 0.35 + Math.sin(x * 0.85) * 0.15;
      const r = Math.round(138 + wave * 24);
      const g = Math.round(88 + wave * 17);
      const b = Math.round(48 + wave * 11);
      cCtx.fillStyle = `rgb(${r},${g},${b})`;
      cCtx.fillRect(x, 0, 1, height);

      const bv = Math.round(128 + wave * 34);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x, 0, 1, height);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Superfície realista de bancada em concreto/ardósia escura acetinada
 */
export function createWorkshopFloorTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (ctx && rCtx) {
    ctx.fillStyle = '#121923';
    ctx.fillRect(0, 0, size, size);

    rCtx.fillStyle = '#B8B8B8';
    rCtx.fillRect(0, 0, size, size);

    let seed = 9091;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Textura sutil mineral de bancada profissional
    for (let i = 0; i < 6500; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rad = 1 + rand() * 4.5;
      const alpha = 0.02 + rand() * 0.035;
      const bright = rand() > 0.5;
      ctx.fillStyle = bright
        ? `rgba(180, 198, 224, ${alpha})`
        : `rgba(5, 10, 18, ${alpha * 1.4})`;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();

      const rv = bright ? 165 : 210;
      rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.25)`;
      rCtx.beginPath();
      rCtx.arc(x, y, rad * 1.3, 0, Math.PI * 2);
      rCtx.fill();
    }

    const cx = size / 2;
    const cy = size / 2;
    const radial = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.48);
    radial.addColorStop(0, 'rgba(32, 52, 82, 0.25)');
    radial.addColorStop(0.65, 'rgba(18, 25, 35, 0.05)');
    radial.addColorStop(1, 'rgba(11, 16, 24, 0.92)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, size, size);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.needsUpdate = true;

  return { map, roughnessMap };
}

export function createMultimeterScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 320);
    grad.addColorStop(0, '#96A993');
    grad.addColorStop(1, '#849681');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = '#2B362A';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#141B14';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('AC   AUTO   TRMS', 30, 54);

    ctx.font = 'bold 126px monospace';
    ctx.fillText('220.4', 32, 198);

    ctx.font = 'bold 52px monospace';
    ctx.fillText('V', 432, 198);

    ctx.fillStyle = '#222D21';
    for (let i = 0; i < 24; i++) {
      ctx.fillRect(32 + i * 18, 242, 11, i < 16 ? 18 : 8);
    }
    ctx.fillStyle = '#141B14';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('0           100         250         500V', 32, 290);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createBreakerFaceTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#E6E9EE';
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = '#1B2A44';
    ctx.fillRect(20, 28, 216, 44);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('DISJUNTOR DIN', 48, 57);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 52px monospace';
    ctx.fillText('C32', 70, 146);

    ctx.fillStyle = '#374151';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('230/400V~ 50/60Hz', 28, 190);
    ctx.font = 'bold 18px monospace';
    ctx.fillText('IEC 60898-1  [3000]', 28, 224);

    ctx.fillStyle = '#15803D';
    ctx.fillRect(88, 358, 80, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('I-ON', 106, 381);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createResistanceCardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#152A4A';
    ctx.fillRect(0, 0, 512, 768);

    ctx.fillStyle = '#D9531E';
    ctx.fillRect(0, 0, 512, 128);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText('RESISTÊNCIA ORIGINAL', 34, 62);
    ctx.font = 'bold 24px sans-serif';
    ctx.fillStyle = '#FDE68A';
    ctx.fillText('5500W · 220V · LIGA NÍQUEL-CROMO', 34, 102);

    ctx.fillStyle = '#E8ECF2';
    ctx.fillRect(36, 168, 440, 480);

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 168, 440, 480);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('DESLIGUE O DISJUNTOR ANTES DA TROCA', 36, 714);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createLevelScaleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#E6B800';
    ctx.fillRect(0, 0, 1024, 128);

    ctx.fillStyle = '#111827';
    for (let x = 24; x <= 1000; x += 12) {
      const major = (x - 24) % 60 === 0;
      ctx.fillRect(x, 0, major ? 3 : 2, major ? 34 : 18);
    }

    ctx.font = 'bold 24px monospace';
    ctx.fillText('0    10    20    30    40    50    60cm', 60, 74);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createPtfeLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1B3F7A';
    ctx.fillRect(0, 0, 512, 512);

    ctx.beginPath();
    ctx.arc(256, 256, 196, 0, Math.PI * 2);
    ctx.strokeStyle = '#EAB308';
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText('FITA VEDA-ROSCA', 256, 195);
    ctx.font = 'bold 26px monospace';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText('PTFE 18mm x 25m', 256, 330);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}
