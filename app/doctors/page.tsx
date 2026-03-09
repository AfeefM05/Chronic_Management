'use client';

import { Header } from '@/components/header';
import { Users, MapPin, Phone, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  phone: string;
  location: string;
  bio: string;
  image?: string;
}

const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Endocrinology',
    rating: 4.8,
    phone: '(555) 123-4567',
    location: 'City Medical Center',
    bio: 'Specializes in diabetes and metabolic disorders',
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    rating: 4.9,
    phone: '(555) 234-5678',
    location: 'Heart Specialty Clinic',
    bio: 'Expert in cardiovascular health management',
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialty: 'General Practice',
    rating: 4.7,
    phone: '(555) 345-6789',
    location: 'Downtown Health Center',
    bio: 'Primary care physician with 15 years experience',
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialty: 'Rheumatology',
    rating: 4.6,
    phone: '(555) 456-7890',
    location: 'Arthritis & Joint Center',
    bio: 'Specializes in arthritis and autoimmune conditions',
  },
];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Healthcare Providers</h1>
              <p className="text-muted-foreground">Find and connect with healthcare professionals</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search doctors by name or specialty..."
            className={cn(
              'w-full rounded-lg border border-border bg-input px-4 py-3',
              'text-foreground placeholder-muted-foreground',
              'focus:outline-none focus:ring-1 focus:ring-ring'
            )}
          />
        </div>

        {/* Doctors Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {mockDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Doctor Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xl font-semibold flex-shrink-0">
                  {doctor.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-semibold text-foreground">{doctor.rating}</span>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
                <p className="text-sm font-medium text-primary mb-1">{doctor.specialty}</p>
                <p className="text-sm text-muted-foreground">{doctor.bio}</p>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4 text-sm">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  {doctor.location}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  {doctor.phone}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  className={cn(
                    'flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground',
                    'transition-colors hover:bg-primary/90'
                  )}
                >
                  Book Appointment
                </button>
                <button
                  className={cn(
                    'flex-1 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground',
                    'transition-colors hover:bg-muted'
                  )}
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
