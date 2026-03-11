import { useAuth } from '@/contexts/AuthContext';
import { localDb } from '@/db/local';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LogOut, LineChart, Activity, Star, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const COLORS = ['#FFB7C5', '#A7C7E7', '#FDE68A', '#BBF7D0'];

export default function ParentDashboard() {
  const { user, signOut } = useAuth();
  
  // In this demo, parent views ALL children scores as if they are their kids
  // Or in a real app, it would filter by linked children
  const allScores = localDb.getScores();
  const achievements = localDb.getAchievements(''); // Placeholder for all kids
  
  const gameStats = [
    { name: 'Math', stars: allScores.filter(s => s.gameType === 'math').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Spelling', stars: allScores.filter(s => s.gameType === 'spelling').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Memory', stars: allScores.filter(s => s.gameType === 'memory').reduce((acc, s) => acc + s.stars, 0) },
    { name: 'Alphabet', stars: allScores.filter(s => s.gameType === 'alphabet').reduce((acc, s) => acc + s.stars, 0) },
  ];

  return (
    <div className="min-h-screen bg-secondary/5 pb-20">
      <header className="bg-white p-6 rounded-b-[2rem] shadow-md border-b-2 border-primary/10">
        <div className="container max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl shadow-sm">
              👨‍👩‍👧
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-800 tracking-tight">Parent Portal</h1>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Hi, {user?.username}</p>
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={() => signOut()} className="rounded-full border-red-200 text-red-500 hover:bg-red-500 hover:text-white">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto p-6 space-y-8 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-black text-gray-400 uppercase tracking-widest">Total Learning Time</CardTitle>
              <Activity className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-3xl font-black text-gray-800">4.5 Hours</div>
              <p className="text-xs text-gray-400 mt-1 font-bold">+12% from last week</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-black text-gray-400 uppercase tracking-widest">Stars Earned</CardTitle>
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-3xl font-black text-gray-800">{allScores.reduce((a, s) => a + s.stars, 0)}</div>
              <p className="text-xs text-gray-400 mt-1 font-bold">SparkSprout Superstar!</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-black text-gray-400 uppercase tracking-widest">Achievements</CardTitle>
              <Trophy className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-3xl font-black text-gray-800">{allScores.filter(s => s.stars === 3).length}</div>
              <p className="text-xs text-gray-400 mt-1 font-bold">Perfect scores achieved</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="rounded-3xl border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle className="text-xl font-black text-gray-800 uppercase tracking-tighter">Performance by Category</CardTitle>
              <CardDescription>Visualizing learning progress across different subjects</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gameStats}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip cursor={{ fill: '#f3f4f6' }} />
                  <Bar dataKey="stars" radius={[10, 10, 0, 0]}>
                    {gameStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-none shadow-md bg-white overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-black text-gray-800 uppercase tracking-tighter">Recent Learning Activity</CardTitle>
              <CardDescription>Track daily progress and quiz results</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
                {allScores.slice(-5).reverse().map((score) => (
                  <div key={score.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm ${score.gameType === 'math' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                        {score.gameType === 'math' ? '🧮' : score.gameType === 'spelling' ? '🐝' : score.gameType === 'memory' ? '🧠' : '🔤'}
                      </div>
                      <div>
                        <p className="text-sm font-black text-gray-800 capitalize">{score.gameType} Quiz</p>
                        <p className="text-xs font-bold text-gray-400">{new Date(score.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-gray-800">{score.score}/{score.totalQuestions}</div>
                      <div className="flex gap-0.5 justify-end">
                        {[...Array(3)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < score.stars ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {allScores.length === 0 && (
                  <div className="p-8 text-center text-gray-400 italic">No activity logs found. Start learning!</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
