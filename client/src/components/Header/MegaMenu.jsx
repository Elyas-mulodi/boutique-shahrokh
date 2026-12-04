import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import ErrorState from "../ErrorState";
import { fetchCategories } from "../../redux/slices/categorySlice";

const HOVER = "[@media(hover:hover)]";

const panel = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.22,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.035,
    },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

const card = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

function MegaMenuSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-3 gap-6 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="aspect-[4/3] rounded-xl bg-ink/10" />
          <div className="h-4 w-1/2 rounded bg-ink/10" />
          <div className="h-3 w-3/4 rounded bg-ink/10" />
          <div className="h-3 w-2/3 rounded bg-ink/10" />
        </div>
      ))}
    </div>
  );
}

function MegaMenu({ categories = [], status, onNavigate }) {
  const dispatch = useDispatch();
  const isLoading = status === "loading" || status === "idle";

  return (
    <motion.div
      variants={panel}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-x-0 top-full z-40"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto overscroll-contain rounded-b-3xl border border-t-0 border-ink/10 bg-paper p-6 shadow-xl lg:p-8">
          {isLoading ? (
            <MegaMenuSkeleton />
          ) : status === "failed" ? (
            <ErrorState
              message="خطا در دریافت دسته‌بندی‌ها"
              onRetry={() => dispatch(fetchCategories())}
            />
          ) : categories.length === 0 ? (
            <p className="py-6 text-center font-body text-ink/50">
              دسته‌بندی‌ای یافت نشد
            </p>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[200px_1fr] lg:gap-10">
              <div className="flex items-end justify-between gap-4 border-b border-ink/10 pb-4 lg:flex-col lg:items-start lg:justify-between lg:border-b-0 lg:border-l lg:pb-0 lg:pl-8">
                <div>
                  <p
                    dir="ltr"
                    className="mb-2 text-right font-body text-[10px] tracking-[0.4em] text-ink/40"
                  >
                    COLLECTIONS
                  </p>
                  <h3 className="font-heading text-3xl leading-tight text-ink lg:text-4xl">
                    دسته‌بندی‌ها
                  </h3>
                  <p className="mt-2 font-body text-xs text-ink/50">
                    {categories.length.toLocaleString("fa-IR")} کالکشن
                  </p>
                </div>

                <Link
                  to="/products"
                  onClick={onNavigate}
                  className="group flex shrink-0 items-center gap-2 font-body text-sm text-blue"
                >
                  مشاهده همه محصولات
                  <ArrowLeft
                    size={16}
                    className={`transition-transform duration-300 ${HOVER}:group-hover:-translate-x-1`}
                  />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
                {categories.map((cat, i) => (
                  <motion.div key={cat._id} variants={card}>
                    <Link
                      to={`/category/${cat.slug}`}
                      onClick={onNavigate}
                      className="group block"
                    >
                      <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-ink/5">
                        {cat.image && (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-500 ${HOVER}:group-hover:scale-105`}
                          />
                        )}
                        <span className="absolute right-2 top-2 rounded-full bg-paper/90 px-2 py-0.5 font-body text-[10px] text-ink">
                          {(i + 1).toLocaleString("fa-IR", {
                            minimumIntegerDigits: 2,
                          })}
                        </span>
                      </div>

                      <span
                        className={`font-heading font-bold text-ink transition-colors ${HOVER}:group-hover:text-blue`}
                      >
                        {cat.name}
                      </span>
                    </Link>

                    {cat.children?.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {cat.children.map((child) => (
                          <li key={child._id}>
                            <Link
                              to={`/category/${child.slug}`}
                              onClick={onNavigate}
                              className="group/child flex items-center gap-2 py-0.5 font-body text-sm text-ink/60 transition-colors hover:text-blue"
                            >
                              <span
                                aria-hidden
                                className={`h-px w-0 bg-blue transition-[width] duration-300 ${HOVER}:group-hover/child:w-3`}
                              />
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default MegaMenu;
