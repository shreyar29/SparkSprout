import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

interface GameCardProps {
  title: string;
  icon: string;
  description: string;
  gameType: string;
  color: string;
}

export function GameCard({ title, icon, description, gameType, color }: GameCardProps) {
  const navigate = useNavigate();

  return (
    <Card 
      onClick={() => navigate(`/games/${gameType}`)}
      className={`group cursor-pointer overflow-hidden border-2 border-slate-100 hover:border-slate-200 transition-all duration-300 active:scale-95 shadow-sm hover:shadow-xl rounded-[2.5rem] h-full bg-white relative`}
    >
      <CardContent className="p-8 flex flex-col items-center text-center space-y-6 relative z-10">
        <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-6xl shadow-inner transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500 ${color.replace('bg-white', 'bg-slate-50')}`}>
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter leading-none">{title}</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{description}</p>
        </div>
        <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white shadow-lg">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
      {/* Background decorative element */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700 -z-0" />
    </Card>
  );
}
