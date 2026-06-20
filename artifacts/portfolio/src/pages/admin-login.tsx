import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useLogin } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Senha obrigatória"),
});

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        if (data.success) {
          navigate("/admin/dashboard");
        } else {
          toast({ variant: "destructive", title: "Credenciais inválidas" });
        }
      },
      onError: () => {
        toast({ variant: "destructive", title: "Email ou senha incorretos" });
      },
    },
  });

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: z.infer<typeof schema>) => loginMutation.mutate({ data });

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="mb-12 text-center">
          <a href="/" className="font-display text-4xl font-bold tracking-tighter mb-2 inline-block">
            g<span className="text-white/20">.</span>
          </a>
          <p className="text-xs font-mono uppercase tracking-widest text-white/30 mt-3">Painel Admin</p>
        </div>

        <div className="border border-white/10 p-10">
          <h1 className="text-2xl font-display uppercase tracking-wide mb-8">Entrar</h1>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none py-5"
                      placeholder="admin@email.com"
                      {...field}
                      data-testid="input-admin-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-mono uppercase tracking-widest text-white/50">Senha</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      className="bg-transparent border-white/15 focus-visible:ring-white/30 rounded-none py-5"
                      placeholder="••••••••"
                      {...field}
                      data-testid="input-admin-password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full bg-white text-black hover:bg-white/90 rounded-none uppercase font-mono tracking-widest h-12"
                data-testid="button-admin-login"
              >
                {loginMutation.isPending ? "Entrando..." : "Entrar"}
              </Button>
            </form>
          </Form>
        </div>

        <p className="text-center text-white/20 text-xs font-mono mt-6">
          <a href="/" className="hover:text-white/50 transition-colors">← Voltar ao portfólio</a>
        </p>
      </motion.div>
    </div>
  );
}
