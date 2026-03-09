'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { SymptomEntry } from '@/lib/types';
import { formatDate, severityLevels } from '@/lib/health-utils';
import { Calendar, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockSymptoms: SymptomEntry[] = [
  {
    id: '1',
    userId: 'user1',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    symptoms: [
      { name: 'Fatigue', severity: 3, notes: 'Felt tired throughout the day' },
      { name: 'Headache', severity: 2, notes: 'Mild tension headache' },
    ],
  },
  {
    id: '2',
    userId: 'user1',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    symptoms: [
      { name: 'Dizziness', severity: 2 },
      { name: 'Nausea', severity: 1, notes: 'Morning nausea' },
    ],
  },
];

export default function MemoryPage() {
  const [symptoms, setSymptoms] = useState<SymptomEntry[]>(mockSymptoms);
  const [newSymptom, setNewSymptom] = useState('');
  const [newSeverity, setNewSeverity] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [newNotes, setNewNotes] = useState('');

  const handleAddSymptom = () => {
    if (!newSymptom.trim()) return;

    const newEntry: SymptomEntry = {
      id: Date.now().toString(),
      userId: 'user1',
      date: new Date().toISOString(),
      symptoms: [{ name: newSymptom, severity: newSeverity, notes: newNotes || undefined }],
    };

    setSymptoms([newEntry, ...symptoms]);
    setNewSymptom('');
    setNewSeverity(2);
    setNewNotes('');
  };

  const handleDeleteSymptom = (id: string) => {
    setSymptoms(symptoms.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Health Records</h1>
              <p className="text-muted-foreground">Track and review your symptom history</p>
            </div>
          </div>
        </div>

        {/* Add Symptom Form */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Log New Symptoms</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">Symptom</label>
              <input
                type="text"
                value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                placeholder="e.g., Headache, Fatigue, Dizziness"
                className={cn(
                  'w-full rounded-lg border border-border bg-input px-3 py-2',
                  'text-foreground placeholder-muted-foreground',
                  'focus:outline-none focus:ring-1 focus:ring-ring'
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Severity</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                >
                  <option value="1">Mild</option>
                  <option value="2">Moderate</option>
                  <option value="3">Moderate-Severe</option>
                  <option value="4">Severe</option>
                  <option value="5">Critical</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <input
                  type="text"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Any additional details..."
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>
            </div>

            <button
              onClick={handleAddSymptom}
              className={cn(
                'w-full rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground',
                'transition-colors hover:bg-primary/90 flex items-center justify-center gap-2'
              )}
            >
              <Plus className="h-4 w-4" />
              Log Symptom
            </button>
          </div>
        </div>

        {/* Symptoms Timeline */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Entries</h2>
          {symptoms.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No symptoms logged yet</p>
            </div>
          ) : (
            symptoms.map((entry) => (
              <div
                key={entry.id}
                className="rounded-lg border border-border bg-card p-4 hover:bg-card/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {formatDate(entry.date)}
                    </p>
                    <div className="space-y-2">
                      {entry.symptoms.map((symptom) => {
                        const severity = severityLevels[symptom.severity];
                        return (
                          <div key={symptom.name} className="flex items-center gap-3">
                            <span className="font-medium text-foreground">{symptom.name}</span>
                            <span className={cn(
                              'rounded-full px-2 py-1 text-xs font-medium',
                              severity.textColor,
                              severity.color
                            )}>
                              {severity.label}
                            </span>
                            {symptom.notes && (
                              <span className="text-sm text-muted-foreground">{symptom.notes}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteSymptom(entry.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
