import nodemailer from "nodemailer"
import dotenv from "dotenv";

dotenv.config(); 

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS  // your app password
  }
});

/**
 * Send Email Function
 * @param {string} to - receiver email
 * @param {string} subject - email subject
 * @param {string} message - email message (HTML or text)
 */
export const sendMail = async (to, subject, message) => {
  console.log("POST/sendMail : " + to);
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: message
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Email sent:", info.response);

    return {
      success: true,
      message: "Email sent successfully"
    };

  } catch (error) {
    console.error("Email error:", error);

    return {
      success: false,
      message: "Failed to send email",
      error: error.message
    };
  }
};
