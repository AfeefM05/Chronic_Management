'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Medication } from '@/lib/types';
import { medicationFrequencies } from '@/lib/health-utils';
import { Pill, Plus, CheckCircle, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockMedications: Medication[] = [
  {
    id: '1',
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    startDate: '2023-01-15',
    notes: 'Take with meals',
  },
  {
    id: '2',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    startDate: '2023-06-20',
    notes: 'Best taken in the morning',
  },
  {
    id: '3',
    name: 'Vitamin D3',
    dosage: '2000 IU',
    frequency: 'Once daily',
    startDate: '2023-12-01',
  },
];

export default function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>(mockMedications);
  const [checkedMeds, setCheckedMeds] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: medicationFrequencies[0],
    notes: '',
  });

  const handleAddMedication = () => {
    if (!formData.name.trim() || !formData.dosage.trim()) return;

    const newMed: Medication = {
      id: Date.now().toString(),
      name: formData.name,
      dosage: formData.dosage,
      frequency: formData.frequency,
      startDate: new Date().toISOString().split('T')[0],
      notes: formData.notes || undefined,
    };

    setMedications([...medications, newMed]);
    setFormData({ name: '', dosage: '', frequency: medicationFrequencies[0], notes: '' });
    setShowForm(false);
  };

  const handleToggleCheck = (id: string) => {
    const newChecked = new Set(checkedMeds);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedMeds(newChecked);
  };

  const handleDeleteMedication = (id: string) => {
    setMedications(medications.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Pill className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Medications</h1>
                <p className="text-muted-foreground">Manage your current medications and dosages</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className={cn(
                'rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground',
                'transition-colors hover:bg-primary/90 flex items-center gap-2'
              )}
            >
              <Plus className="h-4 w-4" />
              Add Medication
            </button>
          </div>
        </div>

        {/* Add Medication Form */}
        {showForm && (
          <div className="mb-8 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Add New Medication</h2>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Medication Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Metformin"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Dosage</label>
                  <input
                    type="text"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    placeholder="e.g., 500mg"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                >
                  {medicationFrequencies.map((freq) => (
                    <option key={freq} value={freq}>{freq}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g., Take with meals"
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleAddMedication}
                  className={cn(
                    'flex-1 rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground',
                    'transition-colors hover:bg-primary/90'
                  )}
                >
                  Add Medication
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className={cn(
                    'flex-1 rounded-lg border border-border bg-card px-6 py-2 font-semibold text-foreground',
                    'transition-colors hover:bg-muted'
                  )}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Medications List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Current Medications</h2>
          {medications.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No medications added yet</p>
            </div>
          ) : (
            medications.map((med) => (
              <div
                key={med.id}
                className="rounded-lg border border-border bg-card p-4 hover:bg-card/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    onClick={() => handleToggleCheck(med.id)}
                    className="flex-shrink-0 pt-1"
                  >
                    <CheckCircle
                      className={cn(
                        'h-5 w-5 transition-colors',
                        checkedMeds.has(med.id)
                          ? 'text-primary'
                          : 'text-muted-foreground hover:text-primary'
                      )}
                    />
                  </button>

                  <div className="flex-1">
                    <h3 className={cn(
                      'font-semibold transition-colors',
                      checkedMeds.has(med.id) ? 'text-muted-foreground line-through' : 'text-foreground'
                    )}>
                      {med.name}
                    </h3>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">{med.dosage}</span> · {med.frequency}
                      </p>
                      {med.notes && (
                        <p className="text-sm text-muted-foreground italic">{med.notes}</p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteMedication(med.id)}
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors"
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
