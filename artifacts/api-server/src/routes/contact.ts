import { Router } from "express";
import { db, contactSubmissionsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Dados inválidos", details: parsed.error.issues });
    return;
  }

  const { name, message, budget } = parsed.data;

  // Save to DB
  try {
    await db.insert(contactSubmissionsTable).values({ name, message, budget: budget ?? null });
  } catch (err) {
    req.log.error({ err }, "Failed to save contact submission");
  }

  // Send Discord notification
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (webhookUrl) {
    const discordMessage = {
      embeds: [
        {
          title: "📩 Novo pedido de orçamento!",
          color: 0xffffff,
          fields: [
            { name: "👤 Nome", value: name, inline: true },
            { name: "💬 Pedido", value: message, inline: false },
            ...(budget ? [{ name: "💰 Orçamento / Detalhes", value: budget, inline: false }] : []),
          ],
          timestamp: new Date().toISOString(),
          footer: { text: "Portfólio godzzin — Formulário de Contato" },
        },
      ],
    };

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(discordMessage),
      });
      if (!response.ok) {
        const text = await response.text();
        req.log.error({ status: response.status, body: text }, "Discord webhook error");
      }
    } catch (err) {
      req.log.error({ err }, "Failed to send Discord notification");
    }
  }

  res.json({ success: true, message: "Mensagem enviada! Entrarei em contato em breve." });
});

export default router;
