import React from 'react';
import { Card } from './Card';
import { Card as CardType } from '../hooks/useMemoryGame';

interface BoardProps {
  cards: CardType[];
  onCardClick: (id: number) => void;
}

export const Board: React.FC<BoardProps> = ({ cards, onCardClick }) => {
  return (
    <div className="w-full max-w-[650px] mx-auto p-4 rounded-3xl nm-inset bg-[var(--bg-color)] border border-white/30">
      <div className="grid grid-cols-6 gap-2 sm:gap-3">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
};
