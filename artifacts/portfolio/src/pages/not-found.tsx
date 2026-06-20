import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center relative z-10"
      >
        <motion.h1
          className="text-[clamp(8rem,25vw,18rem)] font-display font-bold leading-none tracking-tighter text-white/5 select-none"
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          404
        </motion.h1>
        <div className="-mt-8 md:-mt-16">
          <h2 className="text-2xl md:text-4xl font-display uppercase tracking-tight mb-4">
            Página não encontrada
          </h2>
          <p className="text-white/40 font-mono text-sm mb-10">
            A rota que você tentou acessar não existe.
          </p>
          <motion.a
            href="/"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 bg-white text-black font-mono font-medium text-xs tracking-widest uppercase px-8 py-4"
          >
            ← Voltar ao início
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
