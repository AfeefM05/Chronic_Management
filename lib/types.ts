// User and health profile types
export interface HealthProfile {
  id: string;
  userId: string;
  chronicConditions: string[];
  medications: Medication[];
  allergies: string[];
  dateOfBirth: string;
  bloodType?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  updatedAt: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorName: string;
  specialty: string;
  dateTime: string;
  location: string;
  notes?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface SymptomEntry {
  id: string;
  userId: string;
  date: string;
  symptoms: Array<{
    name: string;
    severity: 1 | 2 | 3 | 4 | 5;
    notes?: string;
  }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  thinking?: string;
  timestamp: string;
  agentId?: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
  context?: {
    healthInfo: string;
    recentSymptoms: string;
    currentMedications: string;
  };
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  color: string;
  specialty?: string;
}
