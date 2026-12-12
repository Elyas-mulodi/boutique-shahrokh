import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LogOut, User, Package, MapPin } from "lucide-react";
import { getMe } from "../../services/userApi";
import { logout } from "../../redux/slices/authSlice";
import { resetCart } from "../../redux/slices/cartSlice";
import ErrorState from "../../components/ErrorState";
import InfoTab from "./InfoTab";
import AddressTab from "./AddressTab";
import OrdersTab from "./OrdersTab";

const tabs = [
  { key: "info", label: "اطلاعات حساب", icon: User },
  { key: "orders", label: "سفارش‌های من", icon: Package },
  { key: "address", label: "آدرس", icon: MapPin },
];

const ease = [0.22, 1, 0.36, 1];

function ProfileSkeleton() {
  return (
    <div className="animate-pulse md:grid md:grid-cols-[17rem_1fr] md:gap-10 lg:grid-cols-[19rem_1fr]">
      <div>
        <div className="h-48 rounded-[2rem] bg-ink/10" />
        <div className="mt-5 flex gap-2 md:flex-col">
          <div className="h-12 w-36 rounded-full bg-ink/10 md:w-full" />
          <div className="h-12 w-36 rounded-full bg-ink/10 md:w-full" />
          <div className="h-12 w-28 rounded-full bg-ink/10 md:w-full" />
        </div>
      </div>
      <div className="mt-8 h-72 rounded-[2rem] bg-ink/10 md:mt-0" />
    </div>
  );
}

function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [me, setMe] = useState(null);
  const [status, setStatus] = useState("loading");

  const requested = searchParams.get("tab");
  const tab = tabs.some((t) => t.key === requested) ? requested : "info";
  const activeTab = tabs.find((t) => t.key === tab);

  const fetchMe = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await getMe();
      setMe(res.data.data);
      setStatus("succeeded");
    } catch (err) {
      if (err?.response?.status === 401) {
        dispatch(logout());
        navigate("/account", { replace: true });
        return;
      }
      setStatus("failed");
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetCart());
    navigate("/");
  };

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-5xl py-8 md:py-12">
        <ProfileSkeleton />
      </div>
    );
  }

  if (status === "failed" || !me) {
    return (
      <div className="py-16">
        <ErrorState message="خطا در دریافت اطلاعات حساب" onRetry={fetchMe} />
      </div>
    );
  }

  const initial = me.name?.[0] || "؟";

  return (
    <div className="mx-auto max-w-5xl py-8 md:py-12">
      <div className="md:grid md:grid-cols-[17rem_1fr] md:items-start md:gap-10 lg:grid-cols-[19rem_1fr]">
        {/* ستون کناری: کارت عضویت + منو */}
        <aside className="md:sticky md:top-24">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="relative isolate flex min-h-[12.5rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-6 text-paper"
          >
            {/* حرف اول، درشت و توخالی */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-3 -z-10 select-none font-heading text-[11rem] font-bold leading-none text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.14)" }}
            >
              {initial}
            </span>

            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-paper font-heading text-xl font-bold text-ink">
                {initial}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="خروج از حساب"
                title="خروج از حساب"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink focus-visible:outline-none"
              >
                <LogOut size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-10 min-w-0">
              <p className="mb-1 font-body text-xs text-paper/50">حساب کاربری</p>
              <h1 className="truncate font-heading text-xl font-bold">{me.name}</h1>
              <p className="mt-1 font-body text-sm text-paper/60">
                <span dir="ltr">{me.phone}</span>
              </p>
            </div>
          </motion.div>

          {/* منو: افقی و قابل اسکرول در موبایل، عمودی در دسکتاپ */}
          <nav
            role="tablist"
            aria-label="بخش‌های حساب"
            className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:flex-col md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t) => {
              const active = tab === t.key;
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSearchParams({ tab: t.key })}
                  className={`relative flex shrink-0 items-center gap-3 rounded-full px-5 py-3 font-body text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue md:w-full ${
                    active ? "text-paper" : "text-ink/65 hover:bg-ink/5"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="profileNav"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                      transition={
                        reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <Icon size={17} strokeWidth={1.5} />
                  <span className="whitespace-nowrap">{t.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* محتوا */}
        <section className="mt-8 min-w-0 md:mt-0">
          <h2 className="mb-6 hidden border-b border-ink/10 pb-4 font-heading text-2xl text-ink md:block">
            {activeTab.label}
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {tab === "info" && <InfoTab me={me} onUpdated={setMe} />}
              {tab === "orders" && <OrdersTab />}
              {tab === "address" && <AddressTab me={me} onUpdated={setMe} />}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;