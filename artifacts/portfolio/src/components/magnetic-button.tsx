import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  as?: "button" | "a";
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.4,
  onClick,
  href,
  target,
  rel,
  as: Tag = "button",
  type,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const props = {
    ref: ref as React.RefObject<HTMLButtonElement & HTMLAnchorElement>,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    ...(Tag === "a" ? { href, target, rel } : { type, disabled }),
  };

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.5 }}
      style={{ display: "inline-block" }}
    >
      {Tag === "a" ? (
        <a {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} ref={ref as React.RefObject<HTMLAnchorElement>}>
          {children}
        </a>
      ) : (
        <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} ref={ref as React.RefObject<HTMLButtonElement>}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
