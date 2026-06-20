import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { target: 10, suffix: "+", label: "Projetos", desc: "entregues com qualidade" },
  { target: 100, suffix: "%", label: "Dedicação", desc: "em cada projeto" },
  { target: 24, suffix: "h", label: "Resposta", desc: "tempo máximo de retorno" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section ref={ref} id="sobre" className="py-32 border-b border-white/10 relative overflow-hidden">
      {/* Animated accent line */}
      <motion.div
        className="absolute left-0 top-0 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent"
        initial={{ height: 0, top: "0%" }}
        animate={inView ? { height: "100%" } : { height: 0 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />

      {/* Background number */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute right-6 top-8 text-[12rem] font-display font-bold text-white/[0.02] leading-none select-none pointer-events-none hidden lg:block"
      >
        01
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-12 gap-16"
        >
          {/* Left */}
          <motion.div variants={itemVariants} className="md:col-span-4 flex flex-col justify-between gap-12">
            <div>
              <h2 className="text-xs font-mono tracking-widest uppercase text-white/40 mb-4">01 // Sobre</h2>
              <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight leading-tight">
                O que eu<br />
                <span className="text-white/30">faço</span>
              </h3>
            </div>

            {/* Animated stat counters */}
            <div className="flex flex-col gap-8">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group"
                >
                  <div className="flex items-center gap-6 mb-1">
                    <span className="text-4xl font-display font-bold tabular-nums">
                      <AnimatedCounter target={s.target} suffix={s.suffix} />
                    </span>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent group-hover:from-white/50 transition-colors duration-500" />
                    <span className="text-xs font-mono tracking-widest uppercase text-white/40">{s.label}</span>
                  </div>
                  <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest pl-0">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div variants={itemVariants} className="md:col-span-8 flex flex-col gap-10 justify-center">
            <motion.p
              variants={itemVariants}
              className="text-2xl md:text-4xl font-light leading-relaxed text-white/90"
            >
              Construo experiências digitais precisas e escaláveis. Especializado em web apps de alta performance, automação de bots e interfaces que não apenas funcionam —{" "}
              <span className="text-white/40 italic">mas impressionam.</span>
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-white/45 max-w-xl leading-relaxed"
            >
              Foco na intersecção entre design limpo e engenharia robusta. O objetivo nunca é apenas entregar código, mas criar ferramentas que impulsionem negócios e marquem presença no meio digital.
            </motion.p>

            {/* Skills tags */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {["React", "Node.js", "TypeScript", "Discord Bots", "PostgreSQL", "UI Design", "APIs REST", "Automações"].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ borderColor: "rgba(255,255,255,0.5)", color: "rgba(255,255,255,0.9)" }}
                  className="text-[10px] font-mono uppercase tracking-widest border border-white/15 text-white/40 px-3 py-1.5 cursor-default transition-colors duration-200"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            <motion.a
              variants={itemVariants}
              href="#servicos"
              className="inline-flex items-center gap-3 text-sm font-mono tracking-widest uppercase text-white/50 hover:text-white transition-colors group w-fit"
              whileHover={{ x: 6 }}
            >
              Ver Serviços
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
