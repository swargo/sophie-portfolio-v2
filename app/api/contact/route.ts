import { ipAddress } from "@vercel/functions";
import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { rateLimit } from "./rateLimit";

const FROM_ADDRESS = "Portfolio Contact <contact@sophiewargo.com>";
const MIN_TIME_ON_PAGE_MS = 2000;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fail(error: string, status = 400, headers?: HeadersInit) {
  return NextResponse.json({ error }, { status, headers });
}

export async function POST(request: NextRequest) {
  // Checked first, so floods are turned away before any other work.
  const limit = rateLimit(ipAddress(request) ?? "unknown");
  if (!limit.allowed) {
    return fail("Too many messages. Please try again in a few minutes.", 429, {
      "Retry-After": String(limit.retryAfterSeconds),
    });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.");

  const { name, email, message, honeypot, loadedAt } = body as Record<
    string,
    unknown
  >;

  // Bots fill every field; pretend it worked so they don't retry.
  if (honeypot) return NextResponse.json({ success: true });

  if (loadedAt && Date.now() - Number(loadedAt) < MIN_TIME_ON_PAGE_MS) {
    return fail("Form submitted too quickly.");
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return fail("All fields are required.");
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage)
    return fail("All fields are required.");
  if (cleanName.length > 100) return fail("Name is too long.");
  if (cleanMessage.length > 5000)
    return fail("Message is too long (5000 character limit).");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return fail("Please enter a valid email address.");
  }

  // Read per request so missing configuration fails this request, not the build.
  const apiKey = process.env.RESEND_API_KEY;
  const toAddress = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !toAddress)
    return fail("Email is not configured. Please try again later.", 500);

  const { error } = await new Resend(apiKey).emails.send({
    from: FROM_ADDRESS,
    to: [toAddress],
    replyTo: cleanEmail,
    subject: `New message from ${cleanName}`,
    html: `
      <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(cleanMessage).replace(/\n/g, "<br>")}</p>
    `,
    text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
  });

  if (error) return fail("Failed to send message. Please try again.", 500);
  return NextResponse.json({ success: true });
}
