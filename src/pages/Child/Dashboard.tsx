import { useAuth } from '@/contexts/AuthContext';
import { GameCard } from '@/components/games/GameCard';
import { localDb } from '@/db/local';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, LogOut, ChartBar, Sparkles, Target, Zap, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function ChildDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const scores = localDb.getScores(user?.id);
  const achievements = localDb.getAchievements(user?.id || '');
  const activities = localDb.getActivities();
  const totalStars = scores.reduce((acc, s) => acc + s.stars, 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 safe-area-inset">
      <header className="bg-white p-6 sm:p-8 rounded-b-[3.5rem] shadow-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="container max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-4xl shadow-inner animate-pulse">
              🧒
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none">Hello, <br/><span className="text-primary">{user?.username}!</span> 👋</h1>
              <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest rounded-full">Class {user?.childClass || 1}</span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">Active Explorer</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={() => navigate('/leaderboard')}
              className="rounded-2xl border-2 border-slate-100 h-14 px-6 font-black uppercase tracking-widest text-xs hover:bg-slate-50 transition-all active:scale-95 shadow-sm flex items-center gap-2"
            >
              <Trophy className="w-5 h-5 text-yellow-500" />
              Hall of Fame
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => signOut()}
              className="w-14 h-14 rounded-2xl border-2 border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto p-4 sm:p-6 space-y-8 sm:space-y-12 mt-6 sm:mt-8">
        <section className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="rounded-[2.5rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <CardContent className="p-4 sm:p-8 flex items-center gap-3 sm:gap-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-yellow-50 flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 sm:w-10 sm:h-10 text-yellow-400 fill-yellow-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <p className="text-2xl sm:text-4xl font-black text-slate-800 leading-none">{totalStars}</p>
                <p className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Stars</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="rounded-[2.5rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <CardContent className="p-4 sm:p-8 flex items-center gap-3 sm:gap-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 sm:w-10 sm:h-10 text-primary group-hover:rotate-12 transition-transform" />
              </div>
              <div>
                <p className="text-2xl sm:text-4xl font-black text-slate-800 leading-none">{achievements.length}</p>
                <p className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Badges</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-md transition-all col-span-2 lg:col-span-1">
            <CardContent className="p-4 sm:p-8 flex items-center gap-3 sm:gap-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 sm:w-10 sm:h-10 text-secondary group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <p className="text-2xl sm:text-4xl font-black text-slate-800 leading-none">{scores.length}</p>
                <p className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Games</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-8">
          <div className="flex items-center gap-3 px-2">
            <div className="p-2 rounded-xl bg-primary/20">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">Choose Your Adventure!</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {activities.map((act) => (
              <GameCard 
                key={act.id}
                title={act.title} 
                icon={act.type === 'math' ? '🧮' : act.type === 'spelling' ? '🐝' : act.type === 'memory' ? '🧠' : '🔤'} 
                description={act.description} 
                gameType={act.type} 
                color="bg-white hover:ring-4 ring-slate-100 border-none"
              />
            ))}
            {activities.length === 0 && (
               <div className="col-span-full py-20 bg-white rounded-[3rem] border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-4">
                  <BookOpen className="w-12 h-12 text-slate-200" />
                  <p className="text-sm font-black text-slate-300 uppercase tracking-widest italic">No activities assigned yet!</p>
               </div>
            )}
          </div>
        </section>

        {achievements.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 px-2">
              <div className="p-2 rounded-xl bg-secondary/20">
                <BookOpen className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">My Trophy Case</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
              {achievements.map((ach) => (
                <div key={ach.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center space-y-3 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-4xl group-hover:scale-125 transition-transform">
                    {ach.icon}
                  </div>
                  <p className="text-xs font-black text-slate-700 uppercase tracking-tight leading-tight">{ach.title}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
