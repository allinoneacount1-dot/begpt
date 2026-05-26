import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GlowCard } from '@/components/shared/GlowCard';
import { Users, CreditCard, Brain, TrendingUp, Activity, DollarSign, UserCheck, AlertTriangle } from 'lucide-react';

export function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '12,847', change: '+234 this week', icon: Users, color: 'text-purple-400' },
    { label: 'Revenue', value: '$47,290', change: '+12% this month', icon: DollarSign, color: 'text-green-400' },
    { label: 'AI Requests', value: '1.2M', change: '+45K today', icon: Brain, color: 'text-blue-400' },
    { label: 'Active Subs', value: '3,421', change: '+89 this week', icon: CreditCard, color: 'text-yellow-400' },
  ];

  const recentUsers = [
    { name: 'Alice Chen', email: 'alice@example.com', plan: 'Pro', status: 'active' },
    { name: 'Bob Smith', email: 'bob@example.com', plan: 'Free', status: 'active' },
    { name: 'Carol Wu', email: 'carol@example.com', plan: 'Enterprise', status: 'active' },
    { name: 'Dan Lee', email: 'dan@example.com', plan: 'Pro', status: 'past_due' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
        <p className="text-gray-400 text-sm">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <GlowCard key={s.label}>
            <div className="flex items-center justify-between mb-3">
              <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <s.icon size={20} className={s.color} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-gray-400 text-sm">{s.label}</p>
            <p className="text-xs text-green-400 mt-1">{s.change}</p>
          </GlowCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest signups</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentUsers.map((u) => (
              <div key={u.email} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <p className="text-sm text-white font-medium">{u.name}</p>
                  <p className="text-xs text-gray-500">{u.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="text-xs">{u.plan}</Badge>
                  <Badge variant={u.status === 'active' ? 'success' : 'warning'} className="text-xs">
                    {u.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Usage */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>AI Usage</CardTitle>
            <CardDescription>Model distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { model: 'GPT-4o', usage: 45, color: 'bg-purple-500' },
              { model: 'Claude 3.5', usage: 30, color: 'bg-blue-500' },
              { model: 'Gemini Pro', usage: 15, color: 'bg-green-500' },
              { model: 'OpenRouter', usage: 10, color: 'bg-yellow-500' },
            ].map((m) => (
              <div key={m.model}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">{m.model}</span>
                  <span className="text-sm text-gray-400">{m.usage}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${m.color}`} style={{ width: `${m.usage}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
