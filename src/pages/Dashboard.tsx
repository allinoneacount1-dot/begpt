import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { GlowCard } from '@/components/shared/GlowCard';
import { Brain, ScanSearch, Wallet, CreditCard, TrendingUp, Zap, ArrowUpRight, Clock } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { label: 'AI Credits', value: '500', icon: Brain, change: '+50 this week', color: 'text-purple-400' },
    { label: 'Token Scans', value: '127', icon: ScanSearch, change: '+12 today', color: 'text-blue-400' },
    { label: 'Tokens Found', value: '23', icon: TrendingUp, change: '5 gems found', color: 'text-green-400' },
    { label: 'Current Plan', value: 'Free', icon: CreditCard, change: 'Upgrade to Pro', color: 'text-yellow-400' },
  ];

  const recentActivity = [
    { action: 'Scanned token', token: 'BONK', time: '2 min ago', risk: 'low' },
    { action: 'AI Chat', token: 'Market analysis', time: '15 min ago', risk: 'info' },
    { action: 'Wallet connected', token: '0x7a3...f2c1', time: '1 hour ago', risk: 'success' },
    { action: 'New conversation', token: 'Gem scanner v2', time: '2 hours ago', risk: 'info' },
  ];

  const riskColors: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
    low: 'success',
    high: 'danger',
    info: 'default',
    success: 'success',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-gray-400 text-sm">Welcome back! Here's your overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <GlowCard key={s.label}>
            <div className="flex items-center justify-between mb-3">
              <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <s.icon size={20} className={s.color} />
              </div>
              <span className="text-2xl font-bold text-white">{s.value}</span>
            </div>
            <p className="text-gray-400 text-sm">{s.label}</p>
            <p className="text-xs text-gray-500 mt-1">{s.change}</p>
          </GlowCard>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Jump into your workflow</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start gap-2">
              <Brain size={16} /> New Chat
            </Button>
            <Button variant="outline" className="justify-start gap-2">
              <ScanSearch size={16} /> Scan Token
            </Button>
            <Button variant="outline" className="justify-start gap-2">
              <Wallet size={16} /> Connect Wallet
            </Button>
            <Button variant="outline" className="justify-start gap-2">
              <Zap size={16} /> Upgrade Plan
            </Button>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <Badge variant={riskColors[a.risk] || 'default'} className="text-xs">
                    {a.action}
                  </Badge>
                  <span className="text-gray-300 text-sm">{a.token}</span>
                </div>
                <span className="text-gray-500 text-xs">{a.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
