import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Users,
  ArrowUpRight,
  Calendar,
  Camera,
  Heart,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import { handleImageError } from "../utils/helpers";

const celebrations = [
  {
    title: "Birthday Bash 🎂",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop",
    fallback: "/assets/images/birthday1.jpg",
    description:
      "Unforgettable birthday celebrations with cakes, surprises, laughter, pizza, and the warmth of close friends making every moment special.",
    link: "/celebration/birthday",
    icon: "🎂",
    date: "Multiple Dates",
    people: "15+ Friends",
    count: "15 Moments",
    badgeBg: "bg-pink-600",
    accentHover: "group-hover:text-pink-600",
  },
  {
    title: "Trekking Adventure 🥾",
    img: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop",
    fallback: "/assets/images/treck4.jpg",
    description:
      "Conquering mountains and creating memories — breathtaking views, teamwork, campfires, and endless laughter with the adventure squad.",
    link: "/celebration/trekking",
    icon: "🥾",
    date: "Seasonal",
    people: "8-12 Friends",
    count: "16 Moments",
    badgeBg: "bg-emerald-600",
    accentHover: "group-hover:text-emerald-600",
  },
  {
    title: "Temple Visit 🛕",
    img: "https://i.pinimg.com/736x/3c/54/83/3c5483d35bda56fed317d655d69deaa5.jpg",
    fallback: "/assets/images/temple.png",
    description:
      "Peaceful spiritual journeys — seeking blessings, experiencing tranquility, and strengthening bonds through divine moments together.",
    link: "/celebration/temple",
    icon: "🛕",
    date: "Festive Seasons",
    people: "All Friends",
    count: "4 Moments",
    badgeBg: "bg-amber-600",
    accentHover: "group-hover:text-amber-600",
  },
];

const Celebration = () => {
  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      {/* Header */}
      <section className="pt-14 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-pink-200/80 shadow-xs text-xs sm:text-sm font-semibold text-pink-700 mb-5">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>Celebrations &amp; Escapades</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
              Our{" "}
              <span className="bg-gradient-to-r from-pink-600 via-orange-500 to-emerald-600 bg-clip-text text-transparent">
                Celebrations
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Here&apos;s a glimpse of the beautiful moments we&apos;ve celebrated together — birthdays, adventures, spiritual journeys, and everything in between. Each memory is a treasure we hold close to our hearts.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto">
              {[
                { label: "Celebrations", value: "35+", icon: Heart, color: "text-pink-600" },
                { label: "Squad Trips", value: "10+", icon: Calendar, color: "text-emerald-600" },
                { label: "Captured Moments", value: "100+", icon: Camera, color: "text-orange-600" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-white/85 backdrop-blur-sm border border-slate-200/70 rounded-2xl p-3 sm:p-4 shadow-xs"
                  >
                    <Icon className={`w-4 h-4 ${stat.color} mx-auto mb-1`} />
                    <div className={`text-xl sm:text-2xl font-extrabold ${stat.color}`}>
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-slate-500">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {celebrations.map((celeb) => (
              <StaggerItem key={celeb.link}>
                <Link
                  to={celeb.link}
                  className="group flex flex-col h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={celeb.img}
                      alt={celeb.title}
                      onError={handleImageError(celeb.fallback)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-lg shadow-md">
                      {celeb.icon}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${celeb.badgeBg}`}>
                        {celeb.date}
                      </span>
                      <span className="text-xs font-semibold bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        {celeb.count}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className={`text-xl sm:text-2xl font-bold text-slate-900 mb-2.5 transition-colors ${celeb.accentHover}`}>
                      {celeb.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {celeb.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                        <Users className="w-4 h-4 text-orange-500" />
                        {celeb.people}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                        View Memories
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* CTA Banner */}
          <Reveal delay={0.12}>
            <div className="mt-14 rounded-[2rem] bg-white border border-slate-200/80 shadow-xl p-8 sm:p-12 text-center">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                More Memories to Come!
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto mb-7">
                This is just the beginning. Many more celebrations, adventures, and memories await us on this beautiful journey of friendship.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                <Link
                  to="/memories"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-600 to-orange-500 text-white text-sm font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <Camera className="w-4 h-4" />
                  View All Memories
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
                >
                  Our Friendship Story
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Celebration;
