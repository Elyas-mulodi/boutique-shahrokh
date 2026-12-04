import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EMPTY_BANNERS, fetchBanners } from "../redux/slices/bannerSlice";

// اگه هیچ بنری ساخته نشده باشه (یا سرور جواب نده)، همین هیرو نمایش داده میشه
const FALLBACK = {
  _id: "fallback",
  eyebrow: "کالکشن جدید",
  title: "بوتیک شاهرخ",
  subtitle: "جدیدترین کالکشن لباس، با کیفیت و سبک متفاوت",
  ctaText: "مشاهده محصولات",
  ctaLink: "/category/all",
  image: "/assets/hero.jpg",
  imageAlt: "بوتیک شاهرخ",
  focalPoint: { x: 50, y: 50 },
  textColor: "light",
  overlay: 30,
};

const SLIDE_INTERVAL = 7000;
const HOVER = "[@media(hover:hover)]";

const toFa = (n) => n.toLocaleString("fa-IR", { minimumIntegerDigits: 2 });

function imageSrc(url) {
  if (!url) return "";
  if (/^(https?:)?\/\//i.test(url) || url.startsWith("/assets/")) return url;
  return `${import.meta.env.VITE_UPLOADS_URL || ""}${url.startsWith("/") ? "" : "/"}${url}`;
}

function CtaLink({ to, className, children }) {
  if (/^https?:\/\//i.test(to)) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

// عنوان: هر کلمه از زیر یه ماسک بالا میاد
function MaskedTitle({ text, reduce }) {
  const words = String(text || "").split(" ");
  return (
    <h1 className="flex max-w-3xl flex-wrap gap-x-[0.28em] font-heading text-[clamp(2.4rem,9vw,6.25rem)] font-bold leading-[1.2]">
      {words.map((w, i) => (
        <span key={i} className="block overflow-hidden py-[0.08em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15 + i * 0.07,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function HeroSlide({ banner, priority, reduce }) {
  const light = banner.textColor !== "dark";
  const focal = banner.focalPoint || { x: 50, y: 50 };
  const hasCta = Boolean(banner.ctaText && banner.ctaLink);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="absolute inset-0"
    >
      {banner.image && (
        <picture>
          {banner.imageMobile && (
            <source
              media="(max-width: 767px)"
              srcSet={imageSrc(banner.imageMobile)}
            />
          )}
          <motion.img
            src={imageSrc(banner.image)}
            alt={banner.imageAlt || banner.title}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            initial={reduce ? false : { scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            style={{ objectPosition: `${focal.x}% ${focal.y}%` }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </picture>
      )}

      <div
        className={`absolute inset-0 ${light ? "bg-ink" : "bg-paper"}`}
        style={{ opacity: (banner.overlay ?? 40) / 100 }}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t to-transparent ${
          light ? "from-ink/90 via-ink/25" : "from-paper/90 via-paper/25"
        }`}
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-end px-5 pb-24 md:px-12 md:pb-28 ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {banner.eyebrow && (
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 font-body text-[11px] md:text-xs ${
              light ? "border-paper/40" : "border-ink/30"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            {banner.eyebrow}
          </motion.span>
        )}

        <MaskedTitle text={banner.title} reduce={reduce} />

        {banner.subtitle && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 max-w-md font-body text-sm leading-7 md:text-lg"
          >
            {banner.subtitle}
          </motion.p>
        )}

        {hasCta && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-7"
          >
            <CtaLink
              to={banner.ctaLink}
              className={`group inline-flex items-center gap-4 rounded-full py-1.5 pe-1.5 ps-6 font-body text-sm font-bold md:text-base ${
                light ? "bg-paper text-ink" : "bg-ink text-paper"
              }`}
            >
              {banner.ctaText}
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full bg-blue text-paper transition-transform duration-300 ${HOVER}:group-hover:-translate-x-1`}
              >
                <ArrowLeft size={18} />
              </span>
            </CtaLink>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function Hero() {
  const dispatch = useDispatch();
  const reduce = useReducedMotion();
  const { items, status } = useSelector(
    (state) => state.banners.byPlacement.hero ?? EMPTY_BANNERS,
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    dispatch(fetchBanners("hero"));
  }, [dispatch]);

  const banners = items.length > 0 ? items : [FALLBACK];
  const count = banners.length;
  const active = index % count;
  const current = banners[active];
  const light = current.textColor !== "dark";

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );

  const frame =
    "relative w-full overflow-hidden rounded-[22px] bg-ink md:rounded-[32px] " +
    "h-[calc(100svh-64px)] min-h-[520px] max-h-[920px] md:h-[calc(100svh-92px)]";
  const wrap = "px-2 pb-2 md:px-4 md:pb-4";

  // تا اولین پاسخ نیومده، فقط زمینه‌ی خالی
  const loading =
    items.length === 0 && (status === "idle" || status === "loading");
  if (loading) {
    return (
      <section aria-busy="true" className={wrap}>
        <div className={frame} />
      </section>
    );
  }

  const autoplay = count > 1 && !reduce;

  return (
    <section
      className={wrap}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      <style>{`@keyframes heroBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      <motion.div
        className={frame}
        style={{ touchAction: "pan-y" }}
        onPanEnd={(_, info) => {
          if (count < 2) return;
          const { x, y } = info.offset;
          if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y)) return;
          // RTL: سوایپ به چپ = بعدی
          x < 0 ? next() : prev();
        }}
      >
        <AnimatePresence>
          <HeroSlide
            key={current._id}
            banner={current}
            priority={active === 0}
            reduce={reduce}
          />
        </AnimatePresence>

        {/* کنترل‌ها */}
        {count > 1 && (
          <div
            className={`absolut

e inset-x-5 bottom-5 z-20 flex items-center justify-between gap-4 md:inset-x-12 md:bottom-8 ${
              light ? "text-paper" : "text-ink"
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="shrink-0 font-body text-xs tabular-nums">
                {toFa(active + 1)}
                <span className="opacity-40"> / {toFa(count)}</span>
              </span>

              <div className="flex items-center gap-1.5">
                {banners.map((b, i) => (
                  <button
                    key={b._id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`نمایش بنر ${i + 1}`}
                    aria-current={i === active}
                    className="flex h-6 items-center"
                  >
                    <span className="relative block h-[2px] w-8 overflow-hidden rounded-full bg-current/25 md:w-14">
                      {(i < active || (i === active && !autoplay)) && (
                        <span className="absolute inset-0 bg-current" />
                      )}
                      {i === active && autoplay && (
                        <span
                          key={`${current._id}-${active}`}
                          onAnimationEnd={next}
                          className="absolute inset-0 bg-current will-change-transform"
                          style={{
                            transformOrigin: "100% 50%",
                            animation: `heroBar ${SLIDE_INTERVAL}ms linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={prev}
                aria-label="بنر قبلی"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-current/30 transition-colors ${HOVER}:hover:bg-blue ${HOVER}:hover:border-blue ${HOVER}:hover:text-paper`}
              >
                <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="بنر بعدی"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-current/30 transition-colors ${HOVER}:hover:bg-blue ${HOVER}:hover:border-blue ${HOVER}:hover:text-paper`}
              >
                <ArrowLeft size={18} />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default Hero;
