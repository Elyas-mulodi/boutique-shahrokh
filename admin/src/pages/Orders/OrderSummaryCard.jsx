import Card from "../../components/ui/Card";
import { formatToman } from "../../utils/format";

const ZONES = { mashhad: "مشهد", other: "سایر شهرها" };

function Row({ label, children, tone = "text-ink" }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 text-sm">
      <span className="text-ink/50">{label}</span>
      <span className={`font-bold ${tone}`}>{children}</span>
    </div>
  );
}

function ShippingRow({ order }) {
  const method = order.shippingMethod;
  const shipping = order.shippingCost || 0;

  // پیک داخل شهر: هزینه جزو مبلغ سفارش نیست
  if (method?.type === "courier") {
    return <Row label="هزینه ارسال (پیک)">با پیک، هنگام تحویل</Row>;
  }

  // شرکت حمل انتخاب‌شده: اسم شرکت + هزینه یا «رایگان»
  if (method?.type === "carrier") {
    return (
      <Row
        label={`هزینه ارسال (${method.carrierName})`}
        tone={shipping === 0 ? "text-blue" : "text-ink"}
      >
        {shipping === 0 ? "رایگان" : formatToman(shipping)}
      </Row>
    );
  }

  // سفارش‌های قدیمی (قبل از انتخاب شرکت حمل)
  const zone = ZONES[order.shippingZone];
  if (shipping > 0)
    return (
      <Row label={`هزینه ارسال${zone ? ` (${zone})` : ""}`}>
        {formatToman(shipping)}
      </Row>
    );
  return null;
}

function OrderSummaryCard({ order }) {
  const itemsTotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discount = order.discountAmount || 0;
  const shipping = order.shippingCost || 0;
  // اختلاف احتمالی سفارش‌های خیلی قدیمی؛ مبلغ نهایی همیشه مقدار ثبت‌شده است
  const other = order.totalAmount - (itemsTotal - discount + shipping);

  return (
    <Card>
      <h3 className="mb-3 font-heading font-bold text-ink">خلاصه مبالغ</h3>

      <Row label="جمع کالاها">{formatToman(itemsTotal)}</Row>
      {discount > 0 && (
        <Row
          label={`تخفیف${order.couponCode ? ` (${order.couponCode})` : ""}`}
          tone="text-blue"
        >
          - {formatToman(discount)}
        </Row>
      )}
      <ShippingRow order={order} />
      {other !== 0 && <Row label="سایر">{formatToman(other)}</Row>}

      <div className="mt-2 flex items-center justify-between gap-3 border-t border-ink/10 pt-3">
        <span className="font-bold text-ink">مبلغ نهایی</span>
        <span className="font-heading text-lg font-bold text-ink">
          {formatToman(order.totalAmount)}
        </span>
      </div>

      {order.shippingMethod?.type === "courier" && (
        <p className="mt-3 text-xs leading-6 text-ink/50">
          مبلغ نهایی شامل هزینه‌ی پیک نیست و درب منزل از مشتری گرفته می‌شود.
        </p>
      )}
    </Card>
  );
}

export default OrderSummaryCard;
