import { useState } from "react";
import { Link } from "react-router";
import {
  Compass,
  Menu,
  X,
  Globe,
  ChevronDown,
  UserRound,
  Heart,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function Navbar() {
  const { language, changeLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const isKhmer = language === "km";

  const navItems = [
    {
      label: isKhmer ? "ទំព័រដើម" : "Home",
      path: "/",
    },
    {
      label: isKhmer ? "គោលដៅទេសចរណ៍" : "Destinations",
      path: "/destinations",
    },
    {
      label: isKhmer ? "អត្ថបទទេសចរណ៍" : "Travel Blog",
      path: "/blog",
    },
    {
      label: isKhmer ? "អំពីយើង" : "About",
      path: "/about",
    },
    {
      label: isKhmer ? "ទំនាក់ទំនង" : "Contact",
      path: "/contact",
    },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e7df] bg-[#F8F7F2]/95 backdrop-blur-md">
      {/* Main Navbar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-5 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          {/* Logo Icon */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#234638] text-white sm:h-11 sm:w-11">
            <Compass size={21} strokeWidth={1.7} className="sm:hidden" />
            <Compass size={24} strokeWidth={1.7} className="hidden sm:block" />
          </div>

          {/* Brand Name */}
          <div className="min-w-0">
            <h1 className="whitespace-nowrap font-[Playfair_Display] text-base font-bold leading-tight tracking-tight text-[#234638] sm:text-xl md:text-2xl">
              Cambodia Journey
            </h1>

            <p className="whitespace-nowrap text-[7px] font-medium tracking-[1px] text-[#9a8a6c] sm:text-[9px] sm:tracking-[2px]">
              EXPLORE · DISCOVER · EXPERIENCE
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-sm font-medium text-[#536158] transition duration-300 hover:text-[#234638]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}

        <div className="flex shrink-0 items-center gap-2">
          {/* Favorites Icon - Desktop Only */}
          <Link
            to="/favorites"
            onClick={closeMenu}
            aria-label="My Favorites"
            title={isKhmer ? "ចំណូលចិត្តរបស់ខ្ញុំ" : "My Favorites"}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#dcded5] text-[#234638] transition hover:border-[#234638] hover:bg-[#234638] hover:text-white lg:flex"
          >
            <Heart size={20} strokeWidth={1.8} />
          </Link>

          {/* User Profile Icon - Desktop Only */}
          <Link
            to="/profile"
            onClick={closeMenu}
            aria-label="User Profile"
            title={isKhmer ? "ប្រវត្តិរូបរបស់ខ្ញុំ" : "My Profile"}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#dcded5] text-[#234638] transition hover:border-[#234638] hover:bg-[#234638] hover:text-white lg:flex"
          >
            <UserRound size={20} />
          </Link>

          {/* Language Switch - Desktop Only */}
          <button
            type="button"
            onClick={changeLanguage}
            className="hidden items-center gap-2 rounded-full border border-[#dcded5] px-4 py-2 text-sm font-semibold text-[#234638] transition hover:border-[#234638] hover:bg-[#234638] hover:text-white lg:flex"
          >
            <Globe size={16} />
            {isKhmer ? "English" : "ខ្មែរ"}
            <ChevronDown size={14} />
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#234638] transition hover:bg-[#eaece5] lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-[#e9e7df] bg-[#F8F7F2] px-6 py-6 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {/* Main Menu Items */}
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className="border-b border-[#e9e7df] pb-3 text-sm font-medium text-[#536158] transition hover:text-[#234638]"
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Favorites */}
            <Link
              to="/favorites"
              onClick={closeMenu}
              className="flex items-center gap-3 border-b border-[#e9e7df] pb-3 text-sm font-medium text-[#536158] transition hover:text-[#234638]"
            >
              <Heart size={18} />

              {isKhmer ? "ចំណូលចិត្ត" : "My Favorites"}
            </Link>

            {/* Mobile Profile */}
            <Link
              to="/profile"
              onClick={closeMenu}
              className="flex items-center gap-3 text-sm font-medium text-[#536158] transition hover:text-[#234638]"
            >
              <UserRound size={18} />

              {isKhmer ? "ប្រវត្តិរូប" : "My Profile"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
