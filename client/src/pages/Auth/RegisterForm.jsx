import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { registerUser } from "../../redux/slices/authSlice";
import { StitchField, SubmitButton, toEnglishDigits } from "./AuthParts";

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
  const stitches = Math.min(form.password.length, MIN_PASSWORD);
  const complete = stitches === MIN_PASSWORD;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      setDone(true);
      setTimeout(() => navigate("/", { replace: true }), reduceMotion ? 0 : 650);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="space-y-7"
    >
      <StitchField
        id="register-name"
        label="نام کامل"
        autoComplete="name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        reduceMotion={reduceMotion}
      />

      <StitchField
        id="register-phone"
        label="شماره موبایل"
        type="tel"
        dir="ltr"
        inputMode="numeric"
        autoComplete="tel"
        value={form.phone}
        onChange={(e) =>
          setForm({ ...form, phone: toEnglishDigits(e.target.value) })
        }
        reduceMotion={reduceMotion}
      />

      <div>
        <StitchField
          id="register-password"
          label="رمز عبور"
          type={showPassword ? "text" : "password"}
          dir="ltr"
          autoComplete="new-password"
          minLength={MIN_PASSWORD}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          reduceMotion={reduceMotion}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="font-body text-sm text-ink/50 transition-colors hover:text-blue focus-visible:text-blue focus-visible:outline-none"
            >
              {showPassword ? "پنهان" : "نمایش"}
            </button>
          }
        />

        {/* شش بخیه = شش کاراکتر حداقل؛ با هر حرف یک بخیه پر می‌شود */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: MIN_PASSWORD }).map((_, i) => (
              <motion.span
                key={i}
                initial={false}
                animate={{ scaleY: i < stitches ? 1.6 : 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className={`h-[3px] w-5 rounded-full transition-colors duration-200 ${
                  i < stitches ? "bg-blue" : "bg-ink/15"
                }`}
              />
            ))}
          </div>
          <p
            className={`font-body text-xs transition-colors ${
              complete ? "text-blue" : "text-ink/50"
            }`}
          >
            {complete
              ? "رمز عبور کافی است"
              : `حداقل ${MIN_PASSWORD} کاراکتر`}
          </p>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-r-2 border-red-500 pr-3 font-body text-sm

text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="pt-2">
        <SubmitButton
          loading={loading}
          done={done}
          idle="ساخت حساب"
          busy="در حال ثبت‌نام"
          success="حساب ساخته شد"
        />
      </div>
    </motion.form>
  );
}

export default RegisterForm;