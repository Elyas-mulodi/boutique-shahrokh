import { useState } from "react";
import { motion } from "framer-motion";

export const toEnglishDigits = (value) =>
  value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));


export function StitchField({
  id,
  label,
  type = "text",
  value,
  onChange,
  dir,
  inputMode,
  autoComplete,
  minLength,
  trailing,
  reduceMotion,
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative pt-6">
      <motion.label
        htmlFor={id}
        initial={false}
        animate={{ y: lifted ? -26 : 0, scale: lifted ? 0.82 : 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 1 }}
        className={`pointer-events-none absolute right-0 top-9 font-body text-base transition-colors duration-300 ${
          focused ? "text-blue" : "text-ink/55"
        }`}
      >
        {label}
      </motion.label>

      <input
        id={id}
        type={type}
        required
        dir={dir}
        inputMode={inputMode}
        autoComplete={autoComplete}
        minLength={minLength}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full bg-transparent pb-3 pt-2 font-body text-xl text-ink outline-none ${
          trailing ? "pl-16" : ""
        } ${dir === "ltr" ? "tracking-[0.12em]" : ""}`}
      />

      {trailing && <div className="absolute bottom-3 left-0">{trailing}</div>}

      <div className="h-0 border-b-2 border-dashed border-ink/20" />

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.65, 0, 0.35, 1] }}
        style={{ originX: 1 }}
        className="absolute bottom-0 right-0 h-[2px] w-full rounded-full bg-blue"
      />
    </div>
  );
}

export function SubmitButton({ loading, done, idle, busy, success }) {
  return (
    <button
      type="submit"
      disabled={loading || done}
      className="group relative w-full overflow-hidden rounded-full bg-ink py-4 font-body font-bold text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-right scale-x-0 bg-blue transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 group-disabled:scale-x-100"
      />
      <span className="relative flex items-center justify-center gap-2">
        {done ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
              />
            </svg>
            {success}
          </>
        ) : loading ? (
          <>
            {busy}
            <span className="flex gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1 w-1 rounded-full bg-paper"
                  animate={{ opacity: [0.25, 1, 0.25] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </span>
          </>
        ) : (
          idle
        )}
      </span>
    </button>
  );
}