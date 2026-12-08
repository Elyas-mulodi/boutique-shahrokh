import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Shirt, Truck, Headphones, ArrowLeft, MapPin } from "lucide-react";
import { STORE } from "../../constants/storeInfo";

const values = [
  {
    icon: Shirt,
    title: "انتخاب با دقت",
    text: "لباس‌ها را با دقت انتخاب می‌کنیم تا خریدی مطمئن داشته باشید.",
  },
  {
    icon: Truck,
    title: "ارسال به سراسر کشور",
    text: "سفارش شما به مشهد و همه شهرها ارسال می‌شود.",
  },
  {
    icon: Headphones,
    title: "پشتیبانی تلفنی",
    text: "برای هر سوالی می‌توانید با ما تماس بگیرید.",
  },
];

const ease = [0.22, 1, 0.36, 1];
const fa = (n) => n.toLocaleString("fa-IR");

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/ نوار متحرک پایین هیرو /;
function Marquee({ items }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div
      dir="ltr"
      className="relative overflow-hidden border-t border-paper/15 py-4"
    >
      <motion.div
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        className="flex w-max items-center"
      >
        {[...row, ...row].map((t, i) => (
          <span
            key={i}
            dir="rtl"
            className="flex items-center whitespace-nowrap font-body text-sm text-paper/70"
          >
            <span className="px-6">{t}</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-paper/40"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ArchFrame() {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[17rem] sm:max-w-xs lg:max-w-sm">
      {!imgError ? (
        <img
          src="/assets/about-hero.jpg"
          alt={`فروشگاه ${STORE.name}`}
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full rounded-t-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 rounded-t-full border border-paper/25" />
          <div className="absolute inset-4 rounded-t-full border border-paper/20" />
          <div className="absolute inset-8 rounded-t-full border border-paper/15" />
          <div className="absolute inset-12 flex items-center justify-center rounded-t-full bg-paper/[0.06]">
            <Shirt size={38} strokeWidth={1} className="text-paper/60" />
          </div>
        </>
      )}
    </div>
  );
}

function AboutPage() {
  const reduce = useReducedMotion();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.address)}`;

  const heroLine = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <div className="py-6 md:py-12">
      <section className="overflow-hidden rounded-[2rem] bg-ink text-paper md:rounded-[2.5rem]">
        <div className="grid items-center gap-10 px-6 pb-10 pt-12 sm:px-10 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-6 lg:px-16 lg:pb-16 lg:pt-20">
          <div>
            <motion.p
              {...heroLine(0)}
              className="mb-5 font-body text-sm text-paper/55"
            >
              درباره ما
            </motion.p>
            <motion.h1
              {...heroLine(0.1)}
              className="font-heading text-4xl leading-[1.25] sm:text-5xl lg:text-7xl lg:leading-[1.2]"
            >
              لباس مناسب را
              <br />
              <span className="text-paper/55">ساده پیدا کنید.</span>
            </motion.h1>
            <motion.p
              {...heroLine(0.25)}
              className="mt-6 max-w-md font-body text-sm leading-8 text-paper/65 sm:text-base"
            >
              {STORE.name}؛ فروشگاه پوشاک در مشهد، هم حضوری و هم آنلاین.
            </motion.p>
          </div>

          <motion.div {...heroLine(0.35)}>
            <ArchFrame />
          </motion.div>
        </div>

        <Marquee items={values.map((v) => v.title)} />
      </section>

      <section className="mt-16 grid gap-8 md:mt-28 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-5">
          <p className="mb-4 font-body text-xs text-ink/45">داستان ما</p>
          <h2 className="font-heading text-3xl leading-snug text-ink md:text-4xl">
            از مشهد،
            <br />
            برای همه‌ی شهرها
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="space-y-6 md:col-span-7 md:pt-8">
          <p className="font-heading text-xl leading-10 text-ink md:text-2xl md:leading-[3rem]">
            {STORE.name} یک فروشگاه پوشاک در مشهد است. هدف ما این است که پیدا
            کردن لباس مناسب، هم برای مشتریان حضوری و هم برای خریداران آنلاین،
            ساده و دلپذیر باشد.
          </p>
          <p className="font-body text-sm leading-8 text-ink/60 md:text-base">
            می‌توانید به فروشگاه ما در {STORE.address} سر بزنید، یا از همین سایت
            سفارش خود را ثبت کنید.
          </p>
        </Reveal>
      </section>

      <section className="mt-16 md:mt-28">
        <Reveal className="mb-8 flex items-end justify-between border-b border-ink/10 pb-4 md:mb-12">
          <h2 className="font-heading text-2xl text-ink md:text-3xl">چرا ما</h2>
          <span className="font-body text-xs text-ink/45 tabular-nums">
            {fa(values.length)} دلیل
          </span>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 0.1}
              className={i === 1 ? "md:mt-10" : ""}
            >
              <div className="group h-full rounded-[1.75rem] bg-ink/[0.04] p-7 transition-colors duration-500 hover:bg-ink md:p-8">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-paper transition-colors duration-500 group-hover:bg-paper/10">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-ink transition-colors duration-500 group-hover:text-paper"
                    />
                  </div>
                  <span className="font-heading text-5xl leading-none text-ink/10 transition-colors duration-500 group-hover:text-paper/15 tabular-nums">
                    {fa(i + 1).padStart(2, "۰")}
                  </span>
                </div>
                <h3 className="mt-10 font-heading text-lg text-ink transition-colors duration-500 group-hover:text-paper md:mt-14">
                  {title}
                </h3>
                <p className="mt-3 font-body text-sm leading-7 text-ink/60 transition-colors duration-500 group-hover:text-paper/70">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="mt-16 md:mt-28">
        <section className="relative overflow-hidden rounded-[2rem] bg-blue text-paper md:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-paper/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full border border-paper/10"
          />

          <div className="relative grid items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1fr_auto] lg:px-16 lg:py-16">
            <div>
              <p className="mb-4 font-body text-sm text-paper/65">
                فروشگاه حضوری
              </p>
              <h2 className="font-heading text-3xl leading-snug md:text-5xl md:leading-tight">
                به فروشگاه ما سر بزنید
              </h2>
              <p
                className="mt-5 f

lex max-w-md items-start gap-2.5 font-body text-sm leading-7 text-paper/75 md:text-base"
              >
                <MapPin size={18} strokeWidth={1.5} className="mt-1 shrink-0" />
                {STORE.address}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link
                to="/products"
                className="group inline-flex items-center justify-between gap-6 rounded-full bg-paper px-7 py-4 font-body text-sm text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-blue"
              >
                مشاهده محصولات
                <ArrowLeft
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:-translate-x-1.5"
                />
              </Link>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-paper/40 px-7 py-4 font-body text-sm text-paper transition-colors hover:bg-paper/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-blue"
              >
                مسیریابی روی نقشه
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

export default AboutPage;
