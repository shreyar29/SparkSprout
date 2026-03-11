import { useState, useEffect } from 'react';
import { GameHeader } from '@/components/games/GameHeader';
import { GameResult } from '@/components/games/GameResult';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localDb } from '@/db/local';
import { useAuth } from '@/contexts/AuthContext';
import { Progress } from '@/components/ui/progress';

export default function MathQuiz() {
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [question, setQuestion] = useState({ a: 0, b: 0, op: '+', options: [] as number[], answer: 0 });
  const [stars, setStars] = useState(0);
  const totalQuestions = 5;

  const generateQuestion = () => {
    const ops = ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    
    if (op === '+') {
      a = Math.floor(Math.random() * 20) + 1;
      b = Math.floor(Math.random() * 20) + 1;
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
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (selected: number) => {
    if (selected === question.answer) {
      setScore(s => s + 1);
    }

    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(q => q + 1);
      generateQuestion();
    } else {
      const finalScore = selected === question.answer ? score + 1 : score;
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
            description: 'Perfect score in Math Quiz!',
            icon: '🧮'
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
    generateQuestion();
  };

  if (showResult) {
    return (
      <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10">
        <GameHeader title="Math Quiz Results" />
        <GameResult score={score} total={totalQuestions} stars={stars} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container p-4 max-w-2xl mx-auto min-h-screen bg-secondary/10 flex flex-col">
      <GameHeader title="Math Challenge" />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-12 animate-fade-in">
        <div className="w-full space-y-2">
          <div className="flex justify-between text-lg font-black text-primary uppercase">
            <span>Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>Score: {score}</span>
          </div>
          <Progress value={(currentQuestion / totalQuestions) * 100} className="h-6 rounded-full border-4 border-white shadow-md bg-white/50" />
        </div>

        <Card className="w-full max-w-md border-8 border-primary rounded-[3rem] shadow-2xl bg-white transform rotate-1">
          <CardContent className="p-12 text-center">
            <div className="text-7xl font-black text-gray-800 tracking-tighter flex items-center justify-center space-x-6">
              <span className="bg-yellow-100 px-6 py-2 rounded-2xl shadow-inner">{question.a}</span>
              <span className="text-primary">{question.op}</span>
              <span className="bg-blue-100 px-6 py-2 rounded-2xl shadow-inner">{question.b}</span>
              <span className="text-primary">=</span>
              <span className="text-gray-300">?</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-6 w-full max-w-md">
          {question.options.map((opt, i) => (
            <Button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="h-24 text-4xl font-black rounded-3xl bg-white border-4 border-primary/20 text-gray-800 hover:bg-primary hover:text-white hover:scale-105 active:scale-95 shadow-xl transition-all"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
