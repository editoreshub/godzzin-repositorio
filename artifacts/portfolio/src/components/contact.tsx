import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Check, Send } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  message: z.string().min(10, "Mínimo 10 caracteres"),
  budget: z.string().optional(),
});

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const submitContact = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => {
          setIsOpen(false);
          setTimeout(() => setIsSuccess(false), 500);
        }, 3500);
      },
    },
  });

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", message: "", budget: "" },
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => submitContact.mutate({ data });

  return (
    <section ref={ref} id="contato" className="py-32 relative overflow-hidden">
      {/* Fine grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

      {/* Glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)" }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-xs font-mono tracking-widest uppercase text-white/40 mb-8">04 // Contato</h2>

          {/* Big heading with stagger */}
          <div className="mb-14">
            {["Pronto para", "construir o futuro?"].map((line, li) => (
              <motion.div
                key={li}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + li * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className={`font-display uppercase tracking-tight leading-tight ${li === 0 ? "text-5xl md:text-7xl text-white/30" : "text-5xl md:text-7xl text-white"}`}>
                  {line}
                </h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 bg-white text-black font-mono font-medium text-sm tracking-widest uppercase h-16 px-14 cursor-pointer"
                  data-testid="button-open-contact"
                >
                  <Send className="w-4 h-4" />
                  Agendar Agora
                </motion.button>
              </DialogTrigger>

              <DialogContent className="bg-black border border-white/20 sm:max-w-[600px] rounded-none p-0 overflow-hidden">
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-16 flex flex-col items-center justify-center text-center space-y-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                        className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center"
                      >
                        <Check className="w-7 h-7 text-white" />
                      </motion.div>
                      <motion.h4
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl font-display uppercase tracking-wide"
                      >
                        Mensagem Enviada
                      </motion.h4>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-white/50 font-light"
                      >
                        Entrarei em contato em breve para discutirmos os detalhes.
                      </motion.p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <DialogHeader className="p-8 border-b border-white/10">
                        <DialogTitle className="font-display uppercase tracking-widest text-2xl">Iniciar Projeto</DialogTitle>
                        <p className="text-white/40 font-mono text-xs tracking-wide mt-2">Preencha o formulário e responderei em até 24h</p>
                      </DialogHeader>
                      <div className="p-8">
                        <Form {...form}>
                          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                            <FormField control={form.control} name="name" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Nome</FormLabel>
                                <FormControl>
                                  <Input className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none py-6 text-base" placeholder="Seu nome" {...field} data-testid="input-contact-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="message" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Descrição do Pedido</FormLabel>
                                <FormControl>
                                  <Textarea className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none resize-none min-h-[140px] text-base p-4" placeholder="Descreva o que precisa..." {...field} data-testid="input-contact-message" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="budget" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Orçamento / Detalhes Extras (Opcional)</FormLabel>
                                <FormControl>
                                  <Input className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none py-6 text-base" placeholder="Ex: R$500, prazo de 2 semanas..." {...field} data-testid="input-contact-budget" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                              <Button
                                type="submit"
                                disabled={submitContact.isPending}
                                className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest h-14 text-sm"
                                data-testid="button-submit-contact"
                              >
                                {submitContact.isPending ? (
                                  <span className="flex items-center gap-2">
                                    <motion.span
                                      animate={{ rotate: 360 }}
                                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                      className="inline-block"
                                    >
                                      ◌
                                    </motion.span>
                                    Enviando...
                                  </span>
                                ) : (
                                  <span className="flex items-center gap-2">
                                    <Send className="w-4 h-4" />
                                    Enviar Mensagem
                                  </span>
                                )}
                              </Button>
                            </motion.div>
                          </form>
                        </Form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </DialogContent>
            </Dialog>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
