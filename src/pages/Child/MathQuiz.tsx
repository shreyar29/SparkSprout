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

export default function MathQuiz() {
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [question, setQuestion] = useState({ a: 0, b: 0, op: '+', options: [] as number[], answer: 0 });
  const [stars, setStars] = useState(0);
  const [isAnswering, setIsAnswering] = useState(false);
  const totalQuestions = 5;

  const generateQuestion = () => {
    const ops = ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    
    if (op === '+') {
      a = Math.floor(Math.random() * 15) + 1;
      b = Math.floor(Math.random() * 15) + 1;
      ans = a + b;
    } else {
      a = Math.floor(Math.random() * 20) + 10;
      b = Math.floor(Math.random() * a) + 1;
      ans = a - b;
    }

    const options = [ans];
    while (options.length < 4) {
      const wrong = ans + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
      if (!options.includes(wrong) && wrong >= 0) {
        options.push(wrong);
      }
    }

    setQuestion({
      a, b, op,
      answer: ans,
      options: options.sort(() => Math.random() - 0.5)
    });
    setIsAnswering(false);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (selected: number) => {
    if (isAnswering) return;
    setIsAnswering(true);

    const isCorrect = selected === question.answer;
    if (isCorrect) {
      setScore(s => s + 1);
      toast.success('Brilliant! 🌟');
    } else {
      toast.error('Not quite! Try next time! 💪');
    }

    setTimeout(() => {
      if (currentQuestion + 1 < totalQuestions) {
        setCurrentQuestion(q => q + 1);
        generateQuestion();
      } else {
        const finalScore = isCorrect ? score + 1 : score;
        const calculatedStars = finalScore === totalQuestions ? 3 : finalScore >= totalQuestions * 0.7 ? 2 : finalScore >= totalQuestions * 0.4 ? 1 : 0;
        setStars(calculatedStars);
        
        if (user) {
          localDb.saveScore({
            userId: user.id,
            gameType: 'math',
            score: finalScore,
            totalQuestions,
            stars: calculatedStars
          });
          
          if (finalScore === totalQuestions) {
            localDb.unlockAchievement(user.id, {
              title: 'Math Whiz!',
              description: 'Solved addition & subtraction!',
              icon: '🧮'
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
    generateQuestion();
  };

  if (showResult) {
    return (
      <div className="container p-6 max-w-4xl mx-auto min-h-screen bg-[#F8FAFC]">
        <GameHeader title="Results" />
        <GameResult score={score} total={totalQuestions} stars={stars} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container p-6 max-w-2xl mx-auto min-h-screen bg-[#F8FAFC] flex flex-col">
      <GameHeader title="Math Mania" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-fade-in relative">
        <div className="w-full space-y-4">
          <div className="flex justify-between items-end px-2">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Question</span>
              <span className="text-2xl font-black text-slate-800 leading-none">{currentQuestion + 1}<span className="text-slate-200">/</span>{totalQuestions}</span>
            </div>
            <div className="text-right space-y-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Stars Earned</span>
              <div className="flex items-center gap-1 justify-end">
                <span className="text-2xl font-black text-primary">{score}</span>
                <Trophy className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-105 opacity-50" />
            <Progress value={(currentQuestion / totalQuestions) * 100} className="h-6 rounded-[2rem] border-4 border-white shadow-sm bg-slate-100 relative" />
          </div>
        </div>

        <Card className="w-full max-w-md border-none rounded-[4rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] bg-white overflow-hidden transform hover:scale-[1.02] transition-transform duration-500 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <CardContent className="p-16 text-center">
            <div className="text-8xl font-black text-slate-800 tracking-tighter flex items-center justify-center gap-4">
              <span className="bg-slate-50 px-8 py-4 rounded-[2.5rem] ring-1 ring-slate-100 shadow-inner">{question.a}</span>
              <span className="text-primary/50 text-5xl">{question.op}</span>
              <span className="bg-slate-50 px-8 py-4 rounded-[2.5rem] ring-1 ring-slate-100 shadow-inner">{question.b}</span>
            </div>
            <div className="mt-8">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                Find the total!
                <Sparkles className="w-3 h-3 text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-8 w-full max-w-md">
          {question.options.map((opt, i) => (
            <Button
              key={i}
              disabled={isAnswering}
              onClick={() => handleAnswer(opt)}
              className="h-28 text-5xl font-black rounded-[2.5rem] bg-white border-2 border-slate-100 text-slate-800 hover:border-primary hover:text-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 shadow-sm disabled:opacity-50"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
