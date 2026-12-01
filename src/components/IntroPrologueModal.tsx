import React, { useEffect, useState } from 'react';

interface IntroPrologueModalProps {
  onClose: () => void;
}

const PROLOGUE_SLIDES = [
  {
    title: 'I. La Nuit sans Aube',
    text: 'Lorsque le Soleil Noir se figea au-dessus de Valdoria, les cendres recouvrirent les royaumes et le temps se brisa en strates.',
  },
  {
    title: 'II. Le Bastion du Crépuscule',
    text: 'Seuls quelques veilleurs tiennent encore la citadelle suspendue, forgeant des reliques dans la braise des anciens serments.',
  },
  {
    title: 'III. L’Art de la Déviation',
    text: 'Dans l’Abîme, la force brute ne suffit pas : lisez chaque lame, déviez l’instant précis, et brisez la posture des Gardiens.',
  },
  {
    title: 'IV. Descendre ou Périr',
    text: 'Chaque chute nourrit la forge du Bastion. Relevez-vous, affûtez votre serment, et percez le cœur de l’Éclipse.',
  },
];

export function IntroPrologueModal({ onClose }: IntroPrologueModalProps) {
  const [index, setIndex] = useState(0);
  const isLast = index >= PROLOGUE_SLIDES.length - 1;
  const slide = PROLOGUE_SLIDES[index];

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
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#060508]/92 p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Prologue de l'Éclipse"
      data-gamepad-menu="overlay"
    >
      <div className="w-full max-w-xl border border-[#5c4833] bg-[#110e15]/95 p-6 md:p-8 shadow-2xl">
        <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-widest text-[#a69885]">
          <span>Prologue · {index + 1} / {PROLOGUE_SLIDES.length}</span>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#4a3b2c] px-2.5 py-1 text-[#ded6ca] hover:border-[#d4a853] hover:text-[#ffe0a0] cursor-pointer"
          >
            Passer (Échap)
          </button>
        </div>

        <h2 className="mb-3 font-display text-xl md:text-2xl tracking-wide text-[#ffd470]">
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
  );
}
