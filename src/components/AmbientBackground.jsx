import { useEffect, useMemo, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

function AmbientBackground() {
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24 });
  const ambientGradient = useMotionTemplate`radial-gradient(circle at ${smoothX}% ${smoothY}%, rgba(159,38,51,0.24), transparent 26rem), radial-gradient(circle at 16% 20%, rgba(127,142,172,0.16), transparent 28rem), radial-gradient(circle at 82% 78%, rgba(156,166,108,0.12), transparent 26rem)`;
  const [reducedMotion, setReducedMotion] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 32 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        top: `${(index * 53) % 100}%`,
        size: 2 + (index % 4),
        delay: (index % 9) * 0.45,
        duration: 7 + (index % 6),
      })),
    [],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const handleMotion = (event) => setReducedMotion(event.matches);
    media.addEventListener("change", handleMotion);

    const handlePointer = (event) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      pointerX.set(x);
      pointerY.set(y);
    };

    window.addEventListener("pointermove", handlePointer);
    return () => {
      media.removeEventListener("change", handleMotion);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, [pointerX, pointerY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-90"
        style={{ background: ambientGradient }}
      />
      <div className="ambient-vignette" />
      <div className="grain-overlay" />
      {!reducedMotion && (
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="ambient-particle"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default AmbientBackground;
