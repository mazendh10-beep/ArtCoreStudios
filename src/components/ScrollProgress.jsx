import { motion, useScroll, useSpring } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[70] h-px origin-left bg-gradient-to-r from-crimson via-bone to-glacial"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgress;
