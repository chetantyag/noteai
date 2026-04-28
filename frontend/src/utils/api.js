import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.error || err.message || "Something went wrong.";
    return Promise.reject(new Error(message));
  }
);

export const notesApi = {
  generate: (topic, format, depth) =>
    api.post("/notes/generate", { topic, format, depth }),

  getAll: () => api.get("/notes"),

  getById: (id) => api.get(`/notes/${id}`),

  delete: (id) => api.delete(`/notes/${id}`),
};

export const historyApi = {
  get: (limit = 10) => api.get(`/history?limit=${limit}`),
  clear: () => api.delete("/history"),
};

export default api;
