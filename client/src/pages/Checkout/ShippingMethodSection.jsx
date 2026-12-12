import { Bike, Info, TriangleAlert, Truck } from "lucide-react";
import { formatToman } from "../../constants/storeInfo";

const Shell = ({ children }) => (
  <div className="bg-ink/5 rounded-2xl p-6">
    <h2 className="font-heading font-bold text-ink mb-4">روش ارسال</h2>
    {children}
  </div>
);

const priceOf = (carrier, subtotal) =>
  carrier.freeThreshold > 0 && subtotal >= carrier.freeThreshold
    ? "رایگان"
    : formatToman(carrier.cost);

function ShippingMethodSection({
  config,
  info,
  subtotal,
  carrierId,
  onSelect,
  onRetry,
}) {
  if (!config) {
    return (
      <Shell>
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-6 text-red-600 font-body"
        >
          <TriangleAlert size={16} className="mt-0.5 shrink-0" />
          <span className="flex-1">دریافت اطلاعات ارسال با خطا مواجه شد.</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="font-bold underline"
            >
              تلاش دوباره
            </button>
          )}
        </div>
      </Shell>
    );
  }

  if (info.kind === "pending") {
    return (
      <Shell>
        <p className="flex items-start gap-2.5 font-body text-sm leading-7 text-ink/60">
          <Truck size={17} className="mt-1 shrink-0 text-blue" />
          پس از وارد کردن استان و شهر در بخش آدرس، روش و هزینه‌ی ارسال نمایش
          داده می‌شود.
        </p>
      </Shell>
    );
  }

  if (info.kind === "courier") {
    return (
      <Shell>
        <div className="rounded-2xl bg-paper p-4 ring-1 ring-blue/30">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
              <Bike size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading font-bold text-ink">
                {config.localTitle}
              </p>
              {config.localTime && (
                <p className="font-body text-xs text-ink/50">
                  زمان تحویل: {config.localTime}
                </p>
              )}
            </div>
            <span className="rounded-full bg-blue/10 px-3 py-1 font-body text-xs font-bold text-blue">
              هزینه جدا
            </span>
          </div>
          <p className="mt-3 flex items-start gap-2 font-body text-sm leading-7 text-ink/70">
            <Info size={16} className="mt-1.5 shrink-0 text-blue" />
            {config.localMessage}
          </p>
          <p className="mt-2 font-body text-xs text-ink/50">
            هزینه‌ی پیک به مبلغ سفارش اضافه نمی‌شود.
          </p>
        </div>
      </Shell>
    );
  }

  if (info.kind === "unavailable") {
    return (
      <Shell>
        <p
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-body text-sm leading-7 text-red-600"
        >
          <TriangleAlert size={16} className="mt-1.5 shrink-0" />
          ارسال به این شهر در حال حاضر ممکن نیست. لطفاً با فروشگاه تماس بگیرید.
        </p>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="mb-4 font-body text-sm text-ink/60">
        برای ارسال به{" "}
        {config.carriers.length > 1
          ? "این شهر، یکی از شرکت‌های حمل"
          : "این شهر، شرکت حمل"}{" "}
        را انتخاب کنید:
      </p>

      <div role="radiogroup" aria-label="روش ارسال" className="space-y-3">
        {config.carriers.map((c) => {
          const selected = c._id === carrierId;
          return (
            <button
              key={c._id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelect(c._id)}
              className={`w-full rounded-2xl p-4 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue ${
                selected
                  ? "bg-paper ring-2 ring-blue"
                  : "bg-paper ring-1 ring-ink/10 hover:ring-ink/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    selected ? "border-blue" : "border-ink/25"
                  }`}
                >
                  {selected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-blue" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-heading font-bold text-ink">{c.name}</p>
                  {c.deliveryTime && (
                    <p className="font-body text-xs text-ink/50">
                      زمان تحویل: {c.deliveryTime}
                    </p>
                  )}
                </div>
                <span
                  className={`whitespace-nowrap font-body text-sm font-bold ${
                    priceOf(c, subtotal) === "رایگان" ? "text-blue" : "text-ink"
                  }`}
                >
                  {priceOf(c, subtotal)}
                </span>
              </div>

              {c.note && (
                <p className="mt-2 ps-8 font-body text-xs leading-6 text-ink/50">
                  {c.note}
                </p>
              )}

              {c.freeThreshold > 0 && subtotal < c.freeThreshold && (
                <p className="mt-2 ps-8 font-body text-xs text-blue">
                  ارسال رایگان با {c.name} برای خرید بالای{" "}
                  {formatToman(c.freeThreshold)}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

export default ShippingMethodSection;
