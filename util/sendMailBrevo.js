import { BrevoClient } from "@getbrevo/brevo";

import dotenv from "dotenv";

dotenv.config(); 

export const sendMailBrevo = async (to, subject, htmlContent) => {
    console.log(process.env.API_KEY)
  try {
    const client = new BrevoClient({
        apiKey: process.env.API_KEY,
    });
    await client.transactionalEmails.sendTransacEmail({
        htmlContent: htmlContent,
        sender: {
            email: process.env.SENDER_EMAIL,
            name: process.env.SENDER_NAME,
        },
        subject: subject,
        to: [
            {
                email: to,
                name: "Hi, name",
            },
        ],
    });

    // console.log("Email sent:", response.messageId);

    return true;

  } catch (error) {
    console.error("Brevo error:", error.response?.body || error.message);
    return false;
  }
};