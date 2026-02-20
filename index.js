import cors from "cors";
import express, { json } from "express";
import rateLimit from "express-rate-limit";
import { sendMailBrevo } from "./util/sendMailBrevo.js";
// import {sendMail} from "./util/sendMail.js";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "10mb" }));

app.use(cors({
  origin: "*"
}));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200, standardHeaders: true, legacyHeaders: false }));


// ── Health ────────────────────────────────────────────────────────────────────
app.get("/health", (_, res) => {
  console.log("GET/health")
  res.json({ success: true, service: "AI Interviewer Mail Service", status: "healthy", timestamp: new Date().toISOString() })
});

/*
{
  "to": "email@gmail.com", 
  "subject" : "This is sample subject", 
  "body" : "This is body of the email to be sent"
}
*/
// app.post("/sendMail", async (req, res) => {
//   try {
//     const { to, subject, body } = req.body;

//     if (!to || !subject || !body) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields"
//       });
//     }

//     // wait until mail is sent
//     const result = await sendMail(to, subject, body);

//     if (result) {
//       return res.status(200).json({
//         success: true,
//         message: "Email sent successfully"
//       });
//     } else {
//       return res.status(500).json({
//         success: false,
//         message: "Failed to send email"
//       });
//     }

//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message
//     });
//   }
// })

app.post("/sendMail", async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    const result = await sendMailBrevo(to, subject, body);

    if (result) {
      res.json({
        success: true,
        message: "Email sent successfully",
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Email failed",
      });
    }
  } catch (error) {
    console.log("Error")
  }
});


app.listen(PORT, () => {
  console.log(`\n🚀 Backend running on ${PORT}`);
});



// sendEmail("naveenkumarbaskar28@gmail.com", "Test 1", "Hi")