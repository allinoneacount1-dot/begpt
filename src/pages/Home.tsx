import { Link } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/config';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GlowCard } from '@/components/shared/GlowCard';
import { GradientText } from '@/components/shared/GradientText';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { MessageSquare, ScanSearch, Wallet, CreditCard, Zap, Shield, Brain, TrendingUp } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-8">
            <Zap size={14} />
            Launching on {APP_CONFIG.LAUNCH}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <GradientText>AI Intelligence</GradientText>
            <br />
            <span className="text-white">For The</span>{' '}
            <GradientText>Onchain Civilization</GradientText>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            {APP_CONFIG.APP_TAGLINE}. The most advanced AI-powered crypto intelligence platform.
            Scan tokens, chat with AI, and trade smarter.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link to={ROUTES.CHAT}>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Try AI Chat
              </Button>
            </Link>
          </div>
          <SocialLinks />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <GradientText>Powerful Features</GradientText>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">
            Everything you need to dominate the onchain economy
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: 'AI Chat', desc: 'Chat with GPT, Claude, and Gemini. Get real-time market insights and trading signals.' },
              { icon: ScanSearch, title: 'Token Scanner', desc: 'Scan any token for risk analysis, liquidity, whale activity, and smart money flow.' },
              { icon: Wallet, title: 'Web3 Native', desc: 'Connect MetaMask, WalletConnect, RainbowKit. View balances, NFTs, and history.' },
              { icon: CreditCard, title: 'Subscriptions', desc: 'AI credits system with Free, Pro, and Enterprise tiers. Pay with Stripe.' },
            ].map((f) => (
              <GlowCard key={f.title}>
                <div className="h-12 w-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                  <f.icon size={24} className="text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            <GradientText>How It Works</GradientText>
          </h2>
          <div className="space-y-8">
            {[
              { step: '01', title: 'Connect Your Wallet', desc: 'Link your wallet via MetaMask, WalletConnect, or RainbowKit. No KYC required.' },
              { step: '02', title: 'Ask AI Anything', desc: 'Chat with our AI about tokens, market trends, strategies, and get real-time analysis.' },
              { step: '03', title: 'Scan & Discover', desc: 'Use the AI scanner to find gems, detect rugs, track whales, and follow smart money.' },
              { step: '04', title: 'Trade Smarter', desc: 'Get AI-powered insights, risk scores, and narrative analysis before you invest.' },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 items-start">
                <div className="shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold">{s.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{s.title}</h3>
                  <p className="text-gray-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Networks */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">
            <GradientText>Multi-Chain Ready</GradientText>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6 max-w-lg mx-auto">
            {APP_CONFIG.NETWORKS.map((n) => (
              <Card key={n} variant="glow" className="text-center">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-lg">{n[0]}</span>
                </div>
                <h3 className="text-white font-semibold">{n}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center glass p-12">
          <h2 className="text-3xl font-bold mb-4">
            <GradientText>Ready to Level Up?</GradientText>
          </h2>
          <p className="text-gray-400 mb-8">
            Join the onchain civilization. Start scanning, chatting, and trading with AI.
          </p>
          <Link to={ROUTES.REGISTER}>
            <Button size="lg" variant="glow">
              Get Started Now — It's Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
