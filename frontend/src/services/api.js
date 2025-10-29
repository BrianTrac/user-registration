import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// API Services
export const authService = {
  register: async (data) => {
    const response = await api.post("/user/register", data);
    return response.data;
  },
};

export default api;
