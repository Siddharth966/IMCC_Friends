import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  Calendar,
  Mail,
  ChevronRight,
  Sparkles,
  Heart,
  Camera,
  GraduationCap,
  ArrowUpRight,
  MapPin,
  Cake,
  PartyPopper,
  Mountain,
  Landmark,
} from "lucide-react";
import Friends from "./Friends";
import Footer from "./Footer";
import SquadQuiz from "./SquadQuiz";
import { friends, getFriendStats } from "../config/constants";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { getUpcomingBirthdays, handleImageError, copyToClipboard } from "../utils/helpers";

const featuredEvents = [
  {
    to: "/memories/indradhanu",
    img: "/assets/images/indradhanu.jpg",
    tag: "Dance & Music",
    tagColor: "bg-orange-500",
    title: "Indradhanu & Freshers",
    text: "Energetic stage dance performances that showcased our talents and celebrated our togetherness with creativity and joy.",
    accent: "group-hover:text-orange-600",
  },
  {
    to: "/memories/traditional",
    img: "/assets/images/tradi.jpg",
    tag: "Cultural Day",
    tagColor: "bg-emerald-600",
    title: "Traditional Elegance",
    text: "Flowing sarees and crisp kurtas speaking the language of grace, elegance, and rich cultural heritage.",
    accent: "group-hover:text-emerald-600",
  },
  {
    to: "/memories/oracle",
    img: "/assets/images/oracle.jpg",
    tag: "Tech Event",
    tagColor: "bg-sky-600",
    title: "Oracle Yatra",
    text: "Conducted sessions and volunteered in managing food, hospitality, creating a wonderful learning experience for everyone.",
    accent: "group-hover:text-sky-600",
  },
];

const quickHighlights = [
  { label: "Birthday Bash", to: "/celebration/birthday", icon: PartyPopper, color: "text-pink-600 bg-pink-50 border-pink-200/70" },
  { label: "Trekking Adventure", to: "/celebration/trekking", icon: Mountain, color: "text-emerald-600 bg-emerald-50 border-emerald-200/70" },
  { label: "Temple Visit", to: "/celebration/temple", icon: Landmark, color: "text-amber-600 bg-amber-50 border-amber-200/70" },
  { label: "87+ Photo Vault", to: "/gallery", icon: Camera, color: "text-indigo-600 bg-indigo-50 border-indigo-200/70" },
];

const marqueePhotos = [
  { src: "/assets/gallery/1.jpg", label: "Campus Days" },
  { src: "/assets/gallery/5.jpg", label: "Squad Smiles" },
  { src: "/assets/gallery/7.jpg", label: "Golden Hour" },
  { src: "/assets/gallery/10.jpg", label: "Candid Frame" },
  { src: "/assets/gallery/12.jpg", label: "Together Forever" },
  { src: "/assets/gallery/15.jpg", label: "Festive Vibes" },
  { src: "/assets/gallery/18.jpg", label: "Pure Joy" },
  { src: "/assets/gallery/22.jpg", label: "Unforgettable" },
];

function LandingPage() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const stats = getFriendStats();
  const nextBirthday = getUpcomingBirthdays(friends, 1)[0];

  return (
    <div className="bg-[#faf8f5] text-slate-900 overflow-x-hidden">
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative bg-mesh-warm pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-7">
              <Motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-md border border-orange-200/80 px-4 py-1.5 rounded-full shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Since September 2023 • MES IMCC Pune
                </span>
              </Motion.div>

              <Motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[1.08] tracking-tight text-slate-950"
              >
                Welcome to{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                    IMCC
                  </span>
                  <span className="absolute -bottom-1 left-0 w-full h-2.5 bg-orange-200/70 -z-10 rounded-full" />
                </span>{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  Friends
                </span>
              </Motion.h1>

              <Motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                A bond forged in classrooms, strengthened through celebrations, and cherished as a family of learners and dreamers. Together we grow, achieve, and create memories that last forever.
              </Motion.p>

              {/* CTA Buttons */}
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1"
              >
                <a
                  href="#memories"
                  className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Explore Memories</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#friends"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-800 bg-white border border-slate-200/90 rounded-full shadow-xs hover:border-orange-300 hover:shadow-md transition-all duration-300"
                >
                  <Users className="w-4 h-4 text-orange-500" />
                  <span>Meet Friends</span>
                </a>
              </Motion.div>

              {/* Live Avatar Stack + Stats */}
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
              >
                {/* Overlapping Avatars */}
                <Link
                  to="/friends"
                  className="flex items-center gap-3 bg-white/85 backdrop-blur-sm border border-slate-200/80 px-4 py-2.5 rounded-2xl shadow-xs hover:shadow-md transition-all group"
                >
                  <div className="flex -space-x-2.5">
                    {friends.slice(0, 5).map((f) => (
                      <img
                        key={f.slug}
                        src={f.img}
                        alt={f.title}
                        onError={handleImageError()}
                        className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-white"
                      />
                    ))}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                      {stats.totalFriends} Squad Members
                    </p>
                    <p className="text-[11px] text-emerald-600 font-medium">
                      {stats.onlineFriends} active online
                    </p>
                  </div>
                </Link>

                {/* Key Numbers */}
                <div className="grid grid-cols-3 gap-5 sm:gap-7 text-center lg:text-left">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-orange-600">10+</div>
                    <div className="text-xs font-medium text-slate-500">Friends</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">20+</div>
                    <div className="text-xs font-medium text-slate-500">Events</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-sky-600">100+</div>
                    <div className="text-xs font-medium text-slate-500">Memories</div>
                  </div>
                </div>
              </Motion.div>
            </div>

            {/* Right Framed Showcase Column */}
            <Motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="absolute -inset-3 bg-gradient-to-tr from-orange-400/25 via-amber-300/20 to-emerald-400/25 rounded-[2rem] blur-2xl" />

                <div className="relative bg-white p-2.5 sm:p-3 rounded-[2rem] shadow-2xl border border-white/80">
                  <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-100">
                    <img
                      src="/assets/images/Home.jpg"
                      alt="IMCC Friends Group"
                      onLoad={() => setHeroLoaded(true)}
                      onError={handleImageError("/assets/images/college.png")}
                      className={`w-full aspect-[4/3] object-cover transition-all duration-700 ${
                        heroLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                          MES IMCC • Kothrud
                        </p>
                        <p className="text-sm sm:text-base font-bold">
                          Classmates Turned Family
                        </p>
                      </div>
                      <Link
                        to="/gallery"
                        className="px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-xs font-semibold transition-colors"
                      >
                        87+ Photos →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Floating Upcoming Birthday Card */}
                {nextBirthday && (
                  <Link
                    to={`/friends/${nextBirthday.slug}`}
                    className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 glass-panel px-4 py-3 rounded-2xl shadow-xl hover:-translate-y-1 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 text-white flex items-center justify-center shrink-0">
                      <Cake className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                        Next Birthday
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {nextBirthday.nickname || nextBirthday.title} • {nextBirthday.birthday}
                      </p>
                    </div>
                  </Link>
                )}

                {/* Floating Rating Pill */}
                <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-3 glass-panel px-3.5 py-2 rounded-full shadow-lg animate-float-slow">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span className="text-xs font-bold text-slate-800">
                    Avg Vibe {stats.averageRating} ★
                  </span>
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* POLAROID MEMORIES MARQUEE RIBBON */}
      <div className="bg-white border-y border-slate-200/70 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4">
          {[...marqueePhotos, ...marqueePhotos].map((item, idx) => (
            <Link
              key={idx}
              to="/gallery"
              className="group flex items-center gap-3 bg-[#faf8f5] hover:bg-orange-50/70 border border-slate-200/80 rounded-2xl p-2 pr-4 shadow-xs transition-colors shrink-0"
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                onError={handleImageError("/assets/images/Home.jpg")}
                className="w-12 h-12 rounded-xl object-cover group-hover:scale-105 transition-transform"
              />
              <div>
                <p className="text-xs font-bold text-slate-800">{item.label}</p>
                <p className="text-[11px] text-slate-400">Open Vault →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* STORY SECTION */}
      <section id="about" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-500" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Our Story
                </span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-emerald-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                We Are More Than Just{" "}
                <span className="bg-gradient-to-r from-orange-500 to-emerald-600 bg-clip-text text-transparent">
                  Classmates
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[2rem] bg-gradient-to-br from-[#faf8f5] via-white to-orange-50/40 p-6 sm:p-10 lg:p-12 border border-slate-200/70 shadow-xl">
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {[
                  {
                    icon: Calendar,
                    title: "September 2023",
                    sub: "When strangers became family",
                    color: "bg-orange-100 text-orange-600",
                  },
                  {
                    icon: GraduationCap,
                    title: "Learning Together",
                    sub: "Growing as learners and dreamers",
                    color: "bg-emerald-100 text-emerald-600",
                  },
                  {
                    icon: Heart,
                    title: "Forever Bond",
                    sub: "Memories that last a lifetime",
                    color: "bg-sky-100 text-sky-600",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <StaggerItem key={pillar.title}>
                      <div className="h-full bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                        <div
                          className={`w-14 h-14 ${pillar.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-slate-600">{pillar.sub}</p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>

              <blockquote className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-center italic text-slate-800 leading-snug max-w-4xl mx-auto mb-8">
                &ldquo;We came as strangers, we stay as family. From classroom benches to life&apos;s celebrations, our journey at IMCC has been nothing short of magical.&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-sm font-semibold transition-colors group"
                >
                  <span>Read our full story</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/special"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-slate-700 text-sm font-semibold transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span>Village to Pune Journey</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GOLDEN MOMENTS SECTION */}
      <section id="memories" className="py-16 sm:py-24 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-3">
                  <Camera className="w-4 h-4" />
                  <span>Cherished Moments</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
                  Relive Our <span className="text-emerald-600">Golden Moments</span>
                </h2>
                <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-2xl">
                  From stage performances to cultural celebrations, every memory is a story worth telling.
                </p>
              </div>

              <Link
                to="/memories"
                className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-orange-300 text-sm font-semibold text-slate-800 shadow-xs hover:shadow-md transition-all group"
              >
                <span>All Albums</span>
                <ArrowUpRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredEvents.map((event) => (
              <StaggerItem key={event.to}>
                <Link
                  to={event.to}
                  className="group flex flex-col h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={event.img}
                      alt={event.title}
                      onError={handleImageError("/assets/images/Home.jpg")}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <span
                      className={`absolute bottom-4 left-4 px-3 py-1 ${event.tagColor} text-white text-xs font-semibold rounded-full shadow-md`}
                    >
                      {event.tag}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className={`text-xl font-bold text-slate-900 mb-2.5 transition-colors ${event.accent}`}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {event.text}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                      <span>View Gallery</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Quick Celebration Pills */}
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {quickHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold transition-all hover:scale-105 shadow-xs ${item.color}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FRIENDS DIRECTORY SECTION */}
      <div id="friends">
        <Friends />
      </div>

      {/* INTERACTIVE SQUAD VIBE QUIZ */}
      <SquadQuiz />

      {/* CAMPUS & LOCATION SECTION */}
      <section id="contact" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 mb-3">
                <MapPin className="w-4 h-4" />
                <span>Our Campus</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
                Find Us At <span className="text-emerald-600">IMCC</span>
              </h2>
              <p className="text-slate-600">
                Visit our campus in Kothrud, Pune — where it all began.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Map Card */}
            <Reveal>
              <div className="h-full bg-[#faf8f5] rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden flex flex-col">
                <div className="px-6 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">Our Location</h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">Kothrud, Pune</span>
                </div>

                <div className="relative flex-1 min-h-[280px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.540769713384!2d73.81464987493693!3d18.50444938258595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfbfebf71269%3A0x867cff78f72ea691!2sMES-IMCC%20College!5e0!3m2!1sen!2sin!4v1766250282820!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-72 sm:h-80"
                    title="IMCC College Location"
                  />
                </div>

                <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                  <div>
                    <p className="font-bold text-slate-900">MES IMCC College</p>
                    <p className="text-sm text-slate-500">Kothrud, Pune, Maharashtra</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=MES+IMCC+College+Kothrud+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-emerald-500 text-white rounded-full text-sm font-semibold shadow-sm hover:shadow-md transition-all"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Campus Photo Card */}
            <Reveal delay={0.1}>
              <div className="h-full bg-[#faf8f5] rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden flex flex-col">
                <div className="px-6 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <Camera className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">Campus Memories</h3>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">2023 – 2025</span>
                </div>

                <div className="relative flex-1 min-h-[280px] overflow-hidden bg-slate-100">
                  <img
                    src="/assets/images/college.png"
                    alt="IMCC Campus"
                    onError={handleImageError("/assets/images/Home.jpg")}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
                    <p className="text-white font-semibold text-base sm:text-lg">
                      Where friendships were born and memories were made
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                  <div>
                    <p className="font-bold text-slate-900">IMCC College Campus</p>
                    <p className="text-sm text-slate-500">Since September 2023 to May 2025</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        copyToClipboard("siddharthmaurya455@gmail.com", "Email copied!")
                      }
                      className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Copy Email
                    </button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Connect</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
