import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* تبدیل ارقام فارسی/عربی به انگلیسی */
export const toEnglishDigits = (value) =>
  value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

export const faNum = (n) => n.toLocaleString("fa-IR");

/* فلش رو به چپ (جهت خواندن فارسی) */
export function Arrow({ className = "" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 12H4M10 6l-6 6 6 6" />
    </svg>
  );
}

/*
  فیلد: برچسب کوچک بالا، متن درشت، و یک خط نازک زیر آن.
  با فوکوس، خط مشکی از راست روی خط کم‌رنگ کشیده می‌شود.
*/
export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  dir,
  inputMode,
  autoComplete,
  minLength,
  placeholder,
  trailing,
}) {
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-body text-xs text-ink/55">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          required
          dir={dir}
          inputMode={inputMode}
          autoComplete={autoComplete}
          minLength={minLength}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`w-full bg-transparent pb-3 font-body text-lg text-ink outline-none placeholder:text-ink/20 ${
            trailing ? "pl-16" : ""
          } ${dir === "ltr" ? "tracking-wider" : ""}`}
        />
        {trailing && <div className="absolute bottom-3 left-0">{trailing}</div>}

        <div className="absolute inset-x-0 bottom-0 h-px bg-ink/20" />
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.65, 0, 0.35, 1] }}
          style={{ originX: 1 }}
          className="absolute inset-x-0 bottom-0 h-px bg-ink"
        />
      </div>
    </div>
  );
}

/* دکمه‌ی اصلی: مستطیل تیز، متن راست، فلش چپ */
export function SubmitButton({ loading, done, idle, busy, success }) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="submit"
      disabled={loading || done}
      className="group relative flex w-full items-center justify-between overflow-hidden bg-ink px-6 py-4 font-body text-paper transition-colors duration-300 hover:bg-blue focus-visible:bg-blue focus-visible:outline-none disabled:cursor-not-allowed"
    >
      <span>{done ? success : loading ? busy : idle}</span>
      {!done && (
        <Arrow className="transition-transform duration-300 group-hover:-translate-x-1.5" />
      )}

      {loading && (
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-[2px] w-full bg-paper/80"
          style={{ originX: 1 }}
          initial={{ scaleX: reduceMotion ? 1 : 0 }}
          animate={reduceMotion ? { opacity: [0.4, 1, 0.4] } : { scaleX: [0, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </button>
  );
}