import { NextResponse } from "next/server";
import { z } from "zod";
import { COMPANY_INFO } from "@/lib/constants";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(100, "Company name must be under 100 characters.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  website: z.string().max(200).optional().or(z.literal("")),
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const ipSubmissions = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function pruneMapEntries(map: Map<string, number>, maxAgeMs: number, now: number) {
  for (const [key, timestamp] of map.entries()) {
    if (now - timestamp > maxAgeMs) map.delete(key);
  }
}

function pruneIpSubmissions(now: number) {
  for (const [key, timestamps] of ipSubmissions.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipSubmissions.delete(key);
    } else {
      ipSubmissions.set(key, active);
    }
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, company, message, website } = parsed.data;

  // Honeypot check: quietly discard likely bot submissions
  if (website && website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  const now = Date.now();
  const ip = getClientIp(request);

  // Per-IP sliding-window rate limit (best-effort in single runtime instance)
  pruneIpSubmissions(now);
  const history = ipSubmissions.get(ip) || [];
  if (history.length >= RATE_LIMIT_MAX_REQUESTS) {
    return NextResponse.json(
      {
        error:
          "Too many inquiries sent recently. Please wait a few minutes or email us directly.",
      },
      { status: 429 }
    );
  }

  // Prevent rapid duplicate submissions of the same inquiry
  pruneMapEntries(recentFingerprints, DUPLICATE_WINDOW_MS, now);
  const fingerprint = `${email.toLowerCase()}::${message.toLowerCase()}`;
  const lastSentAt = recentFingerprints.get(fingerprint);
  if (lastSentAt && now - lastSentAt < DUPLICATE_WINDOW_MS) {
    return NextResponse.json(
      {
        error:
          "This exact message was already submitted recently. Please wait before sending again.",
      },
      { status: 429 }
    );
  }

  // Server-only environment variables (never exposed to frontend code)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "NEXA DIGITAL <onboarding@resend.dev>";

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        code: "EMAIL_NOT_CONFIGURED",
        error: `Online email delivery is not configured yet on this deployment. Please email us directly at ${COMPANY_INFO.email}.`,
      },
      { status: 503 }
    );
  }

  const safeSubjectName = sanitizeHeaderValue(name);
  const safeSubjectCompany = company ? sanitizeHeaderValue(company) : "";
  const subject = `New Inquiry from ${safeSubjectName}${
    safeSubjectCompany ? ` (${safeSubjectCompany})` : ""
  }`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = company ? escapeHtml(company) : "Not provided";
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || "Not provided"}`,
          "",
          "Message:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #18181b;">
            <h2 style="margin-bottom: 12px;">New Project Inquiry — NEXA DIGITAL</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Company:</strong> ${safeCompany}</p>
            <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend API error:", emailResponse.status, errorText);
      return NextResponse.json(
        {
          error: `We could not deliver your message right now. Please email us directly at ${COMPANY_INFO.email}.`,
        },
        { status: 502 }
      );
    }

    history.push(now);
    ipSubmissions.set(ip, history);
    recentFingerprints.set(fingerprint, now);

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been sent. We will reply to your email soon.",
    });
  } catch (error) {
    console.error("Contact API submission error:", error);
    return NextResponse.json(
      {
        error: `A network error prevented sending your message. Please email us directly at ${COMPANY_INFO.email}.`,
      },
      { status: 500 }
    );
  }
}
