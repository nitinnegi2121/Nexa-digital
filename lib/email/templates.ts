import { COMPANY_INFO, SITE_URL } from "@/lib/constants";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

interface InquiryEmailInput {
  name: string;
  email: string;
  company?: string;
  message: string;
  submittedAt: Date;
}

function formatTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date) + " IST";
}

export function buildInquiryNotificationEmail(input: InquiryEmailInput) {
  const { name, email, company, message, submittedAt } = input;
  const safeSubjectName = sanitizeHeaderValue(name);
  const safeSubjectCompany = company ? sanitizeHeaderValue(company) : "";
  const subject = `New Inquiry from ${safeSubjectName}${
    safeSubjectCompany ? ` (${safeSubjectCompany})` : ""
  }`;

  const timestamp = formatTimestamp(submittedAt);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMailtoHref = encodeURIComponent(email);
  const safeReplySubject = encodeURIComponent(`Re: Your inquiry to ${COMPANY_INFO.name}`);
  const safeCompany = company ? escapeHtml(company) : "Not provided";
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const text = [
    `New Project Inquiry — ${COMPANY_INFO.name}`,
    `Received: ${timestamp}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    "",
    "Message:",
    message,
    "",
    "---",
    `Sent from the contact form on ${SITE_URL}/contact`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f4f8;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f4f8;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e4ec;">
            <tr>
              <td style="background:linear-gradient(100deg,#120d24 0%,#4c1d95 65%,#7c3aed 100%);padding:24px 28px;">
                <p style="margin:0 0 6px 0;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#ddd6fe;">
                  ${COMPANY_INFO.name}
                </p>
                <h1 style="margin:0;font-size:21px;line-height:1.3;font-weight:700;color:#ffffff;">
                  New Project Inquiry
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8f7fc;border:1px solid #eceaf6;border-radius:10px;margin-bottom:22px;">
                  <tr>
                    <td style="padding:10px 16px;font-size:12px;font-weight:600;color:#6b7280;width:110px;border-bottom:1px solid #eceaf6;">Name</td>
                    <td style="padding:10px 16px;font-size:14px;color:#18181b;font-weight:600;border-bottom:1px solid #eceaf6;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px;font-size:12px;font-weight:600;color:#6b7280;border-bottom:1px solid #eceaf6;">Email</td>
                    <td style="padding:10px 16px;font-size:14px;border-bottom:1px solid #eceaf6;">
                      <a href="mailto:${safeMailtoHref}" style="color:#6d28d9;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px;font-size:12px;font-weight:600;color:#6b7280;border-bottom:1px solid #eceaf6;">Company</td>
                    <td style="padding:10px 16px;font-size:14px;color:#18181b;border-bottom:1px solid #eceaf6;">${safeCompany}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px;font-size:12px;font-weight:600;color:#6b7280;">Received</td>
                    <td style="padding:10px 16px;font-size:13px;color:#3f3f46;">${escapeHtml(timestamp)}</td>
                  </tr>
                </table>

                <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#6b7280;">
                  Project Details
                </p>
                <div style="padding:16px 18px;background-color:#ffffff;border:1px solid #e4e4ec;border-radius:10px;font-size:14px;line-height:1.65;color:#18181b;">
                  ${safeMessage}
                </div>

                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
                  <tr>
                    <td style="border-radius:8px;background-color:#7c3aed;">
                      <a href="mailto:${safeMailtoHref}?subject=${safeReplySubject}" style="display:inline-block;padding:11px 22px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">
                        Reply to ${safeName}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#fafafc;border-top:1px solid #eceaf6;font-size:12px;color:#71717a;">
                Submitted via <a href="${SITE_URL}/contact" style="color:#6d28d9;text-decoration:none;">${SITE_URL}/contact</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export function buildClientAcknowledgementEmail(input: { name: string }) {
  const safeFirstName = escapeHtml(input.name.trim().split(/\s+/)[0] || input.name);
  const subject = `We received your inquiry — ${COMPANY_INFO.name}`;

  const text = [
    `Hi ${input.name.trim().split(/\s+/)[0] || input.name},`,
    "",
    `Thanks for reaching out to ${COMPANY_INFO.name}. We have received your message and will review the details shortly.`,
    "",
    "If you need to add extra context or share reference links, reply directly to this email.",
    "",
    "Best regards,",
    COMPANY_INFO.name,
    SITE_URL,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f4f8;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f4f8;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e4ec;">
            <tr>
              <td style="background:linear-gradient(100deg,#120d24 0%,#4c1d95 65%,#7c3aed 100%);padding:22px 28px;">
                <p style="margin:0;font-size:13px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">
                  ${COMPANY_INFO.name}
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 14px 0;font-size:20px;color:#18181b;">
                  Thanks for getting in touch, ${safeFirstName}
                </h1>
                <p style="margin:0 0 14px 0;font-size:14.5px;line-height:1.65;color:#3f3f46;">
                  We have received your project inquiry and will review your details carefully before following up by email.
                </p>
                <p style="margin:0 0 22px 0;font-size:14.5px;line-height:1.65;color:#3f3f46;">
                  If you would like to share additional links or notes, feel free to reply directly to this message or write to
                  <a href="mailto:${COMPANY_INFO.email}" style="color:#6d28d9;text-decoration:none;">${COMPANY_INFO.email}</a>.
                </p>
                <p style="margin:0;font-size:14px;color:#18181b;">
                  Best regards,<br />
                  <strong>${COMPANY_INFO.name}</strong>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 28px;background-color:#fafafc;border-top:1px solid #eceaf6;font-size:12px;color:#71717a;">
                <a href="${SITE_URL}" style="color:#6d28d9;text-decoration:none;">${SITE_URL}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
