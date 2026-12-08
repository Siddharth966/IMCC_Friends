import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mountain,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal } from "../components/MotionPrimitives";
import { handleImageError } from "../utils/helpers";

const TreckingGallery = ({
  title,
  description,
  images = [],
  backHref = "/celebration",
}) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const handleKeyDown = useCallback(
    (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "Escape") {
        setSelectedIndex(null);
        setIsPlaying(false);
      }
    },
    [selectedIndex, images.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isPlaying && selectedIndex !== null) {
      const timer = setTimeout(() => {
        setSelectedIndex((prev) => (prev + 1) % images.length);
      }, 2600);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, selectedIndex, images.length]);

  const handleDownload = (src) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = `imcc-trek-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to={backHref}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs hover:border-emerald-300 text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Celebrations
          </Link>

          <button
            onClick={() => {
              if (images.length > 0) {
                setSelectedIndex(0);
                setIsPlaying(true);
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Trek Slideshow
          </button>
        </div>

        <Reveal>
          <div className="text-center max-w-4xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Mountain className="w-4 h-4" />
              <span>Sinhagad Fort • Boating • NY 2025</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <Motion.div
              key={index}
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
                  alt={img.caption || `Trek memory ${index + 1}`}
                  loading="lazy"
                  onError={handleImageError()}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold">
                  #{index + 1}
                </span>
              </div>
              {img.caption && (
                <div className="p-4 text-sm font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors">
                  {img.caption}
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && images[selectedIndex] && (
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
                setSelectedIndex((prev) => (prev + 1) % images.length);
              if (delta < -50)
                setSelectedIndex(
                  (prev) => (prev - 1 + images.length) % images.length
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
                src={images[selectedIndex].src}
                alt={images[selectedIndex].caption}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              {images[selectedIndex].caption && (
                <p className="text-white text-center text-base sm:text-lg font-semibold mt-4">
                  {images[selectedIndex].caption}
                </p>
              )}
              <p className="text-slate-400 text-xs mt-1">
                {selectedIndex + 1} / {images.length}
              </p>

              <div className="flex flex-wrap justify-center gap-2.5 mt-5">
                <button
                  onClick={() =>
                    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length)
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? "Pause" : "Auto Play"}
                </button>
                <button
                  onClick={() => handleDownload(images[selectedIndex].src)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % images.length)}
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

export default TreckingGallery;
