import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://kms-backend-dmgq.onrender.com/api';
  // import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  return data.products || [];
};

export const uploadProduct = async (formData) => {
  const { data } = await api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

export const updateProduct = async (id, formData) => {
  const { data } = await api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

export const loginAdmin = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials);
  return data;
};

export const logoutAdmin = async () => {
  const { data } = await api.post('/auth/logout');
  return data;
};

export const verifyAdmin = async () => {
  const { data } = await api.get('/auth/verify');
  return data;
};

export default api;
