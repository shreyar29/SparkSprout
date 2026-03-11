import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { localDb, Activity } from '@/db/local';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LogOut, Plus, Search, Filter, Trash2, Edit, CheckCircle2, User, Users, GraduationCap, Trophy, ClipboardList, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TeacherDashboard() {
  const { user, signOut } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newActivity, setNewActivity] = useState({
    title: '',
    description: '',
    type: 'math' as Activity['type']
  });

  const [activities, setActivities] = useState(() => localDb.getActivities());
  const [students, setStudents] = useState(() => localDb.getLeaderboard());
  const filteredStudents = students.filter(e => e.username.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleResetScores = (userId: string) => {
    localDb.resetScores(userId);
    setStudents(localDb.getLeaderboard());
    toast.success(`Successfully reset student scores!`);
  };

  const handleDeleteStudent = (userId: string) => {
    localDb.deleteUser(userId);
    setStudents(localDb.getLeaderboard());
    toast.success(`Student profile removed!`);
  };

  const handleDeleteActivity = (id: string) => {
    localDb.deleteActivity(id);
    setActivities(localDb.getActivities());
    toast.success(`Learning activity removed!`);
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.title || !newActivity.description) {
      toast.error('Please fill in all fields!');
      return;
    }
    localDb.addActivity({
      title: newActivity.title,
      description: newActivity.description,
      type: newActivity.type,
      data: {}
    });
    setIsAddDialogOpen(false);
    setNewActivity({ title: '', description: '', type: 'math' });
    setActivities(localDb.getActivities());
    toast.success('Learning Activity added successfully! 🌈');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 safe-area-inset">
      <header className="bg-white p-4 sm:p-6 rounded-b-[2.5rem] shadow-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/20 flex items-center justify-center shadow-inner">
              <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black text-slate-800 tracking-tight">Teacher Console</h1>
              <p className="text-[10px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Hi, {user?.username}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-2xl bg-secondary hover:bg-secondary/90 shadow-md text-white font-bold h-10 sm:h-12 px-4 sm:px-6 transition-all active:scale-95 text-xs sm:text-sm">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" /> <span className="hidden sm:inline">New Quiz</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-[2rem]">
                <form onSubmit={handleAddActivity}>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Add Activity</DialogTitle>
                    <DialogDescription className="font-medium text-slate-500">
                      Create a new learning activity for your students.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-6 py-6">
                    <div className="grid gap-2">
                      <Label htmlFor="title" className="font-black uppercase tracking-widest text-xs text-slate-400">Quiz Title</Label>
                      <Input
                        id="title"
                        value={newActivity.title}
                        onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                        placeholder="e.g., Adventure Addition"
                        className="rounded-xl border-slate-200 focus:ring-secondary/20 h-12"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="type" className="font-black uppercase tracking-widest text-xs text-slate-400">Category</Label>
                      <Select 
                        value={newActivity.type} 
                        onValueChange={(val: any) => setNewActivity({...newActivity, type: val})}
                      >
                        <SelectTrigger className="rounded-xl h-12">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="math">Math Challenge 🧮</SelectItem>
                          <SelectItem value="spelling">Spelling Bee 🐝</SelectItem>
                          <SelectItem value="memory">Brain Games 🧠</SelectItem>
                          <SelectItem value="alphabet">ABC Mastery 🔤</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="description" className="font-black uppercase tracking-widest text-xs text-slate-400">Instruction</Label>
                      <Input
                        id="description"
                        value={newActivity.description}
                        onChange={(e) => setNewActivity({...newActivity, description: e.target.value})}
                        placeholder="Short description for kids"
                        className="rounded-xl border-slate-200 focus:ring-secondary/20 h-12"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full bg-secondary text-white font-black h-12 rounded-2xl shadow-lg hover:bg-secondary/90 transition-all">
                      Publish to Students 🚀
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => signOut()} 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto p-4 sm:p-6 space-y-8 sm:space-y-12 mt-4 sm:mt-6">
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
            <div>
              <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter flex items-center gap-3">
                <Users className="w-8 h-8 text-primary" />
                Student Performance
              </h2>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Managing {filteredStudents.length} superstars in your class</p>
            </div>
            <div className="flex gap-3 max-w-md w-full">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Find a student..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 rounded-2xl border-slate-200 h-12 bg-white shadow-sm focus:ring-primary/20"
                />
              </div>
              <Button 
                variant="outline" 
                className="rounded-2xl border-slate-200 h-12 bg-white shadow-sm px-6 font-bold"
                onClick={() => toast.info('Filtering functionality coming soon!')}
              >
                <Filter className="w-4 h-4 mr-2" /> Filter
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <Card key={student.userId} className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-24 bg-gradient-to-r from-secondary/10 to-primary/10 p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                      <User className="w-6 h-6 text-slate-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-black text-slate-800">{student.username}</span>
                      <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Active Scholar</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">Rank</span>
                    <span className="text-2xl font-black text-slate-800">#{student.rank}</span>
                  </div>
                </div>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-3xl text-center space-y-1 ring-1 ring-slate-100">
                      <Star className="w-4 h-4 text-yellow-400 mx-auto fill-current" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Stars</p>
                      <p className="text-2xl font-black text-slate-800">{student.totalStars}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-3xl text-center space-y-1 ring-1 ring-slate-100">
                      <Trophy className="w-4 h-4 text-primary mx-auto" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quizzes</p>
                      <p className="text-2xl font-black text-slate-800">{localDb.getScores(student.userId).length}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button 
                      onClick={() => handleResetScores(student.userId)}
                      variant="outline" 
                      className="flex-1 rounded-2xl border-slate-100 bg-slate-50 text-slate-600 hover:bg-yellow-50 hover:text-yellow-600 hover:border-yellow-200 transition-all font-bold text-xs"
                    >
                      Reset Score
                    </Button>
                    <Button 
                      onClick={() => handleDeleteStudent(student.userId)}
                      variant="outline" 
                      className="w-12 h-10 p-0 rounded-2xl border-slate-100 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredStudents.length === 0 && (
              <div className="col-span-full py-24 bg-white rounded-[3rem] border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center">
                  <ClipboardList className="w-10 h-10 text-slate-200" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-black text-slate-300 uppercase tracking-widest">No scholars found</p>
                  <p className="text-sm font-medium text-slate-400">Try searching for a different name!</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="bg-gradient-to-br from-white to-slate-50 rounded-[3.5rem] p-10 shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex p-3 rounded-2xl bg-secondary/10 text-secondary">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tighter leading-none">Curriculum <br/>Manager</h2>
              <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-md">
                Design engaging learning journeys for your students. Monitor active quizzes, update materials, and celebrate milestones together.
              </p>
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-slate-800">{activities.length}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Units</span>
                </div>
                <div className="w-px h-10 bg-slate-200 mx-2 self-center" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-slate-800">{students.length}</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Students</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-4">
              {activities.map((act) => (
                <div key={act.id} className="p-6 rounded-[2rem] bg-white shadow-sm border border-slate-100 flex items-center justify-between group hover:border-secondary transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {act.type === 'math' ? '🧮' : act.type === 'spelling' ? '🐝' : act.type === 'memory' ? '🧠' : '🔤'}
                    </div>
                    <div>
                      <p className="font-black text-slate-800 uppercase tracking-tighter leading-none">{act.title}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{act.type}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteActivity(act.id)}
                    className="w-10 h-10 rounded-xl text-slate-200 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {activities.length === 0 && (
                 <div className="py-20 text-center space-y-4">
                    <p className="text-sm font-black text-slate-300 uppercase tracking-widest italic">The curriculum is empty</p>
                 </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
