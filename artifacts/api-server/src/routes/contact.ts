import { Router } from "express";
import { db, contactSubmissionsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";
import { sendMail } from "../lib/mailer";

const router = Router();

const NOTIFY_EMAIL = process.env.ADMIN_EMAIL ?? "";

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

  // Send email notification
  const emailHtml = `
    <div style="background:#000;color:#fff;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;padding:40px;max-width:600px;margin:0 auto;">
      <div style="border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:24px;margin-bottom:32px;">
        <h1 style="font-size:28px;font-weight:700;letter-spacing:-1px;margin:0;">portfolio-godzzin</h1>
        <p style="color:rgba(255,255,255,0.4);font-size:11px;letter-spacing:3px;text-transform:uppercase;margin:8px 0 0;">Novo pedido de orçamento</p>
      </div>

      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);width:120px;">
            <span style="color:rgba(255,255,255,0.4);font-size:10px;letter-spacing:2px;text-transform:uppercase;">Nome</span>
          </td>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <strong style="font-size:16px;">${name}</strong>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);vertical-align:top;">
            <span style="color:rgba(255,255,255,0.4);font-size:10px;letter-spacing:2px;text-transform:uppercase;">Pedido</span>
          </td>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <p style="margin:0;line-height:1.6;color:rgba(255,255,255,0.8);">${message.replace(/\n/g, "<br>")}</p>
          </td>
        </tr>
        ${budget ? `
        <tr>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);vertical-align:top;">
            <span style="color:rgba(255,255,255,0.4);font-size:10px;letter-spacing:2px;text-transform:uppercase;">Orçamento</span>
          </td>
          <td style="padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <p style="margin:0;color:rgba(255,255,255,0.8);">${budget}</p>
          </td>
        </tr>` : ""}
      </table>

      <div style="margin-top:40px;padding:24px;border:1px solid rgba(255,255,255,0.1);">
        <p style="margin:0;color:rgba(255,255,255,0.5);font-size:12px;line-height:1.6;">
          Recebido em ${new Date().toLocaleString("pt-BR", { dateStyle: "full", timeStyle: "short" })}.<br>
          Acesse o painel admin para ver todos os pedidos.
        </p>
      </div>

      <p style="margin-top:32px;color:rgba(255,255,255,0.2);font-size:10px;letter-spacing:2px;text-transform:uppercase;">
        © ${new Date().getFullYear()} portfolio-godzzin
      </p>
    </div>
  `;

  const [emailSent] = await Promise.allSettled([
    sendMail({
      to: NOTIFY_EMAIL,
      subject: `[portfolio-godzzin] Novo pedido de ${name}`,
      html: emailHtml,
    }),
  ]);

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
          footer: { text: "portfolio-godzzin — Formulário de Contato" },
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

  req.log.info({ emailSent: emailSent.status === "fulfilled" ? emailSent.value : false }, "Contact submission processed");
  res.json({ success: true, message: "Mensagem enviada! Entrarei em contato em breve." });
});

export default router;
