import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Cake,
  MapPin,
  Calendar,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
  Sparkles,
  Search,
  Send,
  Copy,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal } from "../components/MotionPrimitives";
import {
  handleImageError,
  getBirthdayWishes,
  addBirthdayWish,
  copyToClipboard,
} from "../utils/helpers";

const BirthdayGallery = ({ title, description, images = [], additionalData }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [touchStartX, setTouchStartX] = useState(null);
  const [wishes, setWishes] = useState(() => getBirthdayWishes());
  const [wishFor, setWishFor] = useState(
    additionalData?.celebrants?.[0]?.name || "Friends Group"
  );
  const [wishFrom, setWishFrom] = useState("");
  const [wishMsg, setWishMsg] = useState("");

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!wishMsg.trim()) return;
    const entry = {
      id: Date.now(),
      to: wishFor,
      from: wishFrom.trim() || "IMCC Friend",
      text: wishMsg.trim(),
      date: new Date().toLocaleDateString(),
    };
    setWishes(addBirthdayWish(entry));
    setWishMsg("");
    toast.success(`Birthday wish pinned for ${wishFor}! 🎂`);
  };

  const filteredImages = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return images;
    return images.filter(
      (item) =>
        item.caption?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.date?.toLowerCase().includes(q)
    );
  }, [images, filterText]);

  useEffect(() => {
    if (selectedIndex !== null && isPlaying && filteredImages.length > 0) {
      const interval = setInterval(() => {
        setSelectedIndex((prev) => (prev + 1) % filteredImages.length);
      }, 2800);
      return () => clearInterval(interval);
    }
  }, [selectedIndex, isPlaying, filteredImages.length]);

  const handleKeyDown = useCallback(
    (e) => {
      if (selectedIndex === null || filteredImages.length === 0) return;
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % filteredImages.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
        );
      } else if (e.key === "Escape") {
        setSelectedIndex(null);
        setIsPlaying(false);
      }
    },
    [selectedIndex, filteredImages.length]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handleDownload = (src) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = `imcc-birthday-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/celebration"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs hover:border-pink-300 text-sm font-semibold text-slate-700 hover:text-pink-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Celebrations
          </Link>

          <button
            onClick={() => {
              if (filteredImages.length > 0) {
                setSelectedIndex(0);
                setIsPlaying(true);
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-orange-500 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Play Slideshow
          </button>
        </div>

        {/* Header */}
        <Reveal>
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Additional Data Showcase */}
        {additionalData && (
          <Reveal delay={0.08}>
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-pink-100 shadow-lg p-5 sm:p-7 mb-10 space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: "Milestones", value: additionalData.totalBirthdays },
                  { label: "Timeline", value: additionalData.years },
                  { label: "Favorite Cake", value: additionalData.favoriteCake },
                  { label: "Tradition", value: additionalData.tradition },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-gradient-to-br from-pink-50 to-orange-50/60 p-4 border border-pink-100/80"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-pink-600 mb-1">
                      {stat.label}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {additionalData.celebrants && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Cake className="w-4 h-4 text-pink-500" />
                      Birthday Celebrants (Tap to filter)
                    </h2>
                    {filterText && (
                      <button
                        onClick={() => setFilterText("")}
                        className="text-xs font-semibold text-pink-600 hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {additionalData.celebrants.map((c) => {
                      const active =
                        filterText.toLowerCase() === c.name.toLowerCase();
                      return (
                        <button
                          key={c.name}
                          onClick={() =>
                            setFilterText(active ? "" : c.name === "Friends Group" ? "" : c.name)
                          }
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-pink-600 text-white border-pink-600 shadow-sm"
                              : "bg-slate-50 hover:bg-pink-50 text-slate-700 border-slate-200"
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{c.name}</span>
                          <span className="opacity-75 text-[11px]">• {c.month}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        )}

        {/* Search bar */}
        <div className="max-w-md mx-auto mb-8 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter by name, cafe, or caption..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-xs"
          />
          {filterText && (
            <button
              onClick={() => setFilterText("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, index) => (
            <Motion.div
              key={img.src + index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
              onClick={() => setSelectedIndex(index)}
              className="group bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={img.src}
                  alt={img.caption || `Birthday memory ${index + 1}`}
                  loading="lazy"
                  onError={handleImageError()}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                {img.emoji && (
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-base shadow-sm">
                    {img.emoji}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="font-bold text-slate-900 group-hover:text-pink-600 transition-colors mb-2">
                  {img.caption}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  {img.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-pink-500" />
                      {img.location}
                    </span>
                  )}
                  {img.date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-orange-500" />
                      {img.date}
                    </span>
                  )}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>

        {/* Interactive Birthday Wish Wall */}
        <Reveal delay={0.1}>
          <div className="mt-16 bg-white/95 rounded-[2rem] border border-pink-200/70 shadow-xl p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-600 mb-1">
                  <Cake className="w-4 h-4" />
                  <span>Birthday Wish Wall</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Leave a Birthday Wish 🎉
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {wishes.length} pinned {wishes.length === 1 ? "wish" : "wishes"}
              </span>
            </div>

            <form
              onSubmit={handleAddWish}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-8 bg-pink-50/50 p-4 sm:p-5 rounded-2xl border border-pink-100"
            >
              <select
                value={wishFor}
                onChange={(e) => setWishFor(e.target.value)}
                aria-label="Birthday celebrant"
                className="md:col-span-3 px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                {(additionalData?.celebrants || [{ name: "Friends Group" }]).map((c) => (
                  <option key={c.name} value={c.name}>
                    For: {c.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={wishFrom}
                onChange={(e) => setWishFrom(e.target.value)}
                placeholder="Your Name"
                className="md:col-span-3 px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <input
                type="text"
                value={wishMsg}
                onChange={(e) => setWishMsg(e.target.value)}
                placeholder="Write a birthday wish..."
                className="md:col-span-4 px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <button
                type="submit"
                disabled={!wishMsg.trim()}
                className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-orange-500 text-white text-sm font-semibold shadow-sm disabled:opacity-45 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Pin</span>
              </button>
            </form>

            {wishes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishes.map((w) => (
                  <div
                    key={w.id}
                    className="p-5 rounded-2xl bg-gradient-to-br from-pink-50/70 to-amber-50/60 border border-pink-100 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-pink-700 text-xs font-bold border border-pink-200">
                          🎂 {w.to}
                        </span>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              `Happy Birthday ${w.to}! ${w.text} — ${w.from}`,
                              "Wish copied!"
                            )
                          }
                          aria-label="Copy birthday wish"
                          className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-400 hover:text-pink-600 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm text-slate-800 font-medium leading-relaxed">
                        &ldquo;{w.text}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-pink-100/80">
                      <span className="font-semibold">— {w.from}</span>
                      <span>{w.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-slate-500 py-4">
                Be the first to pin a birthday wish on the IMCC Birthday Wall!
              </p>
            )}
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && filteredImages[selectedIndex] && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-[80] flex flex-col items-center justify-center p-4"
            onClick={() => {
              setSelectedIndex(null);
              setIsPlaying(false);
            }}
            onTouchStart={(e) => setTouchStartX(e.targetTouches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const delta = touchStartX - e.changedTouches[0].clientX;
              if (delta > 50)
                setSelectedIndex((prev) => (prev + 1) % filteredImages.length);
              if (delta < -50)
                setSelectedIndex(
                  (prev) =>
                    (prev - 1 + filteredImages.length) % filteredImages.length
                );
              setTouchStartX(null);
            }}
          >
            <div
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Motion.img
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                src={filteredImages[selectedIndex].src}
                alt={filteredImages[selectedIndex].caption}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <p className="text-white text-center text-base sm:text-lg font-semibold mt-4">
                {filteredImages[selectedIndex].caption}
              </p>
              <p className="text-slate-400 text-xs mt-1">
                {selectedIndex + 1} / {filteredImages.length}
                {filteredImages[selectedIndex].location
                  ? ` • ${filteredImages[selectedIndex].location}`
                  : ""}
              </p>

              <div className="flex flex-wrap justify-center gap-2.5 mt-5">
                <button
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + filteredImages.length) % filteredImages.length
                    )
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? "Pause" : "Auto Play"}
                </button>
                <button
                  onClick={() => handleDownload(filteredImages[selectedIndex].src)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % filteredImages.length)
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedIndex(null);
                    setIsPlaying(false);
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Close
                </button>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default BirthdayGallery;
