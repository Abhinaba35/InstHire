import axios from 'axios';

const STORAGE_KEY = 'jobsupi_token';

const getStorage = () => (typeof window === 'undefined' ? null : window.localStorage);

const getToken = () => {
  const storage = getStorage();
  return storage ? storage.getItem(STORAGE_KEY) : null;
};

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:4000/api',
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Request failed';
    return Promise.reject(new Error(message));
  },
);

export const clearAuthHeader = () => {
  const storage = getStorage();
  if (storage) storage.removeItem(STORAGE_KEY);
};

export const persistToken = (token) => {
  const storage = getStorage();
  if (storage) storage.setItem(STORAGE_KEY, token);
};

export default apiClient;

