import express from "express";
import { protect, authorize } from "../../Middlewares/auth.js";
import validate from "../../Middlewares/validate.js";
import { getPublicShippingConfig, getAdminShippingConfig, saveAdminShippingConfig } from "./ShippingCn.js";
import { saveShippingSchema } from "./ShippingVl.js";

const router = express.Router();

router.get("/config", getPublicShippingConfig);

router.get("/admin", protect, authorize("admin"), getAdminShippingConfig);
router.put("/admin", protect, authorize("admin"), validate(saveShippingSchema), saveAdminShippingConfig);

export default router;

// در فایل اصلی سرور، مثل بقیه‌ی روت‌ها ثبت کن (همان پیشوندی که برای orders استفاده می‌کنی):
//   import shippingRoutes from "./Modules/Shipping/ShippingRoutes.js";
//   app.use("/api/v1/shipping", shippingRoutes);