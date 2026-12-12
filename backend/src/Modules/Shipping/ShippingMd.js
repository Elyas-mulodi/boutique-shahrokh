import mongoose from "mongoose";

const { Schema } = mongoose;

export const DEFAULT_LOCAL_MESSAGE =
  "ارسال سفارش‌های مشهد با پیک انجام می‌شود. هزینه‌ی پیک بر اساس منطقه متفاوت است و هنگام تحویل درب منزل با شماست؛ یا می‌توانید خودتان پیک بگیرید و با فروشگاه هماهنگ کنید.";

const carrierSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  cost: { type: Number, min: 0, default: 0 },
  freeThreshold: { type: Number, min: 0, default: 0 }, 
  deliveryTime: { type: String, trim: true, maxlength: 60, default: "" },
  enabled: { type: Boolean, default: true },
  note: { type: String, trim: true, maxlength: 200, default: "" },
});

const shippingConfigSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },

    localCity: { type: String, trim: true, maxlength: 60, default: "مشهد" },
    localProvince: { type: String, trim: true, maxlength: 60, default: "خراسان رضوی" },
    localTitle: { type: String, trim: true, maxlength: 80, default: "ارسال با پیک" },
    localTime: { type: String, trim: true, maxlength: 60, default: "۲ تا ۳ روز" },
    localMessage: { type: String, trim: true, maxlength: 1000, default: DEFAULT_LOCAL_MESSAGE },

    carriers: { type: [carrierSchema], default: [] },

    updatedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("ShippingConfig", shippingConfigSchema);
