const BASE = 'http://localhost:5000';

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const login = async (email: string, password: string) => {
  try {
    const res = await fetch(`${BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || 'Login failed');
    }

    const data = await res.json();
    localStorage.setItem('token', data.token);
    return data;
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('Server error: Invalid response format. Please ensure the API server is running.');
    }
    throw err;
  }
};

export const register = async (name: string, email: string, password: string) => {
  try {
    const res = await fetch(`${BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });


    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('Server error: Invalid response format. Please ensure the API server is running.');
    }
    throw err;
  }
};
// ─── Authenticated requests ───────────────────────────────────────────────────

const authedFetch = async (url: string, data: any): Promise<any> => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Session expired');
  }

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Request failed');
  }

  return res.json();
};
export const predict = (data: any) => authedFetch('/predict', data);
export const optimize = (data: any) => authedFetch('/optimize', data);
export const simulate = (data: any) => authedFetch('/simulate', data);
export const uploadDataset = (data: { filename: string; file_data: string }) => authedFetch('/data/upload', data);

export const getDatasetComparison = async () => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}/data/comparison`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Session expired');
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch dataset comparison: HTTP ${res.status}`);
  }
  return res.json();
};