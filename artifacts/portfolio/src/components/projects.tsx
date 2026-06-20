import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useListProjects, useCreateProject, getListProjectsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const projectSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
  link: z.string().url("Link inválido").optional().or(z.literal("")),
  tags: z.string().optional(),
});

export default function Projects() {
  const { data: projects, isLoading } = useListProjects();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const createProject = useCreateProject({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        setIsAddModalOpen(false);
        form.reset();
        toast({ title: "Projeto adicionado!" });
      },
      onError: () => {
        toast({ variant: "destructive", title: "Erro ao adicionar projeto." });
      },
    },
  });

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: { title: "", description: "", link: "", tags: "" },
  });

  const onSubmit = (data: z.infer<typeof projectSchema>) => createProject.mutate({ data });

  return (
    <section ref={ref} id="projetos" className="py-32 border-b border-white/10 relative">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex justify-between items-end mb-20"
        >
          <div>
            <h2 className="text-xs font-mono tracking-widest uppercase text-white/40 mb-4">03 // Projetos</h2>
            <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight">Trabalhos Recentes</h3>
          </div>

          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                className="hidden md:flex items-center gap-2 text-white/30 hover:text-white/70 uppercase text-xs tracking-widest font-mono transition-colors"
                data-testid="button-add-project"
              >
                <Plus className="w-3 h-3" />
                Adicionar
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-black border border-white/20 sm:max-w-[520px] rounded-none p-0">
              <DialogHeader className="p-8 border-b border-white/10">
                <DialogTitle className="font-display uppercase tracking-widest text-2xl">Novo Projeto</DialogTitle>
              </DialogHeader>
              <div className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField control={form.control} name="title" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Título</FormLabel>
                        <FormControl>
                          <Input className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none py-5" {...field} data-testid="input-project-title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="description" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Descrição</FormLabel>
                        <FormControl>
                          <Textarea className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none resize-none min-h-[100px]" {...field} data-testid="input-project-description" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="link" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Link (Opcional)</FormLabel>
                          <FormControl>
                            <Input className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none" {...field} data-testid="input-project-link" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="tags" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Tags (CSV)</FormLabel>
                          <FormControl>
                            <Input placeholder="React, Node..." className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none" {...field} data-testid="input-project-tags" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <Button type="submit" disabled={createProject.isPending} className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest py-6" data-testid="button-submit-project">
                      {createProject.isPending ? "Salvando..." : "Salvar Projeto"}
                    </Button>
                  </form>
                </Form>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="border border-white/10 p-10 space-y-4">
                    <Skeleton className="h-7 w-2/3 bg-white/5" />
                    <Skeleton className="h-20 w-full bg-white/5" />
                    <Skeleton className="h-4 w-1/3 bg-white/5" />
                  </div>
                ))
              : projects?.length === 0
              ? (
                <div className="col-span-full py-24 border border-white/10 flex items-center justify-center">
                  <p className="text-white/30 font-mono text-sm uppercase tracking-widest">Nenhum projeto encontrado</p>
                </div>
              )
              : projects?.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="group relative border border-white/10 hover:border-white/25 p-10 md:p-12 bg-black transition-colors flex flex-col gap-6 overflow-hidden"
                  data-testid={`card-project-${project.id}`}
                >
                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(ellipse at top left, rgba(255,255,255,0.04) 0%, transparent 60%)" }}
                  />

                  {/* Index number */}
                  <span className="absolute bottom-6 right-8 text-[5rem] font-display font-bold text-white/[0.035] leading-none select-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Tags */}
                  {project.tags && (
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.split(",").map((tag) => (
                        <span key={tag} className="text-[9px] font-mono uppercase tracking-widest px-2 py-1 border border-white/15 text-white/40">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  <h4 className="text-2xl font-display uppercase tracking-wide group-hover:text-white transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-white/50 leading-relaxed line-clamp-3 group-hover:text-white/65 transition-colors flex-1">
                    {project.description}
                  </p>

                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 3 }}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors w-fit mt-2"
                      data-testid={`link-project-${project.id}`}
                    >
                      Ver Projeto <ArrowUpRight className="w-3 h-3" />
                    </motion.a>
                  )}
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
