import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ShoppingBag,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

import { fetchCategories } from "../../redux/slices/categorySlice";
import { logout } from "../../redux/slices/authSlice";

import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import UserMenu from "./UserMenu";

/* ───────────── Constants ───────────── */

const EASE = "ease-[cubic-bezier(.76,0,.24,1)]";
const HOVER = "[@media(hover:hover)]:group-hover:-translate-y-full";

/* ───────────── Rolling Text ───────────── */

function RollText({ children }) {
  return (
    <span
      className="relative block overflow-hidden"
      style={{
        height: "1.6em",
        lineHeight: "1.6em",
      }}
    >
      <span
        className={`block transition-transform duration-500 ${EASE} ${HOVER}`}
      >
        {children}
      </span>

      <span
        aria-hidden="true"
        className={`absolute right-0 top-full block text-blue transition-transform duration-500 ${EASE} ${HOVER}`}
      >
        {children}
      </span>
    </span>
  );
}

/* ───────────── Navigation Item ───────────── */

function NavItem({ to, children, onMouseEnter }) {
  return (
    <NavLink
      to={to}
      onMouseEnter={onMouseEnter}
      className="group relative flex items-start text-sm font-body text-ink"
    >
      {({ isActive }) => (
        <>
          <RollText>{children}</RollText>

          <span
            className={`absolute -bottom-1.5 right-0 h-[3px] w-[3px] rounded-full bg-blue transition-opacity ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      )}
    </NavLink>
  );
}

/* ───────────── Header ───────────── */

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  /* Redux */

  const user = useSelector((state) => state.auth.user);

  const categories = useSelector(
    (state) => state.categories.items || []
  );

  const categoriesStatus = useSelector(
    (state) => state.categories.status
  );

  const cartCount = useSelector((state) =>
    (state.cart.items || []).reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    )
  );

  /* Local States */

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const onCategoryRoute =
    location.pathname.startsWith("/category");

  /* ───────────── Mega Menu ───────────── */

  const openMega = () => {
    setSearchOpen(false);
    setMegaOpen(true);
  };

  /* ───────────── Logout ───────────── */

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  /* ───────────── Search ───────────── */

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(`/products?search=${encodeURIComponent(query)}`);

    setSearchOpen(false);
    setSearchTerm("");
  };

  /* ───────────── Scroll Optimization ───────────── */

  useEffect(() => {
    let frameId = null;

    // Initial scroll state
    setScrolled(window.scrollY > 60);

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;

        // Hysteresis prevents flickering near the threshold
        setScrolled((previous) =>
          previous ? currentY > 20 : currentY > 60
        );

        frameId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  /* ───────────── Escape Key ───────────── */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMegaOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* ───────────── Fetch Categories ───────────── */

  useEffect(() => {
    if (categoriesStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [categoriesStatus, dispatch]);

  /* ───────────── Close Menus On Route Change ───────────── */

  useEffect(() => {
    setMegaOpen(false);
    setSearchOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  /* ───────────── Render ───────────── */

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
      }}
    >
      <div
        onMouseLeave={() => setMegaOpen(false)}
        className={`relative border-b border-ink/10 transition-colors duration-300 ${
          scrolled
            ? "bg-paper/95 shadow-sm"
            : "bg-paper"
        }`}
      >
        {/* Main Header */}

        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-4 md:h-[76px]">

          {/* Right: Navigation */}

          <div className="flex min-w-0 items-center">

            {/* Mobile Hamburger */}

            <button
              type="button"
              className="group -mr-2 flex h-11 w-11 flex-col items-start justify-center gap-[6px] pr-2.5 md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="باز کردن منو"
            >
              <span className="h-[1.5px] w-6 bg-ink" />

              <span className="h-[1.5px] w-4 bg-ink transition-[width] duration-300 group-active:w-6" />
            </button>

            {/* Desktop Navigation */}

            <nav className="hidden items-center gap-5 md:flex lg:gap-9">

              <NavItem
                to="/products"
                onMouseEnter={() => setMegaOpen(false)}
              >
                محصولات
              </NavItem>

              {/* Categories */}

              <button
                type="button"
                onMouseEnter={openMega}
                onFocus={openMega}
                onClick={() => {
                  setSearchOpen(false);
                  setMegaOpen(true);
                }}
                aria-expanded={megaOpen}
                className="group relative flex items-start gap-1 text-sm font-body text-ink"
              >
                <span
                  className={`transition-colors ${
                    megaOpen || onCategoryRoute
                      ? "text-blue"
                      : ""
                  }`}
                >
                  <RollText>دسته‌بندی‌ها</RollText>
                </span>

                <ChevronDown
                  size={13}
                  className={`mt-1 transition-transform duration-300 ${
                    megaOpen
                      ? "rotate-180 text-blue"
                      : "text-ink/50"
                  }`}
                />
              </button>

              <NavItem
                to="/contact"
                onMouseEnter={() => setMegaOpen(false)}
              >
                پشتیبانی
              </NavItem>

            </nav>
          </div>

          {/* Center: Logo */}

          <Link
            to="/"
            onMouseEnter={() => setMegaOpen(false)}
            className="relative flex flex-col items-center px-2 leading-none"
          >
            <span
              className={`origin-center whitespace-nowrap font-heading text-ink transition-transform duration-300 ease-out text-xl md:text-3xl lg:text-4xl ${
                scrolled
                  ? "scale-[0.82] md:scale-[0.7]"
                  : "scale-100"
              }`}
            >
              بوتیک شاهرخ
            </span>

            <span
              dir="ltr"
              aria-hidden="true"
              className={`absolute top-full mt-1 hidden whitespace-nowrap font-body text-[9px] tracking-[0.5em] text-ink/50 transition-opacity duration-300 lg:block ${
                scrolled
                  ? "opacity-0"
                  : "opacity-100"
              }`}
            >
              SHAHROKH · BOUTIQUE
            </span>
          </Link>

          {/* Left: Actions */}

          <div
            className="flex items-center justify-self-end gap-0.5 md:gap-2 lg:gap-3"
            onMouseEnter={() => setMegaOpen(false)}
          >

            {/* Search Button */}

            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen((value) => !value);
              }}
              aria-label="جستجو"
              aria-expanded={searchOpen}
              className="group flex h-10 items-center gap-2 px-2.5 text-ink"
            >
              {searchOpen ? (
                <X size={20} />
              ) : (
                <Search size={20} />
              )}

              <span className="hidden text-sm font-body lg:block">
                <RollText>
                  {searchOpen ? "بستن" : "جستجو"}
                </RollText>
              </span>
            </button>

            {/* User Menu */}

            <div className="hidden h-10 min-w-10 items-center justify-center pt-1 md:flex">
              <UserMenu onLogout={handleLogout} />
            </div>

            {/* Shopping Cart */}

            <Link
              to="/cart"
              aria-label="سبد خرید"
              className="group relative flex h-10 min-w-10 items-center justify-center gap-2 rounded-full text-ink transition-colors md:border md:border-ink/20 md:px-3 lg:px-4 [@media(hover:hover)]:md:hover:border-ink [@media(hover:hover)]:md:hover:bg-ink [@media(hover:hover)]:md:hover:text-paper"
            >
              <ShoppingBag size={20} />

              <span className="hidden text-sm font-body lg:block">
                سبد خرید
              </span>

              {/* Cart Quantity */}

              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 18,
                  }}
                  className="absolute left-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue px-1 text-[10px] font-bold text-paper md:static"
                >
                  {cartCount.toLocaleString("fa-IR")}
                </motion.span>
              )}
            </Link>

          </div>
        </div>

        {/* Mega Menu */}

        <AnimatePresence>
          {megaOpen && (
            <MegaMenu
              categories={categories}
              status={categoriesStatus}
              onNavigate={() => setMegaOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Full Width Search */}

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="overflow-hidden border-t border-ink/10"
            >
              <div className="mx-auto max-w-5xl px-4 py-6 md:py-12">

                <form
                  onSubmit={handleSearch}
                  className="flex items-end gap-3 border-b-2 border-ink pb-3 md:gap-4"
                >
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="دنبال چی می‌گردی؟"
                    autoFocus
                    className="min-w-0 flex-1 bg-transparent font-heading text-xl text-ink outline-none placeholder:text-ink/25 sm:text-3xl md:text-5xl"
                  />

                  <button
                    type="submit"
                    aria-label="جستجو"
                    className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-blue md:h-12 md:w-12"
                  >
                    <ArrowLeft
                      size={20}
                      className="transition-transform duration-300 group-hover:-translate-x-1"
                    />
                  </button>
                </form>

                {/* Category Suggestions */}

                {categories?.length > 0 && (
                  <div className="-mx-4 mt-5 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:mt-6 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">

                    <span className="ml-2 shrink-0 text-[11px] font-body text-ink/40">
                      پیشنهادها
                    </span>

                    {categories.slice(0, 6).map((category) => (
                      <Link
                        key={category._id}
                        to={`/category/${category.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="shrink-0 whitespace-nowrap rounded-full border border-ink/15 px-4 py-1.5 text-xs font-body text-ink transition-colors [@media(hover:hover)]:hover:border-ink [@media(hover:hover)]:hover:bg-ink [@media(hover:hover)]:hover:text-paper"
                      >
                        {category.name}
                      </Link>
                    ))}

                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Mobile Menu */}

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        categories={categories}
        categoriesStatus={categoriesStatus}
        user={user}
        cartCount={cartCount}
        onLogout={handleLogout}
      />

    </header>
  );
}

export default Header;
