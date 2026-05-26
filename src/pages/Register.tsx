import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Logo } from '@/components/shared/Logo';
import { useUIStore } from '@/store/uiStore';
import { Github, Mail, Wallet } from 'lucide-react';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const addToast = useUIStore((s) => s.addToast);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      addToast({ type: 'error', title: 'Error', message: 'Please fill in all fields' });
      return;
    }
    if (password !== confirmPassword) {
      addToast({ type: 'error', title: 'Error', message: 'Passwords do not match' });
      return;
    }
    if (!agreed) {
      addToast({ type: 'error', title: 'Error', message: 'Please agree to terms' });
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));
      addToast({ type: 'success', title: 'Success', message: 'Account created!' });
      navigate(ROUTES.DASHBOARD);
    } catch {
      addToast({ type: 'error', title: 'Error', message: 'Registration failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <Logo size="lg" className="justify-center mb-4" />
        <h1 className="text-2xl font-bold text-white">Create account</h1>
        <p className="text-gray-400 text-sm">Join {APP_CONFIG.APP_NAME} and start your journey</p>
      </div>

      <Card variant="glass">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Full Name</label>
            <Input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Email</label>
            <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Password</label>
            <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Confirm Password</label>
            <Input type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="rounded border-white/20 bg-white/5" />
            <span className="text-xs text-gray-400">I agree to the Terms of Service and Privacy Policy</span>
          </label>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-gray-500">or sign up with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Mail size={16} />
            Google
          </button>
          <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Github size={16} />
            GitHub
          </button>
          <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Wallet size={16} />
            Wallet
          </button>
        </div>
      </Card>

      <p className="text-center text-gray-400 text-sm mt-6">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-purple-400 hover:text-purple-300 font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}
