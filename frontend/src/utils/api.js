import axios from "axios";

const api = axios.create({
<<<<<<< HEAD
  baseURL: "/api",
=======
  baseURL: "https://kriya-production-75bc.up.railway.app/api",
>>>>>>> 139fa618a66fc91aeb1c96cc7f27097a2e318bda
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tf_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally - auto logout
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("tf_token");
      localStorage.removeItem("tf_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
<<<<<<< HEAD
  }
=======
  },
>>>>>>> 139fa618a66fc91aeb1c96cc7f27097a2e318bda
);

export default api;
