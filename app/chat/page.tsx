'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/header';
import { Message } from '@/components/chat/message';
import { ChatInput } from '@/components/chat/chat-input';
import { AgentBadge } from '@/components/chat/agent-badge';
import { ContextSidebar } from '@/components/chat/context-sidebar';
import { QuickActions } from '@/components/chat/quick-actions';
import { ChatMessage, Agent, HealthProfile } from '@/lib/types';
import { sendMessage } from '@/lib/api';

// ── Static agent definitions (UI only, backend uses one model) ─
const agents: Agent[] = [
  {
    id: 'general',
    name: 'General Health',
    role: 'Primary Health Assistant',
    description: 'Get guidance on general health questions',
    icon: '🏥',
    color: 'bg-blue-500',
    specialty: 'General Medicine',
  },
  {
    id: 'medication',
    name: 'Medication Expert',
    role: 'Medication Specialist',
    description: 'Questions about medications and interactions',
    icon: '💊',
    color: 'bg-purple-500',
    specialty: 'Pharmacology',
  },
  {
    id: 'nutrition',
    name: 'Nutrition Guide',
    role: 'Nutritionist',
    description: 'Dietary advice and meal planning',
    icon: '🥗',
    color: 'bg-green-500',
    specialty: 'Nutrition',
  },
  {
    id: 'fitness',
    name: 'Fitness Coach',
    role: 'Exercise Specialist',
    description: 'Exercise recommendations and fitness tracking',
    icon: '🏃',
    color: 'bg-orange-500',
    specialty: 'Exercise Science',
  },
];

// ── Starter profile shown in sidebar ─────────────────────────
const starterProfile: HealthProfile = {
  id: '1',
  userId: 'web_user',
  chronicConditions: ['Type 2 Diabetes', 'Hypertension'],
  medications: [
    { id: '1', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', startDate: '2023-01-15' },
    { id: '2', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', startDate: '2023-06-20' },
  ],
  allergies: ['Penicillin', 'Sulfonamides'],
  dateOfBirth: '1965-03-15',
  updatedAt: new Date().toISOString(),
};

// Agent-specific system hints prepended to user messages
const agentHints: Record<string, string> = {
  general: '',
  medication: '[Focus on medications, dosages, and drug interactions] ',
  nutrition: '[Focus on diet and nutrition advice] ',
  fitness: '[Focus on safe exercise and fitness for chronic conditions] ',
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        "Hello! I'm your personal health assistant powered by Gemini 2.5 Flash Lite. I can help you manage your chronic conditions, track medications, log symptoms, and provide evidence-based guidance. How can I help you today?",
      timestamp: new Date().toISOString(),
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0].id);
  const [showSidebar] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => { scrollToBottom(); }, [messages]);

  // ── Send a message to the real backend ─────────────────────
  const handleSendMessage = async (content: string) => {
    const hint = agentHints[selectedAgent] ?? '';
    const prompt = hint + content;

    // Optimistically append user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,                  // show clean text in UI
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const data = await sendMessage({ message: prompt });

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply,
        thinking: 'Orchestrator → Knowledge / Memory agents → Final synthesis',
        timestamp: new Date().toISOString(),
        agentId: selectedAgent,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const errorText =
        err instanceof Error ? err.message : 'Failed to reach the health assistant.';
      setError(errorText);

      // Show error inline as assistant message
      const errMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `⚠️ ${errorText}\n\nPlease make sure the backend server is running on port 8000.`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: { id: string; label: string }) => {
    const prompts: Record<string, string> = {
      'log-symptoms': "I'd like to log my symptoms for today",
      'medication-reminder': 'Can you review my current medications?',
      'health-tips': 'What health tips do you have for managing my conditions?',
      'wellness-plan': 'Help me create a personalised wellness plan',
    };
    handleSendMessage(prompts[action.id] ?? action.label);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col lg:w-2/3">

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">

            {/* Show agent selector + quick actions only while there's just the welcome msg */}
            {messages.length === 1 && (
              <div className="mb-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Select your specialist</h2>
                  <p className="text-muted-foreground mb-4">Choose a focus area for targeted guidance</p>
                  <div className="flex flex-wrap gap-2">
                    {agents.map((agent) => (
                      <AgentBadge
                        key={agent.id}
                        agent={agent}
                        isSelected={selectedAgent === agent.id}
                        onSelect={setSelectedAgent}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                  <QuickActions onSelectAction={handleQuickAction} />
                </div>
              </div>
            )}

            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
                agentColor={
                  message.agentId
                    ? (agents.find((a) => a.id === message.agentId)?.color ?? 'bg-primary')
                    : 'bg-primary'
                }
              />
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex items-center gap-3 animate-fade-in">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground font-bold">
                  AI
                </div>
                <div className="flex gap-1 px-4 py-3 rounded-2xl bg-card border border-border">
                  <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>

        {/* Context Sidebar */}
        <ContextSidebar healthProfile={starterProfile} isOpen={showSidebar} />
      </div>
    </div>
  );
}
