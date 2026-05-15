import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MagneticButton from "./MagneticButton.jsx";

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 180]);
  const opacity = useTransform(scrollY, [0, 520], [1, 0.25]);

  return (
    <section
      id="top"
      className="relative z-10 grid min-h-screen place-items-center overflow-hidden px-5 pb-16 pt-28 md:px-8"
    >
      <motion.div
        className="hero-light"
        style={{ y, opacity }}
        animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
        style={{ opacity }}
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <motion.p
          className="mb-6 text-xs font-semibold uppercase tracking-[0.42em] text-mist/70"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
        >
          Independent atmospheric game studio
        </motion.p>
        <motion.h1
          className="hero-title font-display text-[clamp(4rem,11vw,10.5rem)] font-black uppercase leading-[0.76] tracking-tight text-bone"
          initial={{ opacity: 0, y: 44, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 1.45, ease: [0.16, 1, 0.3, 1] }}
        >
          Art Core
          <span className="block text-bone/72">Studios</span>
        </motion.h1>
        <motion.p
          className="mt-8 max-w-2xl text-base leading-8 text-mist md:text-xl md:leading-9"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 1.75 }}
        >
          Crafting atmospheric worlds through gameplay, emotion, and experimentation.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 1.95 }}
        >
          <MagneticButton href="#games">View Projects</MagneticButton>
          <MagneticButton href="#contact" variant="secondary">
            Contact
          </MagneticButton>
        </motion.div>
      </div>
      <motion.a
        href="#about"
        aria-label="Go to about section"
        className="absolute bottom-8 left-1/2 grid h-12 w-8 -translate-x-1/2 place-items-center border border-white/14 text-bone/70 transition hover:border-white/28 hover:text-bone"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2.2 }, y: { duration: 1.7, repeat: Infinity } }}
      >
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}

export default Hero;
