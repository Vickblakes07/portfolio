import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input", issues: parsed.error.flatten() }, { status: 400 });
    }

    // TODO: integrate your email provider here (Resend, SendGrid, Nodemailer, etc.)
    // Example with Resend:
    // await resend.emails.send({ from: "...", to: "...", subject: parsed.data.subject, html: ... });

    console.log("📬 New contact message:", parsed.data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
