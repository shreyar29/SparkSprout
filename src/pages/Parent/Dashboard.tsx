import { useAuth } from '@/contexts/AuthContext';
import { localDb } from '@/db/local';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LogOut, Activity, Star, Trophy, Users, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { toast } from 'sonner';

const COLORS = ['#FFB7C5', '#A7C7E7', '#FDE68A', '#BBF7D0'];

export default function ParentDashboard() {
  const { user, signOut } = useAuth();
  
  // Get all data for analysis
  const allScores = localDb.getScores();
  
  const gameStats = [
    { name: 'Math', stars: allScores.filter(s => s.gameType === 'math').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Spelling', stars: allScores.filter(s => s.gameType === 'spelling').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Memory', stars: allScores.filter(s => s.gameType === 'memory').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Alphabet', stars: allScores.filter(s => s.gameType === 'alphabet').reduce((acc, s) => acc + s.stars, 0) },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 safe-area-inset">
      <header className="bg-white p-6 sm:p-8 rounded-b-[3.5rem] shadow-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center text-2xl sm:text-3xl shadow-inner ring-1 ring-secondary/20">
              👨‍👩‍👧
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight leading-none">Parent Portal</h1>
              <p className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest mt-2 flex items-center gap-2">
                <Users className="w-3 h-3 text-primary" />
                Logged in as {user?.username}
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => signOut()} 
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto p-4 sm:p-6 space-y-8 sm:space-y-12 mt-6 sm:mt-8">
        <section className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden group">
            <CardContent className="p-8 space-y-2">
              <div className="p-2 rounded-xl bg-primary/10 w-fit">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">Daily</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Status</p>
            </CardContent>
          </Card>
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden group">
            <CardContent className="p-8 space-y-2">
              <div className="p-2 rounded-xl bg-yellow-50 w-fit">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
              </div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">{allScores.reduce((a, s) => a + s.stars, 0)}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Stars</p>
            </CardContent>
          </Card>
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden group">
            <CardContent className="p-8 space-y-2">
              <div className="p-2 rounded-xl bg-secondary/10 w-fit">
                <Trophy className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">{allScores.filter(s => s.stars === 3).length}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mastery Levels</p>
            </CardContent>
          </Card>
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden group">
            <CardContent className="p-8 space-y-2">
              <div className="p-2 rounded-xl bg-green-50 w-fit">
                <Activity className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">{allScores.length}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sessions</p>
            </CardContent>
          </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="rounded-[3.5rem] border-none shadow-sm bg-white p-4">
            <CardHeader className="p-8">
              <CardTitle className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Subject Analysis</CardTitle>
              <CardDescription className="font-medium text-slate-400">Where is your child excelling most?</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] p-8 pt-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gameStats} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94A3B8', fontWeight: 900, fontSize: 12 }} 
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#F8FAFC' }} 
                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 800 }}
                  />
                  <Bar dataKey="stars" radius={[15, 15, 15, 15]} barSize={40}>
                    {gameStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-[3.5rem] border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-8 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Learning Log</CardTitle>
                <CardDescription className="font-medium text-slate-400">Detailed session history</CardDescription>
              </div>
              <Button 
                variant="ghost" 
                className="rounded-2xl h-12 text-secondary font-black text-xs uppercase tracking-widest"
                onClick={() => toast.info('Full logs coming soon!')}
              >
                View All
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-50 max-h-[450px] overflow-y-auto px-4 pb-4">
                {allScores.slice(-6).reverse().map((score) => (
                  <div key={score.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 rounded-[2rem] transition-colors group">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner ring-1 ring-inset ring-white/20 ${score.gameType === 'math' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                        {score.gameType === 'math' ? '🧮' : score.gameType === 'spelling' ? '🐝' : score.gameType === 'memory' ? '🧠' : '🔤'}
                      </div>
                      <div>
                        <p className="text-base font-black text-slate-800 capitalize leading-none">{score.gameType} Challenge</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5 flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          {new Date(score.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-xl font-black text-slate-800">{score.score}/{score.totalQuestions}</div>
                        <div className="flex gap-0.5 justify-end mt-1">
                          {[...Array(3)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < score.stars ? 'text-yellow-400 fill-current' : 'text-slate-100'}`} />
                          ))}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-slate-400 transition-colors" />
                    </div>
                  </div>
                ))}
                {allScores.length === 0 && (
                  <div className="py-24 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                      <Activity className="w-8 h-8 text-slate-200" />
                    </div>
                    <p className="text-sm font-black text-slate-300 uppercase tracking-widest italic">Waiting for first game!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
