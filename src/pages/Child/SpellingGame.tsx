import { useState, useEffect } from 'react';
import { GameHeader } from '@/components/games/GameHeader';
import { GameResult } from '@/components/games/GameResult';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localDb } from '@/db/local';
import { useAuth } from '@/contexts/AuthContext';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Trophy } from 'lucide-react';
import { toast } from 'sonner';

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
  const [isAnswering, setIsAnswering] = useState(false);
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
    setIsAnswering(false);
  };

  useEffect(() => {
    generateQuestion(0);
  }, []);

  const handleAnswer = (selected: string) => {
    if (isAnswering) return;
    setIsAnswering(true);

    const isCorrect = selected === currentWord.word;
    if (isCorrect) {
      setScore(s => s + 1);
      toast.success('Awesome Spelling! 🌈');
    } else {
      toast.error('Almost! Try again! 💪');
    }

    setTimeout(() => {
      if (currentQuestion + 1 < totalQuestions) {
        setCurrentQuestion(q => q + 1);
        generateQuestion(currentQuestion + 1);
      } else {
        const finalScore = isCorrect ? score + 1 : score;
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
              description: 'Solved the Word Wizardry!',
              icon: '🐝'
            });
          }
        }
        setShowResult(true);
      }
    }, 1000);
  };

  const handleRetry = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    generateQuestion(0);
  };

  if (showResult) {
    return (
      <div className="container p-6 max-w-4xl mx-auto min-h-screen bg-[#F8FAFC]">
        <GameHeader title="Word Wizard" />
        <GameResult score={score} total={totalQuestions} stars={stars} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container p-6 max-w-2xl mx-auto min-h-screen bg-[#F8FAFC] flex flex-col">
      <GameHeader title="Word Wizard" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-fade-in relative">
        <div className="w-full space-y-4">
          <div className="flex justify-between items-end px-2">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Word</span>
              <span className="text-2xl font-black text-slate-800 leading-none">{currentQuestion + 1}<span className="text-slate-200">/</span>{totalQuestions}</span>
            </div>
            <div className="text-right space-y-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Score</span>
              <div className="flex items-center gap-1 justify-end">
                <span className="text-2xl font-black text-secondary">{score}</span>
                <Trophy className="w-5 h-5 text-secondary/50" />
              </div>
            </div>
          </div>
          <Progress value={(currentQuestion / totalQuestions) * 100} className="h-6 rounded-[2rem] border-4 border-white shadow-sm bg-slate-100" />
        </div>

        <Card className="w-full max-w-md border-none rounded-[4rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] bg-white overflow-hidden transform hover:scale-[1.02] transition-transform duration-500 relative py-12">
          <div className="absolute top-0 left-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <CardContent className="p-8 text-center space-y-6">
            <div className="text-[140px] leading-none mb-6 animate-bounce drop-shadow-xl">{currentWord.icon}</div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">What's the spelling?</h2>
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-secondary" />
                Pick the right word!
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-8 w-full max-w-md">
          {options.map((opt, i) => (
            <Button
              key={i}
              disabled={isAnswering}
              onClick={() => handleAnswer(opt)}
              className="h-24 text-2xl font-black rounded-[2.5rem] bg-white border-2 border-slate-100 text-slate-800 hover:border-secondary hover:text-secondary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 shadow-sm disabled:opacity-50"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
