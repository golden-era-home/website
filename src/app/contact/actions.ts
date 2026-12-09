"use server";

import { Resend } from "resend";

import { enquiryLabel } from "@/content/properties";
import { emails, phones } from "@/content/site";
import { HUB_OPTIONS, TIME_OPTIONS, readRequired, readSubmitted, validateBooking, type BookingState } from "@/lib/booking";

const SENT: BookingState = { status: "success", message: "Thank you. Your inspection request has been received." };

const UNAVAILABLE: BookingState = {
  status: "error",
  message: `We couldn't send your request just now. Please call ${phones[0].display} or email ${emails.primary}, and we'll book your inspection directly.`,
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** BOOKING_TO_EMAIL may list several addresses separated by commas; by default requests go to both site addresses. */
function recipients(): string[] {
  const configured = (process.env.BOOKING_TO_EMAIL ?? "").split(",").map((address) => address.trim()).filter(Boolean);
  return configured.length > 0 ? configured : [emails.primary, emails.secondary];
}

/** Server Action behind the booking form. Validates again on the server and emails the sales team. */
export async function requestInspection(_previous: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot: people never see this field, so anything in it came from a bot. Pretend it worked.
  if (String(formData.get("company") ?? "").trim()) return SENT;

  // Failed submissions carry the values back, so a browser without JavaScript can refill the form.
  const values = readSubmitted(formData);
  const unavailable: BookingState = { ...UNAVAILABLE, values };

  const required = readRequired(formData);
  const fieldErrors = validateBooking(required);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const hub = HUB_OPTIONS.find((option) => option.value === text("hub"))?.label ?? "Not specified";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(text("date")) ? text("date") : "Not specified";
  const time = TIME_OPTIONS.find((option) => option === text("time")) ?? "Not specified";
  const message = text("message").slice(0, 2000) || "None";

  const rows: [string, string][] = [
    ["Name", required.name],
    ["Phone / WhatsApp", required.phone],
    ["Email", required.email],
    ["Interested in", enquiryLabel(required.interest)],
    ["Preferred location", hub],
    ["Preferred date", date],
    ["Preferred time", time],
    ["Message", message],
  ];

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[booking] RESEND_API_KEY is not set, so this request was logged instead of emailed:", Object.fromEntries(rows));
      return SENT;
    }
    console.error("[booking] RESEND_API_KEY is not configured; inspection request could not be sent.");
    return unavailable;
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.BOOKING_FROM_EMAIL ?? "Golden Era Website <bookings@goldenerahomeproperties.com>",
      to: recipients(),
      replyTo: required.email,
      subject: `Inspection request: ${required.name} · ${enquiryLabel(required.interest)}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2 style="font-family:sans-serif">New inspection request</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
        .map(
          ([label, value]) =>
            `<tr><th style="text-align:left;padding:6px 16px 6px 0;vertical-align:top">${label}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
        )
        .join("")}</table>`,
    });
    if (error) {
      console.error("[booking] Resend rejected the email:", error);
      return unavailable;
    }
  } catch (error) {
    console.error("[booking] Sending failed:", error);
    return unavailable;
  }

  return SENT;
}
