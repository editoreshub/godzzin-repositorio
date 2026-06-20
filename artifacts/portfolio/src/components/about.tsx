import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "10+", label: "Projetos" },
  { value: "100%", label: "Dedicação" },
  { value: "24h", label: "Resposta" },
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
      {/* Background accent line */}
      <motion.div
        className="absolute left-0 top-0 w-[1px] bg-white/20"
        initial={{ height: 0 }}
        animate={inView ? { height: "100%" } : { height: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-12 gap-16"
        >
          {/* Left label */}
          <motion.div variants={itemVariants} className="md:col-span-4 flex flex-col justify-between gap-12">
            <div>
              <h2 className="text-xs font-mono tracking-widest uppercase text-white/40 mb-4">01 // Sobre</h2>
              <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight leading-tight">
                O que eu<br />
                <span className="text-white/30">faço</span>
              </h3>
            </div>

            {/* Stats */}
            <div className="flex flex-col gap-8">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex items-center gap-6"
                >
                  <span className="text-4xl font-display font-bold tabular-nums">{s.value}</span>
                  <div className="h-[1px] flex-1 bg-white/10" />
                  <span className="text-xs font-mono tracking-widest uppercase text-white/40">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right content */}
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
