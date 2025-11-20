import axios, { isAxiosError } from "axios";
import { store } from "../storage";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 1000,
});

api.interceptors.request.use((config) => {
  const token = store.token || localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
})

export default api

export type RequestError = {
  status: "error",
  res: {
    code: number,
    error: string
  }
}

export type APICallResult<T> = Promise<RequestError | { status: "OK", res: T }>;

export function handleError(error: any): RequestError {
  console.log("network error", error);
  if (isAxiosError(error)) {
    if(error.response){
      return {
        status: "error",
        res: {
          code: error.status!,
          error: error.response?.data.error
        }
      }
    } else {
      return {
        status: "error",
        res: {
          code: error.status!,
          error: error.message
        }
      }
    }
  }
  return {
    status: "error",
    res: {
      code: 0,
      error: String(error)
    }
  }
}