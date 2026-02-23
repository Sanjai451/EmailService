import { sendBatchMailBrevo } from "./util/sendBatchMailBrevo.js";

const recipients = [
  {
    "email": "sanjaikumarr451@gmail.com",
    name: "Student One",
    subject: "Interview Assigned",
    htmlContent: "<h3>Hello Student One, Interview Assigned</h3>",
  },
  {
    email: "sanjai6369kumar@gmail.com",
    name: "Student Two",
    subject: "Interview Assigned",
    htmlContent: "<h3>Hello Student Two, Interview Assigned</h3>",
  },
];

await sendBatchMailBrevo(recipients);