import ClientsDetails from "@/models/Clients";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectToDatabase } from "@/lib/mongodb";
import { site } from "@/data/site";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function GET() {
  try {
    await connectToDatabase();
    return NextResponse.json({ result: true });
  } catch (error) {
    return NextResponse.json({ result: false, error: (error as Error).message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { firstname, lastname, email, description } = await req.json();

    if (!firstname || !email || !description) {
      return NextResponse.json({ result: false, error: "Missing required fields" }, { status: 400 });
    }

    await connectToDatabase();
    const clientDetails = new ClientsDetails({
      firstName: firstname,
      lastName: lastname,
      email: email,
      description: description,
    });
    await clientDetails.save();

    const senderEmail = process.env.EMAIL_USER || "mitenpatel1210@gmail.com";
    const portfolioUrl = "https://my-portfolio-two-tawny-14.vercel.app/";

    const mailOptions = {
      from: `"Miten Patel" <${senderEmail}>`,
      to: email || senderEmail,
      cc: senderEmail,
      subject: `Thanks for reaching out, ${firstname}!`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="color-scheme" content="light" />
          <meta name="supported-color-schemes" content="light" />
          <meta name="x-apple-disable-message-reformatting" />
          <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
          <title>Thanks for reaching out, ${firstname}!</title>
        </head>
        <body style="margin:0; padding:0; background:#e2e5ea;">
        <div style="display:none; max-height:0; overflow:hidden; opacity:0; font-size:1px; line-height:1px; color:#e2e5ea;">
          Thanks for reaching out — I've received your message and will get back to you within 1&ndash;2 business days.
          &#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
        </div>
        <div style="background:#e2e5ea; padding:40px 16px; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif;">
          <table role="presentation" border="0" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; margin:0 auto; border-collapse:separate;">
            <tr>
              <td style="background:#f1f3f6; border-radius:26px; padding:44px 40px 36px; border:1px solid #d6dae1; box-shadow:-10px -10px 24px #ffffff, 12px 12px 28px #c7cbd1;">

                <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:0 auto 22px;">
                  <tr>
                    <td style="background:#f1f3f6; border-radius:999px; padding:8px 18px; box-shadow:inset -4px -4px 8px #ffffff, inset 4px 4px 8px #c7cbd1;">
                      <span style="font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif; font-size:11px; letter-spacing:1.5px; color:#ff1e73; font-weight:700; text-transform:uppercase; white-space:nowrap;">&#9679;&nbsp; Message Received</span>
                    </td>
                  </tr>
                </table>

                <h1 style="margin:0 0 28px; text-align:center; font-size:24px; font-weight:600; color:#1c1c22;">Thank You for Reaching Out</h1>

                <div style="text-align:left;">
                  <p style="margin:0 0 14px; font-size:15px; font-weight:600; color:#1c1c22;">Dear ${firstname},</p>
                  <p style="margin:0 0 22px; font-size:15px; line-height:1.75; color:#585e6a;">
                    Thank you for getting in touch — I truly appreciate you taking the time to reach out.
                    Here's a copy of your message:
                  </p>

                  <table role="presentation" border="0" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;">
                    <tr>
                      <td style="background:#e3e6ec; border-radius:16px; padding:18px 22px; box-shadow:inset 4px 4px 9px #c7cbd1, inset -3px -3px 7px #ffffff;">
                        <span style="display:block; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif; font-size:10px; letter-spacing:1px; color:#8a8f99; text-transform:uppercase; margin-bottom:8px;">Your message</span>
                        <p style="margin:0; font-size:15px; line-height:1.6; color:#1c1c22; font-style:italic;">&ldquo;${description}&rdquo;</p>
                      </td>
                    </tr>
                  </table>

                  <p style="margin:0 0 30px; font-size:15px; line-height:1.75; color:#585e6a;">
                    I'll review it and get back to you within 1&ndash;2 business days. In the meantime, feel free
                    to explore more of my work below.
                  </p>
                </div>

                <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:0 auto 4px;">
                  <tr>
                    <td style="border-radius:999px; background-color:#ff1e73; background-image:linear-gradient(135deg, #ff1e73, #d10f5c); box-shadow:0 10px 22px rgba(255,30,115,0.35);">
                      <a href="${portfolioUrl}" style="display:inline-block; padding:15px 34px; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none; border-radius:999px;">View My Portfolio &rarr;</a>
                    </td>
                  </tr>
                </table>

                <div style="height:1px; background:#c7cbd1; opacity:0.5; margin:34px 0 26px;"></div>

                <div style="text-align:center;">
                  <p style="margin:0 0 2px; font-size:14px; font-weight:700; color:#1c1c22;">${site.name}</p>
                  <p style="margin:0 0 16px; font-size:12.5px; color:#8a8f99;">${site.role}</p>

                  <p style="margin:0 0 18px; font-size:13px; color:#585e6a;">
                    <a href="tel:${site.phoneHref.replace("tel:", "")}" style="color:#585e6a; text-decoration:none;">${site.phone}</a>
                    &nbsp;&middot;&nbsp;
                    <a href="mailto:${senderEmail}" style="color:#ff1e73; text-decoration:none;">${senderEmail}</a>
                  </p>

                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 18px;">
                    <tr>
                      <td width="34" height="34" align="center" valign="middle" style="width:34px; height:34px; background-color:#f1f3f6; border-radius:50%; box-shadow:-3px -3px 6px #ffffff, 3px 3px 7px #c7cbd1;">
                        <a href="${site.social.github}" style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.02em; color:#8a8f99; text-decoration:none; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif;">GH</a>
                      </td>
                      <td width="8">&nbsp;</td>
                      <td width="34" height="34" align="center" valign="middle" style="width:34px; height:34px; background-color:#f1f3f6; border-radius:50%; box-shadow:-3px -3px 6px #ffffff, 3px 3px 7px #c7cbd1;">
                        <a href="${site.social.linkedin}" style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.02em; color:#8a8f99; text-decoration:none; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif;">IN</a>
                      </td>
                      <td width="8">&nbsp;</td>
                      <td width="34" height="34" align="center" valign="middle" style="width:34px; height:34px; background-color:#f1f3f6; border-radius:50%; box-shadow:-3px -3px 6px #ffffff, 3px 3px 7px #c7cbd1;">
                        <a href="${site.social.twitter}" style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.02em; color:#8a8f99; text-decoration:none; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif;">TW</a>
                      </td>
                      <td width="8">&nbsp;</td>
                      <td width="34" height="34" align="center" valign="middle" style="width:34px; height:34px; background-color:#f1f3f6; border-radius:50%; box-shadow:-3px -3px 6px #ffffff, 3px 3px 7px #c7cbd1;">
                        <a href="${site.social.instagram}" style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.02em; color:#8a8f99; text-decoration:none; font-family:'Poppins','Segoe UI', Helvetica, Arial, sans-serif;">IG</a>
                      </td>
                    </tr>
                  </table>

                  <p style="margin:0; font-size:11.5px; color:#8a8f99;">&copy; ${new Date().getFullYear()} ${site.name}. All rights reserved.</p>
                </div>

              </td>
            </tr>
          </table>
          <p style="text-align:center; color:#9aa0aa; font-size:11px; margin:20px 0 0;">
            This is an automated confirmation &mdash; no need to reply directly to this email.
          </p>
        </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Email sent successfully!" });
  } catch (error) {
    return NextResponse.json({ result: false, error: (error as Error).message }, { status: 500 });
  }
}
