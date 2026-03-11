import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface GameHeaderProps {
  title: string;
}

export function GameHeader({ title }: GameHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-4 mb-8">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => navigate('/')} 
        className="rounded-full bg-white shadow-md hover:bg-gray-100"
      >
        <ArrowLeft className="w-6 h-6 text-primary" />
      </Button>
      <h1 className="text-3xl font-black text-primary tracking-tight uppercase">{title}</h1>
    </div>
  );
}
