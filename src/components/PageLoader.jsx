import { motion } from "framer-motion";

function PageLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      <div className="relative">
        <motion.div
          className="absolute -inset-10 rounded-full bg-crimson/20 blur-3xl"
          animate={{ opacity: [0.25, 0.65, 0.25], scale: [0.86, 1.08, 0.86] }}
          transition={{ duration: 1.3, repeat: Infinity }}
        />
        <motion.div
          className="relative h-16 w-16 border border-bone/20"
          animate={{ rotate: 180, borderColor: ["rgba(244,239,230,0.18)", "rgba(215,95,74,0.72)", "rgba(244,239,230,0.18)"] }}
          transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="mt-6 text-center text-xs uppercase tracking-[0.34em] text-mist/70">Art Core</p>
      </div>
    </motion.div>
  );
}

export default PageLoader;
