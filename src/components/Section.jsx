import Reveal from "./Reveal.jsx";

function Section({ id, eyebrow, title, children, className = "", align = "left" }) {
  return (
    <section id={id} className={`relative z-10 px-5 py-24 md:px-8 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title) && (
          <Reveal className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
            {eyebrow && (
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-crimson/90">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-bone md:text-6xl lg:text-7xl">
                {title}
              </h2>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export default Section;
