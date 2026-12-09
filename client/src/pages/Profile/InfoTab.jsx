import { useState } from "react";
import { useDispatch } from "react-redux";
import { Lock } from "lucide-react";
import { updateMe } from "../../services/userApi";
import { updateUser } from "../../redux/slices/authSlice";
import PasswordForm from "./PasswordForm";
import { Panel, SoftField, FormMessage, SaveButton } from "./ProfileParts";

function InfoTab({ me, onUpdated }) {
  const dispatch = useDispatch();
  const [name, setName] = useState(me.name);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const unchanged = name.trim() === me.name;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await updateMe({ name: name.trim() });
      const updated = res.data.data;
      onUpdated(updated);
      dispatch(updateUser({ name: updated.name }));
      setMessage({ type: "success", text: "اطلاعات ذخیره شد" });
    } catch (err) {
      const data = err?.response?.data;
      setMessage({
        type: "error",
        text: data?.errors?.[0]?.message || data?.message || "خطا در ذخیره اطلاعات",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <Panel title="اطلاعات شخصی" description="نامی که در سفارش‌ها و حساب شما نمایش داده می‌شود.">
        <form onSubmit={handleSubmit} className="space-y-5">
          <SoftField id="info-name" label="نام کامل" value={name} onChange={setName} autoComplete="name" />

          <SoftField
            id="info-phone"
            label="شماره موبایل"
            value={me.phone}
            dir="ltr"
            disabled
            required={false}
            leading={<Lock size={16} strokeWidth={1.5} />}
            hint="شماره موبایل قابل تغییر نیست."
          />

          <FormMessage message={message} />

          <SaveButton saving={saving} disabled={unchanged}>
            ذخیره تغییرات
          </SaveButton>
        </form>
      </Panel>

      <Panel title="تغییر رمز عبور" description="برای امنیت بیشتر، رمز را هر چند وقت یک‌بار عوض کنید.">
        <PasswordForm />
      </Panel>
    </div>
  );
}

export default InfoTab;