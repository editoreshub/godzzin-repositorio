import { Code2, Bot, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Desenvolvimento Web",
    description: "Aplicações web modernas, rápidas e escaláveis construídas com as tecnologias mais recentes do mercado.",
    icon: Code2,
  },
  {
    title: "Criação de Bots",
    description: "Bots inteligentes para Discord, Telegram e outras plataformas para automatizar sua comunidade ou negócio.",
    icon: Bot,
  },
  {
    title: "Design UI",
    description: "Interfaces marcantes, focadas em conversão e com uma estética afiada que transmite autoridade.",
    icon: Layers,
  },
  {
    title: "Automações",
    description: "Integração de sistemas e fluxos de trabalho invisíveis que economizam horas do seu dia.",
    icon: Zap,
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-32 border-b border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-20">
          <h2 className="text-xs font-mono tracking-widest uppercase text-white/50 mb-4">02 // Serviços</h2>
          <h3 className="text-4xl font-display uppercase tracking-tight">Expertise</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black p-12 group hover:bg-white/[0.02] transition-colors flex flex-col gap-6"
            >
              <div className="w-12 h-12 flex items-center justify-center border border-white/20 group-hover:border-white/50 group-hover:bg-white group-hover:text-black transition-all">
                <service.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xl font-display uppercase tracking-wide mb-4">{service.title}</h4>
                <p className="text-white/50 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
