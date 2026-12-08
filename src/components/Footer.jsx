import React from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, Mail, Sparkles, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Friends Squad", to: "/friends" },
    { label: "All Memories", to: "/memories" },
    { label: "Celebrations", to: "/celebration" },
    { label: "Photo Gallery", to: "/gallery" },
  ];

  const storyLinks = [
    { label: "Our Journey", to: "/about" },
    { label: "Special Moments", to: "/special" },
    { label: "Indradhanu & Freshers", to: "/memories/indradhanu" },
    { label: "Traditional Day", to: "/memories/traditional" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-300 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-emerald-500 flex items-center justify-center text-white font-extrabold shadow-lg">
                IF
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                <span className="text-orange-400">IMCC</span>{" "}
                <span className="text-emerald-400">Friends</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A community of learners, dreamers, and lifelong companions creating memories that outlast college benches.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Batch September 2023 – May 2025</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-orange-400 transition-colors"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stories & Events */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Stories &amp; Events
            </h3>
            <ul className="space-y-2.5">
              {storyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Location */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Where It Began
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <span>
                MES IMCC College, Kothrud
                <br />
                Pune, Maharashtra
              </span>
            </div>
            <a
              href="mailto:siddharthmaurya455@gmail.com"
              className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">siddharthmaurya455@gmail.com</span>
            </a>
            <a
              href="https://maps.google.com/?q=MES+IMCC+College+Kothrud+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 pt-1"
            >
              <span>Open Campus in Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-slate-500">
          <p>© {new Date().getFullYear()} IMCC Friends. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 text-slate-400">
            Developed &amp; Designed by{" "}
            <span className="text-white font-semibold">Siddharth Maurya</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
