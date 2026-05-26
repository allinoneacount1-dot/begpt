import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlowCard } from '@/components/shared/GlowCard';
import { ScanSearch, Search, TrendingUp, AlertTriangle, Shield, Droplets, Users, ExternalLink, Filter } from 'lucide-react';

export function Scanner() {
  const [searchQuery, setSearchQuery] = useState('');
  const [scanning, setScanning] = useState(false);

  const mockTokens = [
    { name: 'BONK', symbol: 'BONK', price: 0.000012, liquidity: 45000000, marketCap: 890000000, holders: 650000, rugRisk: 'low', narrative: 85, smartMoney: true, whaleActivity: true },
    { name: 'WIF', symbol: 'WIF', price: 2.45, liquidity: 120000000, marketCap: 2400000000, holders: 320000, rugRisk: 'low', narrative: 92, smartMoney: true, whaleActivity: false },
    { name: 'PEPE', symbol: 'PEPE', price: 0.0000089, liquidity: 89000000, marketCap: 3700000000, holders: 1200000, rugRisk: 'low', narrative: 78, smartMoney: false, whaleActivity: true },
    { name: 'MYSTERY', symbol: '???', price: 0.0000001, liquidity: 5000, marketCap: 10000, holders: 12, rugRisk: 'critical', narrative: 5, smartMoney: false, whaleActivity: false },
  ];

  const riskColors: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
    low: 'success',
    medium: 'warning',
    high: 'danger',
    critical: 'danger',
  };

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">AI Token Scanner</h1>
        <p className="text-gray-400 text-sm">Scan any token for risk analysis, liquidity, and smart money activity</p>
      </div>

      {/* Search */}
      <Card variant="glass">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Enter token address, name, or symbol..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleScan} disabled={scanning}>
              {scanning ? 'Scanning...' : 'Scan'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Tokens Scanned', value: '1,247', icon: ScanSearch },
          { label: 'Gems Found', value: '23', icon: TrendingUp },
          { label: 'Rugs Detected', value: '89', icon: AlertTriangle },
          { label: 'Smart Money', value: '156', icon: Shield },
        ].map((s) => (
          <GlowCard key={s.label}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <s.icon size={20} className="text-purple-400" />
              </div>
              <div>
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-gray-400 text-xs">{s.label}</p>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>

      {/* Token Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Token Feed</h2>
          <Button variant="ghost" size="sm" className="gap-2">
            <Filter size={14} />
            Filter
          </Button>
        </div>

        {mockTokens.map((t) => (
          <Card key={t.symbol} variant="glow">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{t.symbol[0]}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">{t.name}</span>
                      <Badge variant={riskColors[t.rugRisk]} className="text-xs">{t.rugRisk} risk</Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                      <span>${t.price.toExponential(2)}</span>
                      <span className="flex items-center gap-1"><Droplets size={10} /> ${(t.liquidity / 1e6).toFixed(1)}M</span>
                      <span className="flex items-center gap-1"><Users size={10} /> {(t.holders / 1000).toFixed(0)}K</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">Score: {t.narrative}/100</p>
                    <div className="flex gap-1 mt-1">
                      {t.smartMoney && <Badge variant="glow" className="text-xs">Smart Money</Badge>}
                      {t.whaleActivity && <Badge variant="warning" className="text-xs">Whale</Badge>}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
