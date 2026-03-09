export const severityLevels = {
  1: { label: 'Mild', color: 'bg-green-500', textColor: 'text-green-700 dark:text-green-400' },
  2: { label: 'Moderate', color: 'bg-yellow-500', textColor: 'text-yellow-700 dark:text-yellow-400' },
  3: { label: 'Moderate-Severe', color: 'bg-orange-500', textColor: 'text-orange-700 dark:text-orange-400' },
  4: { label: 'Severe', color: 'bg-red-500', textColor: 'text-red-700 dark:text-red-400' },
  5: { label: 'Critical', color: 'bg-red-700', textColor: 'text-red-700 dark:text-red-400' },
};

export const commonChronicConditions = [
  'Type 2 Diabetes',
  'Hypertension',
  'Heart Disease',
  'Asthma',
  'COPD',
  'Arthritis',
  'Depression/Anxiety',
  'Thyroid Disorder',
  'Kidney Disease',
  'Liver Disease',
];

export const medicationFrequencies = [
  'Once daily',
  'Twice daily',
  'Three times daily',
  'Four times daily',
  'Every 6 hours',
  'Every 8 hours',
  'Every 12 hours',
  'As needed',
];

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDateTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const calculateAge = (birthDate: string): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};
