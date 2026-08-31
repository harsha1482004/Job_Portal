import axios from "axios";

// Use an env var in production, but keep working out of the box locally.
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL,
});

// Automatically attach the auth token to every request instead of
// each page manually reading localStorage and setting the header
// (which previously led to inconsistent "Bearer <token>" vs raw
// token headers scattered across the app).
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// If the token is invalid/expired, clear it and send the user back
// to login instead of leaving the app stuck on a broken session.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
