export interface LoginRequest {
  email: string;
  password: string;
  authProvider: string;
}

export interface RegisterAdminRequest {
  email: string;
  password: string;
  userType: string;
  isEmailVerified: boolean;
  authProvider: string;
}

export interface User {
  id: string;
  email: string;
  isEmailVerified: boolean;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
  avatar: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  address: string | null;
  languagePreference: string | null;
  lastLoginAt: string | null;
  userType: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  deletedBy: string | null;
  deleteReason: string | null;
  doctor: Record<string, unknown> | null;
  patient: Record<string, unknown> | null;
  admin: AdminInfo | null;
  authProvider: string[];
}

export interface AdminInfo {
  id?: string;
  emergencyContact?: string | null;
  height?: number | null;
  weight?: number | null;
  bmi?: number | null;
  bloodType?: string | null;
  genotype?: string | null;
  allergies?: unknown[];
  chronicConditions?: unknown[];
  averagePeriodLength?: number | null;
  cyclePattern?: string | null;
  // fields used by the UI
  specialization?: string | null;
  patients?: number | null;
  avatar?: string | null;
  startDate?: string | null;
}


export interface LoginResponse extends User{
  accesstoken: string;
}

export interface RegisterResponse {
  user: User;
}

export interface UsersListResponse {
  count: number;
  data: User[];
}