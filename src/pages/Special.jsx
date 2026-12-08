import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { ArrowRight, Sparkles, Compass, CheckCircle2 } from "lucide-react";
import Footer from "../components/Footer";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

const moments = [
  {
    title: "Journey from Village to Pune",
    description:
      "Leaving the village behind, the student faces the excitement and uncertainty of city life, with new sounds, places, and challenges.",
    icon: "🚆",
    color: "from-blue-500 to-cyan-500",
    stage: 0,
  },
  {
    title: "Facing Initial Difficulties",
    description:
      "Adapting to public transport, language barriers, and managing daily expenses are tough, but each day brings growth and learning.",
    icon: "⚠️",
    color: "from-amber-500 to-orange-500",
    stage: 1,
  },
  {
    title: "Meeting Special Friends",
    description:
      "Making friends from diverse backgrounds who become support systems and create unforgettable memories together.",
    icon: "🤝",
    color: "from-emerald-500 to-green-500",
    stage: 2,
  },
  {
    title: "A Beautiful Friendship",
    description:
      "Meeting a kind and inspiring female friend whose positivity brings joy, motivation, and a special connection that enriches daily life.",
    icon: "🌸",
    color: "from-pink-500 to-rose-500",
    stage: 2,
  },
  {
    title: "Attracted by Fast Food & Trends",
    description:
      "The allure of fast food, trendy clothes, and modern cafes becomes a tempting part of urban life—but requires discipline to balance it all.",
    icon: "🍔",
    color: "from-red-500 to-orange-500",
    stage: 2,
  },
  {
    title: "Managing Studies and Life",
    description:
      "Balancing academics and personal life teaches valuable time management and self-discipline skills, essential for success in college.",
    icon: "📚",
    color: "from-purple-500 to-indigo-500",
    stage: 3,
  },
  {
    title: "Handling City Expenses",
    description:
      "Learning how to manage rent, groceries, mobile recharges, and college expenses on a limited student budget builds financial awareness, responsibility, and independence.",
    icon: "💸",
    color: "from-yellow-500 to-amber-500",
    stage: 3,
  },
  {
    title: "Overcoming Challenges",
    description:
      "With persistence and support, the student overcomes homesickness, stress, and adapts to the urban lifestyle confidently, emerging stronger and more resilient.",
    icon: "💪",
    color: "from-teal-500 to-emerald-500",
    stage: 3,
  },
  {
    title: "Returning Home with Growth",
    description:
      "As the chapter closes, the student heads back home—not just with bags, but with memories, growth, friendships, and a stronger self, ready to embrace the future.",
    icon: "🏡",
    color: "from-green-500 to-emerald-500",
    stage: 4,
  },
];

const timelineSteps = [
  { label: "Village", emoji: "🏡", desc: "Roots & dreams" },
  { label: "Arrival", emoji: "🚆", desc: "First steps in Pune" },
  { label: "Adaptation", emoji: "🤝", desc: "Friends & city rhythm" },
  { label: "Growth", emoji: "📈", desc: "Strength & independence" },
  { label: "Return", emoji: "🎓", desc: "Proud & transformed" },
];

const Special = () => {
  const [activeStage, setActiveStage] = useState(null);

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-16">
        {/* Hero */}
        <Reveal>
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-emerald-200/80 text-xs sm:text-sm font-semibold text-emerald-700 mb-5 shadow-xs">
              <Compass className="w-4 h-4 text-emerald-500" />
              <span>Personal Milestone Story</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5">
              <span className="bg-gradient-to-r from-emerald-600 via-orange-500 to-cyan-600 bg-clip-text text-transparent">
                Special Moments
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 leading-relaxed mb-8">
              Every student from a village stepping into a city like Pune experiences a journey filled with challenges and growth. Here are some heartfelt milestones many go through while shaping their future and finding their true selves.
            </p>

            {/* Signature Quote */}
            <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-orange-200/70 shadow-md mb-10">
              <p className="font-editorial text-2xl sm:text-3xl italic text-slate-800">
                &ldquo;Life in Pune taught me that growth happens outside your comfort zone.&rdquo;
              </p>
              <p className="text-right text-sm font-bold text-orange-600 mt-2">
                — Siddharth Maurya
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: "Journey", value: "Village → Pune", emoji: "🚆" },
                { label: "Growth", value: "100%", emoji: "📈" },
                { label: "Friends", value: "Lifelong", emoji: "👥" },
                { label: "Memories", value: "Unforgettable", emoji: "💝" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/90 border border-slate-200/70 p-4 rounded-2xl shadow-sm"
                >
                  <div className="text-2xl mb-1">{stat.emoji}</div>
                  <div className="text-lg sm:text-xl font-extrabold text-emerald-600">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interactive Journey Timeline (Responsive on Mobile & Desktop) */}
        <Reveal delay={0.08}>
          <div className="bg-white rounded-[2rem] border border-slate-200/80 shadow-xl p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  🛤️ The Journey Timeline
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Tap any stage below to filter matching milestones.
                </p>
              </div>
              {activeStage !== null && (
                <button
                  onClick={() => setActiveStage(null)}
                  className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Show All 9 Steps
                </button>
              )}
            </div>

            {/* Desktop Horizontal / Mobile Vertical Stepper */}
            <div className="relative grid grid-cols-1 sm:grid-cols-5 gap-4">
              {timelineSteps.map((step, idx) => {
                const isSelected = activeStage === idx;
                return (
                  <button
                    key={step.label}
                    onClick={() => setActiveStage(isSelected ? null : idx)}
                    className={`flex sm:flex-col items-center sm:text-center gap-4 sm:gap-2 p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-br from-orange-50 to-emerald-50 border-orange-400 shadow-md scale-[1.02]"
                        : "bg-slate-50/80 hover:bg-white border-slate-200/70"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm shrink-0 ${
                        isSelected
                          ? "bg-gradient-to-r from-orange-500 to-emerald-500 text-white"
                          : "bg-white border border-slate-200"
                      }`}
                    >
                      {step.emoji}
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="text-sm font-bold text-slate-900">{step.label}</p>
                      <p className="text-xs text-slate-500">{step.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Milestones Grid */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {moments
            .filter((m) => activeStage === null || m.stage === activeStage)
            .map((moment, index) => (
              <StaggerItem key={moment.title}>
                <Motion.div
                  layout
                  className="h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`bg-gradient-to-r ${moment.color} p-6 flex items-center justify-between text-white`}>
                    <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl">
                      {moment.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold">
                      Step {index + 1}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {moment.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {moment.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Milestone Achieved
                      </span>
                      <span className="text-slate-400">
                        {timelineSteps[moment.stage]?.label}
                      </span>
                    </div>
                  </div>
                </Motion.div>
              </StaggerItem>
            ))}
        </StaggerGrid>

        {/* Transformation Complete Banner */}
        <Reveal>
          <div className="rounded-[2rem] bg-slate-900 text-white p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute -bottom-16 left-1/4 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
            <div className="relative max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                <Sparkles className="w-4 h-4" />
                The Transformation Complete
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-4">
                From Uncertainty to Unshakeable Confidence
              </h3>
              <p className="text-slate-300 text-base sm:text-lg mb-8">
                What started as uncertainty turned into confidence, what felt like struggle became strength, and what was once a strange city became a second home filled with memories, friendships, and personal growth.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/celebration"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors"
                >
                  View Celebrations
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Footer />
    </div>
  );
};

export default Special;
