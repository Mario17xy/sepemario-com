// Vercel Serverless Function — Direct Contact Form Delivery via Resend
// Zero external dependencies (uses Node.js native fetch)

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildAutoReply(lang, name) {
  const safeName = escapeHtml(name);
  const copy = {
    it: {
      subject: "Richiesta ricevuta — Mario Sepe | Digital & Tourism Strategy",
      greeting: `Ciao ${safeName},`,
      body1:
        "grazie per avermi scritto tramite <strong>sepemario.com</strong>. Ho ricevuto correttamente la tua richiesta.",
      body2:
        "Analizzerò le informazioni che mi hai inviato e ti risponderò personalmente via e-mail entro <strong>24 ore lavorative</strong> con una valutazione concreta.",
      sign: "A presto,",
      role: "Web Strategy, Social Media Management &amp; Turismo Digitale (OLTA) · Napoli"
    },
    en: {
      subject: "Inquiry received — Mario Sepe | Digital & Tourism Strategy",
      greeting: `Hi ${safeName},`,
      body1:
        "thank you for reaching out via <strong>sepemario.com</strong>. Your inquiry has been safely received.",
      body2:
        "I will review your details and reply personally by email within <strong>24 business hours</strong> with clear, actionable feedback.",
      sign: "Best regards,",
      role: "Web Strategy, Social Media Management &amp; Tourism Tech (OLTA) · Naples, Italy"
    },
    es: {
      subject: "Solicitud recibida — Mario Sepe | Digital & Tourism Strategy",
      greeting: `Hola ${safeName},`,
      body1:
        "gracias por escribirme a través de <strong>sepemario.com</strong>. He recibido correctamente tu solicitud.",
      body2:
        "Revisaré los detalles que me has enviado y te responderé personalmente por correo electrónico en menos de <strong>24 horas laborables</strong>.",
      sign: "Un saludo,",
      role: "Estrategia Web, Social Media Management y Turismo Digital (OLTA) · Nápoles"
    }
  };

  const c = copy[lang] || copy.it;

  const html = `<!DOCTYPE html>
<html lang="${lang || "it"}">
<body style="margin:0;padding:24px;background-color:#FAF8F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;">
    <tr>
      <td style="background:#0E1525;padding:24px 32px;border-bottom:3px solid #A6834B;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="vertical-align:middle;">
              <img src="https://sepemario.com/assets/ms-logo-champagne.png" alt="MS" height="34" style="display:block;border:0;">
            </td>
            <td align="right" style="vertical-align:middle;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#C8A97E;font-weight:700;">
              DIGITAL &amp; TOURISM STRATEGY
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:32px;font-size:15px;line-height:1.68;color:#334155;">
        <p style="margin:0 0 16px;font-size:16px;color:#0F172A;font-weight:600;">${c.greeting}</p>
        <p style="margin:0 0 14px;">${c.body1}</p>
        <p style="margin:0 0 24px;">${c.body2}</p>
        <p style="margin:0 0 4px;color:#0F172A;">${c.sign}</p>
        <p style="margin:0;font-size:16px;font-weight:700;color:#0F172A;">Mario Sepe</p>
        <p style="margin:4px 0 0;font-size:12.5px;color:#64748B;">${c.role}</p>
      </td>
    </tr>
    <tr>
      <td style="background:#F2EDE4;padding:16px 32px;font-size:12px;color:#64748B;border-top:1px solid #E2E8F0;">
        <a href="https://sepemario.com" style="color:#0E4194;text-decoration:none;font-weight:600;">sepemario.com</a>
        &nbsp;·&nbsp;
        <a href="https://www.instagram.com/mario17x" style="color:#475569;text-decoration:none;">Instagram @mario17x</a>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `${c.greeting.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, (m) => ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" }[m]))}`,
    "",
    c.body1.replace(/<[^>]+>/g, ""),
    c.body2.replace(/<[^>]+>/g, ""),
    "",
    c.sign,
    "Mario Sepe",
    c.role.replace(/&amp;/g, "&"),
    "https://sepemario.com · Instagram @mario17x"
  ].join("\n");

  return { subject: c.subject, html, text };
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = String(process.env.RESEND_API_KEY || "").trim();
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable");
    return res.status(500).json({ error: "Server email configuration missing" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
  }
  body = body || {};

  // Honeypot spam trap
  if (body._honey) {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || "").trim().slice(0, 150);
  const email = String(body.email || "").trim().slice(0, 150);
  const sector = String(body.sector || "Non specificato").trim().slice(0, 120);
  const url = String(body.url || "Non indicato").trim().slice(0, 300);
  const message = String(body.message || "Richiesta informazioni / consulenza").trim().slice(0, 3000);
  const consent = Boolean(body.privacy_consent);
  const lang = ["it", "en", "es"].includes(body.lang) ? body.lang : "it";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !email || !emailRegex.test(email) || !consent) {
    return res.status(400).json({ error: "Missing or invalid required fields" });
  }

  const notifyHtml = `<!DOCTYPE html>
<html lang="it">
<body style="margin:0;padding:24px;background-color:#FAF8F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;">
    <tr>
      <td style="background:#0E1525;padding:20px 28px;border-bottom:3px solid #0E4194;">
        <div style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#C8A97E;font-weight:700;margin-bottom:4px;">Nuova Richiesta · sepemario.com</div>
        <div style="font-size:20px;font-weight:700;color:#FFFFFF;">${escapeHtml(name)}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:26px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#64748B;width:140px;font-weight:600;">Nome / Attività</td>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#0F172A;font-weight:600;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-weight:600;">E-mail Cliente</td>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;"><a href="mailto:${escapeHtml(email)}" style="color:#0E4194;font-weight:600;text-decoration:none;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-weight:600;">Settore</td>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#0F172A;">${escapeHtml(sector)}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-weight:600;">Sito / Social</td>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#0F172A;">${escapeHtml(url)}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-weight:600;">Lingua Sito</td>
            <td style="padding:9px 0;border-bottom:1px solid #E2E8F0;color:#0F172A;text-transform:uppercase;">${escapeHtml(lang)}</td>
          </tr>
          <tr>
            <td style="padding:12px 0 4px;color:#64748B;font-weight:600;vertical-align:top;">Messaggio</td>
            <td style="padding:12px 0 4px;color:#1E293B;line-height:1.6;white-space:pre-line;">${escapeHtml(message)}</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="background:#F8FAFC;padding:14px 28px;font-size:12px;color:#64748B;border-top:1px solid #E2E8F0;">
        Consenso Privacy GDPR accettato (/privacy) · Clicca "Rispondi" in Gmail per rispondere direttamente a ${escapeHtml(email)}.
      </td>
    </tr>
  </table>
</body>
</html>`;

  const notifyText = [
    `Nuova richiesta da sepemario.com`,
    `Nome / Attività: ${name}`,
    `E-mail: ${email}`,
    `Settore: ${sector}`,
    `Sito / Social: ${url}`,
    `Lingua: ${lang.toUpperCase()}`,
    `Messaggio:\n${message}`,
    `\nConsenso Privacy GDPR: Accettato (/privacy)`
  ].join("\n");

  try {
    // 1. Send authenticated lead notification to Mario
    const notifyRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Mario Sepe Website <contatti@sepemario.com>",
        to: ["sepemario1993@gmail.com"],
        reply_to: email,
        subject: `Nuova richiesta da sepemario.com — ${name}`,
        html: notifyHtml,
        text: notifyText
      })
    });

    if (!notifyRes.ok) {
      const errDetail = await notifyRes.text();
      console.error("Resend notify error:", notifyRes.status, errDetail);
      let detail = "Unknown upstream error";
      try {
        const parsed = JSON.parse(errDetail);
        detail = parsed.message || parsed.name || detail;
      } catch {}
      return res.status(502).json({
        error: "Failed to deliver email",
        resendStatus: notifyRes.status,
        detail
      });
    }

    // 2. Send branded confirmation email to client (non-blocking if it fails)
    try {
      const auto = buildAutoReply(lang, name);
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Mario Sepe <contatti@sepemario.com>",
          to: [email],
          reply_to: "sepemario1993@gmail.com",
          subject: auto.subject,
          html: auto.html,
          text: auto.text
        })
      });
    } catch (autoErr) {
      console.warn("Auto-reply skipped:", autoErr);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Unexpected error sending email:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
