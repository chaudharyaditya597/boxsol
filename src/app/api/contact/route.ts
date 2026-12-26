import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, product, quantity, specs, destination } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Boxsol Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || "info@boxsolindustries.com",
      replyTo: email,
      subject: `Stretch Film Enquiry — ${company || name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#172333">
          <div style="background:#101b2b;padding:24px 28px;border-radius:6px 6px 0 0">
            <h2 style="color:#28b8c7;margin:0;font-size:20px;letter-spacing:.05em">BOXSOL INDUSTRIES</h2>
            <p style="color:#8ba5ba;margin:4px 0 0;font-size:13px">New Stretch Film Enquiry</p>
          </div>
          <div style="border:1px solid #dfe6ed;border-top:0;padding:28px;border-radius:0 0 6px 6px">
            <table style="width:100%;border-collapse:collapse;font-size:14px">
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386;width:38%"><strong>Name</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6">${name}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Company</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6">${company || "—"}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Email</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6"><a href="mailto:${email}" style="color:#1395a8">${email}</a></td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Phone / WhatsApp</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6">${phone || "—"}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Product</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6">${product || "—"}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Quantity</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6">${quantity || "—"}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #eef2f6;color:#657386"><strong>Specifications</strong></td><td style="padding:10px 0;border-bottom:1px solid #eef2f6;white-space:pre-wrap">${specs || "—"}</td></tr>
              <tr><td style="padding:10px 0;color:#657386"><strong>Delivery location</strong></td><td style="padding:10px 0">${destination || "—"}</td></tr>
            </table>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
