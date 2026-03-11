import { useState, useEffect } from 'react';
import { GameHeader } from '@/components/games/GameHeader';
import { GameResult } from '@/components/games/GameResult';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localDb } from '@/db/local';
import { useAuth } from '@/contexts/AuthContext';
import { Brain, Sparkles, Trophy } from 'lucide-react';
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
            setTimeout(handleWin, 1000);
          }
          return newMatches;
        });
        setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, isMatched: true } : c));
        setFlipped([]);
        toast.success('A match! 🧠');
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
        score: finalMoves,
        totalQuestions: ICONS.length,
        stars: calculatedStars
      });
      
      if (calculatedStars === 3) {
        localDb.unlockAchievement(user.id, {
          title: 'Brain Master!',
          description: 'Flawless memory match!',
          icon: '🧠'
        });
      }
    }
    setShowResult(true);
  };

  if (showResult) {
    return (
      <div className="container p-6 max-w-4xl mx-auto min-h-screen bg-[#F8FAFC]">
        <GameHeader title="Brain Flex" />
        <GameResult score={matches} total={ICONS.length} stars={stars} onRetry={initGame} />
      </div>
    );
  }

  return (
    <div className="container p-6 max-w-2xl mx-auto min-h-screen bg-[#F8FAFC] flex flex-col">
      <GameHeader title="Brain Flex" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-fade-in relative">
        <div className="flex justify-between w-full max-w-md items-end px-2">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Moves</span>
            <span className="text-2xl font-black text-slate-800 leading-none">{moves}</span>
          </div>
          <div className="text-right space-y-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Matches</span>
            <div className="flex items-center gap-1 justify-end">
              <span className="text-2xl font-black text-primary">{matches}<span className="text-slate-200">/</span>{ICONS.length}</span>
              <Brain className="w-5 h-5 text-primary/50" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 w-full max-w-md perspective-1000">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square cursor-pointer transform transition-all duration-500 transform-style-3d ${card.isFlipped || card.isMatched ? 'rotate-y-180 scale-105' : 'hover:scale-105 active:scale-95'}`}
            >
              <div className="relative w-full h-full transform-style-3d pointer-events-none transition-all duration-500">
                {/* Back side (hidden icon) */}
                <div className="absolute inset-0 bg-white border-2 border-slate-100 rounded-2xl shadow-sm flex items-center justify-center backface-hidden">
                  <span className="text-2xl opacity-20">?</span>
                </div>
                {/* Front side (shown icon) */}
                <div className={`absolute inset-0 bg-white border-2 border-primary rounded-2xl shadow-xl flex items-center justify-center rotate-y-180 backface-hidden ${card.isMatched ? 'bg-green-50/50 border-green-200' : ''}`}>
                  <span className="text-4xl drop-shadow-sm">{card.icon}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full max-w-md pt-8">
           <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-50 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Flip the cards and find matching pairs!</p>
           </div>
        </div>
      </div>
    </div>
  );
}
