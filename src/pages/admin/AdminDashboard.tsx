import { Users, Activity, DollarSign, Brain, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stats = [
  { label: 'Total Users', value: '1,247', icon: Users, color: 'text-blue-400', change: '+12%' },
  { label: 'Active Sessions', value: '342', icon: Activity, color: 'text-green-400', change: '+8%' },
  { label: 'Revenue (MTD)', value: '$4,291', icon: DollarSign, color: 'text-purple-400', change: '+23%' },
  { label: 'AI Requests', value: '47K', icon: Brain, color: 'text-orange-400', change: '+34%' },
];

const recentActivity = [
  { user: '0x1a2b...3c4d', action: 'Scanned token', time: '2 min ago', type: 'scan' },
  { user: '0x5e6f...7g8h', action: 'Upgraded to Pro', time: '5 min ago', type: 'upgrade' },
  { user: '0x9i0j...1k2l', action: 'New chat session', time: '8 min ago', type: 'chat' },
  { user: '0x3m4n...5o6p', action: 'Connected wallet', time: '12 min ago', type: 'wallet' },
  { user: '0x7q8r...9s0t', action: 'Flagged token', time: '15 min ago', type: 'flag' },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Monitor platform activity and metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} variant="glass">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-xs text-green-400 mt-1">{stat.change}</p>
              </div>
              <stat.icon size={20} className={stat.color} />
            </div>
          </Card>
        ))}
      </div>

      <Card variant="glass">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Activity size={16} className="text-purple-400" /> Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  {item.type === 'scan' && <Brain size={14} className="text-blue-400" />}
                  {item.type === 'upgrade' && <TrendingUp size={14} className="text-green-400" />}
                  {item.type === 'chat' && <Activity size={14} className="text-purple-400" />}
                  {item.type === 'wallet' && <DollarSign size={14} className="text-orange-400" />}
                  {item.type === 'flag' && <AlertTriangle size={14} className="text-red-400" />}
                </div>
                <div>
                  <p className="text-sm text-white">{item.action}</p>
                  <p className="text-xs text-gray-500">{item.user}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
