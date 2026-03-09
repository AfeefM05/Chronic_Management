'use client';

import { HealthProfile, Medication } from '@/lib/types';
import { Pill, AlertCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContextSidebarProps {
  healthProfile?: HealthProfile;
  isOpen?: boolean;
  onClose?: () => void;
}

export function ContextSidebar({ healthProfile, isOpen = true, onClose }: ContextSidebarProps) {
  if (!isOpen || !healthProfile) return null;

  return (
    <div className={cn(
      'flex-col gap-4 border-l border-border bg-card p-4',
      'hidden lg:flex lg:w-80'
    )}>
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          Health Context
        </h3>
      </div>

      {/* Chronic Conditions */}
      {healthProfile.chronicConditions && healthProfile.chronicConditions.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Conditions</p>
          <div className="flex flex-wrap gap-2">
            {healthProfile.chronicConditions.map((condition) => (
              <span
                key={condition}
                className="rounded-full bg-primary/20 px-2 py-1 text-xs text-primary"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Medications */}
      {healthProfile.medications && healthProfile.medications.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-2">
            <Pill className="h-3 w-3" />
            Current Medications
          </p>
          <div className="space-y-2">
            {healthProfile.medications.slice(0, 3).map((med) => (
              <div key={med.id} className="rounded bg-muted/50 p-2 text-xs">
                <p className="font-medium text-foreground">{med.name}</p>
                <p className="text-muted-foreground">{med.dosage} · {med.frequency}</p>
              </div>
            ))}
            {healthProfile.medications.length > 3 && (
              <p className="text-xs text-muted-foreground">
                +{healthProfile.medications.length - 3} more
              </p>
            )}
          </div>
        </div>
      )}

      {/* Allergies */}
      {healthProfile.allergies && healthProfile.allergies.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-2">
            <AlertCircle className="h-3 w-3 text-destructive" />
            Allergies
          </p>
          <div className="flex flex-wrap gap-2">
            {healthProfile.allergies.map((allergy) => (
              <span
                key={allergy}
                className="rounded-full bg-destructive/20 px-2 py-1 text-xs text-destructive"
              >
                {allergy}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
