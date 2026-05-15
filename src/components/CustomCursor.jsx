import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 420, damping: 34 });
  const smoothY = useSpring(y, { stiffness: 420, damping: 34 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(canHover.matches);

    const handlePointer = (event) => {
      x.set(event.clientX - 14);
      y.set(event.clientY - 14);
      setVisible(true);
      setActive(Boolean(event.target.closest("a, button, input, textarea, [data-cursor='active']")));
    };

    const handleLeave = () => setVisible(false);
    window.addEventListener("pointermove", handlePointer);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointer);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      className="custom-cursor"
      animate={{
        opacity: visible ? 1 : 0,
        scale: active ? 1.9 : 1,
        borderColor: active ? "rgba(215, 95, 74, 0.78)" : "rgba(244, 239, 230, 0.42)",
      }}
      transition={{ duration: 0.16 }}
      style={{ x: smoothX, y: smoothY }}
    />
  );
}

export default CustomCursor;
