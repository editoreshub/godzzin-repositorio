import { Resend } from "resend";
import { logger } from "./logger";

export interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendMail(opts: MailOptions): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    logger.warn("RESEND_API_KEY not set — skipping email notification");
    return false;
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "portfolio-godzzin <onboarding@resend.dev>",
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
    });

    if (error) {
      logger.error({ error }, "Resend API error");
      return false;
    }

    logger.info({ to: opts.to, subject: opts.subject }, "Email sent via Resend");
    return true;
  } catch (err) {
    logger.error({ err }, "Failed to send email via Resend");
    return false;
  }
}
