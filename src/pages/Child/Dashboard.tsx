import { useAuth } from '@/contexts/AuthContext';
import { GameCard } from '@/components/games/GameCard';
import { localDb } from '@/db/local';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, LogOut, ChartBar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function ChildDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const scores = localDb.getScores(user?.id);
  const achievements = localDb.getAchievements(user?.id || '');
  const totalStars = scores.reduce((acc, s) => acc + s.stars, 0);

  return (
    <div className="min-h-screen bg-secondary/10 pb-20">
      <header className="bg-white p-6 rounded-b-[3rem] shadow-xl border-b-4 border-primary/20">
        <div className="container max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-3xl shadow-lg ring-4 ring-primary/20">
              🧒
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-800 tracking-tight">Hi, {user?.username}! 🌟</h1>
              <p className="text-sm font-bold text-primary uppercase tracking-widest">Class {user?.childClass || 1} Student</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => navigate('/leaderboard')}
              className="rounded-full border-2 border-primary/30 text-primary hover:bg-primary hover:text-white shadow-md"
            >
              <Trophy className="w-6 h-6" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => signOut()}
              className="rounded-full border-2 border-red-200 text-red-500 hover:bg-red-500 hover:text-white shadow-md"
            >
              <LogOut className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto p-6 space-y-12 mt-6">
        <section className="grid grid-cols-2 gap-4">
          <Card className="rounded-[2rem] border-4 border-primary bg-white shadow-xl overflow-hidden group">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
              <Star className="w-12 h-12 text-yellow-400 fill-yellow-400 group-hover:scale-125 transition-transform" />
              <div>
                <span className="text-4xl font-black text-gray-800">{totalStars}</span>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Stars</p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[2rem] border-4 border-secondary bg-white shadow-xl overflow-hidden group">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
              <Trophy className="w-12 h-12 text-secondary group-hover:rotate-12 transition-transform" />
              <div>
                <span className="text-4xl font-black text-gray-800">{achievements.length}</span>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Badges</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">My Fun Games 🕹️</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GameCard 
              title="Math Quiz" 
              icon="🧮" 
              description="Add and subtract numbers!" 
              gameType="math" 
              color="bg-white border-primary/20 hover:border-primary"
            />
            <GameCard 
              title="Spelling" 
              icon="🐝" 
              description="Learn new words and icons!" 
              gameType="spelling" 
              color="bg-white border-secondary/20 hover:border-secondary"
            />
            <GameCard 
              title="Memory" 
              icon="🧠" 
              description="Test your brain memory!" 
              gameType="memory" 
              color="bg-white border-yellow-200 hover:border-yellow-400"
            />
            <GameCard 
              title="Alphabet" 
              icon="🔤" 
              description="Find letters and have fun!" 
              gameType="alphabet" 
              color="bg-white border-green-200 hover:border-green-400"
            />
          </div>
        </section>

        {achievements.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">My Achievements 🏆</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((ach) => (
                <div key={ach.id} className="bg-white p-4 rounded-3xl border-2 border-dashed border-primary/30 flex flex-col items-center text-center space-y-2 shadow-sm">
                  <span className="text-5xl">{ach.icon}</span>
                  <p className="text-sm font-black text-gray-700">{ach.title}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
