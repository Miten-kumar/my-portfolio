import { createHmac } from "crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import ClientsDetails from "@/models/Clients";
import { connectToDatabase } from "@/lib/mongodb";
import { parseContact } from "@/lib/contact";
import { site } from "@/data/site";

const HOUR_MS = 60 * 60 * 1000;
const MAX_PER_SENDER_PER_HOUR = 3;
const MAX_TOTAL_PER_HOUR = 30;

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Identifies a repeat sender without storing the IP address itself.
function hashSender(req: Request): string {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.MONGODB_URI ?? "").update(ip).digest("hex");
}

export async function POST(req: Request) {
  const parsed = parseContact(await req.json().catch(() => null));

  if (!parsed.ok) {
    return NextResponse.json({ result: false, error: parsed.error }, { status: 400 });
  }
  // Bots fill the hidden field. Answer as if it worked so they don't adapt.
  if (parsed.isBot) {
    return NextResponse.json({ result: true });
  }

  const { firstname, lastname, email, description } = parsed.data;

  try {
    await connectToDatabase();

    const senderHash = hashSender(req);
    const since = new Date(Date.now() - HOUR_MS);
    const [fromSender, total] = await Promise.all([
      ClientsDetails.countDocuments({ senderHash, createdAt: { $gte: since } }),
      ClientsDetails.countDocuments({ createdAt: { $gte: since } }),
    ]);
    if (fromSender >= MAX_PER_SENDER_PER_HOUR || total >= MAX_TOTAL_PER_HOUR) {
      return NextResponse.json(
        { result: false, error: `Too many messages right now. Please email ${site.email} instead.` },
        { status: 429 }
      );
    }

    await new ClientsDetails({ firstName: firstname, lastName: lastname, email, description, senderHash }).save();

    // Only ever send to the site owner, as plain text. Mailing the address
    // typed into the form would let anyone send email from this account.
    const inbox = process.env.EMAIL_USER || site.email;
    const name = [firstname, lastname].filter(Boolean).join(" ");
    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: inbox },
      to: inbox,
      replyTo: { name, address: email },
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${description}`,
    });

    return NextResponse.json({ result: true });
  } catch (error) {
    // Details stay in the server log; they can include connection info.
    console.error("contact_form_failed", error);
    return NextResponse.json({ result: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
