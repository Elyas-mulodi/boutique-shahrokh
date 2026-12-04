import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

function AuthBanner({ mode, onSwitch }) {
  const isLogin = mode === "login";
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      style={{ order: isLogin ? 2 : 1 }}
      className="relative hidden overflow-hidden bg-ink md:flex md:w-2/5"
    >
      {/* پس‌زمینه: عکس اگر بود، وگرنه بافت پارچه‌ی ساده */}
      {!imgError ? (
        <>
          <img
            src="/assets/auth-banner.jpg"
            alt=""
            aria-hidden="true"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-ink/50" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 7px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 7px)",
          }}
        />
      )}

      <div className="relative z-10 flex w-full justify-center">
        <motion.div
          key={mode}
          initial={reduceMotion ? false : { rotate: isLogin ? -7 : 7 }}
          animate={{ rotate: 0 }}
          transition={{ type: "spring", stiffness: 55, damping: 5, mass: 1.2 }}
          style={{ transformOrigin: "50% 0%" }}
          className="flex flex-col items-center"
        >
          {/* نخ: تا داخل سوراخ برچسب ادامه دارد */}
          <div
            aria-hidden="true"
            className="relative z-10 -mb-[27px] h-[calc(16vh+27px)] w-px bg-paper/70"
          />

          {/* برچسب */}
          <div className="relative w-64 bg-paper px-6 pb-9 pt-14 text-center text-ink [clip-path:polygon(14%_0,86%_0,100%_5%,100%_100%,0_100%,0_5%)]">
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-ink"
            />
            {/* بخیه‌ی دور برچسب */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2.5 bottom-2.5 top-10 border border-t-0 border-dashed border-ink/25"
            />

            <p className="relative font-heading text-sm text-ink/60">بوتیک شاهرخ</p>

            <h2 className="relative mt-5 font-heading text-2xl font-bold leading-snug">
              {isLogin ? "خوش برگشتی" : "به ما بپیوند"}
            </h2>

            <p className="relative mx-auto mt-3 max-w-[14rem] font-body text-sm leading-7 text-ink/65">
              {isLogin
                ? "برای ادامه‌ی خرید و پیگیری سفارش‌هات وارد شو."
                : "با ساخت حساب، تازه‌ترین کالکشن‌ها و تخفیف‌ها رو از دست نده."}
            </p>

            <button
              type="button"
              onClick={() => onSwitch(isLogin ? "register" : "login")}
              className="relative mt-7 rounded-full bg-ink px-6 py-2.5 font-body text-sm text-paper transition-colors hover:bg-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              {isLogin ? "ساخت حساب جدید" : "ورود به حساب موجود"}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default AuthBanner;