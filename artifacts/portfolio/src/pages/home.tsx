import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Projects from "@/components/projects";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-[100dvh] font-sans selection:bg-white selection:text-black">
      <Hero />
      <About />
      <Projects />
      <Services />
      <Contact />
      <footer className="py-12 border-t border-white/10 text-center">
        <p className="text-white/40 font-mono text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} godzzin. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
