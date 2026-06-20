import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const titles = ["Desenvolvedor Web", "Criador de Bots", "Designer"];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 max-w-4xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white" />
            <p className="text-sm font-mono tracking-widest uppercase text-white/70">Portfólio</p>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-[0.9]">
            DEV<span className="text-white/20">.</span>
          </h1>
          
          <div className="h-12 overflow-hidden relative text-xl md:text-3xl font-light text-white/60">
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "anticipate" }}
                className="absolute inset-0"
              >
                {titles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex gap-6">
            <a 
              href="#projetos" 
              className="px-8 py-4 bg-white text-black font-medium text-sm tracking-wide hover:bg-white/90 transition-colors uppercase"
              data-testid="link-projects"
            >
              Ver Projetos
            </a>
            <a 
              href="#contato" 
              className="px-8 py-4 border border-white/20 text-white font-medium text-sm tracking-wide hover:bg-white/5 transition-colors uppercase"
              data-testid="link-contact"
            >
              Iniciar Conversa
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
