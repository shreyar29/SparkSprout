import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Role } from '@/types/index';
import { toast } from 'sonner';

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('child');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username.length < 3) {
      toast.error('Username must be at least 3 characters long');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    const { error } = await signUp(username, password, role);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Welcome to SparkSprout!');
      navigate('/');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary/30 p-4">
      <Card className="w-full max-w-md border-2 border-primary/50 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">SparkSprout 🌟</CardTitle>
          <CardDescription className="text-lg">Create your account to start your journey!</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input
                placeholder="Pick a fun name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="rounded-xl border-2 border-primary/20 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="Choose a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-xl border-2 border-primary/20 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Who are you? ✨</label>
              <div className="grid grid-cols-3 gap-2">
                {(['child', 'parent', 'teacher'] as Role[]).map((r) => (
                  <Button
                    key={r}
                    type="button"
                    variant={role === r ? 'default' : 'outline'}
                    onClick={() => setRole(r)}
                    className={`capitalize rounded-xl text-xs py-2 h-auto ${role === r ? 'bg-primary text-primary-foreground' : 'border-primary/30 text-primary hover:bg-primary/10'}`}
                  >
                    {r} {r === 'child' ? '🧒' : r === 'parent' ? '👨‍👩‍👧' : '🧑‍🏫'}
                  </Button>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full text-lg h-12 rounded-xl bg-primary hover:bg-primary/80 text-primary-foreground font-bold shadow-lg transition-all active:scale-95">
              Get Started! 🚀
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Sign In! 🎈
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
