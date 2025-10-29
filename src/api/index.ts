import axios from "axios";
import { store } from "../storage";

const api = axios.create({
  baseURL: 'http://127.0.0.1:5000',
  timeout: 1000,
});

api.interceptors.request.use((config)=>{
  const token = store.token || localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
})

export default api