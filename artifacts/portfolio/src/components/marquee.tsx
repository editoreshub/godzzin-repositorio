import { motion } from "framer-motion";

const items = [
  "Desenvolvimento Web",
  "Criação de Bots",
  "Design UI",
  "Automações",
  "React & Node.js",
  "Discord Bots",
  "Interfaces Modernas",
  "Alta Performance",
];

const text = items.join("  ·  ") + "  ·  ";

export default function Marquee() {
  return (
    <div className="py-5 border-y border-white/10 overflow-hidden bg-black relative">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((i) => (
            <span key={i} className="text-xs font-mono uppercase tracking-widest text-white/25 px-0 inline-block">
              {text}
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
