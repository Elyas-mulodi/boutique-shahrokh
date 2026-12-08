import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  forgotPasswordRequest,
  resetPasswordRequest,
} from "../../services/authApi";
import {
  Field,
  SubmitButton,
  Arrow,
  toEnglishDigits,
  faNum,
} from "./AuthParts";

function ForgotPasswordForm({ onBackToLogin }) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1); // 1: شماره موبایل، 2: کد + رمز جدید
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await forgotPasswordRequest({ phone });
      setStep(2);
    } catch (err) {
      setError(err?.response?.data?.message || "خطا در ارسال کد تایید");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await resetPasswordRequest({ phone, code, newPassword });
      setSuccess(true);
    } catch (err) {
      setError(err?.response?.data?.message || "خطا در تغییر رمز عبور");
    } finally {
      setLoading(false);
    }
  };

  const changeNumber = () => {
    setError(null);
    setCode("");
    setStep(1);
  };

  if (success) {
    return (
      <motion.form
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onSubmit={(e) => {
          e.preventDefault();
          onBackToLogin();
        }}
        className="space-y-8"
      >
        <p className="font-body text-lg leading-8 text-ink">
          رمز عبور شما تغییر کرد. حالا می‌توانید با رمز جدید وارد شوید.
        </p>
        <SubmitButton idle="ورود به حساب" />
      </motion.form>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.3 }}
      onSubmit={step === 1 ? handleSendOtp : handleResetPassword}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToLogin}
          className="group inline-flex items-center gap-2 font-body text-xs text-ink/55 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none"
        >
          <Arrow className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
          بازگشت به ورود
        </button>
        <span className="font-body text-xs tracking-[0.3em] text-ink/40 tabular-nums">
          {faNum(step)} / {faNum(2)}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
            transition={{ duration: 0.25 }}
          >
            <Field
              id="forgot-phone"
              label="شماره موبایل"
              type="tel"
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09xxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(toEnglishDigits(e.target.value))}
            />
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
            transition={{ duration: 0.25 }}
            className="s

pace-y-8"
          >
            <p className="font-body text-sm leading-7 text-ink/60">
              کد تأیید به شماره{" "}
              <span dir="ltr" className="inline-block text-ink">
                {phone}
              </span>{" "}
              ارسال شد.{" "}
              <button
                type="button"
                onClick={changeNumber}
                className="text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink focus-visible:decoration-ink focus-visible:outline-none"
              >
                تغییر شماره
              </button>
            </p>

            <Field
              id="forgot-code"
              label="کد تأیید"
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="······"
              inputClassName="text-center text-3xl tracking-[0.5em]"
              value={code}
              onChange={(e) =>
                setCode(toEnglishDigits(e.target.value).replace(/\D/g, ""))
              }
            />

            <Field
              id="forgot-new-password"
              label="رمز عبور جدید"
              type={showPassword ? "text" : "password"}
              dir="ltr"
              autoComplete="new-password"
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="font-body text-xs text-ink/50 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none"
                >
                  {showPassword ? "پنهان" : "نمایش"}
                </button>
              }
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden font-body text-sm text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <SubmitButton
        loading={loading}
        idle={step === 1 ? "ارسال کد تأیید" : "تغییر رمز عبور"}
        busy={step === 1 ? "در حال ارسال…" : "در حال تغییر…"}
      />
    </motion.form>
  );
}

export default ForgotPasswordForm;
