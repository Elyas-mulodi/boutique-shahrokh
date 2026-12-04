import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import AuthBanner from "./AuthBanner";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

const TABS = [
  { id: "login", label: "ورود" },
  { id: "register", label: "ثبت‌نام" },
];

const COPY = {
  login: {
    title: "به حساب‌تان وارد شوید",
    hint: "سفارش‌ها و علاقه‌مندی‌هایتان همان‌جا منتظر است.",
  },
  register: {
    title: "حساب جدید بسازید",
    hint: "با شماره موبایل، در چند ثانیه.",
  },
  forgot: {
    title: "بازیابی رمز عبور",
    hint: "شماره موبایل‌تان را وارد کنید تا رمز را عوض کنیم.",
  },
};

function HangTag() {
  return (
    <svg
      width="22"
      height="28"
      viewBox="0 0 22 28"
      fill="none"
      aria-hidden="true"
      className="text-ink"
    >
      <path
        d="M4 8.5 11 3l7 5.5V25a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 25V8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle
        cx="11"
        cy="9.5"
        r="1.6"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 17h6M8 21h4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="2 2.5"
      />
    </svg>
  );
}

function AuthPage() {
  const [mode, setMode] = useState("login"); // login | register | forgot
  const reduceMotion = useReducedMotion();
  const isLogin = mode === "login";
  const showTabs = mode === "login" || mode === "register";

  return (
    <div className="flex min-h-[100dvh] bg-paper">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        style={{ order: mode === "register" ? 2 : 1 }}
        className="flex w-full items-center justify-center px-6 py-12 md:w-3/5 md:px-16"
      >
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="mb-10 flex items-center justify-center gap-2.5 md:justify-start"
            aria-label="بوتیک شاهرخ، بازگشت به صفحه اصلی"
          >
            <HangTag />
            <span className="font-heading text-xl text-ink">بوتیک شاهرخ</span>
          </Link>

          {showTabs && (
            <div
              role="tablist"
              aria-label="ورود یا ثبت‌نام"
              className="mb-9 flex gap-8"
            >
              {TABS.map((t) => {
                const active = mode === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(t.id)}
                    className={`relative pb-3 font-heading text-2xl transition-colors duration-300 focus-visible:outline-none focus-visible:text-blue ${
                      active ? "text-ink" : "text-ink/35 hover:text-ink/60"
                    }`}
                  >
                    {t.label}
                    {active && (
                      <motion.span
                        layoutId="authThread"
                        aria-hidden="true"
                        className="absolute bottom-0 right-0 h-[2px] w-full rounded-full bg-blue"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 34 }
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode + "-copy"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="mb-8"
            >
              {!showTabs && (
                <h1 className="mb-2 font-heading text-2xl text-ink">
                  {COPY[mode].title}
                </h1>
              )}
              <p className="font-body text-sm leading-7 text-ink/60">
                {COPY[mode].hint}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {mode === "login" && (
              <LoginForm
                key="login"
                onForgotPassword={() => setMode("forgot")}
              />
            )}
            {mode === "register" && <RegisterForm key="register" />}
            {mode === "forgot" && (
              <ForgotPasswordForm
                key="forgot"
                onBackToLogin={() => setMode("login")}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <AuthBanner mode={isLogin ? "login" : "register"} onSwitch={setMode} />
    </div>
  );
}

export default AuthPage;
