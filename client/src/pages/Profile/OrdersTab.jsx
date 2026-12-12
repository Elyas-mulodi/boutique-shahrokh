import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, PackageOpen, ImageOff, Trash2 } from "lucide-react";
import { getMyOrders, deleteOrder } from "../../services/orderApi";
import ErrorState from "../../components/ErrorState";

const statusMap = {
  pending_payment: {
    label: "در انتظار پرداخت",
    className: "bg-ink/5 text-ink/70",
    dot: "bg-ink/40",
  },
  processing: {
    label: "در حال پردازش",
    className: "bg-blue/10 text-blue",
    dot: "bg-blue",
  },
  shipped: {
    label: "ارسال شده",
    className: "bg-blue/10 text-blue",
    dot: "bg-blue",
  },
  delivered: {
    label: "تحویل شده",
    className: "bg-ink text-paper",
    dot: "bg-paper",
  },
  canceled: {
    label: "لغو شده",
    className: "bg-red-50 text-red-600",
    dot: "bg-red-500",
  },
};

const steps = ["pending_payment", "processing", "shipped", "delivered"];

function OrdersSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-5 rounded-[1.75rem] bg-ink/[0.05] p-6">
          <div className="flex justify-between">
            <div className="h-5 w-1/4 rounded-full bg-ink/10" />
            <div className="h-7 w-28 rounded-full bg-ink/10" />
          </div>
          <div className="flex gap-1.5">
            {steps.map((s) => (
              <div key={s} className="h-1 flex-1 rounded-full bg-ink/10" />
            ))}
          </div>
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="h-[4.5rem] w-14 rounded-2xl bg-ink/10" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Thumb({ item, className }) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-ink/5 ${className}`}
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      ) : (
        <ImageOff size={16} className="text-ink/25" />
      )}
    </div>
  );
}

function OrderCard({ order, onDeleted }) {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const status = statusMap[order.status] || statusMap.pending_payment;
  const shown = order.items.slice(0, 4);
  const extra = order.items.length - shown.length;
  const canDelete = order.paymentStatus !== "paid";
  const filled = Math.max(steps.indexOf(order.status), 0) + 1;

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteOrder(order._id);
      onDeleted(order._id);
    } catch (err) {
      setDeleteError(err?.response?.data?.message || "خطا در حذف سفارش");
      setDeleting(false);
      setConfirming(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-ink/10">
      <div className="p-5 md:p-6">
        {/* بالا: شماره و وضعیت */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-heading text-lg font-bold text-ink">
              <span dir="ltr">#{order._id.slice(-6).toUpperCase()}</span>
            </p>
            <p className="mt-1 font-body text-xs text-ink/50">
              {new Date(order.createdAt).toLocaleDateString("fa-IR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-body text-xs font-bold ${status.className}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        {/* نوار پیشرفت */}
        {order.status !== "canceled" && (
          <div className="mt-5 flex gap-1.5" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors ${i < filled ? "bg-ink" : "bg-ink/10"}`}
              />
            ))}
          </div>
        )}

        {/* تصاویر روی هم + مبلغ */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center">
            {shown.map((item, i) => (
              <Thumb
                key={i}
                item={item}
                className="h-[4.5rem] w-14 rounded-2xl ring-2 ring-paper"
                // هر تصویر کمی روی قبلی می‌نشیند
                style={{ marginInlineStart: i ? -14 : 0 }}
              />
            ))}
            {extra > 0 && (
              <div
                className="flex h-[4.5rem] w-14 items-center justify-center rounded-2xl bg-ink/5 font-body text-sm text-ink/60 ring-2 ring-paper"
                style={{ marginInlineStart: -14 }}
              >
                +{extra.toLocaleString("fa-IR")}
              </div>
            )}
          </div>

          <div className="text-left">
            <p className="font-body text-xs text-ink/45">مبلغ کل</p>
            <p className="mt-0.5 font-heading text-base font-bold text-ink">
              {order.totalAmount.toLocaleString("fa-IR")}{" "}
              <span className="font-body text-xs font-normal text-ink/50">
                تومان
              </span>
            </p>
          </div>
        </div>

        {/* اقدام‌ها */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex items-center gap-1.5 rounded-full bg-ink/5 px-4 py-2 font-body text-sm text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            جزئیات سفارش
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} strokeWidth={1.5} />
            </motion.span>
          </button>

          {canDelete &&
            (confirming ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-body text-sm text-ink/70">
                  این سفارش حذف شود؟
                </span>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="rounded-full bg-red-500 px-4 py-2 font-body text-sm font-bold text-paper transition-colors hover:bg-red-600 disabled:opacity-50"
                >
                  {deleting ? "در حال حذف…" : "بله، حذف"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  disabled={deleting}
                  className="rounded-full bg-ink/5 px-4 py-2 font-body text-sm text-ink transition-colors hover:bg-ink/10 disabled:opacity-50"
                >
                  انصراف
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="flex items-center gap-1.5 rounded-full px-3 py-2 font-body text-sm text-ink/50 transition-colors hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={15} strokeWidth={1.5} />
                حذف سفارش
              </button>
            ))}
        </div>
        {deleteError && (
          <p className="mt-3 font-body text-sm text-red-600">{deleteError}</p>
        )}
      </div>

      {/* جزئیات */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-5 bg-ink/[0.03] p-5 md:p-6">
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3.5 font-body text-sm"
                  >
                    <Thumb
                      item={item}
                      className="h-14 w-11 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-ink">{item.name}</p>
                      <p className="mt-0.5 text-xs text-ink/50">
                        سایز {item.size} • {item.color} •{" "}
                        {item.quantity.toLocaleString("fa-IR")} عدد
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-ink">
                      {(item.price * item.quantity).toLocaleString("fa-IR")}{" "}
                      تومان
                    </span>
                  </div>
                ))}
              </div>

              {(order.shippingMethod ||
                order.shippingCost > 0 ||
                order.discountAmount > 0) && (
                <div className="space-y-2 border-t border-ink/10 pt-4">
                  {order.shippingMethod?.type === "courier" ? (
                    <div className="font-body text-sm text-ink/70">
                      <div className="flex justify-between">
                        <span>هزینه ارسال</span>
                        <span>با پیک، هنگام تحویل</span>
                      </div>
                      {order.shippingMethod.message && (
                        <p className="mt-1.5 text-xs leading-6 text-ink/50">
                          {order.shippingMethod.message}
                        </p>
                      )}
                    </div>
                  ) : order.shippingMethod?.type === "carrier" ? (
                    <div className="flex justify-between font-body text-sm text-ink/70">
                      <span>ارسال با {order.shippingMethod.carrierName}</span>
                      <span>
                        {order.shippingCost > 0
                          ? `${order.shippingCost.toLocaleString("fa-IR")} تومان`
                          : "رایگان"}
                      </span>
                    </div>
                  ) : (
                    order.shippingCost > 0 && (
                      <div className="flex justify-between font-body text-sm text-ink/70">
                        <span>هزینه ارسال</span>
                        <span>
                          {order.shippingCost.toLocaleString("fa-IR")} تومان
                        </span>
                      </div>
                    )
                  )}

                  {order.discountAmount > 0 && (
                    <div className="flex justify-between font-body text-sm text-blue">
                      <span>
                        تخفیف {order.couponCode ? `(${order.couponCode})` : ""}
                      </span>
                      <span>
                        - {order.discountAmount.toLocaleString("fa-IR")} تومان
                      </span>
                    </div>
                  )}
                </div>
              )}

              {order.trackingCode && (
                <div className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 font-body text-sm text-ink/70 ring-1 ring-ink/10">
                  <span>کد رهگیری مرسوله</span>
                  <span dir="ltr" className="font-bold text-ink">
                    {order.trackingCode}
                  </span>
                </div>
              )}

              <div className="border-t border-ink/10 pt-4">
                <p className="mb-1.5 font-body text-xs text-ink/50">
                  آدرس تحویل
                </p>
                <p className="font-body text-sm leading-7 text-ink">
                  {order.address.province}، {order.address.city}،{" "}
                  {order.address.fullAddress}
                </p>
                <p className="mt-1 font-body text-xs text-ink/50">
                  {order.address.receiverName} •{" "}
                  <span dir="ltr">{order.address.receiverPhone}</span> • کد پستی{" "}
                  {order.address.postalCode}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");

  const fetchOrders = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await getMyOrders();
      setOrders(res.data.data);
      setStatus("succeeded");
    } catch {
      setStatus("failed");
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleDeleted = (id) =>
    setOrders((list) => list.filter((o) => o._id !== id));

  if (status === "loading") return <OrdersSkeleton />;
  if (status === "failed")
    return (
      <ErrorState message="خطا در دریافت سفارش‌ها" onRetry={fetchOrders} />
    );

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 rounded-[1.75rem] bg-ink/[0.03] px-6 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-paper ring-1 ring-ink/10">
          <PackageOpen size={30} strokeWidth={1.25} className="text-ink/40" />
        </div>
        <div>
          <p className="font-heading text-lg text-ink">
            هنوز سفارشی ثبت نکرده‌اید
          </p>
          <p className="mt-1.5 font-body text-sm text-ink/50">
            اولین سفارش شما همین‌جا نمایش داده می‌شود.
          </p>
        </div>
        <Link
          to="/products"
          className="rounded-full bg-ink px-7 py-3 font-body text-sm font-bold text-paper transition-colors hover:bg-blue focus-visible:bg-blue focus-visible:outline-none"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence initial={false}>
        {orders.map((order) => (
          <motion.div
            key={order._id}
            layout
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <OrderCard order={order} onDeleted={handleDeleted} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default OrdersTab;
