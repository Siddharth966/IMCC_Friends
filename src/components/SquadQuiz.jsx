import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Sparkles, RotateCcw, ArrowRight, CheckCircle2 } from "lucide-react";
import { friends } from "../config/constants";
import { handleImageError } from "../utils/helpers";

const questions = [
  {
    prompt: "What fuels your ideal college break?",
    options: [
      { label: "☕ Hot chai, coding & memes", slug: "mohit" },
      { label: "💃 Dance practice & trending reels", slug: "sakshi" },
      { label: "🏐 Volleyball court & friendly banter", slug: "shreyansh" },
      { label: "🧘 Calm chats & peaceful tea", slug: "harshada" },
    ],
  },
  {
    prompt: "When the group plans a trip, what's your role?",
    options: [
      { label: "📋 Lead organizer making sure nobody is left out", slug: "diksha" },
      { label: "🧠 Quiet mastermind thinking two steps ahead", slug: "satyam" },
      { label: "🎤 Non-stop entertainer & vibe booster", slug: "siddharth" },
      { label: "✨ Spontaneous planner with sweet wisdom", slug: "vaibhavi" },
    ],
  },
  {
    prompt: "Pick your signature squad superpower:",
    options: [
      { label: "👑 Fiercely loyal & binge-watch connoisseur", slug: "neha" },
      { label: "🗣️ Can befriend anyone in 10 seconds flat", slug: "supriya" },
      { label: "📸 Always ready with subtle humor & timing", slug: "prachi" },
      { label: "💻 Turning late-night chaos into fun stories", slug: "mohit" },
    ],
  },
];

const SquadQuiz = () => {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState([]);
  const [matchedSlug, setMatchedSlug] = useState(null);

  const handleSelect = (slug) => {
    const nextPicks = [...picks, slug];
    if (step < questions.length - 1) {
      setPicks(nextPicks);
      setStep(step + 1);
    } else {
      // Pick most frequent slug or last pick
      const counts = {};
      nextPicks.forEach((s) => {
        counts[s] = (counts[s] || 0) + 1;
      });
      const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setPicks(nextPicks);
      setMatchedSlug(winner);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setPicks([]);
    setMatchedSlug(null);
  };

  const matchedFriend = friends.find((f) => f.slug === matchedSlug);

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#faf8f5] via-white to-orange-50/60 border border-slate-200/80 shadow-xl p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Interactive Squad Matcher</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Who&apos;s Your IMCC Twin?
              </h2>
            </div>

            {!matchedFriend && (
              <div className="flex items-center gap-1.5">
                {questions.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === step
                        ? "w-8 bg-gradient-to-r from-orange-500 to-emerald-500"
                        : idx < step
                        ? "w-4 bg-emerald-500"
                        : "w-4 bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!matchedFriend ? (
              <Motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <p className="text-base sm:text-lg font-bold text-slate-800">
                  {step + 1}. {questions[step].prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => handleSelect(opt.slug)}
                      className="text-left p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-orange-400 hover:bg-orange-50/40 shadow-xs hover:shadow-md transition-all text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-950 cursor-pointer"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </Motion.div>
            ) : (
              <Motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-3xl border border-orange-200/80 p-5 sm:p-7 shadow-md"
              >
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <img
                    src={matchedFriend.img}
                    alt={matchedFriend.title}
                    onError={handleImageError()}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover object-top border-4 border-orange-100 shadow-lg shrink-0"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 mb-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Your Vibe Match!</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {matchedFriend.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-orange-600 mb-2">
                      {matchedFriend.role} • {matchedFriend.hometown}
                    </p>
                    <p className="text-sm text-slate-600 mb-4">
                      {matchedFriend.description}
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                      <Link
                        to={`/friends/${matchedFriend.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                      >
                        <span>View {matchedFriend.nickname}&apos;s Profile</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={resetQuiz}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Retake</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SquadQuiz;
