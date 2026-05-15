import { motion } from "framer-motion";

function KnifeMark({ delay = 0, left = "30%", top = "20%" }) {
  return (
    <motion.span
      className="absolute h-28 w-px rotate-[32deg] bg-gradient-to-b from-white/0 via-white/60 to-crimson/0"
      style={{ left, top }}
      initial={{ opacity: 0, y: -24 }}
      whileInView={{ opacity: [0, 0.9, 0], y: [24, -12, -48] }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 3.8, delay, repeat: Infinity, repeatDelay: 2.5 }}
    />
  );
}

function ScienceOrbit({ index }) {
  return (
    <span
      className="absolute rounded-full border border-glacial/30"
      style={{
        width: `${120 + index * 56}px`,
        height: `${120 + index * 56}px`,
        animationDelay: `${index * -2}s`,
      }}
    />
  );
}

function CropRow({ index }) {
  return (
    <span
      className="absolute left-1/2 h-3 w-[78%] -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-moss/50 to-transparent"
      style={{ bottom: `${16 + index * 24}%`, animationDelay: `${index * 0.25}s` }}
    />
  );
}

function GameArtwork({ game, compact = false }) {
  if (game.id === "knifemare") {
    return (
      <div className={`artwork-panel horror-panel ${compact ? "min-h-[220px]" : "min-h-[420px]"}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_42%_34%,rgba(159,38,51,0.42),transparent_18rem),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_42%)]" />
        <div className="horror-scanline" />
        <div className="absolute left-[18%] top-[18%] h-56 w-36 rotate-[-12deg] rounded-[50%] border border-crimson/25 blur-[1px]" />
        <div className="absolute bottom-[18%] right-[16%] h-44 w-8 rotate-45 rounded-full bg-gradient-to-b from-white/70 via-crimson/60 to-transparent blur-[0.5px]" />
        <div className="absolute left-[18%] top-[52%] h-20 w-48 -rotate-6 bg-crimson/20 blur-2xl" />
        <KnifeMark delay={0.2} left="27%" top="18%" />
        <KnifeMark delay={1.1} left="58%" top="24%" />
        <KnifeMark delay={2.3} left="42%" top="46%" />
        <motion.div
          className="absolute inset-x-8 bottom-8 h-px bg-gradient-to-r from-transparent via-crimson to-transparent"
          animate={{ opacity: [0.22, 0.8, 0.22], scaleX: [0.85, 1, 0.85] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    );
  }

  if (game.id === "phy6") {
    return (
      <div className={`artwork-panel science-panel ${compact ? "min-h-[220px]" : "min-h-[420px]"}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(127,184,213,0.34),transparent_18rem),linear-gradient(160deg,rgba(127,142,172,0.14),transparent_46%)]" />
        <div className="science-grid" />
        <div className="science-orbits">
          {[0, 1, 2].map((index) => (
            <ScienceOrbit key={index} index={index} />
          ))}
        </div>
        <motion.div
          className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-glacial/70 bg-glacial/10 shadow-cool-glow"
          animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
        <div className="absolute bottom-8 left-8 right-8 grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} className="h-2 rounded-full bg-glacial/40" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`artwork-panel farm-panel ${compact ? "min-h-[220px]" : "min-h-[420px]"}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_28%,rgba(215,95,74,0.22),transparent_18rem),radial-gradient(circle_at_64%_72%,rgba(156,166,108,0.34),transparent_20rem)]" />
      <div className="farm-sun" />
      {[0, 1, 2, 3].map((index) => (
        <CropRow key={index} index={index} />
      ))}
      <div className="absolute bottom-[20%] left-[16%] h-24 w-24 rounded-[8px] border border-bone/10 bg-ember/10 shadow-[0_18px_60px_rgba(0,0,0,0.28)]" />
      <div className="absolute bottom-[28%] left-[21%] h-16 w-16 rotate-45 border-l border-t border-bone/20 bg-moss/15" />
      <div className="wind-lines">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default GameArtwork;
