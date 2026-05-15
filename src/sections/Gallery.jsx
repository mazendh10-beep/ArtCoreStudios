import { galleryItems } from "../data/games.js";
import Reveal from "../components/Reveal.jsx";
import Section from "../components/Section.jsx";

function Gallery() {
  return (
    <Section id="gallery" eyebrow="Gallery" title="Fragments from the internal wall.">
      <Reveal className="mt-14">
        <div className="gallery-scroll no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8">
          {galleryItems.map((item, index) => (
            <article
              key={item.id}
              className={`gallery-tile gallery-${item.tone}`}
              style={{ animationDelay: `${index * 0.12}s` }}
              data-cursor="active"
            >
              <div className="absolute inset-0 gallery-noise" />
              <div className="relative z-10 mt-auto">
                <p className="text-xs uppercase tracking-[0.24em] text-bone/54">{item.game}</p>
                <h3 className="mt-3 text-xl font-semibold text-bone">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export default Gallery;
