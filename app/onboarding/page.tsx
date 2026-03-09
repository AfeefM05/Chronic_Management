'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { commonChronicConditions } from '@/lib/health-utils';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    chronicConditions: [] as string[],
    allergies: '',
    emergencyContact: '',
    emergencyPhone: '',
  });

  const handleConditionToggle = (condition: string) => {
    setFormData((prev) => ({
      ...prev,
      chronicConditions: prev.chronicConditions.includes(condition)
        ? prev.chronicConditions.filter((c) => c !== condition)
        : [...prev.chronicConditions, condition],
    }));
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = () => {
    // Handle form submission
    console.log('Onboarding complete:', formData);
    // Redirect to chat or dashboard
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-2xl px-4 py-8 md:py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={cn(
                  'h-2 flex-1 rounded-full transition-colors',
                  s <= step ? 'bg-primary' : 'bg-muted'
                )}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-right">Step {step} of 5</p>
        </div>

        {/* Form Container */}
        <div className="rounded-lg border border-border bg-card p-8 min-h-96">
          {/* Step 1: Welcome */}
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-4">Welcome to HealthChat</h1>
              <p className="text-muted-foreground mb-6">
                Let's set up your health profile so we can provide you with the most personalized guidance and support.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Chronic Conditions */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Do you have any chronic conditions?</h2>
              <p className="text-muted-foreground mb-6">Select all that apply. You can update this later.</p>
              <div className="grid gap-2 md:grid-cols-2">
                {commonChronicConditions.map((condition) => (
                  <label
                    key={condition}
                    className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.chronicConditions.includes(condition)}
                      onChange={() => handleConditionToggle(condition)}
                      className="h-4 w-4 rounded accent-primary"
                    />
                    <span className="text-sm text-foreground">{condition}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Allergies */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Do you have any allergies?</h2>
              <p className="text-muted-foreground mb-6">List any medications, food, or environmental allergies you have.</p>
              <textarea
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                placeholder="e.g., Penicillin, Shellfish, Latex"
                className={cn(
                  'w-full rounded-lg border border-border bg-input px-3 py-2',
                  'text-foreground placeholder-muted-foreground',
                  'focus:outline-none focus:ring-1 focus:ring-ring h-32'
                )}
              />
            </div>
          )}

          {/* Step 4: Emergency Contact */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Emergency Contact</h2>
              <p className="text-muted-foreground mb-6">Who should we contact in case of emergency?</p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Contact Name</label>
                  <input
                    type="text"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                    placeholder="e.g., John Smith"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                    placeholder="e.g., (555) 123-4567"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Complete */}
          {step === 5 && (
            <div className="text-center">
              <div className="mb-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-3xl">
                  ✓
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">You're all set!</h2>
              <p className="text-muted-foreground mb-8">
                Your health profile is ready. You can now start chatting with your health assistant and begin tracking your health journey.
              </p>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Summary:
                </p>
                <div className="bg-muted/50 rounded-lg p-4 text-left space-y-2">
                  <p><span className="font-medium">Name:</span> {formData.name || 'Not provided'}</p>
                  <p><span className="font-medium">Conditions:</span> {formData.chronicConditions.join(', ') || 'None'}</p>
                  <p><span className="font-medium">Allergies:</span> {formData.allergies || 'None'}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={step === 1}
            className={cn(
              'rounded-lg border border-border px-6 py-3 font-semibold flex items-center gap-2 transition-colors',
              step === 1
                ? 'opacity-50 cursor-not-allowed'
                : 'text-foreground hover:bg-muted'
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          {step === 5 ? (
            <Link
              href="/chat"
              onClick={handleComplete}
              className={cn(
                'flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground',
                'transition-colors hover:bg-primary/90 flex items-center justify-center gap-2'
              )}
            >
              Start Chatting
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              onClick={handleNext}
              className={cn(
                'flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground',
                'transition-colors hover:bg-primary/90 flex items-center justify-center gap-2'
              )}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Skip Link */}
        {step < 5 && (
          <div className="text-center mt-4">
            <Link href="/chat" className="text-sm text-muted-foreground hover:text-foreground">
              Skip and start chatting
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
