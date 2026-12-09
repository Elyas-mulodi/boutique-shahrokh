import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

/* پنل گرد با عنوان و توضیح کوتاه؛ هر بخش از صفحه‌ی حساب داخل یکی از این‌هاست */
export function Panel({ title, description, children, className = "" }) {
  return (
    <section className={`rounded-[1.75rem] bg-ink/[0.03] p-6 md:p-8 ${className}`}>
      {(title || description) && (
        <header className="mb-6">
          {title && <h3 className="font-heading text-lg font-bold text-ink">{title}</h3>}
          {description && (
            <p className="mt-1.5 font-body text-sm leading-7 text-ink/55">{description}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

/* فیلد نرم: بدون حاشیه، با پس‌زمینه‌ی ملایم؛ با فوکوس سفید و حلقه‌ی مشکی */
export function SoftField({
  id,
  label,
  value,
  onChange,
  type = "text",
  dir,
  autoComplete,
  hint,
  error,
  disabled = false,
  required = true,
  leading,
  trailing,
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block px-1 font-body text-xs text-ink/55">
        {label}
      </label>
      <div className="relative">
        {leading && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/35">
            {leading}
          </span>
        )}
        <input
          id={id}
          type={type}
          dir={dir}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          className={`w-full rounded-2xl py-3.5 font-body text-ink outline-none ring-1 transition-all duration-200 ${
            leading ? "pr-11" : "pr-5"
          } ${trailing ? "pl-12" : "pl-5"} ${
            disabled
              ? "cursor-not-allowed bg-ink/[0.03] text-ink/45 ring-transparent"
              : "bg-paper ring-ink/10 focus:ring-2 focus:ring-ink"
          }`}
        />
        {trailing && <div className="absolute left-3 top-1/2 -translate-y-1/2">{trailing}</div>}
      </div>
      {error ? (
        <p className="mt-2 px-1 font-body text-xs text-red-600">{error}</p>
      ) : (
        hint && <p className="mt-2 px-1 font-body text-xs text-ink/40">{hint}</p>
      )}
    </div>
  );
}

/* پیام موفقیت/خطا */
export function FormMessage({ message }) {
  if (!message) return null;
  const ok = message.type === "success";
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <motion.p
      role={ok ? "status" : "alert"}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 font-body text-sm ${
        ok ? "bg-blue/10 text-blue" : "bg-red-50 text-red-600"
      }`}
    >
      <Icon size={17} strokeWidth={1.75} className="shrink-0" />
      {message.text}
    </motion.p>
  );
}

export function SaveButton({ saving, disabled, children, savingText = "در حال ذخیره…", className = "" }) {
  return (
    <button
      type="submit"
      disabled={saving || disabled}
      className={`rounded-full bg-ink px-8 py-3.5 font-body text-sm font-bold text-paper transition-colors hover:bg-blue focus-visible:bg-blue focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {saving ? savingText : children}
    </button>
  );
}