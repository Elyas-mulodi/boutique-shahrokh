import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { changePassword } from "../../services/userApi";
import { SoftField, FormMessage, SaveButton } from "./ProfileParts";

function PasswordField({ id, label, value, onChange, autoComplete, hint, error }) {
  const [visible, setVisible] = useState(false);

  return (
    <SoftField
      id={id}
      label={label}
      type={visible ? "text" : "password"}
      dir="ltr"
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      hint={hint}
      error={error}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "پنهان‌کردن رمز" : "نمایش رمز"}
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink focus-visible:text-ink focus-visible:outline-none"
        >
          {visible ? <EyeOff size={17} strokeWidth={1.5} /> : <Eye size={17} strokeWidth={1.5} />}
        </button>
      }
    />
  );
}

function PasswordForm() {
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const set = (field) => (value) => setForm((f) => ({ ...f, [field]: value }));
  const canSubmit = form.current && form.next.length >= 6 && form.confirm;
  const mismatch = form.confirm.length > 0 && form.confirm !== form.next;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.next !== form.confirm) {
      setMessage({ type: "error", text: "تکرار رمز عبور جدید یکسان نیست" });
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      await changePassword({ currentPassword: form.current, newPassword: form.next });
      setForm({ current: "", next: "", confirm: "" });
      setMessage({ type: "success", text: "رمز عبور با موفقیت تغییر کرد" });
    } catch (err) {
      const data = err?.response?.data;
      setMessage({
        type: "error",
        text: data?.errors?.[0]?.message || data?.message || "خطا در تغییر رمز عبور",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <PasswordField
        id="pw-current"
        label="رمز عبور فعلی"
        value={form.current}
        onChange={set("current")}
        autoComplete="current-password"
      />
      <PasswordField
        id="pw-next"
        label="رمز عبور جدید"
        value={form.next}
        onChange={set("next")}
        autoComplete="new-password"
        hint="حداقل ۶ کاراکتر"
      />
      <PasswordField
        id="pw-confirm"
        label="تکرار رمز عبور جدید"
        value={form.confirm}
        onChange={set("confirm")}
        autoComplete="new-password"
        error={mismatch ? "تکرار رمز با رمز جدید یکسان نیست" : undefined}
      />

      <FormMessage message={message} />

      <SaveButton saving={saving} disabled={!canSubmit}>
        تغییر رمز عبور
      </SaveButton>
    </form>
  );
}

export default PasswordForm;