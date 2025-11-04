import { UsersListResponse } from '@/lib/types';
import { API_BASE_URL, GET_USERS_LIST } from './routes';

import { useAuthStore } from '@/lib/store/auth-store';

export const getUsers = async (
  params: { limit?: number; offset?: number; userType?: string } = {},
  token?: string
): Promise<UsersListResponse> => {
  const { limit = 10, offset = 0, userType } = params;
  const url = new URL(`${API_BASE_URL}${GET_USERS_LIST}`);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));
  if (userType) url.searchParams.set('userType', userType);

  const authToken = token ?? useAuthStore.getState().token ?? undefined;

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch users');
  }
  return res.json();
};
