import { apiFetch, setToken, removeToken } from './api';

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string | null;
    phone: string | null;
    avatar?: string | null;
  };
}

interface ProfileResponse {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  avatar: string | null;
  addresses: Array<{
    id: string;
    street: string;
    city: string;
    province: string;
    postalCode: string;
    aptUnit?: string;
    latitude?: number;
    longitude?: number;
    label?: string;
  }>;
}

export async function loginAPI(email: string, password: string): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  await setToken(data.token);
  return data;
}

export async function signupAPI(
  name: string,
  phone: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name, phone }),
  });
  await setToken(data.token);
  return data;
}

export async function googleLoginAPI(idToken: string): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ idToken }),
  });
  await setToken(data.token);
  return data;
}

export async function getProfileAPI(): Promise<ProfileResponse> {
  return apiFetch<ProfileResponse>('/auth/profile', { auth: true });
}

export async function updateProfileAPI(
  fields: { name?: string; phone?: string },
): Promise<Omit<ProfileResponse, 'addresses'>> {
  return apiFetch('/auth/profile', {
    method: 'PUT',
    auth: true,
    body: JSON.stringify(fields),
  });
}

export async function deleteAccountAPI(): Promise<{ message: string }> {
  const result = await apiFetch<{ message: string }>('/auth/account', {
    method: 'DELETE',
    auth: true,
  });
  await removeToken();
  return result;
}

export async function logoutLocal(): Promise<void> {
  await removeToken();
}
