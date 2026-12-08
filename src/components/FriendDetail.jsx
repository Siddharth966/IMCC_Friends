import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Mail,
  Phone,
  Instagram,
  Heart,
  Calendar,
  MapPin,
  Users,
  Star,
  Camera,
  Share2,
  MessageCircle,
  ExternalLink,
  Award,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Copy,
  Send,
  Cake,
} from "lucide-react";
import { friends } from "../config/constants";
import Footer from "./Footer";
import {
  copyToClipboard,
  getDaysUntilBirthday,
  getStoredLikes,
  toggleStoredLike,
  getStoredMessages,
  addStoredMessage,
  handleImageError,
} from "../utils/helpers";

const memoryEvents = [
  {
    title: "Indradhanu & Freshers",
    to: "/memories/indradhanu",
    desc: "Stage performances, rehearsals, and unforgettable freshers energy.",
    badge: "7 Media Items",
  },
  {
    title: "Traditional Day",
    to: "/memories/traditional",
    desc: "Sarees, kurtas, group portraits, and pure cultural elegance.",
    badge: "9 Media Items",
  },
  {
    title: "Oracle Yatra",
    to: "/memories/oracle",
    desc: "Volunteering, tech sessions, and hospitality teamwork together.",
    badge: "7 Photos",
  },
  {
    title: "Celebrations & Trips",
    to: "/celebration",
    desc: "Birthdays, Sinhagad trek, and peaceful temple visits.",
    badge: "3 Albums",
  },
];

const FriendDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const currentIndex = friends.findIndex((f) => f.slug === slug);
  const friend = currentIndex >= 0 ? friends[currentIndex] : null;
  const prevFriend =
    currentIndex >= 0
      ? friends[(currentIndex - 1 + friends.length) % friends.length]
      : null;
  const nextFriend =
    currentIndex >= 0 ? friends[(currentIndex + 1) % friends.length] : null;

  const [activeTab, setActiveTab] = useState("about");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const [isLiked, setIsLiked] = useState(false);

  // Guestbook state
  const [senderName, setSenderName] = useState("");
  const [mood, setMood] = useState("❤️");
  const [messageText, setMessageText] = useState("");
  const [wallMessages, setWallMessages] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveTab("about");
    setLightboxIndex(null);
    if (slug) {
      const likes = getStoredLikes();
      setIsLiked(Boolean(likes[slug]));
      setWallMessages(getStoredMessages(slug));
    }
  }, [slug]);

  const galleryItems = friend?.gallery || [];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i + 1) % galleryItems.length);
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, galleryItems.length]);

  if (!friend) {
    return (
      <div className="min-h-screen bg-mesh-warm flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-200/70">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
            Friend Not Found
          </h1>
          <p className="text-slate-600 text-sm mb-6">
            The friend profile you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            to="/friends"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-emerald-500 text-white rounded-full text-sm font-semibold shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Friends
          </Link>
        </div>
      </div>
    );
  }

  const daysUntilBday = getDaysUntilBirthday(friend.birthday);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${friend.title} • IMCC Friends`,
          text: friend.description,
          url: window.location.href,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    copyToClipboard(window.location.href, "Profile link copied!");
  };

  const handleToggleLike = () => {
    const nextState = toggleStoredLike(friend.slug);
    setIsLiked(nextState);
    toast.success(
      nextState
        ? `Sent appreciation to ${friend.nickname || friend.title}! ❤️`
        : "Removed appreciation"
    );
  };

  const handleDownload = (src) => {
    const link = document.createElement("a");
    link.href = src;
    link.download = `${friend.slug}-memory.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Downloading photo...");
  };

  const handlePostMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    const entry = {
      id: Date.now(),
      author: senderName.trim() || "IMCC Friend",
      mood,
      text: messageText.trim(),
      createdAt: "Just now",
    };
    const updated = addStoredMessage(friend.slug, entry);
    setWallMessages(updated);
    setMessageText("");
    toast.success(`Note posted for ${friend.nickname || friend.title}!`);
  };

  const totalMessageCount = (friend.messages || 0) + wallMessages.length;

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      {/* Top Action Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3 flex items-center justify-between gap-3">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs hover:border-orange-300 text-sm font-semibold text-slate-700 hover:text-orange-600 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Prev / Next Friend Switcher */}
        <div className="flex items-center gap-2">
          {prevFriend && (
            <Link
              to={`/friends/${prevFriend.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700 hover:text-orange-600 shadow-xs transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{prevFriend.nickname || prevFriend.title}</span>
              <span className="sm:hidden">Prev</span>
            </Link>
          )}
          {nextFriend && (
            <Link
              to={`/friends/${nextFriend.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-600 shadow-xs transition-colors"
            >
              <span className="hidden sm:inline">{nextFriend.nickname || nextFriend.title}</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6 sm:space-y-8">
        {/* Profile Header Card */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-[2rem] shadow-xl border border-slate-200/70 overflow-hidden"
        >
          {/* Gradient Banner */}
          <div className="h-36 sm:h-48 bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 relative">
            <div className="absolute inset-0 bg-dot-grid opacity-20" />
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={handleShare}
                aria-label="Share profile"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleToggleLike}
                aria-label="Like profile"
                className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 transition-transform ${
                    isLiked ? "fill-rose-500 text-rose-500 scale-110" : ""
                  }`}
                />
                <span>{isLiked ? "Liked" : "Like"}</span>
              </button>
            </div>
          </div>

          {/* Identity Row — clean overlap that never collides on mobile */}
          <div className="px-5 sm:px-8 pb-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-14 sm:-mt-16 mb-6 relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl border-4 border-white shadow-xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={friend.img}
                    alt={friend.title}
                    onError={handleImageError()}
                    className="w-full h-full object-cover object-top"
                  />
                  {friend.isOnline && (
                    <span
                      title="Online"
                      className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white"
                    />
                  )}
                </div>

                <div className="sm:pb-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {friend.isSpecial && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        <Sparkles className="w-3 h-3" />
                        Special Squad
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      {friend.rating}
                    </span>
                    {daysUntilBday <= 30 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 text-xs font-semibold">
                        <Cake className="w-3 h-3" />
                        {daysUntilBday === 0 ? "Birthday Today!" : `B'day in ${daysUntilBday}d`}
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
                    {friend.fullName || friend.title}
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-600 mt-0.5">
                    {friend.role}
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-3">
                <div className="px-4 py-2.5 rounded-2xl bg-orange-50 border border-orange-100 text-center">
                  <div className="text-lg sm:text-xl font-extrabold text-orange-600">
                    {totalMessageCount}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">Messages</div>
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
                  <div className="text-lg sm:text-xl font-extrabold text-emerald-600">
                    {galleryItems.length}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">Photos</div>
                </div>
              </div>
            </div>

            {/* 3-Column Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
              {/* Summary & Tags */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Snapshot
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {friend.description}
                  </p>
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Vibe Tags
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {friend.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-gradient-to-r from-orange-50 to-emerald-50 border border-orange-200/60 text-orange-700 text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Personal Details
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { icon: Calendar, label: "Birthday", value: friend.birthday },
                    { icon: MapPin, label: "Hometown", value: friend.hometown },
                    { icon: Users, label: "Joined", value: friend.joinDate },
                    { icon: Award, label: "Nickname", value: friend.nickname },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="p-3 rounded-2xl bg-slate-50 border border-slate-100"
                      >
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-0.5">
                          <Icon className="w-3.5 h-3.5 text-orange-500" />
                          <span>{item.label}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Connect */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Connect
                </h2>
                {friend.email && (
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 gap-2">
                    <a
                      href={`mailto:${friend.email}`}
                      className="flex items-center gap-2.5 min-w-0 flex-1 hover:text-orange-600 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800 truncate">
                        {friend.email}
                      </span>
                    </a>
                    <button
                      onClick={() => copyToClipboard(friend.email, "Email copied!")}
                      aria-label="Copy email"
                      className="p-1.5 rounded-lg hover:bg-white text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {friend.whatsapp && (
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 gap-2">
                    <a
                      href={`https://wa.me/${friend.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 min-w-0 flex-1 hover:text-emerald-600 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800 truncate">
                        {friend.whatsapp}
                      </span>
                    </a>
                    <button
                      onClick={() => copyToClipboard(friend.whatsapp, "Number copied!")}
                      aria-label="Copy WhatsApp number"
                      className="p-1.5 rounded-lg hover:bg-white text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {friend.instagram && (
                  <a
                    href={`https://instagram.com/${friend.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-pink-200 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Instagram className="w-4 h-4 text-pink-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800 truncate group-hover:text-pink-600">
                        {friend.instagram}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-pink-500" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Motion.div>

        {/* Tabs Card */}
        <div className="bg-white rounded-[2rem] shadow-lg border border-slate-200/70 overflow-hidden">
          <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-100 px-3 sm:px-6 pt-2">
            {[
              { id: "about", label: "Story & Favorites" },
              { id: "gallery", label: `Gallery (${galleryItems.length})` },
              { id: "memories", label: "Shared Memories" },
              { id: "messages", label: `Squad Wall (${wallMessages.length})` },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 px-4 sm:px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                    active ? "text-orange-600" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <Motion.span
                      layoutId="friendDetailTabUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "about" && (
                <Motion.div
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      Detailed Story
                    </h3>
                    <p className="text-slate-700 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                      {friend.about}
                    </p>
                  </div>

                  {friend.shortAbout && (
                    <div className="rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50/70 to-emerald-50 p-5 sm:p-6 border border-orange-200/60 flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-orange-500 mt-1 shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700 mb-1.5">
                            In Their Words
                          </h4>
                          <p className="font-editorial text-xl sm:text-2xl italic text-slate-800 leading-snug">
                            {friend.shortAbout}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          copyToClipboard(friend.shortAbout, "Shayari copied!")
                        }
                        aria-label="Copy quote"
                        className="p-2 rounded-xl bg-white/80 hover:bg-white text-slate-500 hover:text-orange-600 shadow-xs shrink-0 cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {friend.favorites && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Favorites &amp; Interests
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {friend.favorites.map((fav) => (
                          <span
                            key={fav}
                            className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold"
                          >
                            {fav}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </Motion.div>
              )}

              {activeTab === "gallery" && (
                <Motion.div
                  key="gallery"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-bold text-slate-900">Photo Gallery</h3>
                    <span className="text-xs font-semibold text-slate-500">
                      {galleryItems.length} items • Tap to expand
                    </span>
                  </div>

                  {galleryItems.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                      {galleryItems.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setLightboxIndex(index)}
                          className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100 shadow-xs hover:shadow-xl transition-all cursor-pointer"
                        >
                          <img
                            src={img}
                            alt={`${friend.title} ${index + 1}`}
                            loading="lazy"
                            onError={handleImageError()}
                            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Maximize2 className="w-6 h-6 text-white" />
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Camera className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-500 text-sm">No photos available yet.</p>
                    </div>
                  )}
                </Motion.div>
              )}

              {activeTab === "memories" && (
                <Motion.div
                  key="memories"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-xl font-bold text-slate-900 mb-5">
                    Shared Memories
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {memoryEvents.map((ev) => (
                      <Link
                        key={ev.title}
                        to={ev.to}
                        className="group p-5 rounded-2xl bg-slate-50 hover:bg-orange-50/60 border border-slate-200/70 hover:border-orange-200 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                              {ev.title}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-semibold text-emerald-700 border border-slate-200">
                              {ev.badge}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">{ev.desc}</p>
                        </div>
                        <span className="mt-4 text-xs font-bold text-orange-600 inline-flex items-center gap-1">
                          Explore Album →
                        </span>
                      </Link>
                    ))}
                  </div>
                </Motion.div>
              )}

              {activeTab === "messages" && (
                <Motion.div
                  key="messages"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-2xl mx-auto space-y-6"
                >
                  <form
                    onSubmit={handlePostMessage}
                    className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name (e.g. Sid, Diksha...)"
                        className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                      <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200">
                        {["❤️", "🎉", "🔥", "😂", "✨"].map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setMood(emoji)}
                            className={`w-8 h-8 rounded-lg text-base flex items-center justify-center transition-transform cursor-pointer ${
                              mood === emoji
                                ? "bg-orange-100 scale-110"
                                : "hover:bg-slate-100"
                            }`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder={`Write a note or memory for ${friend.title}...`}
                      className="w-full p-4 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                    />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={!messageText.trim()}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white text-sm font-semibold shadow-sm disabled:opacity-40 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Post Note</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-3">
                    {wallMessages.length === 0 ? (
                      <div className="text-center py-6 text-sm text-slate-500">
                        Be the first to drop a memory note on {friend.nickname || friend.title}&apos;s wall!
                      </div>
                    ) : (
                      wallMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3"
                        >
                          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-lg shrink-0">
                            {msg.mood}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-bold text-sm text-slate-900">
                                {msg.author}
                              </span>
                              <span className="text-xs text-slate-400">
                                {msg.createdAt}
                              </span>
                            </div>
                            <p className="text-sm text-slate-700">{msg.text}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Other Friends Strip */}
        <div className="bg-white rounded-[2rem] shadow-lg border border-slate-200/70 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Other Amazing Friends
            </h3>
            <Link
              to="/friends"
              className="text-xs sm:text-sm font-semibold text-orange-600 hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {friends
              .filter((f) => f.slug !== slug)
              .slice(0, 6)
              .map((f) => (
                <Link
                  key={f.slug}
                  to={`/friends/${f.slug}`}
                  className="group text-center"
                >
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-2">
                    <img
                      src={f.img}
                      alt={f.title}
                      onError={handleImageError()}
                      className="w-full h-full rounded-2xl object-cover object-top border-2 border-white shadow-md group-hover:scale-108 group-hover:border-orange-300 transition-all"
                    />
                    {f.isOnline && (
                      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                    )}
                  </div>
                  <p className="text-xs font-semibold text-slate-700 group-hover:text-orange-600 truncate">
                    {f.nickname || f.title.split(" ")[0]}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* Unified Animated Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && galleryItems[lightboxIndex] && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => setTouchStartX(e.targetTouches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const delta = touchStartX - e.changedTouches[0].clientX;
              if (delta > 50)
                setLightboxIndex((i) => (i + 1) % galleryItems.length);
              if (delta < -50)
                setLightboxIndex(
                  (i) => (i - 1 + galleryItems.length) % galleryItems.length
                );
              setTouchStartX(null);
            }}
          >
            <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload(galleryItems[lightboxIndex]);
                }}
                aria-label="Download photo"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (i) => (i - 1 + galleryItems.length) % galleryItems.length
                );
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((i) => (i + 1) % galleryItems.length);
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <Motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              src={galleryItems[lightboxIndex]}
              alt={`${friend.title} ${lightboxIndex + 1}`}
              onError={handleImageError()}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <div className="mt-4 flex items-center gap-4 text-white/80 text-sm">
              <span>
                {friend.title} • {lightboxIndex + 1} / {galleryItems.length}
              </span>
            </div>

            {/* Mobile Prev/Next */}
            <div
              className="flex sm:hidden gap-3 mt-4 w-full max-w-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() =>
                  setLightboxIndex(
                    (i) => (i - 1 + galleryItems.length) % galleryItems.length
                  )
                }
                className="flex-1 py-2.5 rounded-full bg-white/15 text-white text-sm font-semibold"
              >
                ← Prev
              </button>
              <button
                onClick={() =>
                  setLightboxIndex((i) => (i + 1) % galleryItems.length)
                }
                className="flex-1 py-2.5 rounded-full bg-white/15 text-white text-sm font-semibold"
              >
                Next →
              </button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default FriendDetail;
