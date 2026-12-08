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
  login: { title: "ورود", hint: "برای پیگیری سفارش‌ها وارد حساب خود شوید." },
  register: { title: "حساب جدید", hint: "فقط شماره موبایل و یک رمز عبور." },
  forgot: { title: "بازیابی رمز عبور", hint: "شماره موبایل خود را وارد کنید." },
};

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
        className="flex w-full flex-col px-6 py-8 md:w-3/5 md:px-16"
      >
        <header className="flex items-center justify-between">
          <Link to="/" className="font-heading text-lg text-ink">
            بوتیک شاهرخ
          </Link>
          <Link
            to="/"
            className="font-body text-xs text-ink/55 transition-colors hover:text-ink"
          >
            بازگشت به فروشگاه
          </Link>
        </header>

        <main className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-sm py-12">
            {showTabs && (
              <div
                role="tablist"
                aria-label="ورود یا ثبت‌نام"
                className="mb-12 flex items-center gap-4"
              >
                {TABS.map((t, i) => {
                  const active = mode === t.id;
                  return (
                    <div key={t.id} className="flex items-center gap-4">
                      {i > 0 && (
                        <span
                          aria-hidden="true"
                          className="h-3 w-px bg-ink/20"
                        />
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(t.id)}
                        className={`relative pb-1.5 font-body text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:text-ink ${
                          active ? "text-ink" : "text-ink/40 hover:text-ink/70"
                        }`}
                      >
                        {t.label}
                        {active && (
                          <motion.span
                            layoutId="authUnderline"
                            aria-hidden="true"
                            className="absolute bottom-0 right-0 h-px w-full bg-ink"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : {
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 38,
                                  }
                            }
                          />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode + "-head"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
                className="mb-10"
              >
                <h1 className="font-heading text-4xl leading-tight text-ink">
                  {COPY[mode].title}
                </h1>
                <p className="mt-3 font-body text-sm leading-7 text-ink/55">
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
        </main>
      </motion.div>

      <AuthBanner mode={isLogin ? "login" : "register"} onSwitch={setMode} />
    </div>
  );
}

export default AuthPage;
