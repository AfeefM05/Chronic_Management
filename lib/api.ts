/**
 * lib/api.ts – Centralised API client for the Chronic Chatbot backend
 *
 * All fetch calls go through here. Components never call fetch() directly.
 * Base URL is set via NEXT_PUBLIC_API_URL in .env.local
 */

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

// ── Generic fetch wrapper ─────────────────────────────────────
async function apiFetch<T>(
    path: string,
    options?: RequestInit,
): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json', ...options?.headers },
        ...options,
    });
    if (!res.ok) {
        const detail = await res.text();
        throw new Error(`API ${path} → ${res.status}: ${detail}`);
    }
    return res.json() as Promise<T>;
}

// ══════════════════════════════════════════════════════════════
// Chat
// ══════════════════════════════════════════════════════════════

export interface ChatRequest {
    message: string;
    user_id?: string;
}

export interface ChatResponse {
    reply: string;
    agent_path: string[];
}

export function sendMessage(req: ChatRequest): Promise<ChatResponse> {
    return apiFetch<ChatResponse>('/chat', {
        method: 'POST',
        body: JSON.stringify({ user_id: 'web_user', ...req }),
    });
}

// ══════════════════════════════════════════════════════════════
// Medications
// ══════════════════════════════════════════════════════════════

export interface ApiMedication {
    id: number;
    name: string;
    dosage: string;
    frequency: string;
    startDate: string;
    notes?: string;
}

export function getMedications(): Promise<ApiMedication[]> {
    return apiFetch<ApiMedication[]>('/api/medications');
}

export function addMedication(
    med: Omit<ApiMedication, 'id'>,
): Promise<ApiMedication> {
    return apiFetch<ApiMedication>('/api/medications', {
        method: 'POST',
        body: JSON.stringify(med),
    });
}

export function deleteMedication(id: number): Promise<{ deleted: number }> {
    return apiFetch(`/api/medications/${id}`, { method: 'DELETE' });
}

// ══════════════════════════════════════════════════════════════
// Appointments
// ══════════════════════════════════════════════════════════════

export interface ApiAppointment {
    id: number;
    doctorName: string;
    specialty: string;
    dateTime: string;
    location: string;
    notes?: string;
    status: string;
    calendarId?: string;
    calendarMessage?: string;
}

export function getAppointments(): Promise<ApiAppointment[]> {
    return apiFetch<ApiAppointment[]>('/api/appointments');
}

export function addAppointment(
    appt: Omit<ApiAppointment, 'id' | 'calendarId' | 'calendarMessage'>,
): Promise<ApiAppointment> {
    return apiFetch<ApiAppointment>('/api/appointments', {
        method: 'POST',
        body: JSON.stringify(appt),
    });
}

export function patchAppointment(
    id: number,
    update: Partial<Omit<ApiAppointment, 'id' | 'calendarId' | 'calendarMessage'>>,
): Promise<ApiAppointment> {
    return apiFetch<ApiAppointment>(`/api/appointments/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(update),
    });
}

export function deleteAppointment(id: number): Promise<{ deleted: number; calendarMessage?: string }> {
    return apiFetch(`/api/appointments/${id}`, { method: 'DELETE' });
}

// ══════════════════════════════════════════════════════════════
// Doctors
// ══════════════════════════════════════════════════════════════

export interface ApiDoctor {
    id: number;
    name: string;
    specialty: string;
    email: string;
    phone: string;
    notes?: string;
}

export function getDoctors(): Promise<ApiDoctor[]> {
    return apiFetch<ApiDoctor[]>('/api/doctors');
}

export function addDoctor(doctor: Omit<ApiDoctor, 'id'>): Promise<ApiDoctor> {
    return apiFetch<ApiDoctor>('/api/doctors', {
        method: 'POST',
        body: JSON.stringify(doctor),
    });
}

// ══════════════════════════════════════════════════════════════
// Symptom history
// ══════════════════════════════════════════════════════════════

export interface ApiSymptom {
    id: number;
    symptom: string;
    severity: number;
    notes?: string;
    logged_at: string;
}

export function getSymptoms(): Promise<ApiSymptom[]> {
    return apiFetch<ApiSymptom[]>('/api/symptoms');
}

export function logSymptom(
    s: Omit<ApiSymptom, 'id' | 'logged_at'>,
): Promise<ApiSymptom> {
    return apiFetch<ApiSymptom>('/api/symptoms', {
        method: 'POST',
        body: JSON.stringify(s),
    });
}

export function deleteSymptom(id: number): Promise<{ deleted: number }> {
    return apiFetch(`/api/symptoms/${id}`, { method: 'DELETE' });
}

// ══════════════════════════════════════════════════════════════
// Profile
// ══════════════════════════════════════════════════════════════

export function getProfile(): Promise<Record<string, string>> {
    return apiFetch<Record<string, string>>('/api/profile');
}

export function updateProfile(
    data: Record<string, string>,
): Promise<{ updated: string[] }> {
    return apiFetch('/api/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}
