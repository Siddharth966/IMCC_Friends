import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  LayoutGrid,
  Columns3,
  Frame,
  Shuffle,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
  Camera,
  Sparkles,
  Heart,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal } from "../components/MotionPrimitives";
import {
  getGalleryFavorites,
  toggleGalleryFavorite,
  handleImageError,
} from "../utils/helpers";

import g1 from "/assets/gallery/1.jpg";
import g2 from "/assets/gallery/2.jpg";
import g3 from "/assets/gallery/3.jpg";
import g4 from "/assets/gallery/4.png";
import g5 from "/assets/gallery/5.jpg";
import g6 from "/assets/gallery/6.jpg";
import g7 from "/assets/gallery/7.jpg";
import g8 from "/assets/gallery/8.jpg";
import g9 from "/assets/gallery/9.jpg";
import g10 from "/assets/gallery/10.jpg";
import g11 from "/assets/gallery/11.jpg";
import g12 from "/assets/gallery/12.jpg";
import g13 from "/assets/gallery/13.jpg";
import g14 from "/assets/gallery/14.jpg";
import g15 from "/assets/gallery/15.jpg";
import g16 from "/assets/gallery/16.jpg";
import g17 from "/assets/gallery/17.jpg";
import g18 from "/assets/gallery/18.jpg";
import g19 from "/assets/gallery/19.jpg";
import g20 from "/assets/gallery/20.jpg";
import g21 from "/assets/gallery/21.jpg";
import g22 from "/assets/gallery/22.jpg";
import g23 from "/assets/gallery/23.jpg";
import g24 from "/assets/gallery/24.jpg";
import g25 from "/assets/gallery/25.jpg";
import g26 from "/assets/gallery/26.jpg";
import g27 from "/assets/gallery/27.jpg";
import g28 from "/assets/gallery/28.jpg";
import g29 from "/assets/gallery/29.jpg";
import g30 from "/assets/gallery/30.jpg";
import g31 from "/assets/gallery/31.jpg";
import g32 from "/assets/gallery/32.jpg";
import g33 from "/assets/gallery/33.jpg";
import g34 from "/assets/gallery/34.jpg";
import g35 from "/assets/gallery/35.jpg";
import g36 from "/assets/gallery/36.jpg";
import g37 from "/assets/gallery/37.jpg";
import g38 from "/assets/gallery/38.jpg";
import g39 from "/assets/gallery/39.jpg";
import g40 from "/assets/gallery/40.jpg";
import g41 from "/assets/gallery/41.jpg";
import g42 from "/assets/gallery/42.jpg";
import g43 from "/assets/gallery/43.jpg";
import g44 from "/assets/gallery/44.jpg";
import g45 from "/assets/gallery/45.jpg";
import g46 from "/assets/gallery/46.jpg";
import g47 from "/assets/gallery/47.jpg";
import g48 from "/assets/gallery/48.jpg";
import g50 from "/assets/gallery/50.jpg";
import g51 from "/assets/gallery/51.jpg";
import g52 from "/assets/gallery/52.jpg";
import g53 from "/assets/gallery/53.jpg";
import g54 from "/assets/gallery/54.jpg";
import g55 from "/assets/gallery/55.jpg";
import g56 from "/assets/gallery/56.jpg";
import g57 from "/assets/gallery/57.jpg";
import g58 from "/assets/gallery/58.jpg";
import g59 from "/assets/gallery/59.jpg";
import g60 from "/assets/gallery/60.jpg";
import g61 from "/assets/gallery/61.jpg";
import g62 from "/assets/gallery/62.jpg";
import g63 from "/assets/gallery/63.jpg";
import g64 from "/assets/gallery/64.jpg";
import g65 from "/assets/gallery/65.jpg";
import g66 from "/assets/gallery/66.jpg";
import g67 from "/assets/gallery/67.jpg";
import g68 from "/assets/gallery/68.jpg";
import g69 from "/assets/gallery/69.jpg";
import g70 from "/assets/gallery/70.jpg";
import g71 from "/assets/gallery/71.jpg";
import g72 from "/assets/gallery/72.jpg";
import g73 from "/assets/gallery/73.jpg";
import g74 from "/assets/gallery/74.jpg";
import g75 from "/assets/gallery/75.jpg";
import g76 from "/assets/gallery/76.jpg";
import g77 from "/assets/gallery/77.jpg";
import g78 from "/assets/gallery/78.jpg";
import g79 from "/assets/gallery/79.jpg";
import g80 from "/assets/gallery/80.jpg";
import g81 from "/assets/gallery/81.jpg";
import g82 from "/assets/gallery/82.jpg";
import g83 from "/assets/gallery/83.jpg";
import g84 from "/assets/gallery/84.jpg";
import g85 from "/assets/gallery/85.jpg";
import g86 from "/assets/gallery/86.jpg";
import g87 from "/assets/gallery/87.jpg";
import g88 from "/assets/gallery/88.png";

const initialGalleryImages = [
  { id: 1, src: g1, caption: "Memory 1" },
  { id: 5, src: g5, caption: "Memory 5" },
  { id: 3, src: g3, caption: "Memory 3" },
  { id: 4, src: g4, caption: "Memory 4" },
  { id: 7, src: g7, caption: "Memory 7" },
  { id: 8, src: g8, caption: "Memory 8" },
  { id: 9, src: g9, caption: "Memory 9" },
  { id: 6, src: g6, caption: "Memory 6" },
  { id: 10, src: g10, caption: "Memory 10" },
  { id: 11, src: g11, caption: "Memory 11" },
  { id: 12, src: g12, caption: "Memory 12" },
  { id: 13, src: g13, caption: "Memory 13" },
  { id: 14, src: g14, caption: "Memory 14" },
  { id: 15, src: g15, caption: "Memory 15" },
  { id: 16, src: g16, caption: "Memory 16" },
  { id: 2, src: g2, caption: "Memory 2" },
  { id: 17, src: g17, caption: "Memory 17" },
  { id: 18, src: g18, caption: "Memory 18" },
  { id: 19, src: g19, caption: "Memory 19" },
  { id: 20, src: g20, caption: "Memory 20" },
  { id: 21, src: g21, caption: "Memory 21" },
  { id: 22, src: g22, caption: "Memory 22" },
  { id: 23, src: g23, caption: "Memory 23" },
  { id: 24, src: g24, caption: "Memory 24" },
  { id: 25, src: g25, caption: "Memory 25" },
  { id: 26, src: g26, caption: "Memory 26" },
  { id: 27, src: g27, caption: "Memory 27" },
  { id: 28, src: g28, caption: "Memory 28" },
  { id: 29, src: g29, caption: "Memory 29" },
  { id: 30, src: g30, caption: "Memory 30" },
  { id: 31, src: g31, caption: "Memory 31" },
  { id: 32, src: g32, caption: "Memory 32" },
  { id: 33, src: g33, caption: "Memory 33" },
  { id: 34, src: g34, caption: "Memory 34" },
  { id: 35, src: g35, caption: "Memory 35" },
  { id: 36, src: g36, caption: "Memory 36" },
  { id: 37, src: g37, caption: "Memory 37" },
  { id: 38, src: g38, caption: "Memory 38" },
  { id: 39, src: g39, caption: "Memory 39" },
  { id: 40, src: g40, caption: "Memory 40" },
  { id: 41, src: g41, caption: "Memory 41" },
  { id: 42, src: g42, caption: "Memory 42" },
  { id: 43, src: g43, caption: "Memory 43" },
  { id: 44, src: g44, caption: "Memory 44" },
  { id: 45, src: g45, caption: "Memory 45" },
  { id: 46, src: g46, caption: "Memory 46" },
  { id: 47, src: g47, caption: "Memory 47" },
  { id: 48, src: g48, caption: "Memory 48" },
  { id: 50, src: g50, caption: "Memory 50" },
  { id: 51, src: g51, caption: "Memory 51" },
  { id: 52, src: g52, caption: "Memory 52" },
  { id: 53, src: g53, caption: "Memory 53" },
  { id: 54, src: g54, caption: "Memory 54" },
  { id: 55, src: g55, caption: "Memory 55" },
  { id: 56, src: g56, caption: "Memory 56" },
  { id: 57, src: g57, caption: "Memory 57" },
  { id: 58, src: g58, caption: "Memory 58" },
  { id: 59, src: g59, caption: "Memory 59" },
  { id: 60, src: g60, caption: "Memory 60" },
  { id: 61, src: g61, caption: "Memory 61" },
  { id: 62, src: g62, caption: "Memory 62" },
  { id: 63, src: g63, caption: "Memory 63" },
  { id: 64, src: g64, caption: "Memory 64" },
  { id: 65, src: g65, caption: "Memory 65" },
  { id: 66, src: g66, caption: "Memory 66" },
  { id: 67, src: g67, caption: "Memory 67" },
  { id: 68, src: g68, caption: "Memory 68" },
  { id: 69, src: g69, caption: "Memory 69" },
  { id: 70, src: g70, caption: "Memory 70" },
  { id: 71, src: g71, caption: "Memory 71" },
  { id: 72, src: g72, caption: "Memory 72" },
  { id: 73, src: g73, caption: "Memory 73" },
  { id: 74, src: g74, caption: "Memory 74" },
  { id: 75, src: g75, caption: "Memory 75" },
  { id: 76, src: g76, caption: "Memory 76" },
  { id: 77, src: g77, caption: "Memory 77" },
  { id: 78, src: g78, caption: "Memory 78" },
  { id: 79, src: g79, caption: "Memory 79" },
  { id: 80, src: g80, caption: "Memory 80" },
  { id: 81, src: g81, caption: "Memory 81" },
  { id: 82, src: g82, caption: "Memory 82" },
  { id: 83, src: g83, caption: "Memory 83" },
  { id: 84, src: g84, caption: "Memory 84" },
  { id: 85, src: g85, caption: "Memory 85" },
  { id: 86, src: g86, caption: "Memory 86" },
  { id: 87, src: g87, caption: "Memory 87" },
  { id: 88, src: g88, caption: "Memory 88" },
];

const BATCH_SIZE = 18;
const POLAROID_TILTS = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2", "rotate-0"];

const GallerySection = () => {
  const [images, setImages] = useState(initialGalleryImages);
  const [favorites, setFavorites] = useState(() => getGalleryFavorites());
  const [filterFavs, setFilterFavs] = useState(false);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'masonry' | 'polaroid'
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const navigate = useNavigate();

  const activeList = useMemo(() => {
    if (!filterFavs) return images;
    return images.filter((img) => favorites.includes(img.id));
  }, [images, favorites, filterFavs]);

  const visibleImages = filterFavs ? activeList : activeList.slice(0, visibleCount);

  const goNext = useCallback(() => {
    if (activeList.length === 0) return;
    setZoomed(false);
    setSelectedIndex((prev) => (prev + 1) % activeList.length);
  }, [activeList.length]);

  const goPrev = useCallback(() => {
    if (activeList.length === 0) return;
    setZoomed(false);
    setSelectedIndex((prev) => (prev - 1 + activeList.length) % activeList.length);
  }, [activeList.length]);

  useEffect(() => {
    if (selectedIndex !== null && isPlaying && activeList.length > 0) {
      const timer = setInterval(goNext, 2600);
      return () => clearInterval(timer);
    }
  }, [selectedIndex, isPlaying, goNext, activeList.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setIsPlaying(false);
        setZoomed(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [selectedIndex, goNext, goPrev]);

  const handleToggleFavorite = (e, id) => {
    e.stopPropagation();
    const updated = toggleGalleryFavorite(id);
    setFavorites(updated);
    const added = updated.includes(id);
    toast.success(added ? "Saved to Favorite Memories ❤️" : "Removed from Favorites");
  };

  const handleShuffle = () => {
    const copy = [...images];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setImages(copy);
    toast.success("Memories shuffled!");
  };

  const handleDownload = (src, id) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = `imcc-memory-${id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs hover:border-orange-300 text-sm font-semibold text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter All vs Favorites */}
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-xs">
              <button
                onClick={() => {
                  setFilterFavs(false);
                  setSelectedIndex(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  !filterFavs
                    ? "bg-gradient-to-r from-orange-500 to-emerald-500 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All ({images.length})
              </button>
              <button
                onClick={() => {
                  setFilterFavs(true);
                  setSelectedIndex(null);
                }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  filterFavs
                    ? "bg-rose-500 text-white"
                    : "text-slate-600 hover:text-rose-600"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${filterFavs ? "fill-white" : ""}`} />
                Saved ({favorites.length})
              </button>
            </div>

            {/* Layout Mode Switcher */}
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-xs">
              {[
                { id: "grid", label: "Grid", icon: LayoutGrid },
                { id: "masonry", label: "Masonry", icon: Columns3 },
                { id: "polaroid", label: "Polaroid", icon: Frame },
              ].map((m) => {
                const Icon = m.icon;
                const active = viewMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setViewMode(m.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-orange-500" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>

            <button
              onClick={() => {
                if (activeList.length > 0) {
                  setSelectedIndex(0);
                  setIsPlaying(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Slideshow</span>
            </button>
          </div>
        </div>

        {/* Title */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-orange-200/80 text-xs font-bold uppercase tracking-wider text-orange-600 mb-4">
              <Camera className="w-4 h-4" />
              <span>{images.length} Candid Moments</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-3">
              Memory{" "}
              <span className="bg-gradient-to-r from-orange-500 to-emerald-600 bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Showing {visibleImages.length} of {activeList.length} timeless IMCC frames. Tap the heart to bookmark your favorite moments.
            </p>
          </div>
        </Reveal>

        {/* Empty Favorites State */}
        {visibleImages.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-sm max-w-lg mx-auto">
            <Heart className="w-12 h-12 text-rose-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              No Saved Favorites Yet
            </h3>
            <p className="text-sm text-slate-500 mb-5">
              Tap the heart icon on any memory photo to build your personal favorites collection.
            </p>
            <button
              onClick={() => setFilterFavs(false)}
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold cursor-pointer"
            >
              Browse All {images.length} Photos
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {visibleImages.map((img, index) => {
              const fav = favorites.includes(img.id);
              return (
                <Motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedIndex(index)}
                  className="group relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/70 shadow-sm hover:shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1"
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    onError={handleImageError()}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <button
                    onClick={(e) => handleToggleFavorite(e, img.id)}
                    aria-label="Toggle favorite"
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
                      fav
                        ? "bg-rose-500 text-white scale-105"
                        : "bg-black/35 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-rose-500"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xs sm:text-sm font-semibold">
                      {img.caption}
                    </p>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        ) : viewMode === "masonry" ? (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {visibleImages.map((img, index) => {
              const fav = favorites.includes(img.id);
              return (
                <Motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedIndex(index)}
                  className="break-inside-avoid group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/70 shadow-sm hover:shadow-xl cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    onError={handleImageError()}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => handleToggleFavorite(e, img.id)}
                    aria-label="Toggle favorite"
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
                      fav
                        ? "bg-rose-500 text-white"
                        : "bg-black/35 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
                  </button>
                  <div className="p-2.5 text-xs font-semibold text-slate-700 bg-white flex items-center justify-between">
                    <span>{img.caption}</span>
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  </div>
                </Motion.div>
              );
            })}
          </div>
        ) : (
          /* Polaroid Frame View */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7 py-2">
            {visibleImages.map((img, index) => {
              const fav = favorites.includes(img.id);
              const tilt = POLAROID_TILTS[index % POLAROID_TILTS.length];
              return (
                <Motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedIndex(index)}
                  className={`group bg-white p-3 pb-5 rounded-xl shadow-lg hover:shadow-2xl border border-slate-200/80 cursor-pointer transition-all duration-300 ${tilt} hover:rotate-0 hover:-translate-y-1.5`}
                >
                  <div className="relative aspect-[4/4] overflow-hidden rounded-md bg-slate-100 mb-3">
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      onError={handleImageError()}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <button
                      onClick={(e) => handleToggleFavorite(e, img.id)}
                      aria-label="Toggle favorite"
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
                        fav
                          ? "bg-rose-500 text-white"
                          : "bg-black/35 text-white hover:bg-rose-500"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <p className="font-editorial text-xl font-semibold italic text-slate-800">
                      {img.caption}
                    </p>
                    <span className="text-[11px] font-semibold text-slate-400">
                      IMCC #{img.id}
                    </span>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        )}

        {/* Load More / Show All */}
        {!filterFavs && visibleCount < activeList.length && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() =>
                setVisibleCount((c) => Math.min(c + BATCH_SIZE, activeList.length))
              }
              className="px-7 py-3 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
            >
              Load More Memories ({activeList.length - visibleCount} left)
            </button>
            <button
              onClick={() => setVisibleCount(activeList.length)}
              className="px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-slate-800 text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Show All {activeList.length}
            </button>
          </div>
        )}
      </div>

      {/* Filmstrip Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && activeList[selectedIndex] && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-[80] flex flex-col justify-between p-4"
            onClick={() => {
              setSelectedIndex(null);
              setIsPlaying(false);
              setZoomed(false);
            }}
            onTouchStart={(e) => setTouchStartX(e.targetTouches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const delta = touchStartX - e.changedTouches[0].clientX;
              if (delta > 50) goNext();
              if (delta < -50) goPrev();
              setTouchStartX(null);
            }}
          >
            {/* Top Lightbox Controls */}
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-white/85 text-xs sm:text-sm font-semibold">
                {activeList[selectedIndex].caption} • {selectedIndex + 1} / {activeList.length}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={(e) =>
                    handleToggleFavorite(e, activeList[selectedIndex].id)
                  }
                  aria-label="Favorite photo"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    favorites.includes(activeList[selectedIndex].id)
                      ? "bg-rose-500 text-white"
                      : "bg-white/15 hover:bg-white/25 text-white"
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(activeList[selectedIndex].id)
                        ? "fill-white"
                        : ""
                    }`}
                  />
                </button>
                <button
                  onClick={() => setZoomed((z) => !z)}
                  aria-label="Toggle zoom"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" />
                  ) : (
                    <ZoomIn className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label="Toggle slideshow"
                  className="inline-flex items-center gap-1 px-3.5 h-9 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {isPlaying ? "Pause" : "Auto"}
                  </span>
                </button>
                <button
                  onClick={() =>
                    handleDownload(
                      activeList[selectedIndex].src,
                      activeList[selectedIndex].id
                    )
                  }
                  aria-label="Download photo"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedIndex(null);
                    setIsPlaying(false);
                    setZoomed(false);
                  }}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Center Image */}
            <div
              className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto overflow-hidden my-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={goPrev}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <Motion.img
                key={activeList[selectedIndex].id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: zoomed ? 1.45 : 1 }}
                transition={{ duration: 0.22 }}
                onClick={() => setZoomed((z) => !z)}
                src={activeList[selectedIndex].src}
                alt={activeList[selectedIndex].caption}
                className="max-h-[64vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl cursor-zoom-in"
              />

              <button
                onClick={goNext}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Filmstrip */}
            <div
              className="max-w-4xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex sm:hidden gap-3 mb-3">
                <button
                  onClick={goPrev}
                  className="flex-1 py-2 rounded-full bg-white/15 text-white text-xs font-semibold"
                >
                  ← Prev
                </button>
                <button
                  onClick={goNext}
                  className="flex-1 py-2 rounded-full bg-white/15 text-white text-xs font-semibold"
                >
                  Next →
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1 px-1">
                {activeList.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    onClick={() => {
                      setZoomed(false);
                      setSelectedIndex(idx);
                    }}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === selectedIndex
                        ? "border-orange-500 scale-108"
                        : "border-transparent opacity-55 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.caption}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default GallerySection;
