'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-border bg-card">
      <div className="flex gap-3 p-4">
        <button className={cn(
          'flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors',
          'hover:bg-muted disabled:opacity-50'
        )} disabled={isLoading}>
          <Paperclip className="h-4 w-4" />
        </button>

        <div className="flex flex-1 items-end gap-2">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about your health..."
            className={cn(
              'min-h-10 max-h-32 w-full resize-none rounded-lg border border-border bg-input px-3 py-2',
              'text-foreground placeholder-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring'
            )}
            rows={1}
            disabled={isLoading}
          />
          
          <button
            onClick={handleSend}
            disabled={!message.trim() || isLoading}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
              'bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50'
            )}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
