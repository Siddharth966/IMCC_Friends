import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import LandingPage from "./components/LandingPage";
import Friends from "./components/Friends";
import FriendDetail from "./components/FriendDetail";
import ScrollToTop from "./components/ScrollToTop";
import IndradhanuGallery from "./pages/IndradhanuGallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Celebration from "./pages/Celebration";
import Birthday from "./pages/Birthday";
import Trekking from "./pages/Tracking";
import Temple from "./pages/Temple";
import Special from "./pages/Special";
import GallerySection from "./pages/GallerySection";
import Memories from "./pages/Memories";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="min-h-screen flex flex-col bg-[#faf8f5] text-slate-900 overflow-x-clip">
          <ScrollProgress />
          <Navbar />
          <ScrollToTop />
          <BackToTop />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 2800,
              style: {
                borderRadius: "14px",
                background: "#0f172a",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 500,
                boxShadow: "0 12px 30px rgba(15, 23, 42, 0.22)",
              },
            }}
          />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/special" element={<Special />} />
              <Route path="/celebration" element={<Celebration />} />
              <Route path="/gallery" element={<GallerySection />} />
              <Route path="/memories" element={<Memories />} />
              <Route path="/memories/:eventId" element={<IndradhanuGallery />} />
              <Route path="/friends" element={<Friends isStandalone />} />
              <Route path="/friends/:slug" element={<FriendDetail />} />
              <Route path="/celebration/birthday" element={<Birthday />} />
              <Route path="/celebration/trekking" element={<Trekking />} />
              <Route path="/celebration/temple" element={<Temple />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </MotionConfig>
  );
};

export default App;
