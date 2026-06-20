import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="sobre" className="py-32 border-b border-white/10 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4"
          >
            <h2 className="text-xs font-mono tracking-widest uppercase text-white/50 mb-4">01 // Sobre</h2>
            <h3 className="text-4xl font-display uppercase tracking-tight">O que eu faço</h3>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-8 flex flex-col gap-8"
          >
            <p className="text-2xl md:text-4xl font-light leading-relaxed text-white/90">
              Construo experiências digitais precisas e escaláveis. Especializado em web apps de alta performance, automação de bots e interfaces que não apenas funcionam, mas impressionam.
            </p>
            <p className="text-lg text-white/50 max-w-2xl">
              Foco na intersecção entre design limpo e engenharia robusta. O objetivo nunca é apenas entregar código, mas criar ferramentas que impulsionem negócios e marquem presença no meio digital.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
