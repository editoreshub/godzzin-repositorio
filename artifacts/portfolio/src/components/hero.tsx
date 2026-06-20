import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Particles from "./particles";

const titles = ["Desenvolvedor Web", "Criador de Bots", "Designer"];
const NAME = "godzzin";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [glitch, setGlitch] = useState(false);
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

  useEffect(() => {
    const trigger = () => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 300);
    };
    const id = setInterval(() => {
      if (Math.random() < 0.4) trigger();
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const letterVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1, y: 0, rotateX: 0,
      transition: { delay: 0.05 * i, duration: 0.7, ease },
    }),
  };

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden border-b border-white/10"
    >
      {/* Particle network */}
      <div className="absolute inset-0 z-0">
        <Particles />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none z-0" />

      {/* Glow orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating geometric decorators */}
      <motion.div
        className="absolute top-[15%] right-[8%] w-24 h-24 border border-white/8 rotate-45 pointer-events-none z-0 hidden lg:block"
        animate={{ rotate: [45, 90, 45], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[6%] w-14 h-14 border border-white/6 pointer-events-none z-0 hidden lg:block"
        animate={{ rotate: [0, 90, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[60%] right-[15%] w-2 h-2 bg-white/30 rounded-full pointer-events-none z-0 hidden lg:block"
        animate={{ scale: [1, 2, 1], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="container mx-auto px-6 lg:px-12 relative z-10 pt-20">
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
          <motion.div
            className="w-2 h-2 rounded-full bg-white"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-xs font-mono text-white/30 tracking-widest">Disponível para projetos</span>
        </motion.div>

        {/* Glitch name */}
        <div className="perspective-[1000px] mb-4 relative">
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
                whileHover={{ y: -12, color: "rgba(255,255,255,0.6)", transition: { duration: 0.15 } }}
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

          {glitch && (
            <>
              <span
                className="absolute inset-0 text-[clamp(5rem,18vw,14rem)] font-display font-bold uppercase tracking-tighter leading-[0.85] select-none pointer-events-none"
                style={{ transform: "translate(-4px, 2px)", color: "rgba(255,100,100,0.15)", clipPath: "inset(20% 0 55% 0)" }}
              >
                {NAME}.
              </span>
              <span
                className="absolute inset-0 text-[clamp(5rem,18vw,14rem)] font-display font-bold uppercase tracking-tighter leading-[0.85] select-none pointer-events-none"
                style={{ transform: "translate(4px, -2px)", color: "rgba(100,100,255,0.12)", clipPath: "inset(60% 0 10% 0)" }}
              >
                {NAME}.
              </span>
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ background: "linear-gradient(transparent 48%, rgba(255,255,255,0.03) 50%, transparent 52%)", backgroundSize: "100% 4px" }}
              />
            </>
          )}
        </div>

        {/* Cycling subtitle */}
        <div className="h-10 md:h-14 overflow-hidden relative flex items-center mb-14">
          <AnimatePresence mode="wait">
            <motion.p
              key={titleIndex}
              initial={{ y: 50, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -50, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease }}
              className="absolute text-xl md:text-3xl font-light text-white/50 tracking-wide"
            >
              {titles[titleIndex]}
            </motion.p>
          </AnimatePresence>
          <motion.span
            className="absolute text-xl md:text-3xl font-light text-white/50 select-none"
            style={{ marginLeft: `${titles[titleIndex].length * 0.6}em`, opacity: cursorVisible ? 1 : 0 }}
          >|</motion.span>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex gap-5 flex-wrap"
        >
          <motion.a
            href="#projetos"
            whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => { e.preventDefault(); document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-10 py-4 bg-white text-black font-mono font-medium text-sm tracking-widest uppercase relative overflow-hidden group"
            data-testid="link-projects"
          >
            <motion.span
              className="absolute inset-0 bg-black/10"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.4 }}
            />
            Ver Projetos
          </motion.a>
          <motion.a
            href="#contato"
            whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.5)", backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-10 py-4 border border-white/20 text-white font-mono font-medium text-sm tracking-widest uppercase transition-colors"
            data-testid="link-contact"
          >
            Iniciar Conversa
          </motion.a>
        </motion.div>

        {/* Scroll stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-8 mt-16 pt-10 border-t border-white/8"
        >
          {[["10+", "Projetos"], ["100%", "Dedicação"], ["24h", "Resposta"]].map(([val, label]) => (
            <div key={label} className="flex flex-col">
              <span className="text-2xl font-display font-bold tracking-tight">{val}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30 mt-0.5">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Side numbers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 items-center z-10"
      >
        {["01", "02", "03", "04"].map((n, i) => (
          <span key={n} className={`text-[9px] font-mono tracking-widest ${i === 0 ? "text-white/50" : "text-white/15"}`}>{n}</span>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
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
