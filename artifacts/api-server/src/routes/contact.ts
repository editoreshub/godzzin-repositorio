import { Router } from "express";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

// POST /contact — submit quote request and notify via Discord webhook
router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid body", details: parsed.error.issues });
    return;
  }

  const { name, message, budget } = parsed.data;
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    req.log.warn("DISCORD_WEBHOOK_URL not set — skipping notification");
    res.json({ success: true, message: "Mensagem recebida! Entraremos em contato em breve." });
    return;
  }

  const discordMessage = {
    embeds: [
      {
        title: "📩 Novo pedido de orçamento!",
        color: 0xffffff,
        fields: [
          { name: "👤 Nome", value: name, inline: true },
          { name: "💬 Pedido", value: message, inline: false },
          ...(budget ? [{ name: "💰 Orçamento / Detalhes extras", value: budget, inline: false }] : []),
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "Portfólio Dev — Formulário de Contato" },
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
      res.status(500).json({ success: false, message: "Erro ao enviar notificação. Tente novamente." });
      return;
    }

    res.json({ success: true, message: "Mensagem enviada com sucesso! Entraremos em contato em breve." });
  } catch (err) {
    req.log.error({ err }, "Failed to send Discord notification");
    res.status(500).json({ success: false, message: "Erro de conexão. Tente novamente." });
  }
});

export default router;
