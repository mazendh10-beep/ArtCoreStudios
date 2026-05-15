import { motion, useScroll, useTransform } from "framer-motion";
import { studioStats } from "../data/games.js";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";

function About() {
  const { scrollYProgress } = useScroll();
  const lineY = useTransform(scrollYProgress, [0.05, 0.32], ["-18%", "18%"]);

  return (
    <Section id="about" eyebrow="About Studio" title="Systems, shadows, seasons, and touch.">
      <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div className="relative min-h-[440px] overflow-hidden border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
            <motion.div className="absolute left-10 top-10 h-32 w-32 border border-crimson/30" style={{ y: lineY }} />
            <motion.div
              className="absolute right-12 top-28 h-44 w-44 rounded-full border border-glacial/20"
              animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-12 left-1/3 h-28 w-56 -skew-x-12 border border-moss/25 bg-moss/5"
              animate={{ x: [0, 20, 0], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="abstract-lines" />
            <div className="relative z-10 flex h-full flex-col justify-end">
              <p className="max-w-md text-2xl font-semibold leading-9 text-bone md:text-3xl md:leading-10">
                Art direction that behaves like a mechanic, and mechanics that feel like memory.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="space-y-9">
          <Reveal delay={0.08}>
            <p className="max-w-2xl text-lg leading-9 text-mist md:text-xl md:leading-10">
              Art Core Studios is an indie game development studio focused on immersive
              gameplay systems, stylized artistic direction, and experimental interactive
              experiences.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="grid gap-3 sm:grid-cols-2">
              {studioStats.map(({ label, value, Icon }) => (
                <div key={label} className="border border-white/10 bg-white/[0.025] p-5">
                  <div className="mb-6 flex items-center justify-between text-mist/60">
                    <Icon size={18} />
                    <span className="font-display text-3xl font-black text-bone/90">{value}</span>
                  </div>
                  <p className="text-sm uppercase tracking-[0.18em] text-mist/70">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export default About;
