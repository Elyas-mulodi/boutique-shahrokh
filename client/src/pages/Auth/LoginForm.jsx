import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { loginUser } from "../../redux/slices/authSlice";
import { Field, SubmitButton, toEnglishDigits } from "./AuthParts";

function LoginForm({ onForgotPassword }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const { status, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ phone: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const from = location.state?.from;
  const redirectTo = from ? from.pathname + from.search : "/";
  const loading = status === "loading";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      setDone(true);
      setTimeout(() => navigate(redirectTo, { replace: true }), reduceMotion ? 0 : 600);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <Field
        id="login-phone"
        label="شماره موبایل"
        type="tel"
        dir="ltr"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="09xxxxxxxxx"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: toEnglishDigits(e.target.value) })}
      />

      <Field
        id="login-password"
        label="رمز عبور"
        type={showPassword ? "text" : "password"}
        dir="ltr"
        autoComplete="current-password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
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

      <div className="space-y-5">
        <SubmitButton
          loading={loading}
          done={done}
          idle="ورود"
          busy="در حال ورود…"
          success="خوش آمدید"
        />
        <button
          type="button"
          onClick={onForgotPassword}
          className="font-body text-xs text-ink/55 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:text-ink focus-visible:outline-none"
        >
          رمز عبور را فراموش کرده‌اید؟
        </button>
      </div>
    </motion.form>
  );
}

export default LoginForm;