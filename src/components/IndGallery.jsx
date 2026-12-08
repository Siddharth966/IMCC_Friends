import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Image as ImageIcon,
  Video,
  ArrowLeft,
} from "lucide-react";
import Footer from "./Footer";
import { Reveal } from "./MotionPrimitives";
import { handleImageError } from "../utils/helpers";

const IndGallery = ({ title, media = [] }) => {
  const [filterType, setFilterType] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);

  const filteredMedia = useMemo(() => {
    if (filterType === "all") return media;
    return media.filter((m) => m.type === filterType);
  }, [media, filterType]);

  const photoCount = media.filter((m) => m.type === "image").length;
  const videoCount = media.filter((m) => m.type === "video").length;

  const navigateMedia = useCallback(
    (dir) => {
      if (filteredMedia.length === 0) return;
      setCurrentIndex((prev) => (prev + dir + filteredMedia.length) % filteredMedia.length);
    },
    [filteredMedia.length]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") setCurrentIndex(null);
      if (e.key === "ArrowLeft") navigateMedia(-1);
      if (e.key === "ArrowRight") navigateMedia(1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [currentIndex, navigateMedia]);

  const selectedMedia = currentIndex !== null ? filteredMedia[currentIndex] : null;

  const handleDownload = () => {
    if (!selectedMedia) return;
    const link = document.createElement("a");
    link.href = selectedMedia.src;
    link.download = `${title}-${currentIndex + 1}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/memories"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs hover:border-orange-300 text-sm font-semibold text-slate-700 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Memories
          </Link>

          <div className="flex items-center gap-2 bg-white/85 border border-slate-200/80 p-1 rounded-full shadow-xs">
            {[
              { id: "all", label: `All (${media.length})` },
              { id: "image", label: `Photos (${photoCount})` },
              ...(videoCount > 0 ? [{ id: "video", label: `Videos (${videoCount})` }] : []),
            ].map((tab) => {
              const active = filterType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setFilterType(tab.id);
                    setCurrentIndex(null);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {active && (
                    <Motion.span
                      layoutId="indGalleryFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
              <span className="bg-gradient-to-r from-orange-600 to-emerald-600 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600">
              Relive the beautiful moments captured forever. Tap any photo or video to view full screen.
            </p>
          </div>
        </Reveal>

        {/* Media Grid */}
        {filteredMedia.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredMedia.map((item, index) => (
              <Motion.div
                key={item.src + index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                onClick={() => setCurrentIndex(index)}
                className="group relative aspect-square rounded-3xl overflow-hidden bg-white border border-slate-200/70 shadow-sm hover:shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1"
              >
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    onError={handleImageError()}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                ) : (
                  <div className="relative w-full h-full bg-slate-900">
                    <video
                      className="w-full h-full object-cover"
                      muted
                      preload="metadata"
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/90 text-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                )}

                <span
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md ${
                    item.type === "image" ? "bg-orange-500/90" : "bg-emerald-600/90"
                  }`}
                >
                  {item.type === "image" ? (
                    <ImageIcon className="w-4 h-4" />
                  ) : (
                    <Video className="w-4 h-4" />
                  )}
                </span>
              </Motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/70">
            <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-medium">No media available in this filter.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setCurrentIndex(null)}
            onTouchStart={(e) => setTouchStartX(e.targetTouches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const delta = touchStartX - e.changedTouches[0].clientX;
              if (delta > 50) navigateMedia(1);
              if (delta < -50) navigateMedia(-1);
              setTouchStartX(null);
            }}
          >
            <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload();
                }}
                aria-label="Download media"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentIndex(null)}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateMedia(-1);
              }}
              aria-label="Previous item"
              className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateMedia(1);
              }}
              aria-label="Next item"
              className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className="max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.type === "image" ? (
                <Motion.img
                  key={selectedMedia.src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                />
              ) : (
                <video
                  key={selectedMedia.src}
                  controls
                  autoPlay
                  className="max-h-[72vh] w-auto max-w-full rounded-2xl shadow-2xl"
                >
                  <source src={selectedMedia.src} type="video/mp4" />
                </video>
              )}

              <p className="text-white/85 text-sm font-medium mt-4">
                {selectedMedia.alt} • {currentIndex + 1} / {filteredMedia.length}
              </p>

              <div className="flex sm:hidden gap-3 mt-4 w-full max-w-xs">
                <button
                  onClick={() => navigateMedia(-1)}
                  className="flex-1 py-2.5 rounded-full bg-white/15 text-white text-sm font-semibold"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => navigateMedia(1)}
                  className="flex-1 py-2.5 rounded-full bg-white/15 text-white text-sm font-semibold"
                >
                  Next →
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

export default IndGallery;
