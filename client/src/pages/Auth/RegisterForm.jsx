import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { registerUser } from "../../redux/slices/authSlice";
import { Field, SubmitButton, toEnglishDigits, faNum } from "./AuthParts";

const MIN_PASSWORD = 6;

function RegisterForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const { status, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: "", phone: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const loading = status === "loading";
  const count = Math.min(form.password.length, MIN_PASSWORD);
  const complete = count === MIN_PASSWORD;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      setDone(true);
      setTimeout(() => navigate("/", { replace: true }), reduceMotion ? 0 : 600);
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
        id="register-name"
        label="نام کامل"
        autoComplete="name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Field
        id="register-phone"
        label="شماره موبایل"
        type="tel"
        dir="ltr"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="09xxxxxxxxx"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: toEnglishDigits(e.target.value) })}
      />

      <div>
        <Field
          id="register-password"
          label="رمز عبور"
          type={showPassword ? "text" : "password"}
          dir="ltr"
          autoComplete="new-password"
          minLength={MIN_PASSWORD}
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
        <div
          className={`mt-2 flex items-center justify-between font-body text-xs transition-colors ${
            complete ? "text-ink" : "text-ink/45"
          }`}
        >
          <span>حداقل {faNum(MIN_PASSWORD)} کاراکتر</span>
          <span className="tabular-nums">
            {faNum(count)} / {faNum(MIN_PASSWORD)}
          </span>
        </div>
      </div>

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
        done={done}
        idle="ساخت حساب"
        busy="در حال ثبت‌نام…"
        success="حساب ساخته شد"
      />
    </motion.form>
  );
}

export default RegisterForm;