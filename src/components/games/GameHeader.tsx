import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

interface GameHeaderProps {
  title: string;
}

export function GameHeader({ title }: GameHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-6 mb-12 py-4">
      <Button 
        variant="outline" 
        size="icon" 
        onClick={() => navigate('/')} 
        className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-100 shadow-sm hover:border-slate-200 transition-all active:scale-95 group"
      >
        <ChevronLeft className="w-6 h-6 text-slate-800 group-hover:-translate-x-1 transition-transform" />
      </Button>
      <div>
        <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase leading-none">{title}</h1>
        <div className="h-1.5 w-12 bg-primary rounded-full mt-1.5" />
      </div>
    </div>
  );
}
