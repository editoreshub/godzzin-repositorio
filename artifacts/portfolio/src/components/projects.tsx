import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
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

  const createProject = useCreateProject({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        setIsAddModalOpen(false);
        form.reset();
        toast({ title: "Sucesso", description: "Projeto adicionado com sucesso." });
      },
      onError: () => {
        toast({ variant: "destructive", title: "Erro", description: "Não foi possível adicionar o projeto." });
      }
    }
  });

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: { title: "", description: "", link: "", tags: "" },
  });

  const onSubmit = (data: z.infer<typeof projectSchema>) => {
    createProject.mutate({ data });
  };

  return (
    <section id="projetos" className="py-32 border-b border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h2 className="text-xs font-mono tracking-widest uppercase text-white/50 mb-4">03 // Projetos</h2>
            <h3 className="text-4xl font-display uppercase tracking-tight">Trabalhos Recentes</h3>
          </div>

          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" className="text-white/40 hover:text-white uppercase text-xs tracking-widest font-mono hidden md:flex items-center gap-2" data-testid="button-add-project">
                <Plus className="w-3 h-3" />
                Adicionar Projeto
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border sm:max-w-[500px] rounded-none">
              <DialogHeader>
                <DialogTitle className="font-display uppercase tracking-wider text-xl">Novo Projeto</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Título</FormLabel>
                        <FormControl>
                          <Input className="bg-transparent border-white/10 focus-visible:ring-white rounded-none" {...field} data-testid="input-project-title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Descrição</FormLabel>
                        <FormControl>
                          <Textarea className="bg-transparent border-white/10 focus-visible:ring-white rounded-none resize-none min-h-[100px]" {...field} data-testid="input-project-description" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="link"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Link (Opcional)</FormLabel>
                          <FormControl>
                            <Input className="bg-transparent border-white/10 focus-visible:ring-white rounded-none" {...field} data-testid="input-project-link" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tags"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/60">Tags (CSV)</FormLabel>
                          <FormControl>
                            <Input placeholder="React, Node, etc" className="bg-transparent border-white/10 focus-visible:ring-white rounded-none" {...field} data-testid="input-project-tags" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" disabled={createProject.isPending} className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest py-6" data-testid="button-submit-project">
                    {createProject.isPending ? "Salvando..." : "Salvar Projeto"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border border-white/10 p-8 space-y-4">
                <Skeleton className="h-8 w-2/3 bg-white/5" />
                <Skeleton className="h-20 w-full bg-white/5" />
                <Skeleton className="h-4 w-1/3 bg-white/5" />
              </div>
            ))
          ) : projects?.length === 0 ? (
            <div className="col-span-full py-20 border border-white/10 flex flex-col items-center justify-center text-center">
              <p className="text-white/40 font-mono text-sm uppercase tracking-widest">Nenhum projeto encontrado</p>
            </div>
          ) : (
            projects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative border border-white/10 p-8 md:p-12 hover:border-white/30 transition-colors bg-black"
                data-testid={`card-project-${project.id}`}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none" />
                
                <h4 className="text-2xl font-display uppercase tracking-wide mb-6">{project.title}</h4>
                <p className="text-white/60 leading-relaxed mb-8 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                  {project.tags && (
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.split(',').map(tag => (
                        <span key={tag} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-white/20 text-white/60">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-white hover:text-white/70 transition-colors ml-auto"
                      data-testid={`link-project-${project.id}`}
                    >
                      Ver Projeto <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
