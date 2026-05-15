import { Gamepad2, Github, Linkedin, Send } from "lucide-react";
import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton.jsx";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";

const socials = [
  { label: "GitHub", href: "#", Icon: Github },
  { label: "Itch.io", href: "#", Icon: Gamepad2 },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
];

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Bring the next strange world into focus.">
      <div className="mt-14 grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <Reveal>
          <div className="space-y-8">
            <p className="max-w-xl text-lg leading-9 text-mist">
              For prototypes, collaborations, production questions, or experimental game ideas.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="group inline-flex items-center gap-3 border border-white/12 bg-white/[0.035] px-4 py-3 text-sm text-mist transition hover:border-crimson/40 hover:text-bone"
                >
                  <Icon size={17} className="transition group-hover:text-ember" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <motion.form
            className="contact-glass grid gap-5 p-5 md:p-7"
            onSubmit={(event) => event.preventDefault()}
            whileHover={{ borderColor: "rgba(244,239,230,0.22)" }}
          >
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-[0.24em] text-mist/60">Name</span>
              <input type="text" name="name" className="form-field" />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-[0.24em] text-mist/60">Email</span>
              <input type="email" name="email" className="form-field" />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-[0.24em] text-mist/60">Message</span>
              <textarea name="message" rows="6" className="form-field resize-none" />
            </label>
            <div>
              <MagneticButton icon={false}>
                <span>Send Message</span>
                <Send size={16} />
              </MagneticButton>
            </div>
          </motion.form>
        </Reveal>
      </div>
    </Section>
  );
}

export default Contact;
