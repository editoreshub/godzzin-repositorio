import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Marquee from "@/components/marquee";
import TechStack from "@/components/techstack";
import Projects from "@/components/projects";
import Services from "@/components/services";
import Contact from "@/components/contact";
import { SiGithub, SiDiscord, SiInstagram } from "react-icons/si";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-[100dvh] font-sans selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <TechStack />
      <Projects />
      <Services />
      <Contact />

      <footer className="border-t border-white/10">
        {/* Mini marquee */}
        <div className="border-b border-white/10 py-4 overflow-hidden">
          <motion.div
            className="flex whitespace-nowrap text-[10px] font-mono uppercase tracking-widest text-white/15"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="px-4">
                godzzin · Desenvolvedor Web · Bots · Design · Automações · godzzin · Desenvolvedor Web · Bots · Design · Automações ·&nbsp;
              </span>
            ))}
          </motion.div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-display text-xl font-bold tracking-tighter">
              g<span className="text-white/20">.</span>
            </span>
            <p className="text-white/25 font-mono text-[10px] uppercase tracking-widest">
              © {new Date().getFullYear()} godzzin — Todos os direitos reservados
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white transition-colors"
              aria-label="GitHub"
              data-testid="link-github"
            >
              <SiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white transition-colors"
              aria-label="Discord"
              data-testid="link-discord"
            >
              <SiDiscord className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white transition-colors"
              aria-label="Instagram"
              data-testid="link-instagram"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
