'use client';

import { useState } from 'react';
import { HealthProfile } from '@/lib/types';
import { commonChronicConditions } from '@/lib/health-utils';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HealthProfileFormProps {
  initialData?: HealthProfile;
  onSubmit: (data: HealthProfile) => void;
  isLoading?: boolean;
}

export function HealthProfileForm({ initialData, onSubmit, isLoading }: HealthProfileFormProps) {
  const [formData, setFormData] = useState<Partial<HealthProfile>>(
    initialData || {
      chronicConditions: [],
      medications: [],
      allergies: [],
    }
  );

  const [newAllergy, setNewAllergy] = useState('');

  const handleConditionToggle = (condition: string) => {
    setFormData((prev) => ({
      ...prev,
      chronicConditions: prev.chronicConditions?.includes(condition)
        ? prev.chronicConditions.filter((c) => c !== condition)
        : [...(prev.chronicConditions || []), condition],
    }));
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setFormData((prev) => ({
        ...prev,
        allergies: [...(prev.allergies || []), newAllergy],
      }));
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (allergy: string) => {
    setFormData((prev) => ({
      ...prev,
      allergies: (prev.allergies || []).filter((a) => a !== allergy),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as HealthProfile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Chronic Conditions */}
      <div>
        <label className="text-sm font-semibold text-foreground">Chronic Conditions</label>
        <p className="text-xs text-muted-foreground mb-3">Select all that apply</p>
        <div className="grid gap-2 md:grid-cols-2">
          {commonChronicConditions.map((condition) => (
            <label
              key={condition}
              className="flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/50 transition-colors"
            >
              <input
                type="checkbox"
                checked={formData.chronicConditions?.includes(condition) || false}
                onChange={() => handleConditionToggle(condition)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-sm text-foreground">{condition}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-foreground block mb-2">Date of Birth</label>
          <input
            type="date"
            value={formData.dateOfBirth || ''}
            onChange={(e) => setFormData((prev) => ({ ...prev, dateOfBirth: e.target.value }))}
            className={cn(
              'w-full rounded-lg border border-border bg-input px-3 py-2',
              'text-foreground placeholder-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring'
            )}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground block mb-2">Blood Type</label>
          <select
            value={formData.bloodType || ''}
            onChange={(e) => setFormData((prev) => ({ ...prev, bloodType: e.target.value }))}
            className={cn(
              'w-full rounded-lg border border-border bg-input px-3 py-2',
              'text-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring'
            )}
          >
            <option value="">Select blood type</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
      </div>

      {/* Allergies */}
      <div>
        <label className="text-sm font-semibold text-foreground block mb-2">Allergies</label>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newAllergy}
            onChange={(e) => setNewAllergy(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddAllergy();
              }
            }}
            placeholder="Enter allergy and press Enter"
            className={cn(
              'flex-1 rounded-lg border border-border bg-input px-3 py-2',
              'text-foreground placeholder-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring'
            )}
          />
          <button
            type="button"
            onClick={handleAddAllergy}
            className="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.allergies?.map((allergy) => (
            <span
              key={allergy}
              className="flex items-center gap-2 rounded-full bg-destructive/20 px-3 py-1 text-sm text-destructive"
            >
              {allergy}
              <button
                type="button"
                onClick={() => handleRemoveAllergy(allergy)}
                className="hover:opacity-70"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={cn(
          'w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground',
          'transition-colors hover:bg-primary/90 disabled:opacity-50'
        )}
      >
        {isLoading ? 'Saving...' : 'Save Health Profile'}
      </button>
    </form>
  );
}
