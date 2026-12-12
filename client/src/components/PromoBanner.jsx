import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Truck } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/*
  بنر تمام‌عرض با عکس: لایه‌ی گرادیان برای خوانایی متن،
  حرکت آرام عکس هنگام دیده شدن، و متن راست‌چین که مرحله‌به‌مرحله ظاهر می‌شود.
  بدون عکس هم ظاهر کامل دارد (نور آبی + مونوگرام توخالی).
*/
function PromoBanner({
  title = "ساده بپوش، خاص دیده شو",
  text = "هر قطعه با دقت انتخاب شده تا ست کردنش راحت باشه و تنت بشینه.",
  ctaText = "مشاهده کالکشن",
  ctaTo = "/products",
  monogram = "ش",
  image = "/assets/promo-banner.jpg",
}) {
  const reduce = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const item = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section className="py-10">
      <div className="relative isolate flex min-h-[30rem] items-end overflow-hidden rounded-[2rem] bg-ink md:min-h-[32rem] md:items-center md:rounded-[2.5rem] lg:min-h-[36rem]">
        {/* پس‌زمینه */}
        {!imgError ? (
          <motion.img
            src={image}
            alt=""
            aria-hidden="true"
            onError={() => setImgError(true)}
            initial={reduce ? false : { scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease }}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        ) : (
          <>
            <div aria-hidden="true" className="absolute -bottom-40 -left-32 -z-20 h-[30rem] w-[30rem] rounded-full bg-blue/40 blur-3xl" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-4 -z-10 select-none font-heading text-[16rem] font-bold leading-none text-transparent md:left-16 md:text-[24rem]"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.18)" }}
            >
              {monogram}
            </span>
          </>
        )}

        {/* گرادیان خوانایی: از پایین در موبایل، از راست در دسکتاپ */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/0 md:bg-gradient-to-l md:from-ink/90 md:via-ink/55 md:to-ink/0"
        />

        {/* محتوا */}
        <div className="w-full px-6 pb-10 pt-40 sm:px-10 md:max-w-[34rem] md:px-14 md:py-16 lg:max-w-[40rem] lg:px-20">
          <motion.span
            {...item(0)}
            className="inline-flex items-center gap-2 rounded-full border border-paper/25 bg-paper/10 px-4 py-2 font-body text-xs text-paper backdrop-blur-md"
          >
            <Truck size={14} strokeWidth={1.5} />
            ارسال به سراسر کشور
          </motion.span>

          <motion.h2
            {...item(0.12)}
            className="mt-6 font-heading text-4xl font-bold leading-[1.3] text-paper sm:text-5xl lg:text-6xl lg:leading-[1.25]"
          >
            {title}
          </motion.h2>

          <motion.p
            {...item(0.24)}
            className="mt-5 max-w-md font-body text-sm leading-8 text-paper/75 md:text-base"
          >
            {text}
          </motion.p>

          <motion.div {...item(0.36)} className="mt-9">
            <Link
              to={ctaTo}
              className="group inline-flex items-center gap-5 rounded-full bg-paper py-2.5 pl-2.5 pr-8 font-body text-sm font-bold text-ink transition-colors duration-300 hover:bg-blue hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {ctaText}
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-paper group-hover:text-ink">
                <ArrowLeft
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;