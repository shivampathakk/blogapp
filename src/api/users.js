import { api } from './client';

export async function findUserByEmail(email) {
  const list = await api.get(`/users?email=${encodeURIComponent(email)}`);
  return list?.[0] || null;
}

export async function createUser(user) {
  return api.post('/users', user);
}

export async function loginUser(email, password) {
  const list = await api.get(`/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
  return list?.[0] || null;
}

export async function updateUser(userId, payload) {
  return api.patch(`/users/${userId}`, payload);
}
