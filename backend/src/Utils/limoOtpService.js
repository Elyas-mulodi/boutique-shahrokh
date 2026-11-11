
import env from "../Config/env.js";

const LIMO_BASE = "https://api.limosms.com/api";

const getHeaders = () => {
  const apiKey = env.LIMOSMS_API_KEY;

  if (!apiKey) {
    throw new Error("LIMOSMS_API_KEY تنظیم نشده است");
  }

  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    ApiKey: apiKey,
  };
};

async function limoRequest(endpoint, payload) {
  const response = await fetch(`${LIMO_BASE}/${endpoint}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  const raw = await response.text();

  let data;

  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("پاسخ نامعتبر از سرویس پیامک دریافت شد");
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `خطای سرویس پیامک: ${response.status}`
    );
  }

  return data;
}

export const requestLimoOtp = async (phone) => {
  try {
    const data = await limoRequest("sendcode", {
      Mobile: phone,
      Footer: "بوتیک شاهرخ",
    });

    if (data?.success !== true) {
      throw new Error(
        data?.message || "ارسال کد تایید ناموفق بود"
      );
    }

    return true;
  } catch (error) {
    console.error("LimoSMS send error:", error.message);

    throw new Error(
      "ارسال کد تایید انجام نشد؛ لطفاً دوباره تلاش کنید"
    );
  }
};

export const verifyLimoOtp = async (phone, code) => {
  try {
    const data = await limoRequest("checkcode", {
      Mobile: phone,
      Code: String(code),
    });

    return data?.success === true;
  } catch (error) {
    console.error("LimoSMS verify error:", error.message);

    throw new Error(
      "ارتباط با سرویس تایید پیامک برقرار نشد"
    );
  }
};
