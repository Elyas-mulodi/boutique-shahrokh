import { Bike, Truck } from "lucide-react";
import Card from "../../components/ui/Card";
import { formatToman } from "../../utils/format";

function OrderShippingCard({ order }) {
  const m = order.shippingMethod;
  const Icon = m?.type === "courier" ? Bike : Truck;

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue/10 text-blue">
          <Icon size={18} />
        </span>
        <h3 className="font-heading font-bold text-ink">روش ارسال</h3>
      </div>

      {!m ? (
        <p className="text-sm text-ink/60">
          {order.shippingCost > 0 ? `هزینه‌ی ارسال: ${formatToman(order.shippingCost)}` : "اطلاعات روش ارسال ثبت نشده است (سفارش قدیمی)."}
        </p>
      ) : m.type === "courier" ? (
        <div className="space-y-2 text-sm">
          <p className="font-bold text-ink">ارسال با پیک (داخل شهر)</p>
          <p className="rounded-xl bg-orange-50 px-3 py-2 text-xs leading-6 text-orange-800">
            هزینه‌ی پیک جزو مبلغ سفارش نیست؛ هنگام تحویل با مشتری است یا باید با او هماهنگ کنید.
          </p>
          {m.deliveryTime && <p className="text-xs text-ink/50">زمان تحویل: {m.deliveryTime}</p>}
          {m.message && <p className="text-xs leading-6 text-ink/50">پیامی که مشتری دیده: {m.message}</p>}
        </div>
      ) : (
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink/60">شرکت حمل</dt>
            <dd className="font-bold text-ink">{m.carrierName}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/60">هزینه‌ی ارسال</dt>
            <dd className="text-ink">{order.shippingCost > 0 ? formatToman(order.shippingCost) : "رایگان"}</dd>
          </div>
          {m.deliveryTime && (
            <div className="flex justify-between">
              <dt className="text-ink/60">زمان تحویل</dt>
              <dd className="text-ink">{m.deliveryTime}</dd>
            </div>
          )}
        </dl>
      )}
    </Card>
  );
}

export default OrderShippingCard;