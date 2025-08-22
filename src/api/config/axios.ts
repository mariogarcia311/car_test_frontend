import axios from "axios";
import { toast } from "react-toastify";
import { useAuthStore } from "@/stores/useAuthStore";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  timeout: 1000 * 60 * 4, // 4 minutos
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Error en la solicitud:", error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("Error en la respuesta:", {
      response: error,
      status: error.response?.status,
    });

    let errorMessage = "Ha ocurrido un error inesperado";

    if (error.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error.response?.data?.error) {
      errorMessage = error.response.data.error;
    } else if (error.message) {
      errorMessage = error.message;
    }

    toast.error(errorMessage, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }

    if (
      error.response?.data?.error &&
      typeof error.response.data.error === "object"
    ) {
      error.response.data = error.response.data.error;
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
