import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Home, RotateCcw } from 'lucide-react';

interface GameResultProps {
  score: number;
  total: number;
  stars: number;
  onRetry: () => void;
}

export function GameResult({ score, total, stars, onRetry }: GameResultProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-fade-in">
      <div className="relative">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <span key={i} className={`text-5xl ${i < stars ? 'animate-bounce' : 'grayscale opacity-30'}`}>
              ⭐
            </span>
          ))}
        </div>
        <Card className="w-full max-w-sm border-4 border-primary/50 shadow-2xl rounded-[3rem] bg-white overflow-hidden">
          <CardContent className="p-10 flex flex-col items-center text-center space-y-6">
            <div className="bg-yellow-100 p-6 rounded-full shadow-inner ring-4 ring-yellow-400">
              <Trophy className="w-20 h-20 text-yellow-600 animate-pulse" />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-gray-800 uppercase tracking-tighter">Awesome Job!</h2>
              <p className="text-xl font-bold text-gray-500 italic">"You're a SparkSprout Superstar!"</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-black text-primary">{score}/{total}</span>
              <span className="text-lg font-bold text-gray-400 uppercase tracking-widest">Points Collected</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4 w-full max-w-sm px-4">
        <Button 
          onClick={() => navigate('/')} 
          variant="outline"
          className="flex-1 h-16 rounded-2xl border-4 border-primary text-primary font-black text-lg hover:bg-primary/10 group transition-all"
        >
          <Home className="mr-2 w-6 h-6 group-hover:-translate-y-1 transition-transform" /> Home
        </Button>
        <Button 
          onClick={onRetry} 
          className="flex-1 h-16 rounded-2xl bg-primary text-white font-black text-lg shadow-xl hover:bg-primary/90 hover:scale-105 active:scale-95 group transition-all"
        >
          <RotateCcw className="mr-2 w-6 h-6 group-hover:rotate-180 transition-transform duration-500" /> Retry
        </Button>
      </div>
    </div>
  );
}
