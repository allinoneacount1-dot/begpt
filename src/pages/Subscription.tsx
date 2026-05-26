import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlowCard } from '@/components/shared/GlowCard';
import { Check, Zap, Crown, Building2, CreditCard, TrendingUp } from 'lucide-react';

export function Subscription() {
  const plans = [
    {
      name: 'Free',
      icon: Zap,
      price: '$0',
      period: '/forever',
      description: 'Get started with basic features',
      features: ['100 AI Credits/month', '5 Token Scans/day', 'Basic AI Chat', 'Community Support'],
      current: true,
      cta: 'Current Plan',
      disabled: true,
    },
    {
      name: 'Pro',
      icon: Crown,
      price: '$29',
      period: '/month',
      description: 'For serious traders and researchers',
      features: ['5,000 AI Credits/month', 'Unlimited Token Scans', 'Advanced AI Models', 'Priority Support', 'API Access', 'Whale Alerts'],
      current: false,
      cta: 'Upgrade to Pro',
      disabled: false,
      popular: true,
    },
    {
      name: 'Enterprise',
      icon: Building2,
      price: '$99',
      period: '/month',
      description: 'For teams and power users',
      features: ['Unlimited AI Credits', 'Unlimited Everything', 'All AI Models', 'Dedicated Support', 'Custom Integrations', 'White-label Option', 'SLA Guarantee'],
      current: false,
      cta: 'Contact Sales',
      disabled: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Subscription</h1>
        <p className="text-gray-400 text-sm">Choose the plan that fits your needs</p>
      </div>

      {/* Current Usage */}
      <GlowCard>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Current Plan</p>
            <p className="text-xl font-bold text-white">Free</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">AI Credits Used</p>
            <p className="text-xl font-bold text-white">47 / 100</p>
            <div className="w-32 h-2 rounded-full bg-white/10 mt-1">
              <div className="h-full w-[47%] rounded-full bg-gradient-to-r from-purple-600 to-blue-500" />
            </div>
          </div>
        </div>
      </GlowCard>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            variant={plan.popular ? 'glow' : 'default'}
            className={plan.popular ? 'border-purple-500/30 relative' : ''}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="glow" className="text-xs">Most Popular</Badge>
              </div>
            )}
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <plan.icon size={20} className="text-purple-400" />
                </div>
                <div>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check size={14} className="text-green-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.popular ? 'glow' : 'outline'}
                className="w-full"
                disabled={plan.disabled}
              >
                {plan.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
