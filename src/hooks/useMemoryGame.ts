import { useState, useEffect, useCallback, useRef } from 'react';

export interface Card {
  id: number;
  pairId: number; // to link matching twins
  value: string; // Rank e.g., 'A', 'K', 'Q', 'J', '10', '9', '8', '7', '6'
  suit: 'spades' | 'hearts' | 'diamonds' | 'clubs';
  suitChar: string;
  color: 'red' | 'black';
  isFlipped: boolean;
  isMatched: boolean;
}

// 18 unique cards across all 4 suits
const UNIQUE_CARDS: Omit<Card, 'id' | 'isFlipped' | 'isMatched'>[] = [
  { pairId: 1, value: 'A', suit: 'spades', suitChar: '♠', color: 'black' },
  { pairId: 2, value: 'K', suit: 'clubs', suitChar: '♣', color: 'black' },
  { pairId: 3, value: 'Q', suit: 'spades', suitChar: '♠', color: 'black' },
  { pairId: 4, value: 'J', suit: 'clubs', suitChar: '♣', color: 'black' },
  { pairId: 5, value: '10', suit: 'spades', suitChar: '♠', color: 'black' },
  { pairId: 6, value: '9', suit: 'clubs', suitChar: '♣', color: 'black' },
  { pairId: 7, value: '8', suit: 'spades', suitChar: '♠', color: 'black' },
  { pairId: 8, value: '7', suit: 'clubs', suitChar: '♣', color: 'black' },
  { pairId: 9, value: '6', suit: 'spades', suitChar: '♠', color: 'black' },
  { pairId: 10, value: 'A', suit: 'hearts', suitChar: '♥', color: 'red' },
  { pairId: 11, value: 'K', suit: 'diamonds', suitChar: '♦', color: 'red' },
  { pairId: 12, value: 'Q', suit: 'hearts', suitChar: '♥', color: 'red' },
  { pairId: 13, value: 'J', suit: 'diamonds', suitChar: '♦', color: 'red' },
  { pairId: 14, value: '10', suit: 'hearts', suitChar: '♥', color: 'red' },
  { pairId: 15, value: '9', suit: 'diamonds', suitChar: '♦', color: 'red' },
  { pairId: 16, value: '8', suit: 'hearts', suitChar: '♥', color: 'red' },
  { pairId: 17, value: '7', suit: 'diamonds', suitChar: '♦', color: 'red' },
  { pairId: 18, value: '6', suit: 'hearts', suitChar: '♥', color: 'red' },
];

// Fisher-Yates Shuffle
function shuffleCards(array: Card[]): Card[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function useMemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCardIds, setFlippedCardIds] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  
  // Lock the board to prevent clicking more than 2 cards during comparison
  const [lockBoard, setLockBoard] = useState<boolean>(false);
  
  // Track if game has started (first flip)
  const isGameStarted = useRef<boolean>(false);

  // Initialize/Reset Game
  const resetGame = useCallback(() => {
    // Generate 36 cards (18 pairs)
    const baseCards: Card[] = [];
    UNIQUE_CARDS.forEach((card, index) => {
      // First card in the pair
      baseCards.push({
        ...card,
        id: index * 2,
        isFlipped: false,
        isMatched: false,
      });
      // Twin card in the pair
      baseCards.push({
        ...card,
        id: index * 2 + 1,
        isFlipped: false,
        isMatched: false,
      });
    });

    const shuffled = shuffleCards(baseCards);
    setCards(shuffled);
    setFlippedCardIds([]);
    setMoves(0);
    setElapsedTime(0);
    setIsWon(false);
    setIsTimerRunning(false);
    setLockBoard(false);
    isGameStarted.current = false;
  }, []);

  // Initialize board on mount
  useEffect(() => {
    resetGame();
  }, [resetGame]);

  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  // Handle Card Click
  const flipCard = useCallback(
    (id: number) => {
      // Check if board is locked or if card is already flipped/matched
      if (lockBoard) return;
      
      const clickedCardIndex = cards.findIndex((card) => card.id === id);
      if (clickedCardIndex === -1) return;
      
      const clickedCard = cards[clickedCardIndex];
      if (clickedCard.isFlipped || clickedCard.isMatched) return;

      // Start timer on first flip
      if (!isGameStarted.current) {
        isGameStarted.current = true;
        setIsTimerRunning(true);
      }

      // Flip the clicked card
      const updatedCards = [...cards];
      updatedCards[clickedCardIndex] = { ...clickedCard, isFlipped: true };
      setCards(updatedCards);

      const nextFlippedIds = [...flippedCardIds, id];
      setFlippedCardIds(nextFlippedIds);

      // If we flipped two cards, check for match
      if (nextFlippedIds.length === 2) {
        setMoves((prev) => prev + 1);
        setLockBoard(true); // Lock clicking

        const firstCard = cards.find((card) => card.id === nextFlippedIds[0])!;
        const secondCard = clickedCard;

        if (firstCard.pairId === secondCard.pairId) {
          // It's a match!
          setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((card) =>
                card.id === firstCard.id || card.id === secondCard.id
                  ? { ...card, isMatched: true }
                  : card
              )
            );
            setFlippedCardIds([]);
            setLockBoard(false);

            // Check if game is won
            setCards((prevCards) => {
              const allMatched = prevCards.every(
                (card) =>
                  card.isMatched ||
                  card.id === firstCard.id ||
                  card.id === secondCard.id
              );
              if (allMatched) {
                setIsTimerRunning(false);
                setIsWon(true);
              }
              return prevCards;
            });
          }, 500); // Small delay to let flip animation show before marking solved
        } else {
          // Not a match, flip them back after a delay
          setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((card) =>
                card.id === firstCard.id || card.id === secondCard.id
                  ? { ...card, isFlipped: false }
                  : card
              )
            );
            setFlippedCardIds([]);
            setLockBoard(false);
          }, 1000); // 1 second delay
        }
      }
    },
    [cards, flippedCardIds, lockBoard]
  );

  return {
    cards,
    moves,
    elapsedTime,
    isWon,
    isTimerRunning,
    flipCard,
    resetGame,
  };
}
