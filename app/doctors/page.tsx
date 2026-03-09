'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { Users, MapPin, Phone, Star, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getDoctors, ApiDoctor } from '@/lib/api';

function generateRating(name: string): number {
  // Deterministic fake rating from doctor name seed
  let hash = 0;
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) % 100;
  return Number((4.5 + (hash % 5) / 10).toFixed(1));
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<ApiDoctor[]>([]);
  const [search, setSearch] = useState('');
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDoctors()
      .then(setDoctors)
      .catch(() => setError('Could not load doctors — is the backend running?'))
      .finally(() => setFetching(false));
  }, []);

  const refresh = () => {
    setFetching(true);
    getDoctors()
      .then(setDoctors)
      .catch(() => setError('Could not refresh doctors.'))
      .finally(() => setFetching(false));
  };

  const filtered = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Healthcare Providers</h1>
                <p className="text-muted-foreground">Find and connect with healthcare professionals</p>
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

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctors by name or specialty…"
            className={cn(
              'w-full rounded-lg border border-border bg-input px-4 py-3',
              'text-foreground placeholder-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring',
            )}
          />
        </div>

        {/* Loading */}
        {fetching && (
          <p className="text-center text-muted-foreground py-8">Loading…</p>
        )}

        {/* Empty */}
        {!fetching && filtered.length === 0 && (
          <div className="rounded-lg border border-dashed border-border bg-card/50 py-8 text-center">
            <p className="text-muted-foreground">
              {doctors.length === 0
                ? 'No doctors in the database yet. Add one through a chat message!'
                : 'No doctors match your search.'}
            </p>
          </div>
        )}

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((doctor) => {
            const rating = generateRating(doctor.name);
            return (
              <div
                key={doctor.id}
                className="rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xl font-semibold flex-shrink-0">
                    {doctor.name.charAt(0)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-semibold text-foreground">{rating}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
                  <p className="text-sm font-medium text-primary mb-1">{doctor.specialty}</p>
                  {doctor.notes && <p className="text-sm text-muted-foreground">{doctor.notes}</p>}
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  {doctor.phone && (
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4 flex-shrink-0" /> {doctor.phone}
                    </p>
                  )}
                  {doctor.email && (
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 flex-shrink-0" /> {doctor.email}
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <a
                    href="/appointments"
                    className={cn(
                      'flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground text-center',
                      'transition-colors hover:bg-primary/90',
                    )}
                  >
                    Book Appointment
                  </a>
                  <button
                    className={cn(
                      'flex-1 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground',
                      'transition-colors hover:bg-muted',
                    )}
                  >
                    View Profile
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
