import React from 'react';
import { Card as CardType } from '../hooks/useMemoryGame';

interface CardProps {
  card: CardType;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const { value, suitChar, color, isFlipped, isMatched } = card;

  // Determine text color based on suit color
  const textColorClass = color === 'red' ? 'text-[var(--pastel-red)]' : 'text-[var(--pastel-gray)]';

  return (
    <div
      onClick={onClick}
      className={`relative aspect-[3/4] w-full cursor-pointer perspective-1000 select-none
        ${isMatched ? 'opacity-80 scale-98 pointer-events-none' : 'hover:scale-102 hover:-translate-y-1'}
        transition-all duration-300 ease-out`}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style-3d transition-transform
          ${isFlipped || isMatched ? 'rotate-y-180' : ''}`}
      >
        {/* CARD BACK */}
        <div className="absolute inset-0 w-full h-full rounded-2xl nm-flat backface-hidden p-2 flex items-center justify-center border border-white/20">
          <div className="w-full h-full rounded-xl nm-inset-sm flex flex-col items-center justify-center text-slate-400/50 bg-slate-50/50">
            {/* Elegant pattern in center */}
            <div className="text-2xl opacity-60 animate-bounce-slow">🃟</div>
            <div className="text-[10px] uppercase tracking-widest font-semibold mt-1 opacity-40">Flip</div>
          </div>
        </div>

        {/* CARD FRONT */}
        <div
          className={`absolute inset-0 w-full h-full rounded-2xl backface-hidden rotate-y-180 p-3 flex flex-col justify-between border border-white/40
            ${isMatched ? 'nm-inset bg-slate-100/50 text-slate-500' : 'nm-flat bg-white'}`}
        >
          {/* Top-Left Rank & Suit */}
          <div className={`flex flex-col items-start leading-none ${textColorClass}`}>
            <span className="text-sm font-bold md:text-base">{value}</span>
            <span className="text-xs md:text-sm">{suitChar}</span>
          </div>

          {/* Large Center Symbol */}
          <div className={`text-center leading-none select-none flex flex-col items-center justify-center ${textColorClass}`}>
            <span className="text-3xl md:text-4xl font-semibold">{suitChar}</span>
            {isMatched && (
              <span className="text-[9px] uppercase tracking-wider text-green-500 font-bold mt-1 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-200">
                ✓
              </span>
            )}
          </div>

          {/* Bottom-Right Rank & Suit (Rotated) */}
          <div className={`flex flex-col items-end leading-none rotate-180 ${textColorClass}`}>
            <span className="text-sm font-bold md:text-base">{value}</span>
            <span className="text-xs md:text-sm">{suitChar}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
