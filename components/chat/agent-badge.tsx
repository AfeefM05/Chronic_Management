'use client';

import { Agent } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AgentBadgeProps {
  agent: Agent;
  isSelected?: boolean;
  onSelect?: (agentId: string) => void;
}

const agentColors: Record<string, string> = {
  general: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  medication: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  nutrition: 'bg-green-500/20 text-green-400 border-green-500/30',
  fitness: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  mental: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

export function AgentBadge({ agent, isSelected, onSelect }: AgentBadgeProps) {
  const colorClass = agentColors[agent.id] || agentColors.general;

  return (
    <button
      onClick={() => onSelect?.(agent.id)}
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-medium transition-all',
        colorClass,
        'hover:scale-105 active:scale-95',
        isSelected && 'ring-2 ring-offset-2 ring-offset-background'
      )}
      title={agent.description}
    >
      {agent.name}
    </button>
  );
}
