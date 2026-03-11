import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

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
      className={`cursor-pointer overflow-hidden border-2 hover:scale-105 transition-all active:scale-95 shadow-md ${color} rounded-3xl h-full`}
    >
      <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
        <span className="text-6xl">{icon}</span>
        <div className="space-y-1">
          <h3 className="text-2xl font-black text-gray-800 uppercase tracking-wide">{title}</h3>
          <p className="text-sm text-gray-600 font-medium">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
