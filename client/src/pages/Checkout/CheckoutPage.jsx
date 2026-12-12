import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getMe } from "../../services/userApi";
import { createOrder } from "../../services/orderApi";
import { getShippingConfig } from "../../services/shippingApi";
import { fetchCart } from "../../redux/slices/cartSlice";
import { resolveShipping } from "../../utils/shipping";
import ErrorState from "../../components/ErrorState";
import AddressForm from "./AddressForm";
import CouponInput from "./CouponInput";
import CheckoutSummary from "./CheckoutSummary";
import ShippingMethodSection from "./ShippingMethodSection";
const emptyAddress = {
  receiverName: "",
  receiverPhone: "",
  province: "",
  city: "",
  fullAddress: "",
  postalCode: "",
};

function CheckoutSkeleton() {
  return (
    <div className="py-8 md:py-10 animate-pulse">
      <div className="h-7 w-40 bg-ink/10 rounded mb-8" />
      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-6">
          <div className="h-80 rounded-2xl bg-ink/10" />
          <div className="h-32 rounded-2xl bg-ink/10" />
        </div>
        <div className="h-64 rounded-2xl bg-ink/10" />
      </div>
    </div>
  );
}

function CheckoutPage() {
  const dispatch = useDispatch();
  const { items, status: cartStatus } = useSelector((state) => state.cart);

  const [address, setAddress] = useState(emptyAddress);
  const [useDefaultAddress, setUseDefaultAddress] = useState(false);
  const [defaultAddress, setDefaultAddress] = useState(null);
  const [coupon, setCoupon] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const [shippingConfig, setShippingConfig] = useState(null);
  const [configRetry, setConfigRetry] = useState(0);
  const [carrierId, setCarrierId] = useState("");

  useEffect(() => {
    dispatch(fetchCart());
    getMe()
      .then((res) => {
        const saved = res.data.data.defaultAddress;
        if (saved) {
          setDefaultAddress(saved);
          setUseDefaultAddress(true);
          setAddress(saved);
        }
      })
      .catch(() => {});
  }, [dispatch]);

  // تنظیمات ارسال (شهر فروشگاه، پیام پیک، شرکت‌های حمل) یک‌بار گرفته می‌شود؛ محاسبه سمت کلاینت است
  useEffect(() => {
    getShippingConfig()
      .then((res) => setShippingConfig(res.data.data))
      .catch(() => setShippingConfig(null));
  }, [configRetry]);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );

  // اگر فقط یک شرکت فعال است خودکار انتخاب می‌شود؛ با تغییر شهر، انتخاب نامعتبر پاک می‌شود
  useEffect(() => {
    const list = shippingConfig?.carriers ?? [];
    if (list.length === 1) setCarrierId(list[0]._id);
    else setCarrierId((prev) => (list.some((c) => c._id === prev) ? prev : ""));
  }, [shippingConfig, address.province, address.city]);

  const shippingInfo = useMemo(
    () =>
      resolveShipping({
        config: shippingConfig,
        province: address.province,
        city: address.city,
        carrierId,
        subtotal,
      }),
    [shippingConfig, address.province, address.city, carrierId, subtotal],
  );

  const shippingReady =
    shippingInfo.kind === "courier" || shippingInfo.kind === "carrier";

  const handleToggleDefault = (checked) => {
    setUseDefaultAddress(checked);
    setAddress(checked && defaultAddress ? defaultAddress : emptyAddress);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shippingReady) {
      setSubmitError(
        shippingInfo.kind === "choose"
          ? "لطفاً روش ارسال را انتخاب کنید."
          : "ارسال به شهر انتخاب‌شده ممکن نیست؛ شهر دیگری را وارد کنید.",
      );
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await createOrder({
        address,
        couponCode: coupon?.code,
        ...(shippingInfo.kind === "carrier" ? { carrierId } : {}),
      });
      window.location.href = res.data.data.paymentUrl;
    } catch (err) {
      const data = err?.response?.data;
      setSubmitError(
        data?.errors?.[0]?.message || data?.message || "خطا در ثبت سفارش",
      );
      setSubmitting(false);
    }
  };

  const retryConfig = useCallback(() => setConfigRetry((n) => n + 1), []);

  if (cartStatus === "loading" || cartStatus === "idle")
    return <CheckoutSkeleton />;

  if (cartStatus === "failed") {
    return (
      <div className="py-16">
        <ErrorState
          message="خطا در دریافت سبد خرید"
          onRetry={() => dispatch(fetchCart())}
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center text-center gap-4">
        <p className="font-body text-ink/60">سبد خرید شما خالی است</p>
        <Link
          to="/products"
          className="bg-ink text-paper font-body font-bold px-6 py-2.5 rounded-full hover:bg-blue transition-colors"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-10">
      <h1 className="font-heading text-ink text-2xl font-bold mb-8">
        تکمیل خرید
      </h1>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-ink/5 rounded-2xl p-6">
            <h2 className="font-heading font-bold text-ink mb-4">
              آدرس تحویل سفارش
            </h2>

            {defaultAddress && (
              <label className="flex items-center gap-2 mb-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useDefaultAddress}
                  onChange={(e) => handleToggleDefault(e.target.checked)}
                  className="w-4 h-4 accent-blue"
                />
                <span className="font-body text-sm text-ink">
                  استفاده از آدرس قبلی
                </span>
              </label>
            )}

            <AddressForm address={address} onChange={setAddress} />
          </div>

          {/* بعد از آدرس: روش و هزینه‌ی ارسال بر اساس شهر مقصد */}
          <ShippingMethodSection
            config={shippingConfig}
            info={shippingInfo}
            subtotal={subtotal}
            carrierId={carrierId}
            onSelect={setCarrierId}
            onRetry={retryConfig}
          />

          <div className="bg-ink/5 rounded-2xl p-6">
            <h2 className="font-heading font-bold text-ink mb-4">کد تخفیف</h2>
            <CouponInput
              appliedCoupon={coupon}
              onApplied={setCoupon}
              onRemoved={() => setCoupon(null)}
            />
          </div>
        </div>

        <div>
          <div className="bg-ink/5 rounded-2xl p-6 sticky top-24">
            <h3 className="font-heading text-ink font-bold mb-4">
              خلاصه سفارش
            </h3>
            <CheckoutSummary
              items={items}
              discountAmount={coupon?.discountAmount || 0}
              shippingInfo={shippingInfo}
            />

            {submitError && (
              <p className="text-sm font-body text-red-500 mt-4">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !shippingReady}
              className="w-full mt-6 bg-ink text-paper font-body font-bold py-3.5 rounded-full hover:bg-blue transition-colors disabled:opacity-50"
            >
              {submitting ? "در حال انتقال به درگاه..." : "پرداخت و ثبت سفارش"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;
