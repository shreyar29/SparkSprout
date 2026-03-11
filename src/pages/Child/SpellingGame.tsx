import { useState, useEffect } from 'react';
import { GameHeader } from '@/components/games/GameHeader';
import { GameResult } from '@/components/games/GameResult';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localDb } from '@/db/local';
import { useAuth } from '@/contexts/AuthContext';
import { Progress } from '@/components/ui/progress';

const SPELLING_WORDS = [
  { word: 'APPLE', icon: '🍎' },
  { word: 'BANANA', icon: '🍌' },
  { word: 'CAT', icon: '🐱' },
  { word: 'DOG', icon: '🐶' },
  { word: 'ELEPHANT', icon: '🐘' },
  { word: 'FLOWER', icon: '🌸' },
  { word: 'GRAPES', icon: '🍇' },
  { word: 'HOUSE', icon: '🏠' },
  { word: 'ICE', icon: '🧊' },
  { word: 'JELLY', icon: '🍮' },
];

export default function SpellingGame() {
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [currentWord, setCurrentWord] = useState({ word: '', icon: '' });
  const [options, setOptions] = useState<string[]>([]);
  const [stars, setStars] = useState(0);
  const totalQuestions = 5;

  const generateQuestion = (index: number) => {
    const wordObj = SPELLING_WORDS[Math.floor(Math.random() * SPELLING_WORDS.length)];
    setCurrentWord(wordObj);

    const word = wordObj.word;
    const others = SPELLING_WORDS.filter(w => w.word !== word).map(w => w.word);
    const opts = [word];
    while (opts.length < 4) {
      const wrong = others[Math.floor(Math.random() * others.length)];
      if (!opts.includes(wrong)) {
        opts.push(wrong);
      }
    }
    setOptions(opts.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateQuestion(0);
  }, []);

  const handleAnswer = (selected: string) => {
    if (selected === currentWord.word) {
      setScore(s => s + 1);
    }

    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(q => q + 1);
      generateQuestion(currentQuestion + 1);
    } else {
      const finalScore = selected === currentWord.word ? score + 1 : score;
      const calculatedStars = finalScore === totalQuestions ? 3 : finalScore >= totalQuestions * 0.7 ? 2 : finalScore >= totalQuestions * 0.4 ? 1 : 0;
      setStars(calculatedStars);

      if (user) {
        localDb.saveScore({
          userId: user.id,
          gameType: 'spelling',
          score: finalScore,
          totalQuestions,
          stars: calculatedStars
        });
        
        if (finalScore === totalQuestions) {
          localDb.unlockAchievement(user.id, {
            title: 'Spelling Bee!',
            description: 'Perfect score in Spelling Game!',
            icon: '🐝'
          });
        }
      }
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    generateQuestion(0);
  };

  if (showResult) {
    return (
      <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10">
        <GameHeader title="Spelling Results" />
        <GameResult score={score} total={totalQuestions} stars={stars} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10 flex flex-col">
      <GameHeader title="Spelling Bee" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-fade-in">
        <div className="w-full space-y-2">
          <div className="flex justify-between text-lg font-black text-primary uppercase">
            <span>Word {currentQuestion + 1} of {totalQuestions}</span>
            <span>Score: {score}</span>
          </div>
          <Progress value={(currentQuestion / totalQuestions) * 100} className="h-6 rounded-full border-4 border-white shadow-md bg-white/50" />
        </div>

        <Card className="w-full max-w-md border-8 border-secondary rounded-[3rem] shadow-2xl bg-white transform -rotate-1">
          <CardContent className="p-12 text-center">
            <div className="text-[120px] mb-4 animate-bounce">{currentWord.icon}</div>
            <div className="text-3xl font-black text-gray-400 uppercase tracking-widest">How do you spell this?</div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-6 w-full max-w-md">
          {options.map((opt, i) => (
            <Button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="h-24 text-2xl font-black rounded-3xl bg-white border-4 border-secondary/20 text-gray-800 hover:bg-secondary hover:text-white hover:scale-105 active:scale-95 shadow-xl transition-all"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
