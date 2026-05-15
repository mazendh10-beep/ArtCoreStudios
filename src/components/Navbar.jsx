import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Studio", href: "#about" },
  { label: "Games", href: "#games" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 md:px-8">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between border px-4 py-3 transition duration-500 md:px-5 ${
          scrolled
            ? "border-white/12 bg-ink/62 shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="font-display text-sm font-black tracking-[0.26em] text-bone">
          ACS
        </a>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.2em] text-mist/70 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-bone">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden border border-white/14 px-4 py-2 text-xs uppercase tracking-[0.2em] text-bone/80 transition hover:border-crimson/50 hover:text-white md:block"
        >
          Start
        </a>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-white/12 text-bone md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mx-auto mt-2 grid max-w-7xl gap-1 border border-white/12 bg-ink/88 p-3 text-sm uppercase tracking-[0.2em] text-mist backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-3 transition hover:bg-white/[0.05] hover:text-bone"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
