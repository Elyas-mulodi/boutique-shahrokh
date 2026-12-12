import asyncHandler from "../../Utils/asyncHandler.js";
import ApiResponse from "../../Utils/ApiResponse.js";
import ShippingConfig from "./ShippingMd.js";
import { getShippingConfigDoc, toPublicConfig } from "./ShippingHelper.js";

// ---------- عمومی: برای صفحه‌ی تکمیل خرید ----------
export const getPublicShippingConfig = asyncHandler(async (req, res) => {
  const cfg = await getShippingConfigDoc();
  new ApiResponse(200, toPublicConfig(cfg), "تنظیمات ارسال").send(res);
});

// ---------- ادمین ----------
export const getAdminShippingConfig = asyncHandler(async (req, res) => {
  const cfg = await getShippingConfigDoc();
  new ApiResponse(200, cfg, "تنظیمات ارسال").send(res);
});

export const saveAdminShippingConfig = asyncHandler(async (req, res) => {
  await getShippingConfigDoc();

  const { localCity, localProvince, localTitle, localTime, localMessage, carriers } = req.body;

  const cfg = await ShippingConfig.findOneAndUpdate(
    { key: "main" },
    {
      $set: {
        localCity,
        localProvince,
        localTitle,
        localTime,
        localMessage,
        carriers,
        updatedBy: req.user._id,
      },
    },
    { new: true, runValidators: true }
  ).lean();

  new ApiResponse(200, cfg, "تنظیمات ارسال ذخیره شد").send(res);
});