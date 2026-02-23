import { BrevoClient } from "@getbrevo/brevo";
import dotenv from "dotenv";

dotenv.config();

export const sendBatchMailBrevo = async (recipients) => {
  try {
    const client = new BrevoClient({
      apiKey: process.env.API_KEY,
    });

    if (!recipients || recipients.length === 0) {
      throw new Error("Recipients list is empty");
    }

    const response = await client.transactionalEmails.sendTransacEmail({

      sender: {
        email: process.env.SENDER_EMAIL,
        name: process.env.SENDER_NAME,
      },

      // REQUIRED fallback subject
      subject: recipients[0].subject || "Notification",

      // REQUIRED fallback content
      htmlContent: recipients[0].htmlContent || "<p>Hello</p>",

      messageVersions: recipients.map((user) => ({
        to: [
          {
            email: user.email,
            name: user.name || "",
          },
        ],
        subject: user.subject,
        htmlContent: user.htmlContent,
      })),
    });

    console.log("Batch email sent:", response);

    return true;

  } catch (error) {
    console.error(
      "Brevo batch error:",
      error.response?.body || error.message
    );
    return false;
  }
};