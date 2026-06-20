import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  message: z.string().min(10, "Mensagem precisa ter pelo menos 10 caracteres"),
  budget: z.string().optional(),
});

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const submitContact = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => {
          setIsOpen(false);
          setTimeout(() => setIsSuccess(false), 500); // Reset after modal closes
        }, 3000);
      }
    }
  });

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", message: "", budget: "" },
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    submitContact.mutate({ data });
  };

  return (
    <section id="contato" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-xs font-mono tracking-widest uppercase text-white/50 mb-8">04 // Contato</h2>
          <h3 className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-12">Pronto para construir o futuro?</h3>
          
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest h-16 px-12 text-sm" data-testid="button-open-contact">
                Agendar Agora
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-black border border-white/20 sm:max-w-[600px] rounded-none p-0">
              {isSuccess ? (
                <div className="p-16 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-display uppercase">Mensagem Enviada</h4>
                  <p className="text-white/60 font-light">Entrarei em contato em breve para discutirmos os detalhes.</p>
                </div>
              ) : (
                <>
                  <DialogHeader className="p-8 border-b border-white/10">
                    <DialogTitle className="font-display uppercase tracking-wider text-2xl">Iniciar Projeto</DialogTitle>
                  </DialogHeader>
                  <div className="p-8">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Nome</FormLabel>
                              <FormControl>
                                <Input className="bg-transparent border-white/20 focus-visible:ring-white rounded-none py-6 text-lg" {...field} data-testid="input-contact-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Descrição do Pedido</FormLabel>
                              <FormControl>
                                <Textarea className="bg-transparent border-white/20 focus-visible:ring-white rounded-none resize-none min-h-[150px] text-lg p-4" {...field} data-testid="input-contact-message" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Orçamento / Detalhes (Opcional)</FormLabel>
                              <FormControl>
                                <Input className="bg-transparent border-white/20 focus-visible:ring-white rounded-none py-6 text-lg" {...field} data-testid="input-contact-budget" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" disabled={submitContact.isPending} className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest h-16 text-sm" data-testid="button-submit-contact">
                          {submitContact.isPending ? "Enviando..." : "Enviar Mensagem"}
                        </Button>
                      </form>
                    </Form>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>
  );
}
