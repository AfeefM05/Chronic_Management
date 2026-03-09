'use client';

import Link from 'next/link';
import { Heart, Brain, Clock, Pill, Calendar, Users } from 'lucide-react';
import { Header } from '@/components/header';

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Chat',
      description: 'Get personalized health guidance from our intelligent medical assistant.',
      href: '/chat',
    },
    {
      icon: Pill,
      title: 'Medication Tracker',
      description: 'Manage your medications and receive reminders for doses.',
      href: '/medications',
    },
    {
      icon: Heart,
      title: 'Health Records',
      description: 'Keep track of symptoms, appointments, and health history.',
      href: '/memory',
    },
    {
      icon: Users,
      title: 'Doctor Directory',
      description: 'Find and connect with healthcare providers.',
      href: '/doctors',
    },
    {
      icon: Calendar,
      title: 'Appointments',
      description: 'Schedule and manage your medical appointments.',
      href: '/appointments',
    },
    {
      icon: Clock,
      title: 'Real-time Support',
      description: '24/7 access to health guidance whenever you need it.',
      href: '/chat',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative px-4 py-20 md:py-32 animate-fade-in">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 animate-slide-in-up">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Your Health, Simplified</span>
          </div>
          
          <h1 className="text-balance mb-6 text-4xl font-bold text-foreground md:text-6xl animate-slide-in-up">
            Manage Your Chronic Health with AI
          </h1>
          
          <p className="text-balance mb-8 text-lg text-muted-foreground md:text-xl">
            Get personalized health guidance, track your medications, and manage your chronic conditions with HealthChat—your personal AI health assistant available 24/7.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/chat"
              className="rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
            >
              Start Chatting Now
            </Link>
            <Link
              href="/onboarding"
              className="rounded-lg border border-border bg-card px-8 py-3 font-semibold text-foreground transition-transform hover:scale-105 active:scale-95"
            >
              Set Up Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-20 animate-fade-in">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-balance mb-12 text-center text-3xl font-bold text-foreground animate-slide-in-up">
            Comprehensive Health Management
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-slide-in-up">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.href}
                  href={feature.href}
                  className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-primary/5"
                >
                  <Icon className="mb-4 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                  <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">HealthChat</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering patients through intelligent health management
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
