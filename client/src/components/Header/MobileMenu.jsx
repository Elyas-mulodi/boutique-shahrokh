import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ArrowLeft, LogOut, Phone } from "lucide-react";

import ErrorState from "../ErrorState";
import { fetchCategories } from "../../redux/slices/categorySlice";
import { STORE } from "../../constants/storeInfo";

const panelVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 34,
      when: "beforeChildren",
      staggerChildren: 0.045,
    },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

// آکاردئون سبک، بدون انیمیشن مستقیم height
function Collapse({ open, children }) {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div
        className={`min-h-0 overflow-hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}

function BigLink({ to, children, onClick, badge = 0 }) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        to={to}
        onClick={onClick}
        className="group flex min-h-[60px] items-center justify-between gap-3 border-b border-ink/10 py-3 text-ink active:bg-ink/5"
      >
        <span className="font-heading text-2xl leading-none sm:text-3xl">
          {children}
        </span>

        <span className="flex items-center gap-2">
          {badge > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue px-1.5 font-body text-[11px] font-bold text-paper">
              {badge.toLocaleString("fa-IR")}
            </span>
          )}

          <ArrowLeft
            size={18}
            className="text-ink/30 transition-transform duration-300 [@media(hover:hover)]:group-hover:-translate-x-1"
          />
        </span>
      </Link>
    </motion.div>
  );
}

function MobileMenu({
  open,
  onClose,
  categories = [],
  categoriesStatus,
  user,
  cartCount,
  onLogout,
}) {
  const dispatch = useDispatch();

  const [catsOpen, setCatsOpen] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  // قفل اسکرول صفحه پشت منو
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // بستن منو با کلید Escape
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // ریست آکاردئون‌ها بعد از بسته شدن منو
  useEffect(() => {
    if (open) return;

    const timeoutId = setTimeout(() => {
      setCatsOpen(false);
      setExpandedId(null);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [open]);

  const isLoading =
    categoriesStatus === "loading" || categoriesStatus === "idle";

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* بک‌دراپ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-ink/50 md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* پنل منوی موبایل */}
          <motion.aside
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="منوی اصلی"
            className="fixed right-0 top-0 z-[61] flex h-[100dvh] w-full max-w-[420px] flex-col bg-paper md:hidden"
            style={{
              paddingTop: "env(safe-area-inset-top, 0px)",
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
            }}
          >
            {/* سربرگ */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink/10 px-5">
              <div className="flex flex-col leading-none">
                <span className="font-heading text-lg text-ink">
                  بوتیک شاهرخ
                </span>

                <span
                  dir="ltr"
                  className="mt-1.5 text-right font-body text-[8px] tracking-[0.45em] text-ink/40"
                >
                  MENU
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن منو"
                className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-ink active:bg-ink/5"
              >
                <X size={24} />
              </button>
            </div>

            {/* محتوای منو */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-5">
              {/* اطلاعات کاربر */}
              <motion.div variants={itemVariants} className="mb-5">
                {user ? (
                  <Link
                    to="/profile"
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-2xl bg-ink/5 p-4 active:bg-ink/10"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-heading font-bold text-paper">
                      {user.name?.[0] || "؟"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body text-sm font-bold text-ink">
                        {user.name}
                      </p>

                      <p
                        className="mt-0.5 font-body text-xs text-ink/50"
                        dir="ltr"
                      >
                        {user.phone}
                      </p>
                    </div>

                    <ArrowLeft
                      size={16}
                      className="shrink-0 text-ink/30"
                    />
                  </Link>
                ) : (
                  <Link
                    to="/account"
                    onClick={onClose}
                    className="block rounded-full bg-ink py-3.5 text-center font-body text-sm font-bold text-paper transition-colors active:bg-blue"
                  >
                    ورود / ثبت‌نام
                  </Link>
                )}
              </motion.div>

              {/* ناوبری اصلی */}
              <nav>
                <BigLink to="/products" onClick={onClose}>
                  همه محصولات
                </BigLink>

                {/* دسته‌بندی‌ها */}
                <motion.div
                  variants={itemVariants}
                  className="border-b border-ink/10"
                >
                  <button
                    type="button"
                    onClick={() => setCatsOpen((previous) => !previous)}
                    aria-expanded={catsOpen}
                    className="flex min-h-[60px] w-full items-center justify-between gap-3 py-3 text-ink active:bg-ink/5"
                  >
                    <span
                      className={`font-heading text-2xl leading-none transition-colors sm:text-3xl ${
                        catsOpen ? "text-blue" : ""
                      }`}
                    >
                      دسته‌بندی‌ها
                    </span>

                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-300 ${
                        catsOpen ? "rotate-180 text-blue" : "text-ink/40"
                      }`}
                    />
                  </button>

                  <Collapse open={catsOpen}>
                    <div className="pb-4 pr-4">
                      {isLoading ? (
                        <div className="animate-pulse space-y-3 py-2">
                          {Array.from({ length: 4 }).map((_, index) => (
                            <div
                              key={index}
                              className="h-4 w-1/2 rounded bg-ink/10"
                            />
                          ))}
                        </div>
                      ) : categoriesStatus === "failed" ? (
                        <ErrorState
                          message="خطا در دریافت دسته‌بندی‌ها"
                          onRetry={() => dispatch(fetchCategories())}
                        />
                      ) : (
                        categories.map((cat) => {
                          const hasKids = cat.children?.length > 0;
                          const expanded = expandedId === cat._id;

                          return (
                            <div
                              key={cat._id}
                              className="border-t border-ink/5 first:border-t-0"
                            >
                              <div className="flex items-center">
                                <Link
                                  to={`/category/${cat.slug}`}
                                  onClick={onClose}
                                  className="flex min-h-11 flex-1 items-center font-body text-[15px] text-ink active:text-blue"
                                >
                                  {cat.name}
                                </Link>

                                {hasKids && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedId(
                                        expanded ? null : cat._id
                                      )
                                    }
                                    aria-label={`زیردسته‌های ${cat.name}`}
                                    aria-expanded={expanded}
                                    className="flex h-11 w-11 items-center justify-center text-ink/40 active:text-blue"
                                  >
                                    <ChevronDown
                                      size={16}
                                      className={`transition-transform duration-300 ${
                                        expanded ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {hasKids && (
                                <Collapse open={expanded}>
                                  <div className="mb-2 mr-1 border-r border-ink/10 pr-4">
                                    {cat.children.map((child) => (
                                      <Link
                                        key={child._id}
                                        to={`/category/${child.slug}`}
                                        onClick={onClose}
                                        tabIndex={expanded ? 0 : -1}
                                        className="flex min-h-10 items-center font-body text-sm text-ink/55 active:text-blue"
                                      >
                                        {child.name}
                                      </Link>
                                    ))}
                                  </div>
                                </Collapse>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </Collapse>
                </motion.div>

                <BigLink
                  to="/cart"
                  badge={cartCount}
                  onClick={onClose}
                >
                  سبد خرید
                </BigLink>

                {user && (
                  <BigLink
                    to="/profile?tab=orders"
                    onClick={onClose}
                  >
                    سفارش‌های من
                  </BigLink>
                )}

                <BigLink to="/contact" onClick={onClose}>
                  پشتیبانی
                </BigLink>
              </nav>
            </div>

            {/* پایین منو */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-ink/10 px-5 py-3">
              <a
                href={`tel:${STORE.phone}`}
                className="flex min-h-11 items-center gap-2 font-body text-sm text-ink/60 active:text-blue"
              >
                <Phone size={15} />
                <span dir="ltr">{STORE.phoneDisplay}</span>
              </a>

              {user && (
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="flex min-h-11 items-center gap-2 font-body text-sm text-red-500"
                >
                  <LogOut size={16} />
                  خروج
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default MobileMenu;
