import axiosInstance from "./axiosInstance";

// عمومی: برای صفحه‌ی تکمیل خرید
export const getShippingConfig = () => axiosInstance.get("/shipping/config");

// ادمین
export const getAdminShipping = () => axiosInstance.get("/shipping/admin");
export const saveAdminShipping = (payload) => axiosInstance.put("/shipping/admin", payload);