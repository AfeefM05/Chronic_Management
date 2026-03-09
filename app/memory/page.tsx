'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { Calendar, Plus, Trash2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getSymptoms, logSymptom, deleteSymptom, ApiSymptom } from '@/lib/api';

const severityLabels: Record<number, { label: string; color: string; text: string }> = {
  1: { label: 'Mild', color: 'bg-green-500/20', text: 'text-green-400' },
  2: { label: 'Moderate', color: 'bg-yellow-500/20', text: 'text-yellow-400' },
  3: { label: 'Moderate-Severe', color: 'bg-orange-500/20', text: 'text-orange-400' },
  4: { label: 'Severe', color: 'bg-red-500/20', text: 'text-red-400' },
  5: { label: 'Critical', color: 'bg-red-900/30', text: 'text-red-300' },
};

function formatDate(dt: string) {
  try { return new Date(dt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch { return dt; }
}

export default function MemoryPage() {
  const [symptoms, setSymptoms] = useState<ApiSymptom[]>([]);
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newSymptom, setNewSymptom] = useState('');
  const [newSeverity, setNewSeverity] = useState(2);
  const [newNotes, setNewNotes] = useState('');

  useEffect(() => {
    getSymptoms()
      .then(setSymptoms)
      .catch(() => setError('Could not load symptom history — is the backend running?'))
      .finally(() => setFetching(false));
  }, []);

  const refresh = () => {
    setFetching(true);
    getSymptoms()
      .then(setSymptoms)
      .catch(() => setError('Could not refresh.'))
      .finally(() => setFetching(false));
  };

  const handleAdd = async () => {
    if (!newSymptom.trim()) return;
    setLoading(true);
    try {
      const entry = await logSymptom({ symptom: newSymptom, severity: newSeverity, notes: newNotes || undefined });
      setSymptoms((prev) => [entry, ...prev]);
      setNewSymptom('');
      setNewSeverity(2);
      setNewNotes('');
      setError(null);
    } catch {
      setError('Failed to log symptom.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteSymptom(id);
      setSymptoms((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setError('Failed to delete entry.');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Health Records</h1>
                <p className="text-muted-foreground">Track and review your symptom history</p>
              </div>
            </div>
            <button onClick={refresh} className="h-10 w-10 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors">
              <RefreshCw className={cn('h-4 w-4', fetching && 'animate-spin')} />
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-destructive text-sm">{error}</div>
        )}

        {/* Log Form */}
        <div className="mb-8 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Log New Symptom</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">Symptom</label>
              <input type="text" value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                placeholder="e.g., Headache, Fatigue, Dizziness"
                className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Severity</label>
                <select value={newSeverity} onChange={(e) => setNewSeverity(Number(e.target.value))}
                  className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
                  {Object.entries(severityLabels).map(([v, { label }]) => (
                    <option key={v} value={v}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <input type="text" value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Any additional details…"
                  className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>
            </div>

            <button onClick={handleAdd} disabled={loading}
              className={cn('w-full rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 flex items-center justify-center gap-2 disabled:opacity-50')}>
              <Plus className="h-4 w-4" />
              {loading ? 'Logging…' : 'Log Symptom'}
            </button>
          </div>
        </div>

        {/* History */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Recent Entries
            {fetching && <span className="ml-2 text-xs text-muted-foreground">Loading…</span>}
          </h2>

          {!fetching && symptoms.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No symptoms logged yet</p>
            </div>
          ) : (
            symptoms.map((entry) => {
              const sev = severityLabels[entry.severity] ?? severityLabels[2];
              return (
                <div key={entry.id} className="rounded-lg border border-border bg-card p-4 hover:bg-card/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        {formatDate(entry.logged_at)}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-foreground">{entry.symptom}</span>
                        <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', sev.color, sev.text)}>
                          {sev.label}
                        </span>
                        {entry.notes && <span className="text-sm text-muted-foreground">{entry.notes}</span>}
                      </div>
                    </div>
                    <button onClick={() => handleDelete(entry.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
