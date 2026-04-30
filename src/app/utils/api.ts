const API_URL = 'http://localhost:1234';

interface FetchOptions extends RequestInit {
  requiresAuth?: boolean;
  accessToken?: string;
}

async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const { requiresAuth = false, accessToken, ...fetchOptions } = options;

  const body = fetchOptions.body;
  const headers: HeadersInit = {
    ...fetchOptions.headers,
  };

  if (!(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (requiresAuth && accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    const text = await response.text();
    let data = null;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!response.ok) {
      console.error(`API Error on ${endpoint}:`, data);
      const message = typeof data === 'string' ? data : data?.message || 'API request failed';
      throw new Error(message);
    }

    return data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
}

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (user: { name: string; email: string; password: string; role: string }) =>
    apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role.toUpperCase(),
      }),
    }),

  signup: (userData: { email: string; password: string; name: string; role: string }) =>
    apiFetch('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
};

// Users API
export const usersApi = {
  getAll: (accessToken: string) =>
    apiFetch('/users', {
      requiresAuth: true,
      accessToken,
    }),

  update: (id: number, user: any, accessToken: string) =>
    apiFetch(`/update/${id}`, {
      method: 'PUT',
      requiresAuth: true,
      accessToken,
      body: JSON.stringify(user),
    }),

  delete: (id: number, accessToken: string) =>
    apiFetch(`/delete/${id}`, {
      method: 'DELETE',
      requiresAuth: true,
      accessToken,
    }),
};

// Artworks API (placeholder for now)
export const artworksApi = {
  getAll: () => apiFetch('/artworks'),

  getById: (id: string) => apiFetch(`/artworks/${id}`),

  create: (artwork: any, accessToken: string) => {
    const formData = new FormData();
    formData.append('title', artwork.title);
    formData.append('description', artwork.description);
    formData.append('price', artwork.price?.toString() ?? '0');
    formData.append('frameType', artwork.frameType ?? '');
    formData.append('medium', artwork.medium ?? '');
    formData.append('dimensions', artwork.dimensions ?? '');
    formData.append('category', artwork.category ?? '');
    if (artwork.image instanceof File) {
      formData.append('image', artwork.image);
    }

    return apiFetch('/artworks', {
      method: 'POST',
      body: formData,
      accessToken,
      requiresAuth: true,
    });
  },
};

// Exhibitions API
export const exhibitionsApi = {
  getAll: () => apiFetch('/exhibitions'),
  
  create: (exhibition: any, accessToken: string) => 
    apiFetch('/exhibitions', {
      method: 'POST',
      body: JSON.stringify(exhibition),
      accessToken,
      requiresAuth: true,
    }),
};

// Sales API
export const salesApi = {
  getAll: (accessToken: string) => 
    apiFetch('/sales', {
      accessToken,
      requiresAuth: true,
    }),
  
  create: (sale: any, accessToken: string) => 
    apiFetch('/sales', {
      method: 'POST',
      body: JSON.stringify(sale),
      accessToken,
      requiresAuth: true,
    }),
};

// Health check
export const healthCheck = () => apiFetch('/health');
