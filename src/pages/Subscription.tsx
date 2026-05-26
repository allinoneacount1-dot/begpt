import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Get started with basic features',
    features: ['100 AI credits/month', '5 token scans/day', 'Basic chat models', 'Community support'],
    icon: Zap,
    color: 'border-gray-500/30',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For serious traders',
    features: ['Unlimited AI credits', 'Unlimited scans', 'All AI models', 'Priority support', 'Whale alerts', 'Custom narratives'],
    icon: Sparkles,
    color: 'border-purple-500/50',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For teams and power users',
    features: ['Everything in Pro', 'Team seats (5)', 'API access', 'Custom integrations', 'Dedicated support', 'White-label'],
    icon: Crown,
    color: 'border-orange-500/30',
    popular: false,
  },
];

export function Subscription() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white">Choose Your Plan</h1>
        <p className="text-gray-400 text-sm mt-1">Unlock the full power of BEGPT</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {PLANS.map((plan) => (
          <Card key={plan.id} variant="glass" className={cn('relative', plan.color, plan.popular && 'ring-2 ring-purple-500/50')}>
            {plan.popular && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-xs">POPULAR</Badge>}
            <div className="text-center mb-4">
              <plan.icon size={24} className="text-purple-400 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-white">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
              <p className="text-gray-400 text-xs mt-1">{plan.description}</p>
            </div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                  <Check size={14} className="text-green-400 mt-0.5 flex-shrink-0" />{f}
                </li>
              ))}
            </ul>
            <Button variant={plan.popular ? 'gradient' : 'glass'} className="w-full" disabled={plan.id === 'free'}>
              {plan.id === 'free' ? 'Current Plan' : 'Upgrade'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
