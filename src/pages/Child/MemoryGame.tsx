import { useState, useEffect } from 'react';
import { GameHeader } from '@/components/games/GameHeader';
import { GameResult } from '@/components/games/GameResult';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localDb } from '@/db/local';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const ICONS = ['🦁', '🐯', '🦒', '🐘', '🐧', '🐳', '🦉', '🦋'];

interface CardItem {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGame() {
  const { user } = useAuth();
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);

  const initGame = () => {
    const gameIcons = [...ICONS, ...ICONS].sort(() => Math.random() - 0.5);
    setCards(gameIcons.map((icon, i) => ({
      id: i,
      icon,
      isFlipped: false,
      isMatched: false
    })));
    setFlipped([]);
    setMoves(0);
    setMatches(0);
    setShowResult(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flipped.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].icon === cards[second].icon) {
        setMatches(m => {
          const newMatches = m + 1;
          if (newMatches === ICONS.length) {
            handleWin();
          }
          return newMatches;
        });
        setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, isMatched: true } : c));
        setFlipped([]);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, isFlipped: false } : c));
          setFlipped([]);
        }, 1000);
      }
    }
  };

  const handleWin = () => {
    const finalMoves = moves + 1;
    const calculatedStars = finalMoves <= 12 ? 3 : finalMoves <= 18 ? 2 : finalMoves <= 24 ? 1 : 0;
    setStars(calculatedStars);

    if (user) {
      localDb.saveScore({
        userId: user.id,
        gameType: 'memory',
        score: finalMoves, // For memory, lower is better, but save it as is
        totalQuestions: ICONS.length,
        stars: calculatedStars
      });
      
      if (calculatedStars === 3) {
        localDb.unlockAchievement(user.id, {
          title: 'Memory Master!',
          description: 'Perfect score in Memory Game!',
          icon: '🧠'
        });
      }
    }
    setShowResult(true);
  };

  if (showResult) {
    return (
      <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10">
        <GameHeader title="Memory Results" />
        <GameResult score={matches} total={ICONS.length} stars={stars} onRetry={initGame} />
      </div>
    );
  }

  return (
    <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10 flex flex-col">
      <GameHeader title="Memory Match" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-fade-in">
        <div className="flex justify-between w-full max-w-md text-xl font-black text-primary uppercase">
          <span>Moves: {moves}</span>
          <span>Matches: {matches}/{ICONS.length}</span>
        </div>

        <div className="grid grid-cols-4 gap-4 w-full max-w-md">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square cursor-pointer perspective-1000 transform transition-all duration-500 ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}
            >
              <div className="relative w-full h-full text-center transition-transform duration-500 transform-style-3d">
                <div className={`absolute w-full h-full backface-hidden flex items-center justify-center bg-white border-4 border-primary/20 rounded-2xl shadow-xl text-4xl ${card.isFlipped || card.isMatched ? 'invisible' : ''}`}>
                  ❓
                </div>
                <div className={`absolute w-full h-full backface-hidden flex items-center justify-center bg-primary/20 border-4 border-primary rounded-2xl shadow-xl text-5xl rotate-y-180 ${card.isFlipped || card.isMatched ? '' : 'invisible'}`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
