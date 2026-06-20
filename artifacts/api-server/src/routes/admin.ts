import { Router, type RequestHandler } from "express";
import { db, contactSubmissionsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

const requireAdmin: RequestHandler = (req, res, next) => {
  if (!req.session.adminEmail) {
    res.status(401).json({ error: "Não autorizado" });
    return;
  }
  next();
};

router.get("/admin/submissions", requireAdmin, async (req, res) => {
  try {
    const submissions = await db
      .select()
      .from(contactSubmissionsTable)
      .orderBy(desc(contactSubmissionsTable.createdAt));
    res.json(submissions.map((s) => ({ ...s, createdAt: s.createdAt.toISOString() })));
  } catch (err) {
    req.log.error({ err }, "Failed to list submissions");
    res.status(500).json({ error: "Erro interno" });
  }
});

export default router;
