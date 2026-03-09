'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Settings, Bell, Lock, Eye, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsReminders: false,
    medicationReminders: true,
    appointmentReminders: true,
    healthTips: true,
    privacyMode: false,
  });

  const [apiKey, setApiKey] = useState('pk_live_abc123... (hidden)');
  const [showApiKey, setShowApiKey] = useState(false);

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Settings className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground">Manage your preferences and account settings</p>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">SMS Reminders</p>
                <p className="text-sm text-muted-foreground">Get text message reminders</p>
              </div>
              <input
                type="checkbox"
                checked={settings.smsReminders}
                onChange={() => handleToggle('smsReminders')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">Medication Reminders</p>
                <p className="text-sm text-muted-foreground">Remind me to take medications</p>
              </div>
              <input
                type="checkbox"
                checked={settings.medicationReminders}
                onChange={() => handleToggle('medicationReminders')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">Appointment Reminders</p>
                <p className="text-sm text-muted-foreground">Remind me about upcoming appointments</p>
              </div>
              <input
                type="checkbox"
                checked={settings.appointmentReminders}
                onChange={() => handleToggle('appointmentReminders')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">Daily Health Tips</p>
                <p className="text-sm text-muted-foreground">Receive personalized health tips</p>
              </div>
              <input
                type="checkbox"
                checked={settings.healthTips}
                onChange={() => handleToggle('healthTips')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Privacy & Security</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-foreground">Privacy Mode</p>
                <p className="text-sm text-muted-foreground">Hide sensitive health information</p>
              </div>
              <input
                type="checkbox"
                checked={settings.privacyMode}
                onChange={() => handleToggle('privacyMode')}
                className="h-5 w-5 rounded accent-primary cursor-pointer"
              />
            </label>

            <button className={cn(
              'w-full rounded-lg border border-border px-4 py-3 text-left font-medium text-foreground',
              'hover:bg-muted/50 transition-colors'
            )}>
              Change Password
            </button>

            <button className={cn(
              'w-full rounded-lg border border-border px-4 py-3 text-left font-medium text-foreground',
              'hover:bg-muted/50 transition-colors flex items-center justify-between'
            )}>
              <span>Two-Factor Authentication</span>
              <span className="text-xs font-semibold bg-green-500/20 text-green-400 px-2 py-1 rounded">
                Enabled
              </span>
            </button>
          </div>
        </div>

        {/* API Section */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">API Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">API Key</label>
              <div className="flex gap-2">
                <div className={cn(
                  'flex-1 rounded-lg border border-border bg-input px-3 py-2',
                  'text-foreground'
                )}>
                  {showApiKey ? apiKey : '••••••••••••••••'}
                </div>
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Keep this key secret. Never share it publicly.</p>
            </div>

            <button className={cn(
              'w-full rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground',
              'hover:bg-muted/50 transition-colors'
            )}>
              Regenerate Key
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6">
          <h2 className="text-lg font-semibold text-destructive mb-6 flex items-center gap-2">
            <Trash2 className="h-5 w-5" />
            Danger Zone
          </h2>

          <div className="space-y-3">
            <button className={cn(
              'w-full rounded-lg border border-destructive/30 px-4 py-3 text-left font-medium text-destructive',
              'hover:bg-destructive/10 transition-colors'
            )}>
              Export My Data
            </button>

            <button className={cn(
              'w-full rounded-lg border border-destructive/30 px-4 py-3 text-left font-medium text-destructive',
              'hover:bg-destructive/10 transition-colors'
            )}>
              Delete Account
            </button>
          </div>
          <p className="text-xs text-destructive/70 mt-4">
            These actions are permanent and cannot be undone.
          </p>
        </div>
      </div>
    </div>
  );
}
