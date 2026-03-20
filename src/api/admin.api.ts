import apiClient from "@/api/axios";

export const getAdminDashboard = async () => {
   
  const res = await apiClient.get("/admin/dashboard");
 
  return res.data.data;
};

export const getAllOrders = async () => {
  const res = await apiClient.get("/orders/all");
  return res.data.data;
};


export const getAllFarmers = async () => {
  const res = await apiClient.get("/farmer/all");
  return res.data.data;
};

export const blockUser = async ({ userId, isBlocked }: { userId: string; isBlocked: boolean }) => {
  console.log("user id check",userId)
  const res = await apiClient.patch(`/admin/users/${userId}/block`, { isBlocked });
  return res.data.data;
};

export const getAllBuyers = async () => {
  const res = await apiClient.get("/buyer/all");
  return res.data.data;
};