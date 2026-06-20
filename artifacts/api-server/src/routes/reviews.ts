import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, reviewsTable } from "@workspace/db";
import { SubmitReviewBody } from "@workspace/api-zod";

const router = Router();

router.get("/reviews", async (req, res) => {
  const reviews = await db
    .select()
    .from(reviewsTable)
    .where(eq(reviewsTable.approved, true))
    .orderBy(reviewsTable.createdAt);
  res.json(reviews);
});

router.post("/reviews", async (req, res) => {
  const parsed = SubmitReviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Dados inválidos" });
    return;
  }
  const { name, role, rating, text } = parsed.data;
  await db.insert(reviewsTable).values({ name, role: role ?? null, rating, text });
  res.json({ success: true, message: "Avaliação enviada! Será publicada após aprovação." });
});

router.get("/admin/reviews", async (req, res) => {
  if (!req.session.adminEmail) { res.status(401).json({ error: "Unauthorized" }); return; }
  const reviews = await db.select().from(reviewsTable).orderBy(reviewsTable.createdAt);
  res.json(reviews);
});

router.patch("/admin/reviews/:id/approve", async (req, res) => {
  if (!req.session.adminEmail) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  const [updated] = await db.update(reviewsTable).set({ approved: true }).where(eq(reviewsTable.id, id)).returning();
  if (!updated) { res.status(404).json({ error: "Not found" }); return; }
  res.json(updated);
});

router.delete("/admin/reviews/:id", async (req, res) => {
  if (!req.session.adminEmail) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id);
  await db.delete(reviewsTable).where(eq(reviewsTable.id, id));
  res.status(204).send();
});

export default router;
