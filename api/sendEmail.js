import nodemailer from "nodemailer";

export default async function handler(req, res) {
  // ✅ Add CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*"); // allow all origins (or replace * with your domain)
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // ✅ Handle preflight request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, phone_number } = req.body;

  try {
  let transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",   
  port: 465,                   
  secure: true,                
  auth: {
    user: process.env.EMAIL_USER,   
    pass: process.env.EMAIL_PASS,   
  },
});

    const html = `
      <table width="100%" cellspacing="0" cellpadding="0" style="background:#f9f9f9; padding:20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
              <tr>
                <td align="center" style="background:#00D5BE; padding:20px;">
                  <h2 style="color:#ffffff; margin:0;"> New Enquiry Received</h2>
                </td>
              </tr>
              <tr>
                <td style="padding:30px; color:#333;">
                  <p style="font-size:16px; margin-bottom:20px;">
                    You have received a new enquiry. Details are as follows:
                  </p>
                  <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse;">
                    <tr style="background:#f1fdfc;">
                      <td style="font-weight:bold; color:#00D5BE;">Name</td>
                      <td>${name}</td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:#00D5BE;">Email</td>
                      <td>${email}</td>
                    </tr>
                    <tr style="background:#f1fdfc;">
                      <td style="font-weight:bold; color:#00D5BE;">Phone</td>
                      <td>${phone_number}</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td align="center" style="background:#f1f1f1; padding:15px; font-size:12px; color:#777;">
                  &copy; 2025 Dronex360. All rights reserved.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    `;

    const info = await transporter.sendMail({
      from: `"Dronex360" <${process.env.EMAIL_USER}>`,
      to: "hello@dronex-360.com",
      subject: "Dronex360 Enquiry",
      html,
    });

    console.log("Message sent:", info.messageId);
    return res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
