import axios from "axios";

let isBackendOffline = false;

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5128/api",
});

// Automatically add token to headers if it exists
api.interceptors.request.use((config) => {
  if (isBackendOffline) {
    return Promise.reject(new Error("Backend is offline - skipping request"));
  }
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global error handler to detect connection issues
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // DISABLE MOCK MODE FOR PRODUCTION INTEGRATION
    // if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
    //   isBackendOffline = true;
    //   console.log("🛠️ Mock Mode: Backend connection refused. Switching to local mock state.");
    // }
    return Promise.reject(error);
  }
);
