import cors from "cors";
import express, { json } from "express";
import rateLimit from "express-rate-limit";
import { sendMailBrevo } from "./util/sendMailBrevo.js";
import { sendBatchMailBrevo } from "./util/sendBatchMailBrevo.js";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "20mb" }));

app.use(cors({
  origin: "*"
}));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200, standardHeaders: true, legacyHeaders: false }));


// ── Health ────────────────────────────────────────────────────────────────────
app.get("/health", (_, res) => {
  console.log("GET/health")
  res.json({ success: true, service: "AI Interviewer Mail Service", status: "healthy", timestamp: new Date().toISOString() })
});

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

app.post("/sendBatchMail", async(req, res) =>{
  const recipients = req.body;

  const result = await sendBatchMailBrevo(recipients);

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
})

app.listen(PORT, () => {
  console.log(`\n🚀 Backend running on ${PORT}`);
});



// sendEmail("naveenkumarbaskar28@gmail.com", "Test 1", "Hi")