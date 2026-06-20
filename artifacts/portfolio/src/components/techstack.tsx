import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiReact, SiNodedotjs, SiTypescript, SiTailwindcss,
  SiDiscord, SiPython, SiJavascript, SiGit,
} from "react-icons/si";

const techs = [
  { icon: SiReact, label: "React" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiTailwindcss, label: "Tailwind" },
  { icon: SiPython, label: "Python" },
  { icon: SiDiscord, label: "Discord.js" },
  { icon: SiGit, label: "Git" },
];

export default function TechStack() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 border-b border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono uppercase tracking-widest text-white/30 text-center mb-14"
        >
          Stack Técnico
        </motion.p>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-0 border border-white/10 divide-x divide-y divide-white/10 [&>*]:border-white/10">
          {techs.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", y: -2 }}
              className="flex flex-col items-center justify-center gap-3 py-8 px-4 group cursor-default transition-colors"
              data-testid={`tech-${tech.label.toLowerCase()}`}
            >
              <tech.icon className="w-6 h-6 text-white/30 group-hover:text-white transition-colors duration-300" />
              <span className="text-[9px] font-mono uppercase tracking-widest text-white/20 group-hover:text-white/60 transition-colors duration-300 hidden md:block">
                {tech.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
