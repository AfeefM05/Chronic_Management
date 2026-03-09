'use client';

import { ChatMessage as ChatMessageType } from '@/lib/types';
import { formatDateTime } from '@/lib/health-utils';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MessageProps {
  message: ChatMessageType;
  agentColor?: string;
}

export function Message({ message, agentColor = 'bg-primary' }: MessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={cn('flex gap-4 animate-fade-in', isUser ? 'flex-row-reverse' : 'flex-row')}>
      {/* Avatar */}
      <div className={cn(
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
        isUser ? 'bg-secondary text-secondary-foreground' : `${agentColor} text-white`
      )}>
        {isUser ? 'You' : 'AI'}
      </div>

      {/* Message Content */}
      <div className={cn('flex max-w-2xl flex-col gap-2', isUser && 'items-end')}>
        <div className={cn(
          'rounded-lg px-4 py-3',
          isUser
            ? 'bg-secondary text-secondary-foreground'
            : 'bg-muted text-foreground'
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        {/* Thinking visualization */}
        {message.thinking && (
          <details className={cn('text-xs', isUser ? 'text-right' : 'text-left')}>
            <summary className="cursor-pointer text-muted-foreground hover:text-foreground flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Show thinking
            </summary>
            <div className="mt-2 rounded bg-muted/50 p-2 text-muted-foreground">
              <p>{message.thinking}</p>
            </div>
          </details>
        )}

        {/* Timestamp */}
        <span className="text-xs text-muted-foreground">
          {formatDateTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
