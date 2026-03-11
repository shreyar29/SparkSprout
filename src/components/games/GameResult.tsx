import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Home, RotateCcw, Sparkles, Star } from 'lucide-react';

interface GameResultProps {
  score: number;
  total: number;
  stars: number;
  onRetry: () => void;
}

export function GameResult({ score, total, stars, onRetry }: GameResultProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-12 animate-fade-in relative px-4 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
      
      <div className="relative">
        {/* Confetti/Sparkles effect (visual only) */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 flex items-center justify-center gap-4 w-full">
          <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse delay-100" />
          <Sparkles className="w-12 h-12 text-primary animate-pulse delay-300" />
          <Sparkles className="w-8 h-8 text-secondary animate-pulse delay-200" />
        </div>

        <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex items-center justify-center gap-3 w-full">
          {[...Array(3)].map((_, i) => (
            <div key={i} className={`transform transition-all duration-700 delay-${i * 100} ${i < stars ? 'scale-125' : 'scale-75 grayscale opacity-30'}`}>
              <Star className={`w-16 h-16 ${i < stars ? 'text-yellow-400 fill-yellow-400 drop-shadow-lg animate-bounce' : 'text-slate-300'}`} />
            </div>
          ))}
        </div>

        <Card className="w-full max-w-sm border-none shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] rounded-[4rem] bg-white overflow-hidden mt-8 transform hover:scale-105 transition-transform duration-500">
          <CardContent className="p-12 flex flex-col items-center text-center space-y-8">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-400/20 blur-2xl rounded-full scale-150 animate-pulse" />
              <div className="relative bg-white p-8 rounded-[2.5rem] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)]">
                <Trophy className="w-24 h-24 text-yellow-500" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tighter leading-none">Incredible <br/>Journey!</h2>
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest italic">"A SparkSprout Superstar is born!"</p>
            </div>
            
            <div className="bg-slate-50 px-10 py-6 rounded-[2.5rem] ring-1 ring-slate-100 group">
              <span className="text-6xl font-black text-slate-800 tracking-tighter group-hover:scale-110 transition-transform block">{score}<span className="text-slate-300">/</span>{total}</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mt-2">Points Earned</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-sm px-4 relative z-10">
        <Button 
          onClick={() => navigate('/')} 
          variant="outline"
          className="flex-1 h-16 rounded-[1.75rem] border-2 border-slate-100 bg-white text-slate-800 font-black text-xs uppercase tracking-widest hover:bg-slate-50 group transition-all"
        >
          <Home className="mr-3 w-5 h-5 group-hover:-translate-y-1 transition-transform" /> Home
        </Button>
        <Button 
          onClick={onRetry} 
          className="flex-1 h-16 rounded-[1.75rem] bg-slate-800 text-white font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-slate-700 hover:scale-105 active:scale-95 group transition-all"
        >
          <RotateCcw className="mr-3 w-5 h-5 group-hover:rotate-180 transition-transform duration-700" /> Try Again
        </Button>
      </div>
    </div>
  );
}
