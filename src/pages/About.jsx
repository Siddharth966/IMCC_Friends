import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Copy, ArrowRight, BookOpen, Quote } from "lucide-react";
import Footer from "../components/Footer";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import { copyToClipboard, handleImageError } from "../utils/helpers";

const highlights = [
  {
    text: "📚 From study sessions to spontaneous trips, every moment we've shared added a new chapter to our story.",
    icon: "📚",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.z1IU4Jc6p28ziB8BA_2ulwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    text: "🤝 We've tackled deadlines, planned fests, debated over ideas, and stood by each other through thick and thin.",
    icon: "🤝",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=300&fit=crop",
  },
  {
    text: "🏙️ A special thanks to Pune for being our second home, where we made memories that will last a lifetime.",
    icon: "🏙️",
    image:
      "https://i.pinimg.com/originals/c3/7a/9e/c37a9e2de23f60803025032b458b2c90.jpg",
  },
  {
    text: "🔗 This bond isn't just for college — it's for life. Here's to friendship, growth, and everything in between!",
    icon: "🔗",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
  },
  {
    text: "🎓 A huge shoutout to our professors and mentors who guided us along the way, making our journey even more enriching.",
    icon: "🎓",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop",
  },
  {
    text: "🌟 Special thanks to the ones who supported us and made the journey magical.",
    icon: "🌟",
    image:
      "https://images.unsplash.com/photo-1530099486328-e021101a494a?w=400&h=300&fit=crop",
  },
];

const shayaris = [
  {
    text: `दोस्ती नाम है सुख-दुख की कहानी का,\nदोस्ती राज है सदा मुस्कुराने का,\nये कोई पल भर की जान-पहचान नहीं,\nदोस्ती वादा है उम्र भर निभाने का।`,
    author: "— Unknown",
    bg: "from-amber-50 to-orange-50 border-orange-200/70",
  },
  {
    text: `नज़रों में तेरी कुछ खास बात है,\nहर अदा में एक प्यारी सी बात है,\nचुप रहकर भी कह जाती हो बहुत कुछ,\nतुझसे ही तो मेरी हर सुबह की शुरुआत है।`,
    author: "— Unknown",
    bg: "from-pink-50 to-rose-50 border-rose-200/70",
  },
  {
    text: `ज़िंदगी में दोस्ती का कोई मोल नहीं होता,\nहर किसी को ये रिश्ता नसीब नहीं होता,\nजो निभा दे दोस्ती के हर लम्हे को,\nऐसा दोस्त बार-बार नहीं होता।`,
    author: "— Unknown",
    bg: "from-sky-50 to-cyan-50 border-sky-200/70",
  },
];

const quotes = [
  {
    type: "💛 Friendship Shayari",
    category: "Friendship",
    text: `सच्चा दोस्त वही होता है,\nजो बिना कहे समझ जाए,\nहर मुश्किल में साथ दे,\nऔर हर खुशी में मुस्कुरा जाए।`,
    color: "border-amber-200 bg-gradient-to-br from-amber-50/90 to-orange-50/70",
  },
  {
    type: "❤️ Love Shayari",
    category: "Heartfelt",
    text: `तेरे रुख से उठी ये बहारें सी लगती हैं,\nतेरी बातों में कुछ प्यारी फिजाएं सी लगती हैं,\nतेरा नाम लबों पर आते ही,\nमेरी हर सुबह सुहानी सी लगती है।`,
    color: "border-rose-200 bg-gradient-to-br from-rose-50/90 to-pink-50/70",
  },
  {
    type: "🔥 Motivational Quote",
    category: "Inspiration",
    text: `"Surround yourself with people who lift you higher.\nFriendship is the spark that lights your fire."`,
    author: "— Oprah Winfrey",
    color: "border-orange-200 bg-gradient-to-br from-orange-50/90 to-red-50/70",
  },
  {
    type: "🌈 Beautiful Quote",
    category: "Inspiration",
    text: `"You don't meet people by accident,\nthere's always a reason, a lesson, or a blessing."`,
    author: "— Unknown",
    color: "border-indigo-200 bg-gradient-to-br from-purple-50/90 to-indigo-50/70",
  },
];

const About = () => {
  const [quoteFilter, setQuoteFilter] = useState("All");

  const filteredQuotes =
    quoteFilter === "All"
      ? quotes
      : quotes.filter((q) => q.category === quoteFilter);

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 space-y-20">
        {/* Hero */}
        <Reveal>
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-orange-200/80 text-xs sm:text-sm font-semibold text-orange-700 mb-5 shadow-xs">
              <BookOpen className="w-4 h-4 text-orange-500" />
              <span>IMCC Friends Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-orange-600 via-rose-500 to-emerald-600 bg-clip-text text-transparent">
                Our Journey
              </span>
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed mb-10">
              We&apos;re a close-knit group of college friends bonded by laughter, late-night projects, endless chai breaks, and unforgettable memories. What started as classroom connections turned into a lifelong journey of growth, support, and friendship.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { label: "Years", value: "2+" },
                { label: "Friends", value: "11+" },
                { label: "Trips", value: "10+" },
                { label: "Memories", value: "∞" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/90 backdrop-blur-sm border border-slate-200/70 p-4 rounded-2xl shadow-sm"
                >
                  <div className="text-3xl font-extrabold text-orange-600">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Highlights */}
        <section>
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Friendship{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  Highlights
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <StaggerItem key={index}>
                <div className="group h-full bg-white rounded-3xl border border-slate-200/70 shadow-sm hover:shadow-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt="Friendship highlight"
                      loading="lazy"
                      onError={handleImageError("/assets/images/Home.jpg")}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-xl shadow-md">
                      {item.icon}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Heartfelt Shayari */}
        <section>
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Heartfelt{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Shayari
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shayaris.map((item, index) => (
              <StaggerItem key={index}>
                <div
                  className={`h-full bg-gradient-to-br ${item.bg} border rounded-3xl p-7 shadow-md flex flex-col justify-between relative group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-6 h-6 text-orange-400" />
                      <button
                        onClick={() => copyToClipboard(item.text, "Shayari copied!")}
                        aria-label="Copy shayari"
                        className="p-2 rounded-xl bg-white/75 hover:bg-white text-slate-500 hover:text-orange-600 transition-colors cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="whitespace-pre-line font-editorial text-xl sm:text-2xl leading-relaxed text-slate-800 text-center">
                      {item.text}
                    </p>
                  </div>
                  <div className="text-right text-xs font-semibold text-slate-500 mt-5">
                    {item.author}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Inspiration & Wisdom */}
        <section>
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                  Inspiration &amp;{" "}
                  <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">
                    Wisdom
                  </span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", "Friendship", "Heartfelt", "Inspiration"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setQuoteFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      quoteFilter === cat
                        ? "bg-slate-900 text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredQuotes.map((item, index) => (
              <div
                key={index}
                className={`border ${item.color} rounded-3xl p-7 shadow-md flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {item.type}
                    </h3>
                    <button
                      onClick={() => copyToClipboard(item.text, "Quote copied!")}
                      aria-label="Copy quote"
                      className="p-2 rounded-xl bg-white/80 hover:bg-white text-slate-500 hover:text-orange-600 transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="whitespace-pre-line font-editorial text-xl sm:text-2xl leading-relaxed text-slate-800">
                    {item.text}
                  </p>
                </div>
                {item.author && (
                  <div className="text-right text-xs font-semibold text-slate-600 italic mt-4">
                    {item.author}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div className="rounded-[2rem] bg-slate-900 text-white p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
            <div className="relative max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                <Sparkles className="w-4 h-4" />
                Forever Friends
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-4">
                College ends, friendship stays forever.
              </h3>
              <p className="text-slate-300 text-base sm:text-lg mb-8">
                Here&apos;s to many more reunions, spontaneous road trips, and lifelong memories together!
              </p>
              <Link
                to="/memories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
              >
                <span>View Our Memories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <Footer />
    </div>
  );
};

export default About;
