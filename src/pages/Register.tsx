import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Logo } from '@/components/shared/Logo';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { supabase } from '@/integrations/supabase/client';
import { Mail, Wallet } from 'lucide-react';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const addToast = useUIStore((s) => s.addToast);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      addToast({ type: 'error', title: 'Error', message: 'Please fill in all fields' });
      return;
    }
    if (password !== confirmPassword) {
      addToast({ type: 'error', title: 'Error', message: 'Passwords do not match' });
      return;
    }
    if (password.length < 6) {
      addToast({ type: 'error', title: 'Error', message: 'Password must be at least 6 characters' });
      return;
    }
    if (!agreed) {
      addToast({ type: 'error', title: 'Error', message: 'Please agree to terms' });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, avatar_url: null } },
      });
      if (error) throw error;
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email || email,
          name,
          avatar_url: null,
          role: 'user',
          ai_credits: 100,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        addToast({ type: 'success', title: 'Account created!', message: 'Welcome to BEGPT' });
        navigate(ROUTES.DASHBOARD);
      }
    } catch (err: any) {
      addToast({ type: 'error', title: 'Registration failed', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + ROUTES.DASHBOARD },
      });
      if (error) throw error;
    } catch (err: any) {
      addToast({ type: 'error', title: 'Google sign up failed', message: err.message });
    }
  };

  const handleWalletSignUp = async () => {
    try {
      if (!(window as any).ethereum) {
        addToast({ type: 'error', title: 'No wallet found', message: 'Please install MetaMask or another Web3 wallet' });
        return;
      }
      const provider = (window as any).ethereum;
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];
      const message = `Sign this message to create your BEGPT account\n\nAddress: ${address}\nTimestamp: ${Date.now()}`;
      const signature = await provider.request({ method: 'personal_sign', params: [message, address] });
      const walletEmail = `${address.slice(0, 6)}...${address.slice(-4)}@wallet.begpt.app`;
      const { data, error } = await supabase.auth.signUp({
        email: walletEmail,
        password: signature.slice(0, 32),
        options: { data: { name: `${address.slice(0, 6)}...${address.slice(-4)}`, wallet_address: address } },
      });
      if (error) throw error;
      if (data.user) {
        setUser({ id: data.user.id, email: walletEmail, name: `${address.slice(0, 6)}...${address.slice(-4)}`, avatar_url: null, role: 'user', ai_credits: 100, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
        addToast({ type: 'success', title: 'Wallet connected!', message: 'Account created successfully' });
        navigate(ROUTES.DASHBOARD);
      }
    } catch (err: any) {
      addToast({ type: 'error', title: 'Wallet sign up failed', message: err.message || 'Connection rejected' });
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
        <form onSubmit={handleEmailRegister} className="space-y-4">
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
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</Button>
        </form>
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-gray-500">or sign up with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <button onClick={handleGoogleSignUp} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Mail size={16} />Google
          </button>
          <button onClick={handleGoogleSignUp} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Mail size={16} />GitHub
          </button>
          <button onClick={handleWalletSignUp} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Wallet size={16} />Wallet
          </button>
        </div>
      </Card>
      <p className="text-center text-gray-400 text-sm mt-6">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-purple-400 hover:text-purple-300 font-medium">Sign in</Link>
      </p>
    </div>
  );
}
