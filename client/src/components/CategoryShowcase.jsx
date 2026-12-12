import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CategoryShowcaseSkeleton from "./CategoryShowcaseSkeleton";
import ErrorState from "./ErrorState";
import { fetchCategories } from "../redux/slices/categorySlice";

const HOVER = "[@media(hover:hover)]";

const toFa = (n) => n.toLocaleString("fa-IR", { minimumIntegerDigits: 2 });

function wrapOffset(index, active, total) {
  let distance = index - active;

  if (distance > total / 2) distance -= total;
  if (distance < -total / 2) distance += total;

  return distance;
}

function SectionHead() {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
      <div>
        <p
          dir="ltr"
          className="mb-1.5 text-right font-body text-[10px] tracking-[0.35em] text-white/40"
        >
          SHOP BY CATEGORY
        </p>

        <h2 className="font-heading text-2xl font-bold text-white md:text-4xl">
          دسته‌بندی‌ها
        </h2>
      </div>

      <Link
        to="/products"
        className={`group hidden shrink-0 items-center gap-2 font-body text-sm text-white/75 md:flex ${HOVER}:hover:text-white`}
      >
        همه محصولات
        <ArrowLeft
          size={16}
          className={`transition-transform duration-300 ${HOVER}:group-hover:-translate-x-1`}
        />
      </Link>
    </div>
  );
}

function Card3D({ cat, offset, index, total, onSelect, reduce }) {
  const abs = Math.abs(offset);
  const isCenter = offset === 0;
  const visible = abs <= 2;

  const x = offset * 56;
  const rotate = isCenter ? 0 : offset > 0 ? -32 : 32;
  const scale = isCenter ? 1 : abs === 1 ? 0.85 : 0.72;
  const z = isCenter ? 0 : abs === 1 ? -80 : -160;

  return (
    <motion.div
      initial={false}
      animate={{
        x: `${x}%`,
        rotateY: rotate,
        scale,
        z,
        opacity: visible ? 1 : 0,
      }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 190,
              damping: 26,
              mass: 0.9,
            }
      }
      style={{
        zIndex: 10 - abs,
        pointerEvents: visible ? "auto" : "none",
        transformStyle: "preserve-3d",
      }}
      className="absolute left-1/2 top-0 -ml-[27%] h-full w-[54%] sm:-ml-[20%] sm:w-[40%] md:-ml-[15%] md:w-[30%] lg:-ml-[12.5%] lg:w-[25%]"
      aria-hidden={!visible}
      inert={!visible}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#111D36] shadow-2xl shadow-black/40 ${
          isCenter ? "" : "cursor-pointer"
        }`}
      >
        {cat.image ? (
          <img
            src={cat.image}
            alt={isCenter ? cat.name : ""}
            loading={abs <= 1 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-heading text-7xl text-white/15">
            {cat.name?.[0]}
          </div>
        )}

        {/* لایه تیره کارت‌ها */}
        <div
          className={`absolute inset-0 bg-[#071226] transition-opacity duration-500 ${
            isCenter ? "opacity-10" : abs === 1 ? "opacity-50" : "opacity-70"
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071226] via-[#071226]/10 to-transparent" />

        {/* محتوای کارت وسط */}
        <div
          className={`absolute inset-x-0 bottom-0 p-3.5 text-white transition-all duration-500 md:p-5 ${
            isCenter
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          <span className="font-body text-[10px] text-white/65">
            {toFa(index + 1)} / {toFa(total)}
          </span>

          <h3 className="mt-1 font-heading text-xl font-bold leading-tight md:text-2xl">
            {cat.name}
          </h3>

          {cat.children?.length > 0 && (
            <p className="mt-2 hidden line-clamp-1 font-body text-xs text-white/55 sm:block">
              {cat.children
                .slice(0, 3)
                .map((child) => child.name)
                .join(" · ")}
            </p>
          )}

          <Link
            to={`/category/${cat.slug}`}
            className="group mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white py-1 pe-1 ps-4 font-body text-xs font-bold text-[#0B1730] transition-colors hover:bg-blue hover:text-white md:text-sm"
            tabIndex={isCenter ? 0 : -1}
          >
            مشاهده
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D4ED8] text-white transition-transform duration-300 md:h-8 md:w-8">
              <ArrowLeft size={14} />
            </span>
          </Link>
        </div>

        {/* انتخاب کارت‌های کناری */}
        {!isCenter && (
          <button
            type="button"
            onClick={() => onSelect(index)}
            tabIndex={visible ? 0 : -1}
            aria-label={`انتخاب دسته‌بندی ${cat.name}`}
            className="absolute inset-0 z-10 cursor-pointer"
          />
        )}
      </div>
    </motion.div>
  );
}

function Carousel({ items }) {
  const reduce = useReducedMotion();
  const total = items.length;

  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive((current) => (current >= total ? 0 : current));
  }, [total]);

  const next = useCallback(() => {
    if (total < 2) return;
    setActive((current) => (current + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    if (total < 2) return;
    setActive((current) => (current - 1 + total) % total);
  }, [total]);

  // کنترل با کیبورد فقط هنگام فوکوس داخل Carousel
  const handleKeyDown = (e) => {
    if (
      e.target instanceof HTMLElement &&
      (e.target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName))
    ) {
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      next();
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <div
      role="region"
      aria-label="دسته‌بندی محصولات"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
    >
      {/* صحنه سه بعدی */}
      <motion.div
        className="relative mx-auto h-[300px] w-full select-none overflow-hidden sm:h-[340px] lg:h-[380px]"
        style={{
          perspective: 1200,
          touchAction: "pan-y",
        }}
        onPanEnd={(_, info) => {
          if (total < 2) return;

          const { x, y } = info.offset;

          if (Math.abs(x) < 45 || Math.abs(x) < Math.abs(y)) {
            return;
          }

          x < 0 ? next() : prev();
        }}
      >
        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((cat, index) => (
            <Card3D
              key={cat._id}
              cat={cat}
              index={index}
              total={total}
              offset={wrapOffset(index, active, total)}
              onSelect={setActive}
              reduce={reduce}
            />
          ))}
        </div>
      </motion.div>

      {/* کنترل‌ها */}
      {total > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4 md:mt-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="دسته‌بندی قبلی"
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors active:bg-blue ${HOVER}:hover:border-blue ${HOVER}:hover:bg-blue`}
            >
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="دسته‌بندی بعدی"
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors active:bg-blue ${HOVER}:hover:border-blue ${HOVER}:hover:bg-blue`}
            >
              <ArrowLeft size={17} />
            </button>
          </div>

          {/* نشانگرها */}
          <div className="flex items-center gap-1.5">
            {items.map((cat, index) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`رفتن به ${cat.name}`}
                aria-current={index === active ? "true" : undefined}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-[3px] rounded-full bg-white transition-all duration-300 ${
                    index === active ? "w-6 opacity-100" : "w-2.5 opacity-30"
                  }`}
                />
              </button>
            ))}
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1.5 font-body text-xs text-white/70 transition-colors hover:text-white md:hidden"
          >
            همه
            <ArrowLeft size={14} />
          </Link>
        </div>
      )}

      {total === 1 && (
        <div className="mt-5 text-center text-xs text-white/50">
          فقط یک دسته‌بندی موجود است
        </div>
      )}
    </div>
  );
}

function Frame({ children }) {
  return (
    <section className="w-full py-5 md:py-8">
      {" "}
      <div className="relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#09152B] px-4 py-9 text-white shadow-xl shadow-[#071226]/10 md:rounded-[32px] md:px-10 md:py-12">
        {/* نور پس‌زمینه */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.22),transparent_65%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-blue/10 blur-[90px]"
        />

        <div className="relative mx-auto max-w-7xl">{children}</div>
      </div>
    </section>
  );
}

function CategoryShowcase() {
  const dispatch = useDispatch();

  const { items: categories, status } = useSelector(
    (state) => state.categories,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]);

  if (status === "loading" || status === "idle") {
    return (
      <section className="py-10 md:py-14">
        <CategoryShowcaseSkeleton />
      </section>
    );
  }

  if (status === "failed") {
    return (
      <section className="py-10 md:py-14">
        <ErrorState
          message="خطا در دریافت دسته‌بندی‌ها"
          onRetry={() => dispatch(fetchCategories())}
        />
      </section>
    );
  }

  if (!categories?.length) return null;

  const items = categories.slice(0, 10);

  return (
    <Frame>
      <SectionHead />
      <Carousel items={items} />
    </Frame>
  );
}

export default CategoryShowcase;
