import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Sparkles, ArrowRight, Lock, User } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await signIn(username, password);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Welcome back to SparkSprout! 🌟');
      navigate('/');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC] p-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />
      
      <Card className="w-full max-w-md border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] rounded-[3.5rem] bg-white relative z-10 p-4">
        <CardHeader className="text-center pb-10">
          <div className="mx-auto w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-5xl shadow-xl mb-6 ring-8 ring-white">
            🌱
          </div>
          <CardTitle className="text-4xl font-black text-slate-800 tracking-tighter uppercase leading-none">SparkSprout</CardTitle>
          <CardDescription className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            Grow Your Knowledge
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <Input
                  placeholder="Enter your explorer name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="rounded-2xl border-slate-100 h-14 bg-slate-50/50 pl-12 focus:ring-primary/20 transition-all font-medium"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <Input
                  type="password"
                  placeholder="Enter secret code"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="rounded-2xl border-slate-100 h-14 bg-slate-50/50 pl-12 focus:ring-primary/20 transition-all font-medium"
                />
              </div>
            </div>
            <Button type="submit" className="w-full text-sm font-black uppercase tracking-widest h-16 rounded-[1.75rem] bg-slate-800 hover:bg-slate-700 text-white shadow-2xl transition-all active:scale-95 group mt-4">
              Continue Journey <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          <div className="mt-12 text-center">
            <p className="text-xs font-black text-slate-400 uppercase tracking-tight">New to the forest?</p>
            <Button asChild variant="ghost" className="text-primary font-black uppercase tracking-widest text-xs mt-1 hover:bg-primary/5 rounded-xl h-10 px-6">
              <Link to="/signup">
                Become an Explorer 🎈
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
