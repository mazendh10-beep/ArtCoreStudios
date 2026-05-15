import { motion, useScroll, useTransform } from "framer-motion";
import { philosophy } from "../data/games.js";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";

function Philosophy() {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0.42, 0.72], ["4%", "-8%"]);

  return (
    <Section id="philosophy" eyebrow="Development Philosophy" title="The rule is emotional before it is technical.">
      <motion.div
        className="pointer-events-none mt-12 whitespace-nowrap font-display text-[18vw] font-black uppercase leading-none tracking-tight text-white/[0.025]"
        style={{ x }}
      >
        Feel the system
      </motion.div>
      <div className="-mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {philosophy.map(({ title, text, Icon }, index) => (
          <Reveal key={title} delay={index * 0.05}>
            <motion.article
              className="group min-h-72 border border-white/10 bg-white/[0.028] p-6 transition hover:border-white/22 hover:bg-white/[0.045]"
              whileHover={{ y: -8 }}
            >
              <div className="mb-16 flex items-center justify-between text-mist/54">
                <Icon size={22} className="transition group-hover:text-ember" />
                <span className="text-xs uppercase tracking-[0.24em]">0{index + 1}</span>
              </div>
              <h3 className="font-display text-3xl font-black uppercase leading-none text-bone">{title}</h3>
              <p className="mt-5 text-sm leading-7 text-mist/80">{text}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Philosophy;
