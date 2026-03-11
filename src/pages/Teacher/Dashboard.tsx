import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { localDb } from '@/db/local';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LogOut, Plus, Search, Filter, Trash2, Edit, CheckCircle2, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function TeacherDashboard() {
  const { user, signOut } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const leaderboard = localDb.getLeaderboard().filter(e => e.username.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleClearScore = (userId: string) => {
    // Mock clearing score
    toast.success(`Cleared student scores!`);
  };

  const handleAddActivity = () => {
    toast.success('Activity creation tool coming soon! ✨');
  };

  return (
    <div className="min-h-screen bg-secondary/5 pb-20">
      <header className="bg-white p-6 rounded-b-[2rem] shadow-md border-b-2 border-primary/10">
        <div className="container max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl shadow-sm text-white font-black">
              🧑‍🏫
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-800 tracking-tight">Teacher Console</h1>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Welcome, {user?.username}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAddActivity} className="rounded-full bg-secondary hover:bg-secondary/90 shadow-lg text-white font-bold h-10 px-6">
              <Plus className="w-5 h-5 mr-2" /> New Activity
            </Button>
            <Button variant="outline" size="icon" onClick={() => signOut()} className="rounded-full border-red-200 text-red-500 hover:bg-red-500 hover:text-white">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto p-6 space-y-8 mt-4">
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">Student Performance 🧑‍🎓</h2>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Managing {leaderboard.length} student(s)</p>
            </div>
            <div className="flex gap-2 max-w-sm w-full">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search students..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-xl border-gray-200 focus:border-secondary shadow-sm"
                />
              </div>
              <Button 
                variant="outline" 
                className="rounded-xl border-gray-200"
                onClick={() => toast.info('Filtering functionality coming soon!')}
              >
                <Filter className="w-4 h-4 mr-2" /> Filter
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaderboard.map((student) => (
              <Card key={student.userId} className="rounded-3xl border-none shadow-md bg-white overflow-hidden hover:shadow-xl transition-all">
                <CardHeader className="p-6 bg-secondary/10 flex flex-row items-center gap-4 space-y-0">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-secondary/20 flex items-center justify-center shadow-sm">
                    <User className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-black text-gray-800">{student.username}</CardTitle>
                    <Badge variant="outline" className="border-secondary/30 text-secondary bg-white font-bold text-[10px] uppercase tracking-widest px-2 py-0">
                      Class 1
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl text-center space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Stars</p>
                      <p className="text-2xl font-black text-yellow-500">{student.totalStars} ⭐</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl text-center space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rank</p>
                      <p className="text-2xl font-black text-secondary">#{student.rank}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-gray-200 hover:bg-secondary/10 hover:text-secondary group transition-all"
                      onClick={() => toast.info('Edit student functionality coming soon!')}
                    >
                      <Edit className="w-4 h-4 mr-2" /> Edit
                    </Button>
                    <Button 
                      onClick={() => handleClearScore(student.userId)}
                      variant="outline" 
                      className="flex-1 rounded-xl border-red-100 text-red-400 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <Trash2 className="w-4 h-4 mr-2" /> Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {leaderboard.length === 0 && (
              <div className="col-span-full py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center space-y-4">
                <Users className="w-16 h-16 text-gray-200" />
                <p className="text-xl font-bold text-gray-300 uppercase tracking-widest">No students found</p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white rounded-[3rem] p-10 shadow-lg border-2 border-secondary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 space-y-6 max-w-2xl">
            <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Activity Management</h2>
            <p className="text-gray-500 font-medium text-lg leading-relaxed">
              Create and manage learning modules for your students. You can set difficulty levels, 
              track participation, and reward your superstars with custom badges.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 border border-gray-100 shadow-sm">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <p className="font-bold text-gray-700">Math Quizzes</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 border border-gray-100 shadow-sm opacity-50">
                <Plus className="w-8 h-8 text-gray-400" />
                <p className="font-bold text-gray-400 italic">Reading Module</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 border border-gray-100 shadow-sm opacity-50">
                <Plus className="w-8 h-8 text-gray-400" />
                <p className="font-bold text-gray-400 italic">Science Lab</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
