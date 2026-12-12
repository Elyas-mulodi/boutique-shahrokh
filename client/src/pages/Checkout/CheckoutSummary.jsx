import { formatToman } from "../../constants/storeInfo";

const shippingText = (info) => {
  switch (info.kind) {
    case "courier":
      return "با پیک، هنگام تحویل";

    case "carrier":
      return info.cost === 0 ? "رایگان" : formatToman(info.cost);

    case "choose":
      return "پس از انتخاب روش ارسال";

    case "unavailable":
      return "غیرقابل ارسال";

    default:
      return "با وارد کردن شهر مشخص می‌شود";
  }
};

function CheckoutSummary({
  items = [],
  discountAmount = 0,
  shippingInfo = {},
}) {
  const rawTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const shippingCost = shippingInfo.cost ?? 0;

  const payable = rawTotal - discountAmount + shippingCost;

  const known =
    shippingInfo.kind === "courier" || shippingInfo.kind === "carrier";

  return (
    <div className="space-y-2.5 text-sm font-body">
      {/* جمع جزء */}
      <div className="flex justify-between text-ink/60">
        <span>جمع جزء</span>
        <span>{formatToman(rawTotal)}</span>
      </div>

      {/* تخفیف */}
      {discountAmount > 0 && (
        <div className="flex justify-between text-blue">
          <span>تخفیف</span>
          <span>- {formatToman(discountAmount)}</span>
        </div>
      )}

      {/* هزینه ارسال */}
      <div className="flex justify-between gap-3 text-ink/60">
        <span className="shrink-0">هزینه ارسال</span>

        <span className={`text-end ${known ? "" : "text-xs text-ink/40"}`}>
          {shippingText(shippingInfo)}
        </span>
      </div>

      {/* اطلاعات شرکت حمل‌ونقل */}
      {shippingInfo.kind === "carrier" && (
        <p className="text-xs text-ink/40 text-start">
          ارسال با {shippingInfo.carrier?.name}
          {shippingInfo.carrier?.deliveryTime
            ? ` • ${shippingInfo.carrier.deliveryTime}`
            : ""}
        </p>
      )}

      {/* توضیحات پیک */}
      {shippingInfo.kind === "courier" && (
        <p className="text-xs leading-6 text-ink/40 text-start">
          هزینه‌ی پیک به مبلغ بالا اضافه نشده و هنگام تحویل با شماست (یا با
          فروشگاه هماهنگ کنید).
        </p>
      )}

      {/* مبلغ نهایی */}
      <div className="border-t border-ink/10 pt-2.5 flex justify-between font-heading font-bold text-ink text-base">
        <span>مبلغ قابل پرداخت</span>
        <span>{formatToman(payable)}</span>
      </div>

      {!known && (
        <p className="text-xs text-ink/40">
          مبلغ نهایی پس از مشخص شدن روش ارسال تعیین می‌شود.
        </p>
      )}
    </div>
  );
}

export default CheckoutSummary;
