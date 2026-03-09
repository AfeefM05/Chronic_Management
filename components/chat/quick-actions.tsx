'use client';

import { Activity, Pill, Heart, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface QuickActionsProps {
  onSelectAction: (action: QuickAction) => void;
}

export function QuickActions({ onSelectAction }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      id: 'log-symptoms',
      label: 'Log Symptoms',
      description: 'Tell me how you\'re feeling today',
      icon: <Activity className="h-5 w-5" />,
      color: 'bg-blue-500/20 border-blue-500/30 hover:bg-blue-500/30',
    },
    {
      id: 'medication-reminder',
      label: 'Medication Check',
      description: 'Review your current medications',
      icon: <Pill className="h-5 w-5" />,
      color: 'bg-purple-500/20 border-purple-500/30 hover:bg-purple-500/30',
    },
    {
      id: 'health-tips',
      label: 'Health Tips',
      description: 'Get personalized health advice',
      icon: <Heart className="h-5 w-5" />,
      color: 'bg-red-500/20 border-red-500/30 hover:bg-red-500/30',
    },
    {
      id: 'wellness-plan',
      label: 'Wellness Plan',
      description: 'Create a personalized wellness plan',
      icon: <Brain className="h-5 w-5" />,
      color: 'bg-green-500/20 border-green-500/30 hover:bg-green-500/30',
    },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onSelectAction(action)}
          className={cn(
            'group rounded-lg border p-4 text-left transition-all',
            action.color
          )}
        >
          <div className="flex items-start gap-3">
            <div className="mt-1 text-foreground group-hover:scale-110 transition-transform">
              {action.icon}
            </div>
            <div>
              <p className="font-medium text-foreground">{action.label}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
