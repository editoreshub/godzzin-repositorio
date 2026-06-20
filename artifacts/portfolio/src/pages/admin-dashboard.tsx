import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  useGetMe, useLogout, useListProjects, useCreateProject, useDeleteProject,
  useListSubmissions, useListAllReviews, useApproveReview, useDeleteReview,
  getListProjectsQueryKey, getListSubmissionsQueryKey, getListAllReviewsQueryKey, getListReviewsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, ExternalLink, LogOut, MessageSquare, FolderOpen, Calendar, Star, Check, Clock } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const projectSchema = z.object({
  title: z.string().min(1, "Título obrigatório"),
  description: z.string().min(1, "Descrição obrigatória"),
  link: z.string().url("Link inválido").optional().or(z.literal("")),
  tags: z.string().optional(),
});

type Tab = "projects" | "submissions" | "reviews";

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`w-3.5 h-3.5 ${s <= rating ? "fill-white text-white" : "fill-transparent text-white/20"}`} />
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<Tab>("projects");
  const [addOpen, setAddOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: me, isLoading: meLoading } = useGetMe();
  const { data: projects, isLoading: projectsLoading } = useListProjects();
  const { data: submissions, isLoading: submissionsLoading } = useListSubmissions();
  const { data: reviews, isLoading: reviewsLoading } = useListAllReviews();

  const logoutMutation = useLogout({ mutation: { onSuccess: () => navigate("/admin") } });

  const createProject = useCreateProject({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        setAddOpen(false);
        form.reset();
        toast({ title: "Projeto adicionado!" });
      },
      onError: () => toast({ variant: "destructive", title: "Erro ao adicionar projeto" }),
    },
  });

  const deleteProject = useDeleteProject({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        toast({ title: "Projeto removido" });
      },
      onError: () => toast({ variant: "destructive", title: "Erro ao remover projeto" }),
    },
  });

  const approveReview = useApproveReview({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAllReviewsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getListReviewsQueryKey() });
        toast({ title: "Avaliação aprovada!" });
      },
      onError: () => toast({ variant: "destructive", title: "Erro ao aprovar" }),
    },
  });

  const deleteReview = useDeleteReview({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAllReviewsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getListReviewsQueryKey() });
        toast({ title: "Avaliação removida" });
      },
      onError: () => toast({ variant: "destructive", title: "Erro ao remover" }),
    },
  });

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: { title: "", description: "", link: "", tags: "" },
  });

  if (meLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-6 h-6 border border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!me?.authenticated) {
    navigate("/admin");
    return null;
  }

  const pendingReviews = reviews?.filter((r) => !r.approved).length ?? 0;

  const tabs: { id: Tab; label: string; icon: typeof FolderOpen; count?: number; badge?: number }[] = [
    { id: "projects", label: "Projetos", icon: FolderOpen, count: projects?.length },
    { id: "submissions", label: "Pedidos", icon: MessageSquare, count: submissions?.length },
    { id: "reviews", label: "Avaliações", icon: Star, count: reviews?.length, badge: pendingReviews },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 lg:px-12 h-16 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur-md z-10">
        <div className="flex items-center gap-6">
          <a href="/" className="font-display text-2xl font-bold tracking-tighter">
            g<span className="text-white/20">.</span>
          </a>
          <span className="text-xs font-mono uppercase tracking-widest text-white/30 hidden sm:block">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-white/30 hidden sm:block">{me.email}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => logoutMutation.mutate()}
            className="text-white/40 hover:text-white uppercase text-xs font-mono tracking-wider gap-2"
            data-testid="button-logout"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 lg:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-display uppercase tracking-tight">Dashboard</h1>
          <p className="text-white/40 font-mono text-sm mt-2">Gerencie seus projetos, pedidos e avaliações</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Projetos", value: projects?.length ?? 0 },
            { label: "Pedidos", value: submissions?.length ?? 0 },
            { label: "Avaliações", value: reviews?.filter((r) => r.approved).length ?? 0 },
            { label: "Pendentes", value: pendingReviews },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="border border-white/10 p-6"
            >
              <p className="text-2xl font-display font-bold">{stat.value}</p>
              <p className="text-xs font-mono uppercase tracking-widest text-white/40 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-white/10 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 px-6 py-3 text-xs font-mono uppercase tracking-widest border-b-2 transition-colors ${
                tab === t.id ? "border-white text-white" : "border-transparent text-white/40 hover:text-white/70"
              }`}
              data-testid={`tab-${t.id}`}
            >
              <t.icon className="w-3.5 h-3.5" />
              {t.label}
              {t.count !== undefined && (
                <span className="ml-1 px-1.5 py-0.5 bg-white/10 text-white/50 text-[9px] rounded-sm">{t.count}</span>
              )}
              {!!t.badge && (
                <span className="absolute -top-1 right-1 w-4 h-4 bg-white text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {tab === "projects" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-display uppercase tracking-wide">Seus Projetos</h2>
              <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest text-xs gap-2" data-testid="button-add-project">
                    <Plus className="w-3.5 h-3.5" /> Adicionar
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-black border border-white/20 sm:max-w-[520px] rounded-none p-0">
                  <DialogHeader className="p-8 border-b border-white/10">
                    <DialogTitle className="font-display uppercase tracking-widest text-xl">Novo Projeto</DialogTitle>
                  </DialogHeader>
                  <div className="p-8">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit((d) => createProject.mutate({ data: d }))} className="space-y-6">
                        <FormField control={form.control} name="title" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Título</FormLabel>
                            <FormControl><Input className="bg-transparent border-white/15 rounded-none py-5" {...field} data-testid="input-project-title" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="description" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Descrição</FormLabel>
                            <FormControl><Textarea className="bg-transparent border-white/15 rounded-none resize-none min-h-[100px]" {...field} data-testid="input-project-description" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-4">
                          <FormField control={form.control} name="link" render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Link</FormLabel>
                              <FormControl><Input className="bg-transparent border-white/15 rounded-none" {...field} data-testid="input-project-link" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="tags" render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Tags</FormLabel>
                              <FormControl><Input placeholder="React, Node..." className="bg-transparent border-white/15 rounded-none" {...field} data-testid="input-project-tags" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <Button type="submit" disabled={createProject.isPending} className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest h-12" data-testid="button-submit-project">
                          {createProject.isPending ? "Salvando..." : "Salvar"}
                        </Button>
                      </form>
                    </Form>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {projectsLoading ? (
              <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-20 bg-white/5" />)}</div>
            ) : projects?.length === 0 ? (
              <div className="py-20 border border-white/10 flex items-center justify-center">
                <p className="text-white/30 font-mono text-sm uppercase tracking-widest">Nenhum projeto</p>
              </div>
            ) : (
              <div className="space-y-3">
                {projects?.map((p, i) => (
                  <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className="border border-white/10 hover:border-white/20 transition-colors p-6 flex items-start gap-4 group" data-testid={`row-project-${p.id}`}>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display uppercase tracking-wide text-base mb-1">{p.title}</h3>
                      <p className="text-white/40 text-sm line-clamp-2">{p.description}</p>
                      {p.tags && (
                        <div className="flex gap-1.5 mt-2 flex-wrap">
                          {p.tags.split(",").map((t) => (
                            <span key={t} className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-white/15 text-white/40">{t.trim()}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors" data-testid={`link-project-${p.id}`}>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button onClick={() => deleteProject.mutate({ id: p.id })} className="text-white/20 hover:text-red-400 transition-colors" data-testid={`button-delete-project-${p.id}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Submissions Tab */}
        {tab === "submissions" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h2 className="text-xl font-display uppercase tracking-wide mb-6">Pedidos de Clientes</h2>
            {submissionsLoading ? (
              <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 bg-white/5" />)}</div>
            ) : submissions?.length === 0 ? (
              <div className="py-20 border border-white/10 flex items-center justify-center">
                <p className="text-white/30 font-mono text-sm uppercase tracking-widest">Nenhum pedido ainda</p>
              </div>
            ) : (
              <div className="space-y-4">
                {submissions?.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="border border-white/10 hover:border-white/20 transition-colors p-8" data-testid={`card-submission-${s.id}`}>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-display uppercase tracking-wide text-lg">{s.name}</h3>
                        {s.budget && <span className="text-xs font-mono text-white/40 border border-white/15 px-2 py-0.5 mt-1 inline-block">{s.budget}</span>}
                      </div>
                      <div className="flex items-center gap-1.5 text-white/30 shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-xs font-mono">{new Date(s.createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}</span>
                      </div>
                    </div>
                    <p className="text-white/60 leading-relaxed">{s.message}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Reviews Tab */}
        {tab === "reviews" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h2 className="text-xl font-display uppercase tracking-wide mb-6">Avaliações de Clientes</h2>
            {reviewsLoading ? (
              <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 bg-white/5" />)}</div>
            ) : reviews?.length === 0 ? (
              <div className="py-20 border border-white/10 flex items-center justify-center">
                <p className="text-white/30 font-mono text-sm uppercase tracking-widest">Nenhuma avaliação ainda</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews?.map((r, i) => (
                  <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className={`border transition-colors p-6 ${r.approved ? "border-white/10 hover:border-white/20" : "border-white/20 bg-white/[0.02]"}`}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display uppercase tracking-wide">{r.name}</h3>
                          {r.role && <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{r.role}</span>}
                          <span className={`text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 flex items-center gap-1 ${
                            r.approved ? "text-white/40 border border-white/15" : "text-amber-400/70 border border-amber-400/30 bg-amber-400/5"
                          }`}>
                            {r.approved ? <><Check className="w-2.5 h-2.5" />Aprovado</> : <><Clock className="w-2.5 h-2.5" />Pendente</>}
                          </span>
                        </div>
                        <StarDisplay rating={r.rating} />
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono text-white/25">
                          {new Date(r.createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                        </span>
                        {!r.approved && (
                          <button
                            onClick={() => approveReview.mutate({ id: r.id })}
                            className="text-[10px] font-mono uppercase tracking-widest border border-white/20 px-3 py-1.5 hover:bg-white hover:text-black transition-all"
                          >
                            Aprovar
                          </button>
                        )}
                        <button
                          onClick={() => deleteReview.mutate({ id: r.id })}
                          className="text-white/20 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-white/55 leading-relaxed text-sm mt-3">{r.text}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
