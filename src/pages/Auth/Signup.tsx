import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Role } from '@/types/index';
import { toast } from 'sonner';
import { Sparkles, User, Lock, ArrowRight, UserCheck } from 'lucide-react';

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('child');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username.length < 3) {
      toast.error('Pick a longer explorer name! 🍄');
      return;
    }
    if (password.length < 6) {
      toast.error('Choose a stronger secret code! 🗝️');
      return;
    }

    const { error } = await signUp(username, password, role);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Welcome to the SparkSprout family! 🌿');
      navigate('/');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC] p-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      
      <Card className="w-full max-w-lg border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] rounded-[3.5rem] bg-white relative z-10 p-4">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-5xl shadow-xl mb-6 ring-8 ring-white">
            🌱
          </div>
          <CardTitle className="text-4xl font-black text-slate-800 tracking-tighter uppercase leading-none">Join the Forest</CardTitle>
          <CardDescription className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Start Your Adventure
            <Sparkles className="w-4 h-4 text-primary" />
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSignup} className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Choose Your Identity ✨</label>
              <div className="grid grid-cols-3 gap-3">
                {(['child', 'parent', 'teacher'] as Role[]).map((r) => (
                  <Button
                    key={r}
                    type="button"
                    variant={role === r ? 'default' : 'outline'}
                    onClick={() => setRole(r)}
                    className={`capitalize rounded-2xl h-24 flex flex-col gap-2 transition-all duration-300 relative overflow-hidden group ${
                      role === r 
                      ? 'bg-slate-800 text-white shadow-xl scale-105 border-none' 
                      : 'border-slate-100 text-slate-400 bg-slate-50/50 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    <span className="text-3xl transition-transform group-hover:scale-110">
                      {r === 'child' ? '🧒' : r === 'parent' ? '👨‍👩‍👧' : '🧑‍🏫'}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest">{r}</span>
                    {role === r && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
                    )}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Explorer Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <Input
                    placeholder="Pick a unique name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="rounded-2xl border-slate-100 h-14 bg-slate-50/50 pl-12 focus:ring-secondary/20 transition-all font-medium"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Secret Code</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <Input
                    type="password"
                    placeholder="Choose a strong code"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="rounded-2xl border-slate-100 h-14 bg-slate-50/50 pl-12 focus:ring-secondary/20 transition-all font-medium"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full text-sm font-black uppercase tracking-widest h-16 rounded-[1.75rem] bg-slate-800 hover:bg-slate-700 text-white shadow-2xl transition-all active:scale-95 group mt-4">
              Begin Exploration <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          <div className="mt-12 text-center">
            <p className="text-xs font-black text-slate-400 uppercase tracking-tight italic">Already an explorer?</p>
            <Button asChild variant="ghost" className="text-secondary font-black uppercase tracking-widest text-xs mt-1 hover:bg-secondary/5 rounded-xl h-10 px-6">
              <Link to="/login">
                Return to Forest 🌿
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
