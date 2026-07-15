import React from 'react';
import { formatTime } from './Stats';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  elapsedTime: number;
  onRestart: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  elapsedTime,
  onRestart,
}) => {
  if (!isOpen) return null;

  // Select a fun congratulatory title based on efficiency
  const getPlayfulTitle = () => {
    if (moves <= 30) return '🧠 Legendary Memory! 👑';
    if (moves <= 45) return '🎉 You Crushed It! 🚀';
    return '🥳 You Did It! Awesome Job! 🌟';
  };

  const getPlayfulMessage = () => {
    if (moves <= 30) return "You're a memory wizard! That was incredibly fast and efficient.";
    if (moves <= 45) return "Fantastic focus! You found all the matching pairs in great time.";
    return "Great effort! Play again and see if you can get it in fewer moves!";
  };

  return (
    <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl nm-flat p-8 text-center border border-white/40 animate-pop-in">
        {/* Confetti Emoji header */}
        <div className="text-6xl mb-4 animate-bounce-slow">🏆</div>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">
          {getPlayfulTitle()}
        </h2>

        {/* Subtitle */}
        <p className="text-sm md:text-base text-slate-500 mb-6 font-medium">
          {getPlayfulMessage()}
        </p>

        {/* Statistics Panels */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {/* Final Moves */}
          <div className="p-4 rounded-2xl nm-inset bg-slate-50/50 flex flex-col items-center justify-center">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">
              Final Moves
            </span>
            <span className="text-2xl font-black text-slate-700">{moves}</span>
          </div>

          {/* Time Taken */}
          <div className="p-4 rounded-2xl nm-inset bg-slate-50/50 flex flex-col items-center justify-center">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">
              Time Taken
            </span>
            <span className="text-2xl font-black text-slate-700 font-mono">
              {formatTime(elapsedTime)}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onRestart}
          className="w-full py-4 px-6 rounded-2xl bg-[var(--pastel-red)] text-white font-extrabold uppercase tracking-widest text-sm
            nm-flat hover:scale-[1.02] active:scale-[0.98] cursor-pointer hover:bg-red-400/90 hover:shadow-lg
            transition-all duration-200"
        >
          Play Again 🔄
        </button>
      </div>
    </div>
  );
};
