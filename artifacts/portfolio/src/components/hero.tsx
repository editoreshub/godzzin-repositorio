import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const titles = ["Desenvolvedor Web", "Criador de Bots", "Designer"];
const NAME = "godzzin";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => setTitleIndex((p) => (p + 1) % titles.length), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(blink);
  }, []);

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const letterVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { delay: 0.05 * i, duration: 0.7, ease },
    }),
  };

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden border-b border-white/10"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Glow orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-6 lg:px-12 relative z-10"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-4 mb-8"
        >
          <motion.div
            className="h-[1px] bg-white"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-sm font-mono tracking-widest uppercase text-white/50">Portfólio</p>
        </motion.div>

        {/* Name — staggered letters */}
        <div className="perspective-[1000px] mb-4">
          <h1
            className="text-[clamp(5rem,18vw,14rem)] font-display font-bold uppercase tracking-tighter leading-[0.85] flex"
            aria-label={NAME}
          >
            {NAME.split("").map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/20 inline-block"
            >
              .
            </motion.span>
          </h1>
        </div>

        {/* Cycling subtitle */}
        <div className="h-10 md:h-14 overflow-hidden relative flex items-center mb-14">
          <AnimatePresence mode="wait">
            <motion.p
              key={titleIndex}
              initial={{ y: 50, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -50, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute text-xl md:text-3xl font-light text-white/50 tracking-wide"
            >
              {titles[titleIndex]}
            </motion.p>
          </AnimatePresence>
          <motion.span
            className="absolute ml-[2px] text-xl md:text-3xl font-light text-white/50 select-none"
            style={{
              marginLeft: `${titles[titleIndex].length * 0.55}em`,
              opacity: cursorVisible ? 1 : 0,
            }}
          >
            |
          </motion.span>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex gap-5 flex-wrap"
        >
          <motion.a
            href="#projetos"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 bg-white text-black font-mono font-medium text-sm tracking-widest uppercase transition-colors"
            data-testid="link-projects"
          >
            Ver Projetos
          </motion.a>
          <motion.a
            href="#contato"
            whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.07)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 border border-white/20 text-white font-mono font-medium text-sm tracking-widest uppercase transition-colors"
            data-testid="link-contact"
          >
            Iniciar Conversa
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-white/30">Scroll</span>
        <motion.div
          className="w-[1px] bg-white/30"
          animate={{ height: [0, 40, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
