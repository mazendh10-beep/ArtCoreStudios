import { Suspense, lazy, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AmbientBackground from "./components/AmbientBackground.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import PageLoader from "./components/PageLoader.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";

const About = lazy(() => import("./sections/About.jsx"));
const FeaturedGames = lazy(() => import("./sections/FeaturedGames.jsx"));
const Philosophy = lazy(() => import("./sections/Philosophy.jsx"));
const Gallery = lazy(() => import("./sections/Gallery.jsx"));
const Contact = lazy(() => import("./sections/Contact.jsx"));

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-bone selection:bg-crimson/40 selection:text-white">
      <AnimatePresence>{loading && <PageLoader />}</AnimatePresence>
      <ScrollProgress />
      <CustomCursor />
      <AmbientBackground />
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Hero />
        <Suspense fallback={<div className="h-48" />}>
          <About />
          <FeaturedGames />
          <Philosophy />
          <Gallery />
          <Contact />
        </Suspense>
      </motion.main>
      <Footer />
    </div>
  );
}

export default App;
