import { Theme, Slide } from './types';

// Helper to wrap text for HTML5 Canvas rendering
export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  isRtl: boolean = false
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  const lines: string[] = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      lines.push(line.trim());
      line = words[n] + ' ';
    } else {
      line = testLine;
    }
  }
  lines.push(line.trim());

  // Render lines
  for (let i = 0; i < lines.length; i++) {
    const lineText = lines[i];
    let drawX = x;
    if (isRtl) {
      ctx.textAlign = 'right';
    } else {
      ctx.textAlign = 'center';
    }
    ctx.fillText(lineText, drawX, currentY);
    currentY += lineHeight;
  }

  return currentY; // returns ending y position
}

// Function to generate and download high-quality slide cards
export function downloadSlideCard(slide: Slide, theme: Theme) {
  const canvas = document.createElement('canvas');
  const dpr = 2; // high-quality scaling
  const width = 800;
  const height = 800;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(dpr, dpr);

  // 1. Draw Background Gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  if (theme.id === 'sand-grid') {
    gradient.addColorStop(0, '#FFF7ED');
    gradient.addColorStop(1, '#FFEEDC');
  } else if (theme.id === 'serene-emerald') {
    gradient.addColorStop(0, '#F0FDF4');
    gradient.addColorStop(1, '#DCFCE7');
  } else if (theme.id === 'midnight-slate') {
    gradient.addColorStop(0, '#0F172A');
    gradient.addColorStop(1, '#1E293B');
  } else {
    gradient.addColorStop(0, '#FAFAF9');
    gradient.addColorStop(1, '#F5F5F4');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // 2. Draw Grid Lines (Original Background grid style)
  ctx.strokeStyle = theme.id === 'midnight-slate' ? 'rgba(251, 191, 36, 0.05)' : 'rgba(217, 119, 6, 0.06)';
  ctx.lineWidth = 1;
  const gridSize = 80;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // 3. Draw Outer Elegant Border
  ctx.strokeStyle = theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, width - 60, height - 60);

  // Inner thin border
  ctx.strokeStyle = theme.id === 'midnight-slate' ? 'rgba(251,191,36,0.3)' : 'rgba(217,119,6,0.3)';
  ctx.lineWidth = 1;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Decorative corner brackets
  const drawCornerBrackets = (offset: number, size: number) => {
    ctx.lineWidth = 3;
    ctx.strokeStyle = theme.id === 'midnight-slate' ? '#FBBF24' : '#D97706';
    
    // Top-Left
    ctx.beginPath();
    ctx.moveTo(offset, offset + size);
    ctx.lineTo(offset, offset);
    ctx.lineTo(offset + size, offset);
    ctx.stroke();

    // Top-Right
    ctx.beginPath();
    ctx.moveTo(width - offset - size, offset);
    ctx.lineTo(width - offset, offset);
    ctx.lineTo(width - offset, offset + size);
    ctx.stroke();

    // Bottom-Left
    ctx.beginPath();
    ctx.moveTo(offset, height - offset - size);
    ctx.lineTo(offset, height - offset);
    ctx.lineTo(offset + size, height - offset);
    ctx.stroke();

    // Bottom-Right
    ctx.beginPath();
    ctx.moveTo(width - offset - size, height - offset);
    ctx.lineTo(width - offset, height - offset);
    ctx.lineTo(width - offset, height - offset - size);
    ctx.stroke();
  };
  drawCornerBrackets(30, 20);

  // 4. Draw Header/Step Title (Urdu)
  ctx.fillStyle = theme.id === 'midnight-slate' ? '#FBBF24' : '#B45309';
  ctx.font = '500 24px "Plus Jakarta Sans", "Noto Nastaliq Urdu", serif';
  ctx.textAlign = 'center';
  ctx.fillText(slide.urduTitle || slide.stepName, width / 2, 85);

  // Decorative floral line under title
  ctx.fillStyle = theme.id === 'midnight-slate' ? 'rgba(251,191,36,0.5)' : 'rgba(180,83,9,0.5)';
  ctx.font = '20px serif';
  ctx.fillText('❖  ✦  ❖', width / 2, 115);

  // 5. Draw Arabic text (if present)
  let currentY = 170;
  if (slide.arabic) {
    ctx.fillStyle = theme.id === 'midnight-slate' ? '#FDE047' : '#1C1917';
    // Use Amiri for Arabic rendering, fall back to serif
    ctx.font = 'bold 38px "Amiri", serif';
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    
    // Wrap Arabic text (Arabic goes from right to left, we use center alignment for cards)
    currentY = wrapCanvasText(ctx, slide.arabic, width / 2, currentY + 15, width - 120, 60, false);
    currentY += 25; // padding after Arabic
  } else {
    currentY = 240; // shift down if no Arabic (like cover slide)
  }

  // 6. Draw Urdu Translation
  ctx.fillStyle = theme.id === 'midnight-slate' ? '#E2E8F0' : '#292524';
  ctx.font = '400 22px "Noto Nastaliq Urdu", serif';
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  
  // Clean up parenthesis formatting for Urdu
  const cleanedUrdu = slide.urdu;
  currentY = wrapCanvasText(ctx, cleanedUrdu, width / 2, currentY + 30, width - 140, 52, false);

  // 7. Draw Footer text
  ctx.fillStyle = theme.id === 'midnight-slate' ? 'rgba(226,232,240,0.4)' : 'rgba(41,37,36,0.5)';
  ctx.font = 'italic 13px "Plus Jakarta Sans", sans-serif';
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillText('Namaz Translation App  •  صدقہ جاریہ  •  namaz-tarjuma.netlify.app', width / 2, height - 55);

  // 8. Trigger Download
  const link = document.createElement('a');
  link.download = `Namaz_Tarjuma_${slide.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Speech synthesis for Arabic Pronunciation
let activeUtterance: SpeechSynthesisUtterance | null = null;

export function speakArabic(text: string, onEnd: () => void, speed: number = 0.85) {
  if ('speechSynthesis' in window) {
    // Stop any current speaking
    window.speechSynthesis.cancel();

    // Strip out Quranic numbering or symbols (e.g. ۝) to make speech smoother
    const cleanText = text.replace(/۝/g, '').replace(/[\u06D6-\u06ED]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ar-SA'; // Arabic (Saudi Arabia)
    utterance.rate = speed;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      onEnd();
      activeUtterance = null;
    };

    utterance.onerror = () => {
      onEnd();
      activeUtterance = null;
    };

    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } else {
    alert('آپ کا براؤزر آواز کی سہولت کو سپورٹ نہیں کرتا۔');
    onEnd();
  }
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    activeUtterance = null;
  }
}
