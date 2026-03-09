'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { Calendar, MapPin, Plus, Trash2, RefreshCw, Pencil, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  getAppointments,
  addAppointment,
  patchAppointment,
  deleteAppointment,
  ApiAppointment,
} from '@/lib/api';

function formatDateTime(dt: string) {
  try {
    return new Date(dt).toLocaleString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return dt; }
}

const EMPTY_FORM = {
  doctorName: '', specialty: '', dateTime: '', location: '', notes: '', status: 'scheduled',
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<ApiAppointment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<ApiAppointment | null>(null);
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [calNotice, setCalNotice] = useState<string | null>(null);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });

  // ── Load appointments ───────────────────────────────────────
  useEffect(() => {
    getAppointments()
      .then(setAppointments)
      .catch(() => setError('Could not load appointments — is the backend running?'))
      .finally(() => setFetching(false));
  }, []);

  const refresh = () => {
    setFetching(true);
    getAppointments()
      .then(setAppointments)
      .catch(() => setError('Could not refresh appointments.'))
      .finally(() => setFetching(false));
  };

  // ── Open reschedule form ────────────────────────────────────
  const openEdit = (appt: ApiAppointment) => {
    setEditTarget(appt);
    setFormData({
      doctorName: appt.doctorName,
      specialty: appt.specialty,
      dateTime: appt.dateTime,
      location: appt.location,
      notes: appt.notes ?? '',
      status: appt.status,
    });
    setShowForm(true);
  };

  const openNew = () => {
    setEditTarget(null);
    setFormData({ ...EMPTY_FORM });
    setShowForm(true);
  };

  // ── Save (create or update) ─────────────────────────────────
  const handleSave = async () => {
    if (!formData.doctorName.trim() || !formData.dateTime) return;
    setLoading(true);
    setCalNotice(null);
    try {
      if (editTarget) {
        // PATCH — reschedule existing
        const result = await patchAppointment(editTarget.id, formData);
        setAppointments((prev) =>
          prev.map((a) => (a.id === editTarget.id ? { ...a, ...formData, ...result } : a))
        );
        if (result.calendarMessage) setCalNotice(result.calendarMessage);
      } else {
        // POST — book new
        const newAppt = await addAppointment(formData);
        setAppointments((prev) => [...prev, newAppt]);
        if (newAppt.calendarMessage) setCalNotice(newAppt.calendarMessage);
      }
      setShowForm(false);
      setEditTarget(null);
      setError(null);
    } catch {
      setError(editTarget ? 'Failed to reschedule appointment.' : 'Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────
  const handleDelete = async (id: number) => {
    setCalNotice(null);
    try {
      const res = await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      if (res.calendarMessage) setCalNotice(res.calendarMessage);
    } catch {
      setError('Failed to cancel appointment.');
    }
  };

  const upcoming = appointments.filter(
    (a) => new Date(a.dateTime) > new Date() && a.status !== 'completed',
  );
  const past = appointments.filter(
    (a) => new Date(a.dateTime) <= new Date() || a.status === 'completed',
  );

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
                <h1 className="text-3xl font-bold text-foreground">Appointments</h1>
                <p className="text-muted-foreground">Schedule and manage your medical appointments</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={refresh} className="h-10 w-10 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors" title="Refresh">
                <RefreshCw className={cn('h-4 w-4', fetching && 'animate-spin')} />
              </button>
              <button onClick={openNew}
                className="rounded-lg bg-primary px-5 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 flex items-center gap-2">
                <Plus className="h-4 w-4" /> Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Error + Calendar Notice banners */}
        {error && (
          <div className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-destructive text-sm">{error}</div>
        )}
        {calNotice && (
          <div className={cn(
            'mb-4 rounded-lg border px-4 py-3 text-sm flex items-center gap-2',
            calNotice.startsWith('✅')
              ? 'border-green-500/50 bg-green-500/10 text-green-400'
              : 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400',
          )}>
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            {calNotice}
          </div>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-8 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              {editTarget ? `Reschedule — ${editTarget.doctorName}` : 'Schedule New Appointment'}
            </h2>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Doctor Name</label>
                  <input type="text" value={formData.doctorName}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                    placeholder="e.g., Dr. Sarah Johnson"
                    className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Specialty</label>
                  <input type="text" value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                    placeholder="e.g., Cardiology"
                    className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Date & Time</label>
                  <input type="datetime-local" value={formData.dateTime}
                    onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                    className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Location</label>
                  <input type="text" value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., City Medical Center"
                    className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <textarea rows={2} value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any additional notes…"
                  className="w-full rounded-lg border border-border bg-input px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>

              {/* Calendar sync note */}
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {editTarget
                  ? 'This will also update the existing Google Calendar event.'
                  : 'This will also create a Google Calendar event with email + popup reminders.'}
              </p>

              <div className="flex gap-2">
                <button onClick={handleSave} disabled={loading}
                  className="flex-1 rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50">
                  {loading ? 'Saving…' : editTarget ? 'Reschedule' : 'Schedule Appointment'}
                </button>
                <button onClick={() => { setShowForm(false); setEditTarget(null); }}
                  className="flex-1 rounded-lg border border-border bg-card px-6 py-2 font-semibold text-foreground transition-colors hover:bg-muted">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Upcoming Appointments
            {fetching && <span className="ml-2 text-xs text-muted-foreground">Loading…</span>}
          </h2>
          {!fetching && upcoming.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No upcoming appointments scheduled</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcoming.map((appt) => (
                <div key={appt.id} className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{appt.doctorName}</h3>
                        {appt.calendarId && (
                          <span className="text-xs px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 font-medium">
                            📅 Synced
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                      <div className="mt-3 space-y-1">
                        <p className="text-sm flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {formatDateTime(appt.dateTime)}
                        </p>
                        {appt.location && (
                          <p className="text-sm flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-3 w-3" /> {appt.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(appt)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-primary/10 hover:border-primary text-muted-foreground hover:text-primary transition-colors"
                        title="Reschedule">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => handleDelete(appt.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors"
                        title="Cancel appointment">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past */}
        {past.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Past Appointments</h2>
            <div className="space-y-4">
              {past.map((appt) => (
                <div key={appt.id} className="rounded-lg border border-border bg-card/50 p-4 opacity-70">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{appt.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                      <p className="text-sm flex items-center gap-2 mt-3 text-muted-foreground">
                        <Calendar className="h-3 w-3" /> {formatDateTime(appt.dateTime)}
                      </p>
                    </div>
                    <button onClick={() => handleDelete(appt.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
