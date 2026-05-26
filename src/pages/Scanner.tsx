import { useState } from 'react';
import { Search, TrendingUp, Shield, AlertTriangle, ExternalLink, Zap, Eye, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { scanToken, getTrendingTokens } from '@/services/scanner';
import type { TokenScan } from '@/types';
import { cn } from '@/lib/utils';

const CHAINS = ['all', 'ethereum', 'base', 'solana', 'bsc', 'arbitrum', 'polygon'];

const riskColor = (risk: string) => {
  switch (risk) {
    case 'low': return 'text-green-400 border-green-500/30 bg-green-500/10';
    case 'medium': return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
    case 'high': return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
    case 'critical': return 'text-red-400 border-red-500/30 bg-red-500/10';
    default: return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
  }
};

const scoreColor = (score: number) => {
  if (score >= 70) return 'text-green-400';
  if (score >= 40) return 'text-yellow-400';
  return 'text-red-400';
};

export function Scanner() {
  const [query, setQuery] = useState('');
  const [chain, setChain] = useState('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TokenScan | null>(null);
  const [trending, setTrending] = useState<any[]>([]);

  const handleScan = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await scanToken({ query: query.trim(), chain: chain === 'all' ? undefined : chain });
      setResult(data);
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const loadTrending = async () => {
    setLoading(true);
    try {
      const data = await getTrendingTokens();
      setTrending(data.slice(0, 10));
    } catch {} finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Zap size={24} className="text-purple-400" /> Token Scanner</h1>
        <p className="text-gray-400 text-sm mt-1">Scan any token for rug risk, whale activity, and narrative score</p>
      </div>

      {/* Search */}
      <Card variant="glass">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input placeholder="Enter token address, name, or symbol..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" onKeyDown={(e) => e.key === 'Enter' && handleScan()} />
          </div>
          <select value={chain} onChange={(e) => setChain(e.target.value)} className="px-3 rounded-xl border border-white/10 bg-white/5 text-gray-300 text-sm">
            {CHAINS.map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
          </select>
          <Button onClick={handleScan} disabled={loading || !query.trim()} variant="gradient">
            {loading ? 'Scanning...' : 'Scan'}
          </Button>
        </div>
      </Card>

      {/* Result */}
      {loading && (
        <Card variant="glass"><div className="space-y-3"><Skeleton className="h-6 w-48" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div></Card>
      )}

      {result && !loading && (
        <Card variant="glass">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{result.token_name} <span className="text-gray-400 text-sm">({result.token_symbol})</span></h3>
              <p className="text-xs text-gray-500 font-mono mt-1">{result.token_address}</p>
            </div>
            <Badge className={cn('border', riskColor(result.rug_risk))}>
              <Shield size={12} className="mr-1" />{result.rug_risk.toUpperCase()} RISK
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div><p className="text-xs text-gray-500">Price</p><p className="text-white font-semibold">${result.price_usd < 0.000001 ? result.price_usd.toExponential(2) : result.price_usd.toFixed(6)}</p></div>
            <div><p className="text-xs text-gray-500">Liquidity</p><p className="text-white font-semibold">${(result.liquidity_usd / 1000).toFixed(1)}K</p></div>
            <div><p className="text-xs text-gray-500">Market Cap</p><p className="text-white font-semibold">${(result.market_cap_usd / 1000).toFixed(1)}K</p></div>
            <div><p className="text-xs text-gray-500">Volume 24h</p><p className="text-white font-semibold">${(result.volume_24h / 1000).toFixed(1)}K</p></div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
            <div><p className="text-xs text-gray-500">Narrative Score</p><p className={cn('font-bold text-lg', scoreColor(result.narrative_score))}>{result.narrative_score}/100</p></div>
            <div><p className="text-xs text-gray-500">Smart Money</p><p className={cn('font-semibold', result.smart_money_detected ? 'text-green-400' : 'text-gray-500')}>{result.smart_money_detected ? '✓ Detected' : '✗ None'}</p></div>
            <div><p className="text-xs text-gray-500">Whale Activity</p><p className={cn('font-semibold', result.whale_activity ? 'text-orange-400' : 'text-gray-500')}>{result.whale_activity ? '⚠ Active' : '✗ None'}</p></div>
          </div>
          {result.dex_url && (
            <a href={result.dex_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 mt-4">
              View on DEX <ExternalLink size={12} />
            </a>
          )}
        </Card>
      )}

      {result === null && !loading && (
        <Card variant="glass">
          <div className="text-center py-8">
            <AlertTriangle size={32} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No results found. Try a different search term.</p>
          </div>
        </Card>
      )}

      {/* Trending */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2"><TrendingUp size={18} className="text-purple-400" /> Trending</h2>
          <Button variant="ghost" size="sm" onClick={loadTrending} disabled={loading}>Refresh</Button>
        </div>
        {trending.length > 0 && (
          <div className="grid gap-2">
            {trending.map((t: any, i: number) => (
              <Card key={i} variant="glass" className="flex items-center justify-between py-3 px-4">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-sm w-5">{i + 1}</span>
                  <div><p className="text-white text-sm font-medium">{t.name || t.address?.slice(0, 8) || 'Unknown'}</p><p className="text-gray-500 text-xs">{t.chainId || 'Unknown chain'}</p></div>
                </div>
                <Badge variant="outline" className="border-green-500/30 text-green-400">Trending</Badge>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
