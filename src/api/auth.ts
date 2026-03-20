import apiClient from "./axios";

export const loginAdmin = async (credentials: { email: string; password: string }) => {
  const res = await apiClient.post("/user/login", credentials);
  return res.data; // ← .data.data nahi
};

export const logoutAdmin = async () => {
  await apiClient.post("/auth/logout");
};