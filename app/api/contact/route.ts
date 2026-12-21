import { NextResponse } from "next/server";
import { COMPANY_INFO } from "@/lib/constants";
import { contactFormSchema } from "@/lib/validation/contact";
import {
  buildInquiryNotificationEmail,
  buildClientAcknowledgementEmail,
} from "@/lib/email/templates";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const RESEND_TIMEOUT_MS = 10_000;

const ipSubmissions = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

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

async function sendViaResend(
  apiKey: string,
  payload: Record<string, unknown>
): Promise<Response> {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
  });
}

function isTimeoutError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "TimeoutError" || error.name === "AbortError")
  );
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

  const parsed = contactFormSchema.safeParse(body);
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

  // Client auto-acknowledgement is strictly OFF by default until a verified
  // custom sending domain is configured in Resend.
  const enableClientAck =
    process.env.ENABLE_CLIENT_ACK?.trim().toLowerCase() === "true";

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        code: "EMAIL_NOT_CONFIGURED",
        error: `Online email delivery is not configured yet on this deployment. Please email us directly at ${COMPANY_INFO.email}.`,
      },
      { status: 503 }
    );
  }

  const notification = buildInquiryNotificationEmail({
    name,
    email,
    company: company || undefined,
    message,
    submittedAt: new Date(now),
  });

  try {
    const emailResponse = await sendViaResend(resendApiKey, {
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: notification.subject,
      text: notification.text,
      html: notification.html,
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

    // Optional client acknowledgement (disabled by default; fails gracefully)
    if (enableClientAck) {
      try {
        const ack = buildClientAcknowledgementEmail({ name });
        const ackResponse = await sendViaResend(resendApiKey, {
          from: fromEmail,
          to: [email],
          reply_to: toEmail,
          subject: ack.subject,
          text: ack.text,
          html: ack.html,
        });
        if (!ackResponse.ok) {
          const ackError = await ackResponse.text();
          console.warn(
            "Client acknowledgement email failed:",
            ackResponse.status,
            ackError
          );
        }
      } catch (ackError) {
        console.warn("Client acknowledgement email error:", ackError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been sent. We will reply to your email soon.",
    });
  } catch (error) {
    if (isTimeoutError(error)) {
      console.error("Contact API timeout after", RESEND_TIMEOUT_MS, "ms");
      return NextResponse.json(
        {
          error: `The email service timed out. Please try again shortly or email us directly at ${COMPANY_INFO.email}.`,
        },
        { status: 504 }
      );
    }

    console.error("Contact API submission error:", error);
    return NextResponse.json(
      {
        error: `A network error prevented sending your message. Please email us directly at ${COMPANY_INFO.email}.`,
      },
      { status: 500 }
    );
  }
}
