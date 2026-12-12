import { z } from "zod";

const money = z
  .number({ invalid_type_error: "مبلغ را به‌صورت عدد وارد کنید" })
  .int("مبلغ باید عدد صحیح باشد")
  .min(0, "مبلغ نمی‌تواند منفی باشد")
  .max(1_000_000_000, "مبلغ بیش از حد مجاز است");

const carrierSchema = z.object({
  _id: z.string().optional(), 
  name: z
    .string()
    .trim()
    .min(2, "نام شرکت حمل را وارد کنید")
    .max(60, "نام شرکت حمل خیلی طولانی است"),
  cost: money,
  freeThreshold: money,
  deliveryTime: z.string().trim().max(60, "زمان تحویل حداکثر ۶۰ کاراکتر باشد").default(""),
  enabled: z.boolean(),
  note: z.string().trim().max(200, "توضیح حداکثر ۲۰۰ کاراکتر باشد").default(""),
});

export const saveShippingSchema = z.object({
  localCity: z.string().trim().min(2, "نام شهر را وارد کنید").max(60),
  localProvince: z.string().trim().max(60).default(""),
  localTitle: z.string().trim().min(2, "عنوان را وارد کنید").max(80),
  localTime: z.string().trim().max(60).default(""),
  localMessage: z
    .string()
    .trim()
    .min(5, "متن پیام را بنویسید")
    .max(1000, "متن پیام حداکثر ۱۰۰۰ کاراکتر باشد"),
  carriers: z.array(carrierSchema).max(15, "حداکثر ۱۵ شرکت حمل"),
});
