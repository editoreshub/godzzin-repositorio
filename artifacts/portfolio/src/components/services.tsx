import { useRef } from "react";
import { Code2, Bot, Layers, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Desenvolvimento Web",
    description: "Aplicações web modernas, rápidas e escaláveis construídas com as tecnologias mais recentes do mercado.",
    icon: Code2,
    number: "01",
  },
  {
    title: "Criação de Bots",
    description: "Bots inteligentes para Discord, Telegram e outras plataformas para automatizar sua comunidade ou negócio.",
    icon: Bot,
    number: "02",
  },
  {
    title: "Design UI",
    description: "Interfaces marcantes, focadas em conversão e com uma estética afiada que transmite autoridade.",
    icon: Layers,
    number: "03",
  },
  {
    title: "Automações",
    description: "Integração de sistemas e fluxos de trabalho invisíveis que economizam horas do seu dia.",
    icon: Zap,
    number: "04",
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="servicos" className="py-32 border-b border-white/10 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <h2 className="text-xs font-mono tracking-widest uppercase text-white/40 mb-4">02 // Serviços</h2>
          <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight">Expertise</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.04)" }}
              className="bg-black p-10 md:p-14 group relative overflow-hidden flex flex-col gap-8 cursor-default"
              data-testid={`card-service-${index}`}
            >
              {/* Hover border glow */}
              <motion.div
                className="absolute inset-0 border border-white/0 pointer-events-none"
                whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
                transition={{ duration: 0.3 }}
              />

              {/* Number */}
              <span className="absolute top-8 right-10 text-[4rem] font-display font-bold text-white/[0.04] leading-none select-none group-hover:text-white/[0.07] transition-colors">
                {service.number}
              </span>

              {/* Icon */}
              <motion.div
                className="w-12 h-12 flex items-center justify-center border border-white/15 text-white/70 relative z-10"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <service.icon className="w-5 h-5 group-hover:text-white transition-colors" />
              </motion.div>

              <div className="relative z-10">
                <h4 className="text-xl font-display uppercase tracking-wide mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h4>
                <p className="text-white/45 leading-relaxed group-hover:text-white/60 transition-colors">
                  {service.description}
                </p>
              </div>

              {/* Bottom arrow on hover */}
              <motion.div
                className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/0 group-hover:text-white/40 transition-colors mt-auto"
              >
                Saber mais
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
