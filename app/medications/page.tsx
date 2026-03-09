'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { medicationFrequencies } from '@/lib/health-utils';
import { Pill, Plus, CheckCircle, Trash2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  getMedications,
  addMedication,
  deleteMedication,
  ApiMedication,
} from '@/lib/api';

export default function MedicationsPage() {
  const [medications, setMedications] = useState<ApiMedication[]>([]);
  const [checkedMeds, setCheckedMeds] = useState<Set<number>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: medicationFrequencies[0],
    notes: '',
    startDate: new Date().toISOString().split('T')[0],
  });

  // ── Load from backend on mount ──────────────────────────────
  useEffect(() => {
    getMedications()
      .then(setMedications)
      .catch(() => setError('Could not load medications — is the backend running?'))
      .finally(() => setFetching(false));
  }, []);

  const refresh = () => {
    setFetching(true);
    getMedications()
      .then(setMedications)
      .catch(() => setError('Could not refresh medications.'))
      .finally(() => setFetching(false));
  };

  const handleAddMedication = async () => {
    if (!formData.name.trim() || !formData.dosage.trim()) return;
    setLoading(true);
    try {
      const newMed = await addMedication(formData);
      setMedications((prev) => [...prev, newMed]);
      setFormData({ name: '', dosage: '', frequency: medicationFrequencies[0], notes: '', startDate: new Date().toISOString().split('T')[0] });
      setShowForm(false);
      setError(null);
    } catch {
      setError('Failed to add medication.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMedication = async (id: number) => {
    try {
      await deleteMedication(id);
      setMedications((prev) => prev.filter((m) => m.id !== id));
    } catch {
      setError('Failed to delete medication.');
    }
  };

  const handleToggleCheck = (id: number) => {
    setCheckedMeds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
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
            <div className="flex gap-2">
              <button
                onClick={refresh}
                className="h-10 w-10 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors"
                title="Refresh from server"
              >
                <RefreshCw className={cn('h-4 w-4', fetching && 'animate-spin')} />
              </button>
              <button
                onClick={() => setShowForm(!showForm)}
                className={cn(
                  'rounded-lg bg-primary px-5 py-2 font-semibold text-primary-foreground',
                  'transition-colors hover:bg-primary/90 flex items-center gap-2'
                )}
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-destructive text-sm">
            {error}
          </div>
        )}

        {/* Add Form */}
        {showForm && (
          <div className="mb-8 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Add New Medication</h2>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Metformin"
                    className={cn('w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring')}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Dosage</label>
                  <input
                    type="text"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    placeholder="e.g., 500mg"
                    className={cn('w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring')}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className={cn('w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-ring')}
                >
                  {medicationFrequencies.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g., Take with meals"
                  className={cn('w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring')}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleAddMedication}
                  disabled={loading}
                  className={cn('flex-1 rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50')}
                >
                  {loading ? 'Saving…' : 'Add Medication'}
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className={cn('flex-1 rounded-lg border border-border bg-card px-6 py-2 font-semibold text-foreground transition-colors hover:bg-muted')}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Current Medications
            {fetching && <span className="ml-2 text-xs text-muted-foreground">Loading…</span>}
          </h2>

          {!fetching && medications.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No medications added yet</p>
            </div>
          ) : (
            medications.map((med) => (
              <div key={med.id} className="rounded-lg border border-border bg-card p-4 hover:bg-card/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <button onClick={() => handleToggleCheck(med.id)} className="flex-shrink-0 pt-1">
                    <CheckCircle className={cn('h-5 w-5 transition-colors', checkedMeds.has(med.id) ? 'text-primary' : 'text-muted-foreground hover:text-primary')} />
                  </button>
                  <div className="flex-1">
                    <h3 className={cn('font-semibold transition-colors', checkedMeds.has(med.id) ? 'text-muted-foreground line-through' : 'text-foreground')}>
                      {med.name}
                    </h3>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">{med.dosage}</span> · {med.frequency}
                      </p>
                      {med.notes && <p className="text-sm text-muted-foreground italic">{med.notes}</p>}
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
