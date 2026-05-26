import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Bell, Key, Palette, Shield, Trash2, Plus } from 'lucide-react';

export function Settings() {
  const [name, setName] = useState('User');
  const [email, setEmail] = useState('user@example.com');
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const apiKeys = [
    { name: 'Production', preview: 'sk-****...f2c1', created: '2026-05-01' },
    { name: 'Development', preview: 'sk-****...a8b3', created: '2026-04-15' },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <Card variant="glass">
        <CardHeader>
          <div className="flex items-center gap-3">
            <User size={20} className="text-purple-400" />
            <div>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Your personal information</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar name={name} size="lg" />
            <Button variant="outline" size="sm">Change Avatar</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Email</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card variant="glass">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-purple-400" />
            <div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>How you want to be notified</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Push Notifications</p>
              <p className="text-xs text-gray-500">Receive push notifications in browser</p>
            </div>
            <Switch checked={notifications} onChange={setNotifications} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Email Alerts</p>
              <p className="text-xs text-gray-500">Get important updates via email</p>
            </div>
            <Switch checked={emailAlerts} onChange={setEmailAlerts} />
          </div>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card variant="glass">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Key size={20} className="text-purple-400" />
            <div>
              <CardTitle>API Keys</CardTitle>
              <CardDescription>Manage your API keys</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {apiKeys.map((k) => (
            <div key={k.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white font-medium">{k.name}</span>
                  <Badge variant="default" className="text-xs">Active</Badge>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{k.preview} · Created {k.created}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300">
                <Trash2 size={16} />
              </Button>
            </div>
          ))}
          <Button variant="outline" className="w-full gap-2">
            <Plus size={16} />
            Generate New Key
          </Button>
        </CardContent>
      </Card>

      {/* Theme */}
      <Card variant="glass">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Palette size={20} className="text-purple-400" />
            <div>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Dark Mode</p>
              <p className="text-xs text-gray-500">Use dark theme</p>
            </div>
            <Switch checked={darkMode} onChange={setDarkMode} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
