import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  Users,
  Camera,
  Sparkles,
  Calendar,
  MapPin,
} from "lucide-react";
import { friends } from "../config/constants";
import { handleImageError } from "../utils/helpers";

const quickPages = [
  { title: "All Memories Hub", subtitle: "6 curated event albums & reels", path: "/memories", type: "Page", icon: Sparkles },
  { title: "Photo Gallery Vault", subtitle: "Browse all 87+ candid photos", path: "/gallery", type: "Gallery", icon: Camera },
  { title: "Indradhanu & Freshers", subtitle: "Dance, music & stage performances", path: "/memories/indradhanu", type: "Album", icon: Camera },
  { title: "Traditional Day", subtitle: "Sarees, kurtas & cultural grace", path: "/memories/traditional", type: "Album", icon: Camera },
  { title: "Oracle Yatra", subtitle: "Tech volunteering & campus sessions", path: "/memories/oracle", type: "Album", icon: Camera },
  { title: "Birthday Celebrations", subtitle: "15+ birthday moments & cakes", path: "/celebration/birthday", type: "Celebration", icon: Calendar },
  { title: "Trekking Adventure", subtitle: "Sinhagad Fort, boating & NY 2025", path: "/celebration/trekking", type: "Celebration", icon: Calendar },
  { title: "Temple Visit", subtitle: "Spiritual reset & festive prayers", path: "/celebration/temple", type: "Celebration", icon: Calendar },
  { title: "Our Journey (About)", subtitle: "Highlights, shayari & quotes", path: "/about", type: "Page", icon: Sparkles },
  { title: "Village to Pune (Special)", subtitle: "9 personal transformation milestones", path: "/special", type: "Page", icon: MapPin },
  { title: "Contact Siddharth", subtitle: "QR code, email & message form", path: "/contact", type: "Page", icon: Users },
];

const SpotlightSearch = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedFriends = friends
      .filter(
        (f) =>
          !q ||
          f.title.toLowerCase().includes(q) ||
          f.nickname?.toLowerCase().includes(q) ||
          f.hometown?.toLowerCase().includes(q) ||
          f.role?.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 4)
      .map((f) => ({
        id: `friend-${f.slug}`,
        title: f.title,
        subtitle: `${f.role} • ${f.hometown}`,
        path: `/friends/${f.slug}`,
        type: "Friend",
        img: f.img,
      }));

    const matchedPages = quickPages
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 5)
      .map((p) => ({
        id: `page-${p.path}`,
        ...p,
      }));

    return [...matchedFriends, ...matchedPages];
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          results.length ? (i - 1 + results.length) % results.length : 0
        );
      }
      if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].path);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, results, selectedIndex, navigate, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
              <Search className="w-5 h-5 text-orange-500 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search friends, cities, albums, or celebrations..."
                className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  No matching friends or albums found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        navigate(item.path);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 p-3 rounded-2xl text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-gradient-to-r from-orange-50 to-emerald-50 border border-orange-200/60"
                          : "hover:bg-slate-50 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.img ? (
                          <img
                            src={item.img}
                            alt={item.title}
                            onError={handleImageError()}
                            className="w-10 h-10 rounded-xl object-cover object-top shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-slate-100 text-orange-600 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600">
                          {item.type}
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 ${
                            active ? "text-orange-500" : "text-slate-300"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>↑↓ Navigate • Enter Open</span>
              <span>Esc Close</span>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpotlightSearch;
