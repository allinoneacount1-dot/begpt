export const APP_CONFIG = {
  APP_NAME: 'BEGPT',
  APP_TAGLINE: 'AI Intelligence For The Onchain Civilization',
  LAUNCH: 'Clanker World',
  SOCIALS: {
    x: '@begpt_base',
    xUrl: 'https://x.com/begpt_base',
    telegram: '@askbegpt',
    telegramUrl: 'https://t.me/askbegpt',
    email: 'BeGptAsk@gmail.com',
  },
  NETWORKS: ['Base', 'Ethereum'] as const,
  SUBSCRIPTION_PLANS: ['Free', 'Pro', 'Enterprise'] as const,
  AI_MODELS: ['GPT-4o', 'Claude 3.5', 'Gemini Pro', 'OpenRouter'] as const,
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
  CHAT: '/chat',
  SCANNER: '/scanner',
  SETTINGS: '/settings',
  SUBSCRIPTION: '/subscription',
  ADMIN: '/admin',
  NOT_FOUND: '*',
} as const;

export const API_ENDPOINTS = {
  SUPABASE: '/api/supabase',
  AI_CHAT: '/api/ai/chat',
  AI_STREAM: '/api/ai/stream',
  SCANNER: '/api/scanner',
  SUBSCRIPTION: '/api/subscription',
  WEBHOOK: '/api/webhook',
} as const;
