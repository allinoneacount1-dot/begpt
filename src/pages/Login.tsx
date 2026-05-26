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

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [walletConnecting, setWalletConnecting] = useState(false);
  const addToast = useUIStore((s) => s.addToast);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      addToast({ type: 'error', title: 'Error', message: 'Please fill in all fields' });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email || '',
          name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
          avatar_url: data.user.user_metadata?.avatar_url || null,
          role: 'user',
          ai_credits: 100,
          created_at: data.user.created_at,
          updated_at: new Date().toISOString(),
        });
        addToast({ type: 'success', title: 'Welcome back!', message: 'Login successful' });
        navigate(ROUTES.DASHBOARD);
      }
    } catch (err: any) {
      addToast({ type: 'error', title: 'Login failed', message: err.message || 'Invalid credentials' });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + ROUTES.DASHBOARD },
      });
      if (error) throw error;
    } catch (err: any) {
      addToast({ type: 'error', title: 'Google login failed', message: err.message });
    }
  };

  const handleGitHubLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: { redirectTo: window.location.origin + ROUTES.DASHBOARD },
      });
      if (error) throw error;
    } catch (err: any) {
      addToast({ type: 'error', title: 'GitHub login failed', message: err.message });
    }
  };

  const handleWalletLogin = async () => {
    setWalletConnecting(true);
    try {
      if (!(window as any).ethereum) {
        addToast({ type: 'error', title: 'No wallet found', message: 'Please install MetaMask or another Web3 wallet' });
        return;
      }
      const provider = (window as any).ethereum;
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];
      const message = `Sign this message to authenticate with BEGPT\n\nAddress: ${address}\nTimestamp: ${Date.now()}`;
      const signature = await provider.request({ method: 'personal_sign', params: [message, address] });
      const email = `${address.slice(0, 6)}...${address.slice(-4)}@wallet.begpt.app`;
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: signature.slice(0, 32),
      });
      if (error) {
        const { data: signUpData } = await supabase.auth.signUp({
          email,
          password: signature.slice(0, 32),
          options: { data: { name: `${address.slice(0, 6)}...${address.slice(-4)}`, wallet_address: address } },
        });
        if (signUpData.user) {
          setUser({ id: signUpData.user.id, email, name: `${address.slice(0, 6)}...${address.slice(-4)}`, avatar_url: null, role: 'user', ai_credits: 100, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
          addToast({ type: 'success', title: 'Wallet connected!', message: `Welcome ${address.slice(0, 6)}...${address.slice(-4)}` });
          navigate(ROUTES.DASHBOARD);
        }
      } else if (data.user) {
        setUser({ id: data.user.id, email: data.user.email || email, name: data.user.user_metadata?.name || `${address.slice(0, 6)}...${address.slice(-4)}`, avatar_url: null, role: 'user', ai_credits: 100, created_at: data.user.created_at, updated_at: new Date().toISOString() });
        addToast({ type: 'success', title: 'Wallet connected!', message: 'Login successful' });
        navigate(ROUTES.DASHBOARD);
      }
    } catch (err: any) {
      addToast({ type: 'error', title: 'Wallet login failed', message: err.message || 'Connection rejected' });
    } finally {
      setWalletConnecting(false);
    }
  };

  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <Logo size="lg" className="justify-center mb-4" />
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="text-gray-400 text-sm">Sign in to your {APP_CONFIG.APP_NAME} account</p>
      </div>
      <Card variant="glass">
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Email</label>
            <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Password</label>
            <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="flex justify-end">
            <Link to={ROUTES.FORGOT_PASSWORD} className="text-xs text-purple-400 hover:text-purple-300">Forgot password?</Link>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
        </form>
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-gray-500">or continue with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Mail size={16} />Google
          </button>
          <button onClick={handleGitHubLogin} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Mail size={16} />GitHub
          </button>
          <button onClick={handleWalletLogin} disabled={walletConnecting} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm">
            <Wallet size={16} />{walletConnecting ? '...' : 'Wallet'}
          </button>
        </div>
      </Card>
      <p className="text-center text-gray-400 text-sm mt-6">
        Don't have an account?{' '}
        <Link to={ROUTES.REGISTER} className="text-purple-400 hover:text-purple-300 font-medium">Sign up free</Link>
      </p>
    </div>
  );
}
