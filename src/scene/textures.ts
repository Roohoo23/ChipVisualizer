import * as THREE from 'three';

/**
 * Generates a realistic laser-etched matte epoxy package top texture
 * for the ATmega328P-AU (32-Lead TQFP).
 */
export function createPackageTopTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Matte dark epoxy base
  ctx.fillStyle = '#151821';
  ctx.fillRect(0, 0, size, size);

  // Subtle epoxy mold micro-grain
  for (let i = 0; i < 18000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 18 + Math.floor(Math.random() * 14);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.35)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle molded bevel border
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, size - 52, size - 52);

  // Pin-1 circular index dimple (top-left)
  const dimpleGrad = ctx.createRadialGradient(132, 132, 8, 140, 140, 44);
  dimpleGrad.addColorStop(0, '#0a0c12');
  dimpleGrad.addColorStop(0.75, '#1d2230');
  dimpleGrad.addColorStop(1, 'rgba(255,255,255,0.08)');
  ctx.fillStyle = dimpleGrad;
  ctx.beginPath();
  ctx.arc(140, 140, 42, 0, Math.PI * 2);
  ctx.fill();

  // Laser-etched typography
  ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
  ctx.textAlign = 'center';

  // Brand emblem box
  ctx.font = '600 42px "JetBrains Mono", monospace';
  ctx.fillText('AVR', size / 2, 330);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(370, 355);
  ctx.lineTo(654, 355);
  ctx.stroke();

  ctx.font = '700 68px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.82)';
  ctx.fillText('ATMEGA328P', size / 2, 460);

  ctx.font = '500 40px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
  ctx.fillText('U-TH  TQFP-32', size / 2, 540);

  ctx.font = '400 32px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.52)';
  ctx.fillText('35473D  2648', size / 2, 650);

  // Small calibration corner tick
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 4;
  ctx.strokeRect(860, 860, 70, 70);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates a procedural iridescent silicon wafer micro-grid texture
 * for the bare die surface.
 */
export function createSiliconDieTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Deep metallic blue-slate silicon base
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#0f1b2e');
  grad.addColorStop(0.5, '#162842');
  grad.addColorStop(1, '#0b1526');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine Manhattan routing grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.11)';
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Coarser power bus lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 3;
  for (let i = 64; i < size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 40);
    ctx.lineTo(i, size - 40);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(40, i);
    ctx.lineTo(size - 40, i);
    ctx.stroke();
  }

  // Perimeter I/O pad ring frame
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.45)';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, size - 48, size - 48);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates a stylized micro-circuit pattern for individual die blocks
 * (uniform stripes for memory, dense cell grid for compute/peripherals).
 */
export function createBlockPatternTexture(
  accentHex: string,
  isMemory: boolean
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0e1726';
  ctx.fillRect(0, 0, size, size);

  if (isMemory) {
    // Clean regular memory bank rows & columns
    ctx.fillStyle = accentHex + '30';
    for (let y = 14; y < size - 14; y += 20) {
      ctx.fillRect(14, y, size / 2 - 22, 11);
      ctx.fillRect(size / 2 + 8, y, size / 2 - 22, 11);
    }
    ctx.strokeStyle = accentHex + '88';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size / 2, 10);
    ctx.lineTo(size / 2, size - 10);
    ctx.stroke();
  } else {
    // Standard-cell logic routing look
    ctx.strokeStyle = accentHex + '44';
    ctx.lineWidth = 2;
    for (let i = 16; i < size; i += 24) {
      ctx.beginPath();
      ctx.moveTo(12, i);
      ctx.lineTo(size - 12, i);
      ctx.stroke();
    }
    ctx.fillStyle = accentHex + '38';
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r * 7 + c * 3) % 3 !== 0) {
          ctx.fillRect(18 + c * 38, 18 + r * 38, 24, 20);
        }
      }
    }
  }

  // Crisp border
  ctx.strokeStyle = accentHex + '99';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
