import nodemailer from "nodemailer";

export async function sendEmail(to: string, companyName: string, startDate: string, endDate: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("Missing SMTP credentials");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const message = {
    from: process.env.SMTP_USER,
    to,
    subject: companyName,
    text: `From ${startDate} to ${endDate}`,
  };

  await transporter.sendMail(message);
}
