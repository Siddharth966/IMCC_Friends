import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Menu,
  X,
  Home,
  Users,
  Calendar,
  Phone,
  Star,
  Sparkles,
  Camera,
  Cake,
  Shuffle,
  ArrowRight,
  Images,
  Search,
} from "lucide-react";
import SpotlightSearch from "./SpotlightSearch";
import { friends } from "../config/constants";
import { getUpcomingBirthdays, handleImageError } from "../utils/helpers";

const navItems = [
  { name: "Home", path: "/", icon: Home },
  { name: "Friends", path: "/friends", icon: Users },
  { name: "Memories", path: "/memories", icon: Images },
  { name: "Celebration", path: "/celebration", icon: Calendar },
  { name: "Gallery", path: "/gallery", icon: Camera },
  { name: "Special", path: "/special", icon: Star },
  { name: "About", path: "/about", icon: Sparkles },
  { name: "Contact", path: "/contact", icon: Phone },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [squadOpen, setSquadOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setSquadOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const upcomingBirthdays = getUpcomingBirthdays(friends, 3);

  const handleSurpriseFriend = () => {
    const pick = friends[Math.floor(Math.random() * friends.length)];
    setSquadOpen(false);
    toast.success(`Opening ${pick.nickname || pick.title}'s spotlight!`);
    navigate(`/friends/${pick.slug}`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)] border-b border-slate-200/70 py-2.5"
            : "bg-[#faf8f5]/80 backdrop-blur-md border-b border-transparent py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 2xl:gap-4 min-w-0">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-emerald-500 p-[2px] shadow-md group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center">
                  <span className="text-xs sm:text-sm font-extrabold bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">
                    IF
                  </span>
                </div>
              </div>
              <div className="leading-tight">
                <div className="text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap">
                  <span className="text-orange-600">IMCC</span>
                  <span className="text-emerald-600 ml-1">Friends</span>
                </div>
                <p className="text-[10px] font-medium text-slate-500 xl:hidden 2xl:block whitespace-nowrap">
                  Classmates • Memories • Forever
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 bg-white/75 border border-slate-200/80 rounded-full p-1 shadow-xs min-w-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `relative flex items-center gap-1 2xl:gap-1.5 px-2.5 2xl:px-3.5 py-1.5 text-xs 2xl:text-sm font-semibold rounded-full whitespace-nowrap transition-colors duration-200 ${
                        isActive
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-950"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <Motion.span
                            layoutId="navbarActivePill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 shadow-sm"
                          />
                        )}
                        <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                        <span className="relative z-10">{item.name}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            {/* Desktop Action */}
            <div className="hidden xl:flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Quick search"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200/90 hover:border-orange-300 hover:text-orange-600 rounded-full shadow-xs transition-all cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden 2xl:inline">Search</span>
                <kbd className="hidden 2xl:inline px-1.5 py-0.5 text-[10px] rounded bg-slate-100 text-slate-500 font-bold">
                  Ctrl K
                </kbd>
              </button>
              <button
                onClick={() => setSquadOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 2xl:px-4 py-2 text-xs 2xl:text-sm font-semibold text-white bg-slate-900 hover:bg-orange-600 rounded-full shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Namaskar Dosto</span>
              </button>
            </div>

            {/* Tablet / Mobile Actions */}
            <div className="xl:hidden flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search friends and memories"
                className="p-2.5 rounded-full bg-white border border-slate-200 shadow-xs text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSquadOpen(true)}
                aria-label="Open Squad Pulse"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Squad Pulse</span>
              </button>

              <button
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="p-2.5 rounded-full bg-white border border-slate-200 shadow-xs text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Slide Drawer */}
        <AnimatePresence>
          {isOpen && (
            <Motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl shadow-2xl"
            >
              <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.name}
                        to={item.path}
                        end={item.path === "/"}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 p-3 rounded-2xl text-sm font-semibold transition-all ${
                            isActive
                              ? "bg-gradient-to-r from-orange-500 to-emerald-500 text-white shadow-md"
                              : "bg-slate-50 text-slate-700 hover:bg-orange-50 hover:text-orange-600"
                          }`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.name}</span>
                      </NavLink>
                    );
                  })}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>MES IMCC • Pune</span>
                  <span>Designed by Siddharth Maurya</span>
                </div>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Interactive Squad Pulse Modal ("Namaskar Dosto") */}
      <AnimatePresence>
        {squadOpen && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSquadOpen(false)}
          >
            <Motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 p-6 text-white relative">
                <button
                  onClick={() => setSquadOpen(false)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Namaskar Dosto! 🙏
                </div>
                <h3 className="text-2xl font-extrabold">IMCC Squad Pulse</h3>
                <p className="text-white/90 text-sm mt-1">
                  Upcoming birthdays, quick jump to a friend, or explore today&apos;s highlights.
                </p>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Cake className="w-4 h-4 text-orange-500" />
                      Upcoming Birthdays
                    </h4>
                    <Link
                      to="/celebration/birthday"
                      onClick={() => setSquadOpen(false)}
                      className="text-xs font-semibold text-orange-600 hover:underline"
                    >
                      Birthday Gallery →
                    </Link>
                  </div>

                  <div className="space-y-2.5">
                    {upcomingBirthdays.map((friend) => (
                      <Link
                        key={friend.slug}
                        to={`/friends/${friend.slug}`}
                        onClick={() => setSquadOpen(false)}
                        className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={friend.img}
                            alt={friend.title}
                            onError={handleImageError()}
                            className="w-10 h-10 rounded-xl object-cover object-top shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate group-hover:text-orange-600">
                              {friend.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              🎂 {friend.birthday} • {friend.hometown}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-emerald-700">
                          {friend.daysUntil === 0
                            ? "Today! 🎉"
                            : `In ${friend.daysUntil}d`}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleSurpriseFriend}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-orange-500 to-emerald-500 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" />
                    Surprise Friend
                  </button>
                  <Link
                    to="/gallery"
                    onClick={() => setSquadOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                    87+ Photos
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
      <SpotlightSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export default Navbar;
