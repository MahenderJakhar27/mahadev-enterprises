import nodemailer from "nodemailer";
import { business } from "@/config/business";
import { products } from "@/data/products";
import {
  enquiryLines,
  fieldNames,
  validateEnquiry,
  type EnquiryValues,
} from "@/lib/enquiry-form";

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

export async function POST(request: Request) {
  // Browsers only allow JSON posts from this website's own pages.
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail("unsupported", 415);

  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return fail("invalid", 400);
  }

  // Hidden field that people never see. Only spam bots fill it in.
  if (body.website) return Response.json({ ok: true });

  const values = Object.fromEntries(
    fieldNames.map((k) => {
      const value = typeof body[k] === "string" ? body[k].trim() : "";
      // Only the message may span several lines.
      return [k, k === "message" ? value : value.replace(/\s+/g, " ")];
    }),
  ) as EnquiryValues;
  if (Object.keys(validateEnquiry(values)).length) return fail("invalid", 400);

  const { SMTP_USER, SMTP_PASS, SMTP_HOST, SMTP_PORT, ENQUIRY_TO } =
    process.env;
  const to = ENQUIRY_TO || business.email || SMTP_USER;
  if (!SMTP_USER || !SMTP_PASS || !to) {
    console.error("Enquiry not sent: set SMTP_USER and SMTP_PASS.");
    return fail("not-configured", 503);
  }

  const port = Number(SMTP_PORT) || 465;
  const listing = products.find((p) => p.name === values.product)?.url;
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        from: { name: `${business.name} website`, address: SMTP_USER },
        to,
        replyTo: values.email || undefined,
        subject: `Enquiry: ${values.product} from ${values.name}`,
        text: [...enquiryLines(values), listing && `\nListing: ${listing}`]
          .filter(Boolean)
          .join("\n"),
      });
  } catch (error) {
    console.error(
      "Enquiry not sent:",
      error instanceof Error ? error.message : error,
    );
    return fail("send-failed", 502);
  }
  return Response.json({ ok: true });
}
