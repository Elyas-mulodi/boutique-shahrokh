
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Send,
  ArrowLeft,
  ArrowUp,
  Phone,
  Clock,
  MapPin,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";
import { STORE, DEVELOPER } from "../constants/storeInfo";

const HOVER = "[@media(hover:hover)]";

const guideLinks = [
  { label: "درباره ما", to: "/about" },
  { label: "تماس با ما", to: "/contact" },
  { label: "ارسال و هزینه‌ها", to: "/shipping" },
  { label: "سوالات متداول", to: "/faq" },
  { label: "شرایط و قوانین", to: "/terms" },
  { label: "حریم خصوصی", to: "/privacy" },
];

const features = [
  {
    icon: Truck,
    title: "ارسال به سراسر ایران",
    desc: "بسته‌بندی امن و پیگیری سفارش",
  },
  {
    icon: ShieldCheck,
    title: "اصالت کالا",
    desc: "محصولات با کیفیت و تضمین‌شده",
  },
  {
    icon: RotateCcw,
    title: "مرجوعی آسان",
    desc: "طبق شرایط و قوانین فروشگاه",
  },
  {
    icon: Headphones,
    title: "پشتیبانی",
    desc: "پاسخگو در ساعات کاری",
  },
];

const ENAMAD_URL =
  "https://trustseal.enamad.ir/?id=8833521&Code=rofakVdou47iV8HSANjWnqpKwfrgHEKy";

const ENAMAD_IMAGE =
  "https://trustseal.enamad.ir/logo.aspx?id=8833521&Code=rofakVdou47iV8HSANjWnqpKwfrgHEKy";

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function SocialLink({ href, label, children }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-colors active:bg-blue ${HOVER}:hover:border-blue ${HOVER}:hover:bg-blue ${HOVER}:hover:text-paper`}
    >
      {children}
    </a>
  );
}

function ColTitle({ children }) {
  return (
    <h4 className="mb-4 flex items-center gap-3 font-heading text-[15px] text-paper">
      <span className="h-px w-5 bg-blue" aria-hidden="true" />
      {children}
    </h4>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className={`inline-block py-1.5 font-body text-sm text-paper/65 transition-all duration-200 active:text-paper ${HOVER}:hover:-translate-x-1 ${HOVER}:hover:text-paper`}
    >
      {children}
    </Link>
  );
}

function CollectionTile({ cat }) {
  return (
    <Link
      to={`/category/${cat.slug}`}
      className="group relative block aspect-[3/4] w-[62%] shrink-0 snap-start overflow-hidden rounded-2xl bg-paper/10 sm:w-[38%] md:w-auto"
    >
      {cat.image && (
        <img
          src={cat.image}
          alt={cat.name}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${HOVER}:group-hover:scale-105`}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />

      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-paper">
        <span className="font-heading text-base md:text-lg">
          {cat.name}
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper/15 transition-colors ${HOVER}:group-hover:bg-blue`}
        >
          <ArrowLeft size={15} />
        </span>
      </div>
    </Link>
  );
}

function Footer() {
  const categories =
    useSelector((state) => state.categories?.items) || [];

  const tiles = categories
    .filter((category) => category.image)
    .slice(0, 4);

  const toTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Intl.NumberFormat("fa-IR", {
    useGrouping: false,
  }).format(new Date().getFullYear());

  return (
    <footer
      dir="rtl"
    >
      <div className="relative overflow-hidden bg-ink text-paper ">
        {/* تابش آبی ملایم */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-bl from-blue/25 via-transparent to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          {/* ویژگی‌ها */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 border-b border-paper/10 py-9 md:grid-cols-4 md:py-12">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/20 text-paper">
                  <Icon size={19} strokeWidth={1.5} />
                </span>

                <div className="min-w-0">
                  <p className="font-heading text-sm md:text-[15px]">
                    {title}
                  </p>

                  <p className="mt-1 font-body text-[11px] leading-5 text-paper/50 md:text-xs">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* کالکشن‌ها */}
          {tiles.length > 0 && (
            <div className="pt-10 md:pt-14">
              <div className="mb-5 flex items-end justify-between gap-4">
                <h3 className="font-heading text-2xl md:text-3xl">
                  کالکشن‌ها
                </h3>

                <Link
                  to="/products"
                  className={`group flex items-center gap-2 font-body text-sm text-paper/70 transition-colors ${HOVER}:hover:text-paper`}
                >
                  همه محصولات

                  <ArrowLeft
                    size={15}
                    className={`transition-transform duration-300 ${HOVER}:group-hover:-translate-x-1`}
                  />
                </Link>
              </div>

              <div
                className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0 md:pb-0 md:[scrollbar-width:auto] [&::-webkit-scrollbar]:hidden"
                style={{
                  gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))`,
                }}
              >
                {tiles.map((cat) => (
                  <CollectionTile key={cat._id} cat={cat} />
                ))}
              </div>
            </div>
          )}

          {/* معرفی فروشگاه و شبکه‌های اجتماعی */}
          <div className="mt-10 flex flex-col gap-6 py-5 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-12">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl">
                {STORE.name}
              </h3>

              <p className="mt-3 max-w-sm font-body text-sm leading-7 text-paper/60">
                پوشاک با کیفیت و طراحی متفاوت، برای سبکی که مال خودته.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <SocialLink href={STORE.instagram} label="اینستاگرام">
                <InstagramIcon />
              </SocialLink>

              <SocialLink href={STORE.telegram} label="تلگرام">
                <Send size={18} strokeWidth={1.7} />
              </SocialLink>
            </div>
          </div>

          {/* لینک‌ها */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-12 md:py-16">
            {/* دسته‌بندی‌ها */}
            <nav className="md:col-span-3" aria-label="دسته‌بندی‌ها">
              <ColTitle>دسته‌بندی‌ها</ColTitle>

              <ul>
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat._id}>
                    <FooterLink to={`/category/${cat.slug}`}>
                      {cat.name}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* راهنما */}
            <nav className="md:col-span-3" aria-label="راهنما">
              <ColTitle>راهنما</ColTitle>

              <ul>
                {guideLinks.map((item) => (
                  <li key={item.to}>
                    <FooterLink to={item.to}>
                      {item.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* ارتباط با ما */}
            <div className="col-span-2 md:col-span-6">
              <ColTitle>ارتباط با ما</ColTitle>

              <ul className="space-y-4 font-body text-sm text-paper/65">
                {STORE.phone && (
                  <li>
                    <a
                      href={`tel:${STORE.phone}`}
                      className={`flex min-h-8 items-center gap-3 transition-colors active:text-paper ${HOVER}:hover:text-paper`}
                    >
                      <Phone size={16} className="shrink-0 text-blue" />
                      <span dir="ltr">{STORE.phoneDisplay}</span>
                    </a>
                  </li>
                )}

                {STORE.hours && (
                  <li className="flex items-center gap-3">
                    <Clock size={16} className="shrink-0 text-blue" />
                    <span>{STORE.hours}</span>
                  </li>
                )}

                {STORE.address && (
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="mt-1 shrink-0 text-blue" />
                    <span className="max-w-sm leading-7">
                      {STORE.address}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* اعتماد */}
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-paper/10 py-6">
            <div className="flex items-center gap-3">
              {/* اینماد */}
              <a
                referrerPolicy="origin"
                target="_blank"
                rel="noopener noreferrer"
                href={ENAMAD_URL}
                aria-label="مشاهده نماد اعتماد الکترونیکی"
                className="flex h-[76px] w-[76px] items-center justify-center rounded-2xl bg-white p-1.5"
              >
                <img
                  referrerPolicy="origin"
                  src={ENAMAD_IMAGE}
                  alt="نماد اعتماد الکترونیکی"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </a>

              {/* زرین‌پال */}
              <div className="flex h-[76px] flex-col justify-center rounded-2xl border border-paper/15 px-5">
                <span className="font-body text-[10px] text-paper/45">
                  پرداخت امن با
                </span>

                <span className="mt-0.5 font-heading text-sm">
                  زرین‌پال
                </span>
              </div>
            </div>

            {/* بازگشت به بالا */}
            <button
              type="button"
              onClick={toTop}
              aria-label="بازگشت به بالا"
              className={`group flex items-center gap-3 font-body text-xs text-paper/60 transition-colors active:text-paper ${HOVER}:hover:text-paper`}
            >
              بازگشت به بالا

              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 transition-colors ${HOVER}:group-hover:border-blue ${HOVER}:group-hover:bg-blue`}
              >
                <ArrowUp size={17} />
              </span>
            </button>
          </div>

          {/* پایین */}
          <div
            className="flex flex-col items-center justify-between gap-3 border-t border-paper/10 py-5 text-center font-body text-[11px] text-paper/40 md:flex-row md:text-start"
            style={{
              paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))",
            }}
          >
            <p>
              ©️ {currentYear} {STORE.name}. تمامی حقوق محفوظ است.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>طراحی و توسعه:</span>

              {DEVELOPER.telegram && (
                <a
                  href={DEVELOPER.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-paper/70 transition-colors ${HOVER}:hover:text-paper`}
                >
                  <Send size={12} />
                  {DEVELOPER.name}
                </a>
              )}

              {DEVELOPER.telegram && DEVELOPER.phone && (
                <span
                  className="h-3 w-px bg-paper/20"
                  aria-hidden="true"
                />
              )}

              {DEVELOPER.phone && (
                <a
                  href={`tel:${DEVELOPER.phone}`}
                  dir="ltr"
                  className={`transition-colors ${HOVER}:hover:text-paper`}
                >
                  {DEVELOPER.phoneDisplay}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
