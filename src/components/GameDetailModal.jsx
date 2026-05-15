import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Cpu, Layers3, Play, Radio, X } from "lucide-react";
import GameArtwork from "./GameArtwork.jsx";

const accentClasses = {
  crimson: "from-crimson/30 via-crimson/10 to-transparent text-ember border-crimson/30",
  glacial: "from-glacial/30 via-spectral/10 to-transparent text-glacial border-glacial/30",
  moss: "from-moss/30 via-ember/10 to-transparent text-moss border-moss/30",
};

function DetailColumn({ title, items, Icon }) {
  return (
    <div className="border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md">
      <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-mist/70">
        <Icon size={16} />
        <span>{title}</span>
      </div>
      <ul className="space-y-3 text-sm leading-6 text-mist">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-bone/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GameDetailModal({ game, onClose }) {
  useEffect(() => {
    if (!game) {
      return undefined;
    }

    const handleKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [game, onClose]);

  return (
    <AnimatePresence>
      {game && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/78 px-3 py-3 backdrop-blur-2xl md:items-center md:px-8 md:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${game.title} project details`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-white/12 bg-charcoal/90 shadow-[0_24px_90px_rgba(0,0,0,0.55)]"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 34, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${accentClasses[game.accent]} opacity-60`} />
            <div className="relative grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[320px] overflow-hidden">
                <GameArtwork game={game} compact />
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={onClose}
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-white/15 bg-black/30 text-bone backdrop-blur-md transition hover:border-white/35 hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="relative p-6 md:p-9">
                <div className="mb-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-mist/70">
                  <span>{game.genre}</span>
                  <span className="h-1 w-1 rounded-full bg-mist/50" />
                  <span>{game.status}</span>
                </div>
                <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-bone md:text-6xl">
                  {game.title}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-mist md:text-lg">
                  {game.longDescription}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {game.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="border border-white/10 bg-white/[0.04] px-3 py-2 text-xs uppercase tracking-[0.2em] text-bone/75"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="video-placeholder group relative min-h-44 overflow-hidden border border-white/10 bg-black/30">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_38%)]" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 place-items-center rounded-full border border-white/20 bg-white/10 text-bone transition group-hover:scale-105">
                        <Play size={22} fill="currentColor" />
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 4 }, (_, index) => (
                      <div key={index} className={`media-thumb media-${game.id}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="relative grid gap-4 p-6 pt-0 md:grid-cols-3 md:p-9 md:pt-0">
              <DetailColumn title="Features" items={game.features} Icon={Layers3} />
              <DetailColumn title="Tech Stack" items={game.stack} Icon={Cpu} />
              <DetailColumn title="Pillars" items={game.pillars} Icon={Radio} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default GameDetailModal;
