import { Router } from "express";
import { LoginBody } from "@workspace/api-zod";

const router = Router();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

router.post("/auth/login", (req, res) => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Dados inválidos" });
    return;
  }
  const { email, password } = parsed.data;
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    res.status(401).json({ success: false, message: "Credenciais inválidas" });
    return;
  }
  req.session.adminEmail = email;
  res.json({ success: true, message: "Login realizado com sucesso" });
});

router.post("/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: "Logout realizado" });
  });
});

router.get("/auth/me", (req, res) => {
  if (req.session.adminEmail) {
    res.json({ authenticated: true, email: req.session.adminEmail });
  } else {
    res.json({ authenticated: false });
  }
});

export default router;
