import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Send,
  ArrowLeft,
  QrCode,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import Footer from "../components/Footer";
import { Reveal } from "../components/MotionPrimitives";
import { copyToClipboard, handleImageError } from "../utils/helpers";

const quickSubjects = ["Reunion Plan", "Photo Share", "Say Hello", "Feedback"];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    setSubmitted(true);
    toast.success(`Thank you ${formData.name}! Your message has been received.`);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-mesh-warm text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs hover:border-orange-300 text-sm font-semibold text-slate-700 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-orange-200/80 text-xs font-bold uppercase tracking-wider text-orange-600 mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Always One Message Away</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-3">
              Contact{" "}
              <span className="bg-gradient-to-r from-orange-500 to-emerald-600 bg-clip-text text-transparent">
                Us
              </span>
            </h1>
            <p className="text-slate-600">
              Want to share old photos, plan a squad meetup, or drop a warm hello? Reach out directly.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Creator Card + QR + Direct Contact */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/70 shadow-xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-100">
                <div className="p-2 rounded-2xl bg-gradient-to-br from-orange-50 to-emerald-50 border border-orange-200/60 shrink-0">
                  <img
                    src="/assets/images/Siddharth-Maurya.png"
                    alt="Siddharth Maurya QR Code"
                    onError={handleImageError("/assets/images/sid.jpg")}
                    className="w-32 h-32 rounded-xl object-contain"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-600 mb-1">
                    <QrCode className="w-3.5 h-3.5" />
                    Scan to Connect
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Siddharth Maurya
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Scan the QR to save my contact or connect with me!
                  </p>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100 gap-2">
                  <a
                    href="mailto:siddharthmaurya455@gmail.com"
                    className="flex items-center gap-3 min-w-0 flex-1 hover:text-orange-600 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                    <span className="text-sm font-medium text-slate-800 truncate">
                      siddharthmaurya455@gmail.com
                    </span>
                  </a>
                  <button
                    onClick={() =>
                      copyToClipboard("siddharthmaurya455@gmail.com", "Email copied!")
                    }
                    aria-label="Copy email"
                    className="p-2 rounded-xl bg-white hover:bg-orange-50 text-slate-500 hover:text-orange-600 shadow-xs cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100 gap-2">
                  <a
                    href="tel:+919621014735"
                    className="flex items-center gap-3 min-w-0 flex-1 hover:text-emerald-600 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">
                      +91 9621014735
                    </span>
                  </a>
                  <button
                    onClick={() => copyToClipboard("+91 9621014735", "Phone number copied!")}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 shadow-xs cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-800">
                    Pune, Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/85 rounded-3xl border border-slate-200/70 p-6 text-center shadow-sm">
              <p className="font-editorial text-xl italic text-slate-700 leading-relaxed">
                &ldquo;Friends are the family we choose — thank you for being a part of my journey and for always being just a call or message away.&rdquo;
              </p>
            </div>
          </Reveal>

          {/* Right Column: Interactive Message Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/70 shadow-xl p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                Pick a quick topic or write your own note below.
              </p>

              {/* Quick Subject Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {quickSubjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, subject: sub }))}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      formData.subject === sub
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-orange-50 hover:text-orange-600"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Message sent! Feel free to send another note or connect on WhatsApp.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="Your Email"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, subject: e.target.value }))
                    }
                    placeholder="Subject"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Your Message"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                  <a
                    href="https://wa.me/919621014735"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
