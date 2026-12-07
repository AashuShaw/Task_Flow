import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api',timeout:15000});
api.interceptors.request.use(config=>{const token=localStorage.getItem('taskflow_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401&&!['/auth/login','/auth/register'].includes(e.config?.url)){localStorage.removeItem('taskflow_token');window.dispatchEvent(new Event('taskflow:logout'));}return Promise.reject(e);});
export const errorMessage=e=>e.response?.data?.message||e.message||'Request failed';export default api;
