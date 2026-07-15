'use client';

import React from 'react';
import { useMemoryGame } from '../hooks/useMemoryGame';
import { Stats } from '../components/Stats';
import { Board } from '../components/Board';
import { WinModal } from '../components/WinModal';

export default function Home() {
  const {
    cards,
    moves,
    elapsedTime,
    isWon,
    flipCard,
    resetGame,
  } = useMemoryGame();

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 md:py-12 flex flex-col justify-between items-center bg-[var(--bg-color)]">
      {/* Header Area */}
      <header className="w-full max-w-[650px] text-center mb-8 flex flex-col items-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-4xl">🃏</span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            Royal Pairs
          </h1>
        </div>
        <p className="text-sm text-slate-400 font-medium max-w-sm mb-6">
          Test your memory! Match the 18 identical playing card pairs. Timer starts on your first flip.
        </p>

        {/* Tactile Reset Button */}
        <button
          onClick={resetGame}
          className="px-6 py-3 rounded-xl nm-flat font-extrabold text-xs uppercase tracking-wider text-slate-500 hover:scale-[1.02] hover:text-[var(--pastel-red)] active:scale-[0.98] cursor-pointer transition-all duration-200"
        >
          Restart Game 🔄
        </button>
      </header>

      {/* Main Game Section */}
      <main className="w-full flex-grow flex flex-col justify-center items-center">
        {/* Statistics Panels */}
        <Stats moves={moves} elapsedTime={elapsedTime} />

        {/* The Game Board */}
        <Board cards={cards} onCardClick={flipCard} />
      </main>

      {/* Footer / Instructions */}
      <footer className="w-full max-w-[650px] text-center mt-8 pt-4 border-t border-slate-200/50">
        <p className="text-xs text-slate-400 font-medium">
          Created with Next.js, Tailwind CSS & Neumorphic Design.
        </p>
      </footer>

      {/* Win Screen Modal */}
      <WinModal
        isOpen={isWon}
        moves={moves}
        elapsedTime={elapsedTime}
        onRestart={resetGame}
      />
    </div>
  );
}
