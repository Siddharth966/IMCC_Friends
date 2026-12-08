import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Search,
  Sparkles,
  MapPin,
  MessageCircle,
  Star,
  Shuffle,
  Users,
  X,
  ArrowUpRight,
  Cake,
} from "lucide-react";
import { friends } from "../config/constants";
import Footer from "./Footer";
import { Reveal } from "./MotionPrimitives";
import { getDaysUntilBirthday, handleImageError } from "../utils/helpers";

const filterOptions = [
  { id: "all", label: "All Squad" },
  { id: "online", label: "Online Now" },
  { id: "special", label: "Special" },
  { id: "Planner", label: "Planners" },
  { id: "Dancer", label: "Dancers" },
  { id: "Funny", label: "Fun Makers" },
];

const Friends = ({ isStandalone = false }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeCity, setActiveCity] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showAll, setShowAll] = useState(isStandalone);
  const navigate = useNavigate();

  const cities = useMemo(
    () => ["All", ...Array.from(new Set(friends.map((f) => f.hometown).filter(Boolean)))],
    []
  );

  const filteredFriends = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = friends.filter((f) => {
      const matchesQuery =
        !query ||
        f.title.toLowerCase().includes(query) ||
        f.nickname?.toLowerCase().includes(query) ||
        f.hometown?.toLowerCase().includes(query) ||
        f.role?.toLowerCase().includes(query) ||
        f.description.toLowerCase().includes(query) ||
        f.tags?.some((t) => t.toLowerCase().includes(query));

      if (!matchesQuery) return false;
      if (activeCity !== "All" && f.hometown !== activeCity) return false;

      if (activeFilter === "online") return f.isOnline;
      if (activeFilter === "special") return f.isSpecial;
      if (activeFilter !== "all") {
        return (
          f.categories?.some((c) => c.toLowerCase().includes(activeFilter.toLowerCase())) ||
          f.tags?.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()))
        );
      }
      return true;
    });

    if (sortBy === "messages") {
      return [...list].sort((a, b) => (b.messages || 0) - (a.messages || 0));
    }
    if (sortBy === "birthday") {
      return [...list].sort(
        (a, b) => getDaysUntilBirthday(a.birthday) - getDaysUntilBirthday(b.birthday)
      );
    }
    return list;
  }, [searchQuery, activeFilter, activeCity, sortBy]);

  const visibleFriends =
    showAll || searchQuery || activeFilter !== "all" || activeCity !== "All"
      ? filteredFriends
      : filteredFriends.slice(0, 8);

  const handleRandomFriend = () => {
    const pool = filteredFriends.length > 0 ? filteredFriends : friends;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    toast.success(`Spotlight: ${chosen.title}!`);
    navigate(`/friends/${chosen.slug}`);
  };

  return (
    <>
      <section
        className={`bg-mesh-warm ${
          isStandalone ? "min-h-screen pt-12 pb-20" : "py-16 sm:py-24"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-3">
                  <Users className="w-4 h-4" />
                  <span>The IMCC Family</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Meet My <span className="text-emerald-600">Friends</span>
                </h2>
                <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-2xl">
                  From classroom benches to lifelong companions — these amazing people make our journey special.
                </p>
              </div>

              <button
                onClick={handleRandomFriend}
                className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Shuffle className="w-4 h-4 text-amber-400" />
                <span>Spin the Squad</span>
              </button>
            </div>
          </Reveal>

          {/* Search & Filter Toolbar */}
          <Reveal delay={0.08}>
            <div className="bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-3xl p-4 sm:p-5 shadow-sm mb-8 space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, city (Pune, Nagpur, Kolhapur...), role or vibe..."
                    className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort friends"
                  className="px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
                >
                  <option value="default">Sort: Squad Order</option>
                  <option value="messages">Sort: Most Messages</option>
                  <option value="birthday">Sort: Upcoming Birthday</option>
                </select>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {filterOptions.map((opt) => {
                  const isActive = activeFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setActiveFilter(opt.id)}
                      className={`relative shrink-0 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-slate-600 bg-slate-100 hover:bg-slate-200/70"
                      }`}
                    >
                      {isActive && (
                        <Motion.span
                          layoutId="friendsFilterPill"
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Hometown City Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-hide">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 pr-1">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  Cities:
                </span>
                {cities.map((city) => {
                  const selected = activeCity === city;
                  return (
                    <button
                      key={city}
                      onClick={() => setActiveCity(city)}
                      className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:border-orange-300"
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Friends Grid */}
          {visibleFriends.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-xs">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800 mb-1">No matching friends found</h3>
              <p className="text-sm text-slate-500 mb-4">
                Try clearing your search or switching the category filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("all");
                  setActiveCity("All");
                }}
                className="px-5 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <Motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {visibleFriends.map((friend) => {
                  const daysLeft = getDaysUntilBirthday(friend.birthday);
                  return (
                    <Motion.div
                      key={friend.slug}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to={`/friends/${friend.slug}`}
                        className="group flex flex-col h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
                      >
                        {/* Image */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                          <img
                            src={friend.img}
                            alt={friend.title}
                            loading="lazy"
                            onError={handleImageError()}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            {friend.isOnline ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-semibold text-white">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Online
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-[11px] font-medium text-white/85">
                                {friend.hometown}
                              </span>
                            )}

                            {friend.isSpecial && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[11px] font-bold text-white shadow-sm">
                                <Sparkles className="w-3 h-3" />
                                Special
                              </span>
                            )}
                          </div>

                          {/* Bottom Hover Caption */}
                          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-amber-300 truncate">
                                {friend.role}
                              </p>
                              <h3 className="text-base sm:text-lg font-bold truncate">
                                {friend.title}
                              </h3>
                            </div>
                            <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 group-hover:bg-orange-500 transition-colors">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 sm:p-5 flex flex-col flex-1">
                          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
                            {friend.description}
                          </p>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 font-medium">
                              <MapPin className="w-3.5 h-3.5 text-orange-500" />
                              {friend.hometown}
                            </span>

                            <div className="flex items-center gap-3 font-semibold text-slate-700">
                              {daysLeft <= 30 && (
                                <span className="inline-flex items-center gap-1 text-pink-600" title={`Birthday: ${friend.birthday}`}>
                                  <Cake className="w-3.5 h-3.5" />
                                  {daysLeft === 0 ? "Today" : `${daysLeft}d`}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                {friend.rating}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                                {friend.messages}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </Motion.div>
                  );
                })}
              </AnimatePresence>
            </Motion.div>
          )}

          {/* View More / Less */}
          {!isStandalone &&
            !searchQuery &&
            activeFilter === "all" &&
            activeCity === "All" &&
            filteredFriends.length > 8 && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-slate-800 text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <span>
                    {showAll
                      ? "Show Fewer Friends"
                      : `View All ${filteredFriends.length} Friends (+${
                          filteredFriends.length - 8
                        })`}
                  </span>
                </button>
                <p className="text-xs text-slate-500 mt-2.5">
                  Showing {visibleFriends.length} of {filteredFriends.length} squad members
                </p>
              </div>
            )}
        </div>
      </section>

      {isStandalone && <Footer />}
    </>
  );
};

export default Friends;
