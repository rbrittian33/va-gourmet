export interface Patient {
  id: number;
  patientId: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  roomNumber: string | null;
  maxCarbsPerMeal: number;
  dietaryRestrictions: string[];
}

export interface AuthResponse {
  access_token: string;
  user: Patient;
}
