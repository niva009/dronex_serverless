import nodemailer from "nodemailer";

export const sendEmail = async () => {
  try {
    const { name, email, phone_number } = req.body;

    const transporter = nodemailer.createTransport({
      host: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: "hello@dronex-360.com",
        pass: "jn7jnAPss4f63QBp6D",
      },
    });

    const html = `
  <table width="100%" cellspacing="0" cellpadding="0" style="background:#f9f9f9; padding:20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
            
            <!-- Header -->
            <tr>
              <td align="center" style="background:#00D5BE; padding:20px;">
                <h2 style="color:#ffffff; margin:0;">📩 New Enquiry Received</h2>
              </td>
            </tr>

            <!-- Content -->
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

            <!-- Footer -->
            <tr>
              <td align="center" style="background:#f1f1f1; padding:15px; font-size:12px; color:#777;">
                &copy; 2025 Dronex360. All rights reserved.
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>`(async () => {
      const info = await transporter.sendMail({
        from: '"Dronex 360" <hello@dronex-360.com>',
        to: "hello@dronex-360.com",
        subject: "droonex 360 enquirery",
        html: `${html}`, 
      });

      console.log("Message sent:", info.messageId);
    })();

    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
