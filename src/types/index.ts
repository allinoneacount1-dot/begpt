export interface Profile {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  role: 'user' | 'admin';
  ai_credits: number;
  created_at: string;
  updated_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  address: string;
  chain: Chain;
  balance: string;
  nfts: NFT[];
  created_at: string;
}

export interface NFT {
  id: string;
  contract: string;
  token_id: string;
  name: string;
  image_url: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  ai_credits_limit: number;
  ai_credits_used: number;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  created_at: string;
}

export interface AIConversation {
  id: string;
  user_id: string;
  title: string;
  model: string;
  message_count: number;
  created_at: string;
  updated_at: string;
}

export interface AIMessage {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  model: string;
  tokens_used: number;
  created_at: string;
}

export interface TokenScan {
  id: string;
  user_id: string;
  token_address: string;
  token_name: string;
  token_symbol: string;
  chain: Chain;
  price_usd: number;
  liquidity_usd: number;
  market_cap_usd: number;
  volume_24h: number;
  holders: number;
  rug_risk: 'low' | 'medium' | 'high' | 'critical';
  narrative_score: number;
  smart_money_detected: boolean;
  whale_activity: boolean;
  dex_url: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  link: string | null;
  created_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  stripe_payment_id: string;
  created_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  name: string;
  key_hash: string;
  key_preview: string;
  permissions: string[];
  last_used: string | null;
  expires_at: string | null;
  created_at: string;
}

export interface SavedPrompt {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string | null;
  role?: 'user' | 'admin';
  ai_credits?: number;
  profile?: Profile | null;
  wallet?: Wallet | null;
  subscription?: Subscription | null;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export type Chain = 'base' | 'ethereum' | 'solana';
export type NetworkType = 'mainnet' | 'testnet';

export interface Toast {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  duration?: number;
}
