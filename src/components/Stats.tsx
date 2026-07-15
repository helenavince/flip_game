import React from 'react';

interface StatsProps {
  moves: number;
  elapsedTime: number;
}

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const Stats: React.FC<StatsProps> = ({ moves, elapsedTime }) => {
  return (
    <div className="flex justify-center items-center gap-6 w-full max-w-[650px] mx-auto mb-6">
      {/* Moves Stat Panel */}
      <div className="flex-1 flex items-center justify-between px-5 py-3 rounded-2xl nm-flat border border-white/20">
        <div className="flex items-center gap-3">
          <div className="text-xl md:text-2xl">🧠</div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold leading-tight">Moves</span>
            <span className="text-xl md:text-2xl font-black text-slate-700 leading-none">{moves}</span>
          </div>
        </div>
        <div className="text-xs font-semibold text-slate-400 bg-slate-100/50 px-2 py-0.5 rounded-md nm-inset-sm">
          Pair Flips
        </div>
      </div>

      {/* Time Stat Panel */}
      <div className="flex-1 flex items-center justify-between px-5 py-3 rounded-2xl nm-flat border border-white/20">
        <div className="flex items-center gap-3">
          <div className="text-xl md:text-2xl">⏱️</div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold leading-tight">Time</span>
            <span className="text-xl md:text-2xl font-black text-slate-700 leading-none font-mono">
              {formatTime(elapsedTime)}
            </span>
          </div>
        </div>
        <div className="text-xs font-semibold text-slate-400 bg-slate-100/50 px-2 py-0.5 rounded-md nm-inset-sm">
          Elapsed
        </div>
      </div>
    </div>
  );
};
