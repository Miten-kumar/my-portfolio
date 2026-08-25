import ClientsDetails from "@/models/Clients";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectToDatabase } from "@/lib/mongodb";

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

    const mailOptions = {
      from: "mitup7869@gmail.com",
      to: email || "mitenpate1234@gmail.com",
      cc: "mitenpate1234@gmail.com",
      subject: "Thank you for reaching out!",
      html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
                        <p>Dear ${firstname},</p>
                        <p>Thank you for getting in touch! I appreciate you reaching out about "${description}". I'll get back to you soon — have a great day!</p>
                        <p style="margin-top: 20px">
                        Best regards,<br/>
                        <strong>Miten Patel</strong><br/>
                        Software Engineer<br/>
                        M: +91 95100 39054<br/>
                        E: mitenpate1234@gmail.com<br/>
                        W: <a href="https://my-portfolio-kappa-bay.vercel.app/" style="color: #4B7BFF;">my-portfolio-kappa-bay.vercel.app</a><br/>
                        </p>
                    </div>
                `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Email sent successfully!" });
  } catch (error) {
    return NextResponse.json({ result: false, error: (error as Error).message }, { status: 500 });
  }
}
