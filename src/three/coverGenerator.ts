import * as THREE from 'three';
import { ActivityItem } from '../data/portfolioData';

export interface BookTextures {
  cover: THREE.CanvasTexture;
  spine: THREE.CanvasTexture;
  pages: THREE.CanvasTexture;
}

function drawClothGrain(ctx: CanvasRenderingContext2D, w: number, h: number, baseColor: string) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  // Fine horizontal & vertical linen weave
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.fillStyle = '#ffffff';
  for (let y = 0; y < h; y += 4) {
    ctx.fillRect(0, y, w, 1);
  }
  ctx.globalAlpha = 0.04;
  ctx.fillStyle = '#000000';
  for (let x = 0; x < w; x += 4) {
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.restore();

  // Soft vignette & spine crease shadow
  const vignette = ctx.createRadialGradient(w * 0.52, h * 0.48, w * 0.18, w * 0.5, h * 0.5, w * 0.78);
  vignette.addColorStop(0, 'rgba(255,255,255,0.06)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  const hingeShadow = ctx.createLinearGradient(0, 0, 44, 0);
  hingeShadow.addColorStop(0, 'rgba(0,0,0,0.42)');
  hingeShadow.addColorStop(0.55, 'rgba(0,0,0,0.12)');
  hingeShadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hingeShadow;
  ctx.fillRect(0, 0, 44, h);
}

function drawEditorialMotif(
  ctx: CanvasRenderingContext2D,
  activity: ActivityItem,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.save();

  // Framed dark parchment inner plate
  ctx.fillStyle = 'rgba(10, 9, 22, 0.42)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = activity.clothAccent;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);

  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = activity.clothAccent;
  ctx.fillStyle = activity.clothAccent;

  switch (activity.coverMotif) {
    case 'lesson-plan': {
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - 120, cy + i * 28);
        ctx.lineTo(cx + (i === 0 ? 70 : 120), cy + i * 28);
        ctx.lineWidth = i === -3 ? 4 : 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx + 85, cy - 75, 22, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'slides': {
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 135, cy - 82, 270, 164);
      ctx.fillRect(cx - 105, cy - 50, 95, 65);
      ctx.beginPath();
      ctx.moveTo(cx + 12, cy - 42);
      ctx.lineTo(cx + 108, cy - 42);
      ctx.moveTo(cx + 12, cy - 15);
      ctx.lineTo(cx + 95, cy - 15);
      ctx.moveTo(cx + 12, cy + 12);
      ctx.lineTo(cx + 76, cy + 12);
      ctx.stroke();
      break;
    }
    case 'app': {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(cx - 125, cy - 90, 250, 180, 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = '600 24px Geist, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('COOKERY 7 LAB', cx, cy + 68);
      break;
    }
    case 'certificate': {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy - 14, 58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 14, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 36);
      ctx.lineTo(cx - 34, cy + 92);
      ctx.lineTo(cx - 10, cy + 78);
      ctx.moveTo(cx + 24, cy + 36);
      ctx.lineTo(cx + 34, cy + 92);
      ctx.lineTo(cx + 10, cy + 78);
      ctx.stroke();
      break;
    }
    case 'advocacy': {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 85);
      ctx.lineTo(cx + 74, cy - 52);
      ctx.quadraticCurveTo(cx + 72, cy + 35, cx, cy + 88);
      ctx.quadraticCurveTo(cx - 72, cy + 35, cx - 74, cy - 52);
      ctx.closePath();
      ctx.stroke();
      ctx.font = 'italic 44px "Instrument Serif", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Digital Care', cx, cy + 12);
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.lineWidth = 2.5;
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

function renderCoverCanvas(
  canvas: HTMLCanvasElement,
  activity: ActivityItem,
  loadedImg?: HTMLImageElement
) {
  const size = 1024;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawClothGrain(ctx, size, size, activity.clothColor);

  // Outer & inner gilt editorial borders
  ctx.strokeStyle = activity.clothAccent;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 48, size - 104, size - 96);
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(70, 62, size - 132, size - 124);
  ctx.globalAlpha = 1;

  // Header metadata
  ctx.fillStyle = activity.clothAccent;
  ctx.font = '500 22px Geist, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`VOLUME ${activity.roman}  ·  ${activity.category.toUpperCase()}`, size / 2 + 6, 118);

  // Artwork window
  const boxX = 128;
  const boxY = 152;
  const boxW = size - 248;
  const boxH = 472;

  if (loadedImg) {
    ctx.save();
    // Cream archival mat
    ctx.fillStyle = '#F1E7D4';
    ctx.fillRect(boxX - 10, boxY - 10, boxW + 20, boxH + 20);
    ctx.beginPath();
    ctx.rect(boxX, boxY, boxW, boxH);
    ctx.clip();

    const imgRatio = loadedImg.width / loadedImg.height;
    const boxRatio = boxW / boxH;
    let drawW = boxW;
    let drawH = boxH;
    let offsetX = boxX;
    let offsetY = boxY;

    if (imgRatio > boxRatio) {
      drawW = boxH * imgRatio;
      offsetX = boxX - (drawW - boxW) / 2;
    } else {
      drawH = boxW / imgRatio;
      offsetY = boxY - (drawH - boxH) / 2;
    }
    ctx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);

    // Gentle warm photographic tone glaze
    ctx.fillStyle = 'rgba(18, 12, 26, 0.12)';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.restore();
  } else {
    drawEditorialMotif(ctx, activity, boxX, boxY, boxW, boxH);
  }

  // Title typography
  ctx.fillStyle = '#F7EFE2';
  ctx.textAlign = 'center';
  ctx.font = 'italic 78px "Instrument Serif", Georgia, serif';
  const lines = activity.shortTitle.split('\n');
  const startY = lines.length > 1 ? 732 : 768;
  lines.forEach((line, idx) => {
    ctx.fillText(line, size / 2 + 6, startY + idx * 82);
  });

  // Footer colophon
  ctx.fillStyle = activity.clothAccent;
  ctx.globalAlpha = 0.85;
  ctx.font = '500 20px Geist, system-ui, sans-serif';
  ctx.fillText('RUBIE A. QUINTIN  ·  PCK 2  ·  UCN', size / 2 + 6, 926);
  ctx.globalAlpha = 1;
}

function createSpineTexture(activity: ActivityItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  drawClothGrain(ctx, 128, 1024, activity.clothColor);
  ctx.fillStyle = activity.clothAccent;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(18, 64, 92, 3);
  ctx.fillRect(18, 956, 92, 3);

  ctx.save();
  ctx.translate(64, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.font = 'italic 40px "Instrument Serif", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F7EFE2';
  ctx.fillText(`${activity.roman}. ${activity.shortTitle.replace('\n', ' ')}`, 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPagesEdgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#EDE3D1';
  ctx.fillRect(0, 0, 128, 512);
  for (let x = 0; x < 128; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? 'rgba(90,70,50,0.12)' : 'rgba(255,255,255,0.22)';
    ctx.fillRect(x, 0, 1, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let sharedPageTex: THREE.CanvasTexture | null = null;

export function buildBookTextures(activity: ActivityItem): BookTextures {
  const coverCanvas = document.createElement('canvas');
  renderCoverCanvas(coverCanvas, activity);
  const coverTex = new THREE.CanvasTexture(coverCanvas);
  coverTex.colorSpace = THREE.SRGBColorSpace;
  coverTex.anisotropy = 4;

  if (activity.coverImage) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      renderCoverCanvas(coverCanvas, activity, img);
      coverTex.needsUpdate = true;
    };
    img.src = activity.coverImage;
  }

  if (!sharedPageTex) {
    sharedPageTex = createPagesEdgeTexture();
  }

  return {
    cover: coverTex,
    spine: createSpineTexture(activity),
    pages: sharedPageTex,
  };
}
