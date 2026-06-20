import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useListReviews, useSubmitReview } from "@workspace/api-client-react";
import { Star, Quote, Send, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange?.(s)}
          onMouseEnter={() => onChange && setHovered(s)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={`transition-all duration-150 ${onChange ? "cursor-pointer hover:scale-125" : "cursor-default"}`}
        >
          <Star
            className={`w-5 h-5 transition-colors ${
              s <= (hovered || value) ? "fill-white text-white" : "fill-transparent text-white/25"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: { id: number; name: string; role?: string | null; rating: number; text: string; createdAt: string }; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative border border-white/10 p-8 group hover:border-white/30 transition-all duration-500"
    >
      <motion.div
        className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      <Quote className="w-6 h-6 text-white/15 mb-6" />
      <p className="text-white/75 leading-relaxed mb-8 text-sm md:text-base relative z-10">{review.text}</p>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display uppercase tracking-wide text-sm font-semibold">{review.name}</p>
          {review.role && <p className="text-white/35 font-mono text-[10px] uppercase tracking-widest mt-0.5">{review.role}</p>}
        </div>
        <StarRating value={review.rating} />
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { data: reviews = [], refetch } = useListReviews();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", rating: 0, text: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = useSubmitReview({
    mutation: {
      onSuccess: () => {
        toast({ title: "Avaliação enviada!", description: "Será publicada após aprovação. Obrigado!" });
        setShowForm(false);
        setForm({ name: "", role: "", rating: 0, text: "" });
        refetch();
      },
      onError: () => toast({ variant: "destructive", title: "Erro ao enviar avaliação" }),
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Nome obrigatório";
    if (form.rating === 0) errs.rating = "Selecione uma nota";
    if (!form.text.trim()) errs.text = "Comentário obrigatório";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    submit.mutate({ data: { name: form.name, role: form.role || undefined, rating: form.rating, text: form.text } });
  };

  return (
    <section id="avaliacoes" className="py-24 md:py-36 border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={ref} className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono uppercase tracking-widest text-white/30 mb-4"
          >
            Avaliações
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-display uppercase tracking-tighter font-bold leading-none mb-6"
          >
            O que dizem
            <br />
            <span className="text-white/20">sobre mim</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {reviews.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => {
                    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
                    return (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s <= Math.round(avg) ? "fill-white text-white" : "fill-transparent text-white/20"}`}
                      />
                    );
                  })}
                </div>
                <span className="text-white/40 font-mono text-xs">
                  {(reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)} · {reviews.length} avaliações
                </span>
              </div>
            )}
          </motion.div>
        </div>

        {reviews.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="border border-white/10 py-24 flex flex-col items-center gap-4"
          >
            <Star className="w-8 h-8 text-white/15" />
            <p className="text-white/25 font-mono text-sm uppercase tracking-widest">Seja o primeiro a avaliar</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {reviews.map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <button
            onClick={() => setShowForm(true)}
            className="group flex items-center gap-3 border border-white/20 px-8 py-4 text-xs font-mono uppercase tracking-widest hover:border-white hover:bg-white hover:text-black transition-all duration-300"
          >
            <Star className="w-3.5 h-3.5 group-hover:fill-black transition-colors" />
            Deixar Avaliação
          </button>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
              onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-black border border-white/20 w-full max-w-lg"
              >
                <div className="flex items-center justify-between p-8 border-b border-white/10">
                  <h3 className="font-display uppercase tracking-widest text-xl">Sua Avaliação</h3>
                  <button onClick={() => setShowForm(false)} className="text-white/30 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Nome *</label>
                      <input
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full bg-transparent border border-white/15 px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Seu nome"
                      />
                      {errors.name && <p className="text-red-400 text-[10px] mt-1 font-mono">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Cargo / Empresa</label>
                      <input
                        value={form.role}
                        onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                        className="w-full bg-transparent border border-white/15 px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Ex: CEO, Designer..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Nota *</label>
                    <StarRating value={form.rating} onChange={(v) => setForm((f) => ({ ...f, rating: v }))} />
                    {errors.rating && <p className="text-red-400 text-[10px] mt-1 font-mono">{errors.rating}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Comentário *</label>
                    <textarea
                      value={form.text}
                      onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
                      rows={4}
                      className="w-full bg-transparent border border-white/15 px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                      placeholder="Conte sua experiência..."
                    />
                    {errors.text && <p className="text-red-400 text-[10px] mt-1 font-mono">{errors.text}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submit.isPending}
                    className="w-full flex items-center justify-center gap-2 bg-white text-black py-4 text-xs font-mono uppercase tracking-widest hover:bg-white/90 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submit.isPending ? "Enviando..." : "Enviar Avaliação"}
                  </button>
                  <p className="text-center text-white/25 text-[10px] font-mono">Avaliações ficam visíveis após aprovação</p>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
