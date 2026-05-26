import { Brain, Zap, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { useWalletStore } from '@/store/walletStore';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/config';

export function Dashboard() {
  const { user } = useAuthStore();
  const { isConnected, address, balance } = useWalletStore();
  const navigate = useNavigate();

  const stats = [
    { label: 'AI Credits', value: user?.ai_credits || 0, icon: Brain, color: 'text-purple-400', change: '+12%' },
    { label: 'Tokens Scanned', value: 47, icon: Zap, color: 'text-blue-400', change: '+8%' },
    { label: 'Narratives Found', value: 12, icon: TrendingUp, color: 'text-green-400', change: '+23%' },
    { label: 'Wallet Value', value: isConnected ? `${balance} ETH` : 'Not connected', icon: Wallet, color: 'text-orange-400', change: isConnected ? '+5.2%' : '—' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name || 'Trader'} 👋</h1>
        <p className="text-gray-400 text-sm mt-1">Here's your on-chain intelligence overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} variant="glass">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <stat.icon size={20} className={stat.color} />
            </div>
            <div className="flex items-center gap-1 mt-2">
              {stat.change.startsWith('+') ? <ArrowUpRight size={12} className="text-green-400" /> : stat.change.startsWith('-') ? <ArrowDownRight size={12} className="text-red-400" /> : null}
              <span className={`text-xs ${stat.change.startsWith('+') ? 'text-green-400' : stat.change.startsWith('-') ? 'text-red-400' : 'text-gray-500'}`}>{stat.change}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card variant="glass">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2"><Activity size={16} className="text-purple-400" /> Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="glass" className="justify-start gap-2" onClick={() => navigate(ROUTES.CHAT)}><Brain size={16} /> AI Chat</Button>
            <Button variant="glass" className="justify-start gap-2" onClick={() => navigate(ROUTES.SCANNER)}><Zap size={16} /> Scan Token</Button>
            <Button variant="glass" className="justify-start gap-2" onClick={() => navigate(ROUTES.SETTINGS)}><Wallet size={16} /> Wallet</Button>
            <Button variant="glass" className="justify-start gap-2" onClick={() => navigate(ROUTES.SUBSCRIPTION)}><TrendingUp size={16} /> Upgrade</Button>
          </div>
        </Card>

        <Card variant="glass">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2"><Wallet size={16} className="text-orange-400" /> Wallet Status</h3>
          {isConnected ? (
            <div>
              <p className="text-gray-400 text-sm">Connected: <span className="text-white font-mono">{address?.slice(0, 6)}...{address?.slice(-4)}</span></p>
              <p className="text-gray-400 text-sm mt-1">Balance: <span className="text-white font-semibold">{balance} ETH</span></p>
            </div>
          ) : (
            <div>
              <p className="text-gray-400 text-sm">No wallet connected</p>
              <Button variant="gradient" size="sm" className="mt-2" onClick={() => navigate(ROUTES.SETTINGS)}>Connect Wallet</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
