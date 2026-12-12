import { useMemo, useState } from "react";
import { Bike, Plus, RefreshCw, Save, Trash2, Truck } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useToast } from "../../components/toast/ToastContext";
import { useAsync } from "../../hooks/useAsync";
import {
  getAdminShipping,
  saveAdminShipping,
} from "../../services/shippingApi";
import { getErrorMessage } from "../../utils/error";
import { formatToman } from "../../utils/format";

const INPUT =
  "w-full rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-blue";

const FIELD_LABEL = "mb-1.5 block text-xs text-ink/60";

const Field = ({ label, hint, error, children }) => (
  <div>
    <label className={FIELD_LABEL}>{label}</label>
    {children}
    {hint && !error && (
      <p className="mt-1 text-[11px] leading-5 text-ink/40">{hint}</p>
    )}
    {error && <p className="mt-1 text-[11px] text-red-600">{error}</p>}
  </div>
);

// فقط رقم (فارسی/انگلیسی) نگه داشته می‌شود
const toEnDigits = (s) =>
  String(s)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const toNum = (s) => {
  const clean = toEnDigits(s).replace(/[,٬\s]/g, "");
  return clean === "" ? 0 : Number(clean);
};

let tempId = 0;
const newCarrier = () => ({
  key: `new-${++tempId}`,
  name: "",
  cost: "",
  freeThreshold: "",
  deliveryTime: "",
  enabled: true,
  note: "",
});

const initialForm = (cfg) => ({
  localCity: cfg.localCity ?? "",
  localProvince: cfg.localProvince ?? "",
  localTitle: cfg.localTitle ?? "",
  localTime: cfg.localTime ?? "",
  localMessage: cfg.localMessage ?? "",
  carriers: (cfg.carriers ?? []).map((c) => ({
    key: c._id,
    _id: c._id,
    name: c.name,
    cost: String(c.cost ?? 0),
    freeThreshold: String(c.freeThreshold ?? 0),
    deliveryTime: c.deliveryTime ?? "",
    enabled: c.enabled !== false,
    note: c.note ?? "",
  })),
});

function ShippingForm({ config, onSaved }) {
  const toast = useToast();
  const [form, setForm] = useState(() => initialForm(config));
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setCarrier = (key, patch) =>
    setForm((f) => ({
      ...f,
      carriers: f.carriers.map((c) => (c.key === key ? { ...c, ...patch } : c)),
    }));
  const removeCarrier = (key) =>
    setForm((f) => ({
      ...f,
      carriers: f.carriers.filter((c) => c.key !== key),
    }));

  const activeCount = useMemo(
    () => form.carriers.filter((c) => c.enabled).length,
    [form.carriers],
  );

  const validate = () => {
    const next = {};
    if (form.localCity.trim().length < 2)
      next.localCity = "نام شهر را وارد کنید";
    if (form.localTitle.trim().length < 2)
      next.localTitle = "عنوان را وارد کنید";
    if (form.localMessage.trim().length < 5)
      next.localMessage = "متن پیام را بنویسید";
    form.carriers.forEach((c) => {
      if (c.name.trim().length < 2)
        next[`${c.key}.name`] = "نام شرکت را وارد کنید";
      if (Number.isNaN(toNum(c.cost)))
        next[`${c.key}.cost`] = "عدد معتبر وارد کنید";
      if (Number.isNaN(toNum(c.freeThreshold)))
        next[`${c.key}.freeThreshold`] = "عدد معتبر وارد کنید";
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("لطفاً خطاهای فرم را برطرف کنید");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        localCity: form.localCity.trim(),
        localProvince: form.localProvince.trim(),
        localTitle: form.localTitle.trim(),
        localTime: form.localTime.trim(),
        localMessage: form.localMessage.trim(),
        carriers: form.carriers.map((c) => ({
          ...(c._id ? { _id: c._id } : {}),
          name: c.name.trim(),
          cost: toNum(c.cost),
          freeThreshold: toNum(c.freeThreshold),
          deliveryTime: c.deliveryTime.trim(),
          enabled: c.enabled,
          note: c.note.trim(),
        })),
      };
      await saveAdminShipping(payload);
      toast.success("تنظیمات ارسال ذخیره شد");
      onSaved();
    } catch (err) {
      toast.error(getErrorMessage(err, "خطا در ذخیره‌ی تنظیمات ارسال"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      {/* شهر فروشگاه */}
      <Card>
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue/10 text-blue">
            <Bike size={20} />
          </span>
          <div>
            <h2 className="font-heading font-bold text-ink">
              ارسال داخل شهر فروشگاه (پیک)
            </h2>
            <p className="text-xs text-ink/50">
              برای این شهر هزینه‌ای به سفارش اضافه نمی‌شود و پیام زیر به مشتری
              نشان داده می‌شود.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="شهر فروشگاه" error={errors.localCity}>
            <input
              className={INPUT}
              value={form.localCity}
              onChange={(e) => set({ localCity: e.target.value })}
            />
          </Field>
          <Field
            label="استان (اختیاری)"
            hint="اگر پر باشد، استان هم باید یکی باشد."
          >
            <input
              className={INPUT}
              value={form.localProvince}
              onChange={(e) => set({ localProvince: e.target.value })}
            />
          </Field>
          <Field label="عنوان روش ارسال" error={errors.localTitle}>
            <input
              className={INPUT}
              value={form.localTitle}
              onChange={(e) => set({ localTitle: e.target.value })}
            />
          </Field>
          <Field label="زمان تحویل">
            <input
              className={INPUT}
              value={form.localTime}
              onChange={(e) => set({ localTime: e.target.value })}
            />
          </Field>
        </div>

        <div className="mt-4">
          <Field
            label="پیامی که به مشتری نشان داده می‌شود"
            error={errors.localMessage}
          >
            <textarea
              rows={4}
              className={`${INPUT} resize-none leading-7`}
              value={form.localMessage}
              onChange={(e) => set({ localMessage: e.target.value })}
            />
          </Field>
        </div>
      </Card>

      {/* شرکت‌های حمل */}
      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue/10 text-blue">
              <Truck size={20} />
            </span>
            <div>
              <h2 className="font-heading font-bold text-ink">
                شرکت‌های حمل (سایر شهرها)
              </h2>
              <p className="text-xs text-ink/50">
                مشتری‌های بیرون از {form.localCity || "شهر فروشگاه"} باید یکی از
                شرکت‌های فعال را انتخاب کنند.
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            icon={Plus}
            onClick={() => set({ carriers: [...form.carriers, newCarrier()] })}
          >
            افزودن شرکت
          </Button>
        </div>

        {form.carriers.length === 0 && (
          <p className="rounded-xl border border-dashed border-ink/20 px-4 py-6 text-center text-sm text-ink/50">
            هنوز شرکتی تعریف نشده است. تا وقتی حداقل یک شرکت فعال نباشد، ارسال
            به سایر شهرها ممکن نیست.
          </p>
        )}

        <div className="space-y-4">
          {form.carriers.map((c, index) => (
            <div
              key={c.key}
              className={`rounded-2xl p-4 ring-1 ${c.enabled ? "bg-paper ring-ink/10" : "bg-ink/[0.03] ring-ink/10"}`}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-ink">شرکت {index + 1}</p>
                <div className="flex items-center gap-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-ink/70">
                    <input
                      type="checkbox"
                      checked={c.enabled}
                      onChange={(e) =>
                        setCarrier(c.key, { enabled: e.target.checked })
                      }
                      className="h-4 w-4 accent-blue"
                    />
                    فعال
                  </label>
                  <button
                    type="button"
                    onClick={() => removeCarrier(c.key)}
                    aria-label="حذف شرکت"
                    title="حذف شرکت"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-ink/40 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="نام شرکت (مثلاً پست پیشتاز)"
                  error={errors[`${c.key}.name`]}
                >
                  <input
                    className={INPUT}
                    value={c.name}
                    onChange={(e) =>
                      setCarrier(c.key, { name: e.target.value })
                    }
                  />
                </Field>
                <Field label="زمان تحویل (اختیاری)">
                  <input
                    className={INPUT}
                    value={c.deliveryTime}
                    placeholder="مثلاً ۳ تا ۵ روز کاری"
                    onChange={(e) =>
                      setCarrier(c.key, { deliveryTime: e.target.value })
                    }
                  />
                </Field>
                <Field
                  label="هزینه‌ی ارسال (تومان)"
                  error={errors[`${c.key}.cost`]}
                >
                  <input
                    className={INPUT}
                    dir="ltr"
                    inputMode="numeric"
                    value={c.cost}
                    onChange={(e) =>
                      setCarrier(c.key, { cost: e.target.value })
                    }
                  />
                </Field>
                <Field
                  label="ارسال رایگان بالای مبلغ (تومان)"
                  hint="۰ یعنی این شرکت ارسال رایگان ندارد."
                  error={errors[`${c.key}.freeThreshold`]}
                >
                  <input
                    className={INPUT}
                    dir="ltr"
                    inputMode="numeric"
                    value={c.freeThreshold}
                    onChange={(e) =>
                      setCarrier(c.key, { freeThreshold: e.target.value })
                    }
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field label="توضیح برای مشتری (اختیاری)">
                  <input
                    className={INPUT}
                    value={c.note}
                    onChange={(e) =>
                      setCarrier(c.key, { note: e.target.value })
                    }
                  />
                </Field>
              </div>

              {!Number.isNaN(toNum(c.cost)) &&
                !Number.isNaN(toNum(c.freeThreshold)) &&
                c.name.trim() && (
                  <p className="mt-3 rounded-lg bg-ink/5 px-3 py-2 text-xs leading-6 text-ink/60">
                    {toNum(c.cost) === 0
                      ? `ارسال با «${c.name}» همیشه رایگان است.`
                      : toNum(c.freeThreshold) > 0
                        ? `هزینه‌ی ارسال با «${c.name}» ${formatToman(toNum(c.cost))} است؛ برای خرید ${formatToman(toNum(c.freeThreshold))} یا بیشتر رایگان می‌شود.`
                        : `هزینه‌ی ارسال با «${c.name}» ${formatToman(toNum(c.cost))} است و ارسال رایگان ندارد.`}
                  </p>
                )}
            </div>
          ))}
        </div>

        {form.carriers.length > 0 && activeCount === 0 && (
          <p className="mt-4 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs leading-6 text-orange-700">
            هیچ شرکت فعالی وجود ندارد؛ مشتری‌های سایر شهرها نمی‌توانند سفارش ثبت
            کنند.
          </p>
        )}
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink/50">
          تغییرات فقط روی سفارش‌های جدید اعمال می‌شود؛ سفارش‌های ثبت‌شده مبلغ
          قبلی را نگه می‌دارند.
        </p>
        <Button type="submit" icon={Save} disabled={saving}>
          {saving ? "در حال ذخیره..." : "ذخیره‌ی تنظیمات"}
        </Button>
      </div>
    </form>
  );
}

function ShippingPage() {
  const shipping = useAsync(getAdminShipping, []);
  const config = shipping.data;

  return (
    <>
      <PageHeader
        title="روش‌های ارسال"
        description="شهر فروشگاه، پیام پیک و شرکت‌های حمل سایر شهرها"
        actions={
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            onClick={shipping.reload}
          >
            بروزرسانی
          </Button>
        }
      />

      {shipping.loading && !config && (
        <div className="space-y-6 animate-pulse">
          <div className="h-72 rounded-2xl bg-ink/10" />
          <div className="h-56 rounded-2xl bg-ink/10" />
        </div>
      )}

      {shipping.error && !config && (
        <Card>
          <p className="mb-3 text-sm text-red-600">{String(shipping.error)}</p>
          <Button variant="secondary" size="sm" onClick={shipping.reload}>
            تلاش دوباره
          </Button>
        </Card>
      )}

      {config && (
        <ShippingForm
          key={config.updatedAt || "init"}
          config={config}
          onSaved={shipping.reload}
        />
      )}
    </>
  );
}

export default ShippingPage;
