'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/header';
import { Message } from '@/components/chat/message';
import { ChatInput } from '@/components/chat/chat-input';
import { AgentBadge } from '@/components/chat/agent-badge';
import { ContextSidebar } from '@/components/chat/context-sidebar';
import { QuickActions } from '@/components/chat/quick-actions';
import { ChatMessage, ChatSession, Agent, HealthProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

// Mock agents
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

// Mock health profile
const mockHealthProfile: HealthProfile = {
  id: '1',
  userId: 'user1',
  chronicConditions: ['Type 2 Diabetes', 'Hypertension'],
  medications: [
    {
      id: '1',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      startDate: '2023-01-15',
    },
    {
      id: '2',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      startDate: '2023-06-20',
    },
  ],
  allergies: ['Penicillin', 'Sulfonamides'],
  dateOfBirth: '1965-03-15',
  updatedAt: new Date().toISOString(),
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your personal health assistant. I can help you manage your chronic conditions, track medications, log symptoms, and provide health guidance. How can I help you today?',
      timestamp: new Date().toISOString(),
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0].id);
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const responses: Record<string, string> = {
        general: 'Thank you for sharing that. Based on your health profile, I\'d recommend monitoring your symptoms closely and keeping your healthcare provider informed. How can I help further?',
        medication: 'That\'s an important question about your medications. Based on your current regimen (Metformin and Lisinopril), let me provide some guidance.',
        nutrition: 'Great question about nutrition! With your conditions, I\'d recommend focusing on balanced meals with controlled portions.',
        fitness: 'Exercise is crucial for managing your conditions. Let me suggest some appropriate activities for you.',
      };

      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: responses[selectedAgent] || responses.general,
        thinking: 'Analyzing user message and health profile... Selecting appropriate response based on medical guidelines.',
        timestamp: new Date().toISOString(),
        agentId: selectedAgent,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleQuickAction = (action: any) => {
    const prompts: Record<string, string> = {
      'log-symptoms': 'I\'d like to log my symptoms for today',
      'medication-reminder': 'Can you review my current medications?',
      'health-tips': 'What health tips do you have for managing my conditions?',
      'wellness-plan': 'Help me create a personalized wellness plan',
    };

    handleSendMessage(prompts[action.id] || action.label);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col lg:w-2/3">
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
            {messages.length === 1 && (
              <div className="mb-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Select your specialist</h2>
                  <p className="text-muted-foreground mb-4">Choose an AI specialist to get targeted health guidance</p>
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
                agentColor={message.agentId ? (agents.find(a => a.id === message.agentId)?.color || 'bg-primary') : 'bg-primary'}
              />
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>

        {/* Context Sidebar */}
        <ContextSidebar healthProfile={mockHealthProfile} isOpen={showSidebar} />
      </div>
    </div>
  );
}
