import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import TechStack from "@/components/techstack";
import Projects from "@/components/projects";
import Services from "@/components/services";
import Contact from "@/components/contact";
import { SiGithub, SiDiscord, SiInstagram } from "react-icons/si";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-[100dvh] font-sans selection:bg-white selection:text-black cursor-none">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Services />
      <Contact />
      <footer className="border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 font-mono text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} godzzin. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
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
