'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Appointment } from '@/lib/types';
import { formatDateTime } from '@/lib/health-utils';
import { Calendar, MapPin, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockAppointments: Appointment[] = [
  {
    id: '1',
    userId: 'user1',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Endocrinology',
    dateTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'City Medical Center',
    status: 'scheduled',
  },
  {
    id: '2',
    userId: 'user1',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    dateTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Heart Specialty Clinic',
    notes: 'Follow-up appointment',
    status: 'scheduled',
  },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    doctorName: '',
    specialty: '',
    dateTime: '',
    location: '',
    notes: '',
  });

  const handleAddAppointment = () => {
    if (!formData.doctorName.trim() || !formData.dateTime) return;

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      userId: 'user1',
      doctorName: formData.doctorName,
      specialty: formData.specialty,
      dateTime: new Date(formData.dateTime).toISOString(),
      location: formData.location,
      notes: formData.notes || undefined,
      status: 'scheduled',
    };

    setAppointments([...appointments, newAppointment]);
    setFormData({ doctorName: '', specialty: '', dateTime: '', location: '', notes: '' });
    setShowForm(false);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  const upcomingAppointments = appointments.filter(
    (a) => new Date(a.dateTime) > new Date() && a.status === 'scheduled'
  );

  const pastAppointments = appointments.filter(
    (a) => new Date(a.dateTime) <= new Date() || a.status === 'completed'
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        {/* Page Header */}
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
            <button
              onClick={() => setShowForm(!showForm)}
              className={cn(
                'rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground',
                'transition-colors hover:bg-primary/90 flex items-center gap-2'
              )}
            >
              <Plus className="h-4 w-4" />
              Schedule
            </button>
          </div>
        </div>

        {/* Add Appointment Form */}
        {showForm && (
          <div className="mb-8 rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Schedule New Appointment</h2>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Doctor Name</label>
                  <input
                    type="text"
                    value={formData.doctorName}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                    placeholder="e.g., Dr. John Smith"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Specialty</label>
                  <input
                    type="text"
                    value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                    placeholder="e.g., Cardiology"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={formData.dateTime}
                    onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., Downtown Medical Center"
                    className={cn(
                      'w-full rounded-lg border border-border bg-input px-3 py-2',
                      'text-foreground placeholder-muted-foreground',
                      'focus:outline-none focus:ring-1 focus:ring-ring'
                    )}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any additional notes..."
                  className={cn(
                    'w-full rounded-lg border border-border bg-input px-3 py-2',
                    'text-foreground placeholder-muted-foreground',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleAddAppointment}
                  className={cn(
                    'flex-1 rounded-lg bg-primary px-6 py-2 font-semibold text-primary-foreground',
                    'transition-colors hover:bg-primary/90'
                  )}
                >
                  Schedule Appointment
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

        {/* Upcoming Appointments */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Appointments</h2>
          {upcomingAppointments.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
              <p className="text-muted-foreground">No upcoming appointments scheduled</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="rounded-lg border border-primary/30 bg-primary/5 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{appointment.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                      <div className="mt-3 space-y-1">
                        <p className="text-sm flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          {formatDateTime(appointment.dateTime)}
                        </p>
                        {appointment.location && (
                          <p className="text-sm flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            {appointment.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteAppointment(appointment.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Appointments */}
        {pastAppointments.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Past Appointments</h2>
            <div className="space-y-4">
              {pastAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="rounded-lg border border-border bg-card/50 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{appointment.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                      <div className="mt-3 space-y-1">
                        <p className="text-sm flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          {formatDateTime(appointment.dateTime)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteAppointment(appointment.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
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
