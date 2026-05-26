import type { TokenScan } from '@/types';

const DEXSCREENER_API = 'https://api.dexscreener.com/latest/dex';
const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export interface ScanParams {
  query: string;
  chain?: string;
}

function getRugRisk(pair: any): TokenScan['rug_risk'] {
  const liquidity = pair.liquidity?.usd || 0;
  if (liquidity < 10000) return 'critical';
  if (liquidity < 50000) return 'high';
  if (liquidity < 200000) return 'medium';
  return 'low';
}

function getNarrativeScore(pair: any): number {
  const volume = pair.volume?.h24 || 0;
  const liquidity = pair.liquidity?.usd || 0;
  const score = Math.min(100, Math.floor((volume / 100000) * 10 + (liquidity / 1000000) * 5));
  return Math.max(0, score);
}

export async function scanToken(params: ScanParams): Promise<TokenScan | null> {
  try {
    const res = await fetch(`${DEXSCREENER_API}/search?q=${encodeURIComponent(params.query)}`);
    const data = await res.json();
    const pair = data.pairs?.[0];
    if (!pair) return null;

    return {
      id: Date.now().toString(),
      user_id: '',
      token_address: pair.baseToken?.address || '',
      token_name: pair.baseToken?.name || '',
      token_symbol: pair.baseToken?.symbol || '',
      chain: (params.chain || pair.chainId || 'ethereum') as TokenScan['chain'],
      price_usd: parseFloat(pair.priceUsd || '0'),
      liquidity_usd: pair.liquidity?.usd || 0,
      market_cap_usd: pair.fdv || 0,
      volume_24h: pair.volume?.h24 || 0,
      holders: 0,
      rug_risk: getRugRisk(pair),
      narrative_score: getNarrativeScore(pair),
      smart_money_detected: (pair.volume?.h24 || 0) > 1000000,
      whale_activity: (pair.txns?.h24?.buys || 0) > 100,
      dex_url: pair.url || '',
      created_at: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function getTokenInfo(address: string, chain = 'ethereum'): Promise<any> {
  try {
    const res = await fetch(`${DEXSCREENER_API}/tokens/${address}`);
    return await res.json();
  } catch {
    return null;
  }
}

export async function getTrendingTokens(): Promise<any[]> {
  try {
    const res = await fetch(`${DEXSCREENER_API}/profiles/latest/v1`);
    const data = await res.json();
    return data || [];
  } catch {
    return [];
  }
}
