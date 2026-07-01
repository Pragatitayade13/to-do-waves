const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// ponytail: basic fetch wrapper for health checks
export async function getHealth() {
  const res = await fetch(`${API_URL}/health`, {
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error('Failed to connect to backend');
  }
  return res.json();
}

// ponytail: API call to register user
export async function registerUser(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  });
  
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Registration failed');
  }
  return data;
}

// ponytail: API call to login user
export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Login failed');
  }
  return data;
}
