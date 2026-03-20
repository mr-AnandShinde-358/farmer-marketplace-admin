import { getToken } from "@/store/auth";
import axios from "axios"
const BASE_URL = "https://farmer-marketplace-backend-production.up.railway.app/api/v1";


const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default apiClient;