import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Arrow } from "./AuthParts.jsx";

const COPY = {
  login: {
    index: "۰۱",
    title: "خوش برگشتید",
    text: "سفارش‌ها و علاقه‌مندی‌های شما همین‌جا منتظر است.",
    cta: "حساب ندارید؟ ساخت حساب",
  },
  register: {
    index: "۰۲",
    title: "به ما بپیوندید",
    text: "تازه‌ترین کالکشن‌ها و تخفیف‌ها را زودتر از همه ببینید.",
    cta: "حساب دارید؟ ورود",
  },
};

function AuthBanner({ mode, onSwitch }) {
  const isLogin = mode === "login";
  const c = COPY[mode];
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      style={{ order: isLogin ? 2 : 1 }}
      className="relative hidden overflow-hidden bg-ink md:flex md:w-2/5"
    >
      {!imgError ? (
        <>
          <img
            src="/assets/auth-banner.jpg"
            alt=""
            aria-hidden="true"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-ink/45" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 64px)",
          }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-paper/15"
      />

      <div className="relative z-10 flex w-full items-center justify-center px-16 text-paper">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-center"
          >
            <span className="font-body text-xs tracking-[0.3em] text-paper/45">
              {c.index}
            </span>

            <h2 className="mt-8 font-heading text-5xl leading-snug">
              {c.title}
            </h2>

            <p className="mx-auto mt-5 max-w-xs font-body text-sm leading-7 text-paper/65">
              {c.text}
            </p>

            <button
              type="button"
              onClick={() => onSwitch(isLogin ? "register" : "login")}
              className="group mt-12 inline-flex items-center gap-3 border-b border-paper/35 pb-2 font-body text-sm transition-colors hover:border-paper focus-visible:border-paper focus-visible:outline-none"
            >
              {c.cta}
              <Arrow className="transition-transform duration-300 group-hover:-translate-x-1.5" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default AuthBanner;
