// API Configuration
// UPDATE THIS URL WHEN YOUR NGROK URL CHANGES!
export const API_BASE_URL = 'https://nonlethally-pseudomorular-shakia.ngrok-free.dev';

// API Endpoints
export const API_ENDPOINTS = {
  health: '/api/health',
  login: '/api/login',
  deliveries: '/api/deliveries',
  deliveriesCustomer: (customerId: number) => `/api/deliveries/customer/${customerId}`,
  deliveriesDriver: (driverId: number) => `/api/deliveries/driver/${driverId}`,
  deliveriesCreate: '/api/deliveries/create',
  deliveriesUpdate: (deliveryId: number) => `/api/deliveries/update/${deliveryId}`,
  users: '/api/users',
  usersRole: (role: string) => `/api/users/role/${role}`,
  customers: '/api/customers',
  suppliers: '/api/suppliers',
  vehicles: '/api/vehicles',
  routes: '/api/routes',
  stats: '/api/stats',
  auditLog: '/api/audit-log',
};

// Helper function to build full URL
export const buildUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

// Helper function for API calls
export const apiCall = async (endpoint: string, options?: RequestInit) => {
  const url = buildUrl(endpoint);
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
};
