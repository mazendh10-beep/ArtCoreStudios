import { useState } from "react";
import { motion } from "framer-motion";
import { games } from "../data/games.js";
import GameArtwork from "../components/GameArtwork.jsx";
import GameDetailModal from "../components/GameDetailModal.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";

const accentText = {
  crimson: "text-ember",
  glacial: "text-glacial",
  moss: "text-moss",
};

function GameShowcase({ game, index, onOpen }) {
  const reverse = index % 2 === 1;
  const Icon = game.Icon;

  return (
    <Reveal>
      <motion.article
        className={`game-row group grid gap-8 border-t border-white/10 py-16 lg:grid-cols-2 lg:items-center ${
          reverse ? "lg:[&>div:first-child]:order-2" : ""
        }`}
        whileHover="hover"
      >
        <motion.div
          className="relative overflow-hidden border border-white/10"
          variants={{ hover: { scale: 0.985 } }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          data-cursor="active"
        >
          <GameArtwork game={game} />
        </motion.div>
        <div className="max-w-xl">
          <div className={`mb-5 inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] ${accentText[game.accent]}`}>
            <Icon size={16} />
            <span>{game.genre}</span>
          </div>
          <h3 className="font-display text-5xl font-black uppercase leading-none tracking-tight text-bone md:text-7xl">
            {game.title}
          </h3>
          <p className="mt-5 text-sm uppercase tracking-[0.22em] text-mist/58">{game.mood}</p>
          <p className="mt-7 text-base leading-8 text-mist md:text-lg md:leading-9">{game.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <span key={tag} className="border border-white/10 bg-white/[0.03] px-3 py-2 text-xs uppercase tracking-[0.18em] text-mist/75">
                {tag}
              </span>
            ))}
            {game.platforms.map((platform) => (
              <span key={platform} className="border border-white/10 bg-black/20 px-3 py-2 text-xs uppercase tracking-[0.18em] text-bone/70">
                {platform}
              </span>
            ))}
          </div>
          <div className="mt-9">
            <MagneticButton onClick={() => onOpen(game)} variant="secondary">
              View Project
            </MagneticButton>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function FeaturedGames() {
  const [selectedGame, setSelectedGame] = useState(null);

  return (
    <>
      <Section id="games" eyebrow="Featured Games" title="Three worlds, three atmospheric languages.">
        <div className="mt-10">
          {games.map((game, index) => (
            <GameShowcase key={game.id} game={game} index={index} onOpen={setSelectedGame} />
          ))}
        </div>
      </Section>
      <GameDetailModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </>
  );
}

export default FeaturedGames;
