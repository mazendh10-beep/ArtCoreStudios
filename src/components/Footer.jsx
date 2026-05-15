const links = [
  { label: "About", href: "#about" },
  { label: "Games", href: "#games" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink/70 px-5 py-9 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="font-display text-lg font-black tracking-[0.22em] text-bone">
            ART CORE STUDIOS
          </a>
          <div className="mt-3 h-px w-28 bg-gradient-to-r from-crimson via-bone/40 to-transparent" />
        </div>
        <nav className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.22em] text-mist/70">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-bone">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-xs uppercase tracking-[0.22em] text-mist/50">
          Copyright 2026 Art Core Studios
        </p>
      </div>
    </footer>
  );
}

export default Footer;
