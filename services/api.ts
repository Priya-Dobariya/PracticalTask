// services/api.ts
const BASE_URL = 'http://3.7.81.243/projects/plie-api/public/api';

const toFormData = (params: Record<string, string>) => {
  const data = new FormData();
  Object.entries(params).forEach(([key, value]) => data.append(key, value));
  return data;
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  const json = await response.json();
  if (!response.ok || json.status === false) {
    throw new Error(json.message ?? 'Request failed');
  }
  return json as T;
};

export interface LoginPayload {
  status: boolean;
  message: string;
  data: {
    token?: string;
    access_token?: string;
    name?: string;
    user?: { name?: string };
  };
}

export interface EventsPayload<T = any> {
  status: boolean;
  message: string;
  data: T[];
}

export const loginRequest = async (email: string, password: string) => {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    body: toFormData({ email, password }),
  });
  return handleResponse<LoginPayload>(response);
};

export const eventsRequest = async (token: string) => {
  const response = await fetch(`${BASE_URL}/events-listing`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log('response', response);
  return handleResponse<EventsPayload>(response);
};