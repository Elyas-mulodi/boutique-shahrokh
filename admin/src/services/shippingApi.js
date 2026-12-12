
import axiosInstance from "./axiosInstance";

export const getAdminShipping = async () => (await axiosInstance.get("/shipping/admin")).data.data;
export const saveAdminShipping = async (payload) => (await axiosInstance.put("/shipping/admin", payload)).data;