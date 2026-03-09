'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { HealthProfileForm } from '@/components/profile/health-profile-form';
import { HealthProfile } from '@/lib/types';
import { UserCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockProfile: HealthProfile = {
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
  ],
  allergies: ['Penicillin', 'Sulfonamides'],
  dateOfBirth: '1965-03-15',
  bloodType: 'O+',
  updatedAt: new Date().toISOString(),
};

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (data: HealthProfile) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <UserCircle className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Your Health Profile</h1>
              <p className="text-muted-foreground">Manage your health information and medical history</p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 rounded-lg border border-green-500/50 bg-green-500/10 px-4 py-3 text-green-400">
            {successMessage}
          </div>
        )}

        {/* Form Container */}
        <div className="rounded-lg border border-border bg-card p-6 md:p-8">
          <HealthProfileForm
            initialData={mockProfile}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>

        {/* Info Sections */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Emergency Contact */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Emergency Contact</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Contact Name</label>
                <input
                  type="text"
                  placeholder="Enter emergency contact name"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Relationship</label>
                <input
                  type="text"
                  placeholder="e.g., Spouse, Parent, Sibling"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
            </div>
          </div>

          {/* Insurance Information */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Insurance Information</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Insurance Provider</label>
                <input
                  type="text"
                  placeholder="Enter insurance provider name"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Policy Number</label>
                <input
                  type="text"
                  placeholder="Enter policy number"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-1">Group Number</label>
                <input
                  type="text"
                  placeholder="Enter group number (if applicable)"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
