import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';

const api = axios.create({ baseURL: '/api', timeout: 10000 });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(null, (error) => {
  if (error.response?.status === 401 && localStorage.getItem('token')) {
    localStorage.removeItem('token');
    window.location.assign('/login');
  }
  return Promise.reject(error);
});
export const message = (e) => e.response?.data?.message || 'Cannot reach the server. Try again.';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const reload = useCallback(() => api.get(url)
    .then((r) => { setData(r.data); setError(''); })
    .catch((e) => setError(message(e))), [url]);
  useEffect(() => { reload(); }, [reload]);
  return { data, error, reload };
}
export default api;
