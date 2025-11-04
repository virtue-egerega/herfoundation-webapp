import { useAuthStore } from '@/lib/store/auth-store';
import { API_BASE_URL, CONSULTATIONS } from './routes';
import type { UsersListResponse } from '@/lib/types';

export interface Consultation {
  id: string;
  doctorId: string | null;
  patientId: string;
  symptoms?: string[];
  otherInformation?: string | null;
  doctorsNotes?: string | null;
  uploads?: string[];
  previousDoctors?: unknown[];
  status: string;
  consultationType?: string;
  createdAt: string;
  updatedAt?: string;
  deletedAt?: string | null;
  deletedBy?: string | null;
  deleteReason?: string | null;
  rating?: number | null;
  remark?: string | null;
}

export interface ConsultationsListResponse {
  count: number;
  data: Consultation[];
}

export const getConsultations = async (
  params: { limit?: number; offset?: number } = {},
  token?: string
): Promise<ConsultationsListResponse> => {
  const { limit = 10, offset = 0 } = params;
  const url = new URL(`${API_BASE_URL}${CONSULTATIONS}`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));

  const authToken = token ?? useAuthStore.getState().token ?? undefined;

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch consultations');
  }

  return res.json();
};

// Server-safe version that doesn't read client-side zustand store
export const getConsultationsServer = async (
  params: { limit?: number; offset?: number } = {},
  token?: string
): Promise<ConsultationsListResponse> => {
  const { limit = 10, offset = 0 } = params;
  const url = new URL(`${API_BASE_URL}${CONSULTATIONS}`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers,
  });

  if (!res.ok) {
    throw new Error('Failed to fetch consultations (server)');
  }

  return res.json();
};
