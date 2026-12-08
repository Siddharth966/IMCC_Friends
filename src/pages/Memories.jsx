import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import {
  Camera,
  Sparkles,
  ArrowUpRight,
  Calendar,
  MapPin,
  Images,
  PartyPopper,
  Mountain,
  Landmark,
  Users,
  Video,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import { indradhanuMedia, traditional, oracle } from "../config/data";
import { handleImageError } from "../utils/helpers";

const memoryCollections = [
  {
    id: "indradhanu",
    title: "Indradhanu & Freshers",
    category: "Stage & Cultural",
    badge: "Dance & Music",
    date: "College Fest • 2023–2024",
    location: "MES IMCC Auditorium",
    description:
      "Energetic stage dance performances that showcased our talents and celebrated our togetherness with creativity and joy.",
    image: "/assets/images/indradhanu.jpg",
    link: "/memories/indradhanu",
    count: `${indradhanuMedia.length} Photos & Videos`,
    accent: "from-orange-500 to-amber-500",
    pillBg: "bg-orange-500/90",
  },
  {
    id: "traditional",
    title: "Traditional Elegance",
    category: "Stage & Cultural",
    badge: "Cultural Day",
    date: "Traditional Day",
    location: "IMCC Campus, Kothrud",
    description:
      "Flowing sarees and crisp kurtas speaking the language of grace, elegance, and rich cultural heritage.",
    image: "/assets/images/tradi.jpg",
    link: "/memories/traditional",
    count: `${traditional.length} Photos & Videos`,
    accent: "from-emerald-500 to-teal-500",
    pillBg: "bg-emerald-600/90",
  },
  {
    id: "oracle",
    title: "Oracle Yatra",
    category: "Tech & Campus",
    badge: "Tech Event",
    date: "Tech Volunteering",
    location: "Pune",
    description:
      "Conducted sessions and volunteered in managing food, hospitality, creating a wonderful learning experience for everyone.",
    image: "/assets/images/oracle.jpg",
    link: "/memories/oracle",
    count: `${oracle.length} Photos`,
    accent: "from-sky-500 to-indigo-500",
    pillBg: "bg-sky-600/90",
  },
  {
    id: "birthday",
    title: "Birthday Bash",
    category: "Celebrations",
    badge: "15+ Moments",
    date: "2022–2024",
    location: "Irani Cafe, Arosha & PGs",
    description:
      "Unforgettable birthday celebrations with cakes, surprises, laughter, pizza, and the warmth of close friends making every moment special.",
    image: "/assets/images/birthday1.jpg",
    link: "/celebration/birthday",
    count: "15 Photos",
    accent: "from-pink-500 to-rose-500",
    pillBg: "bg-pink-600/90",
  },
  {
    id: "trekking",
    title: "Trekking Adventure",
    category: "Trips & Outdoors",
    badge: "Sinhagad & More",
    date: "Seasonal & NY 2025",
    location: "Sinhagad Fort & Pune Hills",
    description:
      "Conquering mountains and creating memories — breathtaking views, teamwork, boating fun, and endless laughter with the adventure squad.",
    image: "/assets/images/treck4.jpg",
    link: "/celebration/trekking",
    count: "16 Photos",
    accent: "from-lime-600 to-emerald-600",
    pillBg: "bg-emerald-600/90",
  },
  {
    id: "temple",
    title: "Temple Visit",
    category: "Trips & Outdoors",
    badge: "Spiritual Reset",
    date: "Gudipadwa & Festive",
    location: "Pune Temples",
    description:
      "Peaceful spiritual journeys — seeking blessings, experiencing tranquility, and strengthening bonds through divine moments together.",
    image: "/assets/images/temple.png",
    link: "/celebration/temple",
    count: "4 Photos",
    accent: "from-amber-500 to-orange-600",
    pillBg: "bg-amber-600/90",
  },
];

const categories = ["All", "Stage & Cultural", "Tech & Campus", "Celebrations", "Trips & Outdoors"];

const Memories = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? memoryCollections
      : memoryCollections.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      {/* Header */}
      <section className="relative pt-14 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-orange-200/70 shadow-sm text-xs sm:text-sm font-semibold text-orange-700 mb-6">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span>IMCC Archive • 2023–2025</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
              All Our{" "}
              <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 bg-clip-text text-transparent">
                Cherished Memories
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Every stage performance, midnight birthday cake, fort trek, and candid classroom snapshot — organized in one place.
            </p>
          </Reveal>

          {/* Summary Pills */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 border border-slate-200/70 shadow-sm text-sm font-medium text-slate-700">
                <Images className="w-4 h-4 text-orange-500" />
                <span>6 Curated Albums</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 border border-slate-200/70 shadow-sm text-sm font-medium text-slate-700">
                <Video className="w-4 h-4 text-emerald-500" />
                <span>Stage & Cultural Reels</span>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900 text-white shadow-sm hover:bg-orange-600 transition-colors text-sm font-semibold"
              >
                <Camera className="w-4 h-4" />
                <span>Open 87+ Photo Vault</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-slate-600 bg-white/80 hover:bg-white border border-slate-200/80"
                  }`}
                >
                  {active && (
                    <Motion.span
                      layoutId="memoriesFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Albums Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  to={item.link}
                  className="group flex flex-col h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1.5"
                >
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={handleImageError("/assets/images/Home.jpg")}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-md ${item.pillBg}`}>
                        {item.badge}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-90 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Camera className="w-3.5 h-3.5" />
                        {item.count}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{item.location}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-orange-600">
                      <span>Open Album</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Quick Jump Banner to Full Gallery */}
          <Reveal delay={0.15}>
            <div className="mt-14 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 relative overflow-hidden shadow-xl">
              <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-56 h-56 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
                    <PartyPopper className="w-4 h-4" />
                    Complete Memory Vault
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                    Want to browse all 87+ candid photos?
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                    Switch between Grid & Masonry layouts, shuffle memories, or launch a full-screen slideshow of our entire IMCC journey.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white font-semibold shadow-lg hover:shadow-orange-500/25 hover:scale-105 transition-all"
                  >
                    <Images className="w-4 h-4" />
                    Launch Full Gallery
                  </Link>
                  <Link
                    to="/friends"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-all"
                  >
                    <Users className="w-4 h-4" />
                    Meet Friends
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Memories;
