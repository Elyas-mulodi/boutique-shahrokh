import { useState } from "react";
import { MapPin } from "lucide-react";
import { saveAddress } from "../../services/userApi";
import AddressForm from "../Checkout/AddressForm";
import { Panel, FormMessage, SaveButton } from "./ProfileParts";

const emptyAddress = {
  receiverName: "",
  receiverPhone: "",
  province: "",
  city: "",
  fullAddress: "",
  postalCode: "",
};

function AddressTab({ me, onUpdated }) {
  const [address, setAddress] = useState(me.defaultAddress || emptyAddress);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await saveAddress(address);
      onUpdated({ ...me, defaultAddress: res.data.data });
      setMessage({ type: "success", text: "آدرس ذخیره شد" });
    } catch (err) {
      const data = err?.response?.data;
      setMessage({
        type: "error",
        text: data?.errors?.[0]?.message || data?.message || "خطا در ذخیره آدرس",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <Panel title="آدرس پیش‌فرض" description="سفارش‌های بعدی شما به همین آدرس ارسال می‌شود.">
        {!me.defaultAddress && (
          <div className="mb-6 flex items-start gap-3.5 rounded-2xl bg-paper p-4 ring-1 ring-ink/10">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/5">
              <MapPin size={17} strokeWidth={1.5} className="text-ink/50" />
            </span>
            <p className="font-body text-sm leading-7 text-ink/60">
              هنوز آدرسی ثبت نکرده‌اید. آدرس را اینجا وارد کنید یا با اولین خرید، خودکار ذخیره می‌شود.
            </p>
          </div>
        )}

        <AddressForm address={address} onChange={setAddress} />

        <div className="mt-6 space-y-4">
          <FormMessage message={message} />
          <SaveButton saving={saving}>ذخیره آدرس</SaveButton>
        </div>
      </Panel>
    </form>
  );
}

export default AddressTab;