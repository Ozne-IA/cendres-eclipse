import React, { useEffect, useRef, useState } from 'react';

interface IntroPrologueModalProps {
  onClose: () => void;
}

const PROLOGUE_SLIDES = [
  {
    title: 'I. La Nuit sans Aube',
    text: 'Lorsque le Soleil Noir se figea au-dessus de Valdoria, les cendres recouvrirent les royaumes et le temps se brisa en strates.',
    accent: '#ffd470',
  },
  {
    title: 'II. Le Bastion du Crépuscule',
    text: 'Seuls quelques veilleurs tiennent encore la citadelle suspendue, forgeant des reliques dans la braise des anciens serments.',
    accent: '#ff8a47',
  },
  {
    title: 'III. L’Art de la Déviation',
    text: 'Dans l’Abîme, la force brute ne suffit pas : lisez chaque lame, déviez l’instant précis, et brisez la posture des Gardiens.',
    accent: '#ffe69a',
  },
  {
    title: 'IV. Descendre ou Périr',
    text: 'Chaque chute nourrit la forge du Bastion. Relevez-vous, affûtez votre serment, et percez le cœur de l’Éclipse.',
    accent: '#ff5c70',
  },
];

function drawPrologueScene(ctx: CanvasRenderingContext2D, W: number, H: number, slideIndex: number, t: number): void {
  ctx.clearRect(0, 0, W, H);

  // Fond dégradé sombre
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#07050a');
  bg.addColorStop(1, '#140e18');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.44;

  if (slideIndex === 0) {
    // Slide 1 : Éclipse solaire + cendres dérivantes
    const pulse = 1 + 0.05 * Math.sin(t * 2.1);
    const r = Math.min(W, H) * 0.22 * pulse;
    const corona = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 2.1);
    corona.addColorStop(0, 'rgba(255, 196, 92, 0.85)');
    corona.addColorStop(0.35, 'rgba(212, 92, 42, 0.35)');
    corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#050407';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx.fill();

    // Cendres qui tombent
    ctx.fillStyle = 'rgba(220, 195, 165, 0.45)';
    for (let i = 0; i < 36; i++) {
      const px = ((i * 73 + t * (18 + (i % 5) * 6)) % (W + 40)) - 20;
      const py = ((i * 41 + t * (26 + (i % 4) * 8)) % (H + 20)) - 10;
      ctx.fillRect(px, py, 2, 2);
    }
  } else if (slideIndex === 1) {
    // Slide 2 : Brasero du Bastion + braises montantes
    const glow = ctx.createRadialGradient(cx, H * 0.72, 10, cx, H * 0.65, H * 0.55);
    glow.addColorStop(0, 'rgba(255, 145, 55, 0.65)');
    glow.addColorStop(0.5, 'rgba(180, 55, 25, 0.22)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Arche du Bastion
    ctx.strokeStyle = 'rgba(92, 72, 51, 0.6)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, H * 0.85, Math.min(W, H) * 0.36, Math.PI, 0);
    ctx.stroke();

    // Étincelles montantes
    for (let i = 0; i < 28; i++) {
      const x = cx + Math.sin(t * 1.8 + i * 1.7) * (W * 0.22);
      const y = H - ((t * (45 + (i % 4) * 14) + i * 37) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 212, 112, 0.85)' : 'rgba(255, 112, 48, 0.75)';
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (slideIndex === 2) {
    // Slide 3 : Choc de parade doré
    const cycle = (t * 0.9) % 1;
    const flash = Math.max(0, 1 - cycle * 2.4);
    if (flash > 0) {
      const ringR = 14 + cycle * 95;
      ctx.strokeStyle = `rgba(255, 230, 154, ${flash * 0.9})`;
      ctx.lineWidth = 3 * flash;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Deux lames croisées
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#d8e4f0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-48, 34);
    ctx.lineTo(38, -40);
    ctx.moveTo(48, 34);
    ctx.lineTo(-38, -40);
    ctx.stroke();
    ctx.restore();
  } else {
    // Slide 4 : Portail de l'Abîme
    const r = Math.min(W, H) * 0.24;
    const portal = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 1.6);
    portal.addColorStop(0, 'rgba(255, 92, 112, 0.85)');
    portal.addColorStop(0.45, 'rgba(120, 30, 48, 0.45)');
    portal.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = portal;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 212, 112, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r * (0.9 + 0.08 * Math.sin(t * 3)), 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function IntroPrologueModal({ onClose }: IntroPrologueModalProps) {
  const [index, setIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isLast = index >= PROLOGUE_SLIDES.length - 1;
  const slide = PROLOGUE_SLIDES[index];

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawPrologueScene(ctx, canvas.width, canvas.height, index, (now - start) / 1000);
        }
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [index]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (isLast) onClose();
        else setIndex((i) => Math.min(PROLOGUE_SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLast, onClose]);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#050407]/95 p-4 md:p-8 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Prologue de l'Éclipse"
      data-gamepad-menu="overlay"
    >
      <div className="w-full max-w-2xl overflow-hidden border border-[#5c4833] bg-[#0e0b12] shadow-2xl">
        <div className="relative h-48 md:h-60 w-full border-b border-[#3a2e24] bg-[#07050a]">
          <canvas ref={canvasRef} width={640} height={240} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-xs uppercase tracking-widest text-[#cfc4b4]">
            <span>Prologue · {index + 1} / {PROLOGUE_SLIDES.length}</span>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#4a3b2c] bg-[#0c0910]/85 px-2.5 py-1 text-[#ded6ca] hover:border-[#d4a853] hover:text-[#ffe0a0] cursor-pointer"
            >
              Passer (Échap)
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <h2 className="mb-3 font-display text-xl md:text-2xl tracking-wide" style={{ color: slide.accent }}>
            {slide.title}
          </h2>
          <p className="mb-6 text-sm md:text-base leading-relaxed text-[#e6dfd3]">
            {slide.text}
          </p>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="border border-[#3a3028] px-4 py-2 text-xs font-display uppercase tracking-wider text-[#cfc4b4] disabled:opacity-35 hover:border-[#d4a853] cursor-pointer disabled:cursor-default"
            >
              Précédent
            </button>

            <button
              type="button"
              onClick={() => (isLast ? onClose() : setIndex((i) => i + 1))}
              className="border border-[#c44755] bg-[#781e28] px-5 py-2 text-xs font-display uppercase tracking-widest text-[#fff0f2] hover:bg-[#912430] cursor-pointer"
            >
              {isLast ? 'Entrer dans l’Éclipse' : 'Suivant'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
