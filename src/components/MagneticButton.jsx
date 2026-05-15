import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function MagneticButton({
  href,
  children,
  variant = "primary",
  icon = true,
  onClick,
  className = "",
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18 });
  const springY = useSpring(y, { stiffness: 240, damping: 18 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass =
    "group relative inline-flex min-h-12 items-center justify-center overflow-hidden border px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] transition";
  const variantClass =
    variant === "primary"
      ? "border-bone/30 bg-bone text-ink hover:border-bone hover:bg-white"
      : "border-white/16 bg-white/[0.04] text-bone backdrop-blur-md hover:border-white/36 hover:bg-white/[0.08]";

  const content = (
    <motion.span
      className={`${baseClass} ${variantClass} ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor="active"
    >
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {icon && <ArrowRight size={16} className="transition group-hover:translate-x-1" />}
      </span>
      <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-crimson/20 via-white/20 to-glacial/20 transition duration-300 group-hover:translate-y-0" />
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick}>
      {content}
    </button>
  );
}

export default MagneticButton;
