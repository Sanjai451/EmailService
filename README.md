# Email Service using Brevo Client

This project uses **Brevo (formerly Sendinblue)** to send transactional emails such as interview invitations, notifications, and OTPs. Brevo is used instead of traditional SMTP services to ensure reliable email delivery in cloud environments like Render.


📬 Example Request

POST /sendMail
```
{
  "to": "candidate@example.com",
  "subject": "Interview Invitation",
  "body": "<h2>Your interview has been scheduled</h2>"
}
```

Example .env 
```
API_KEY: from brevo
PORT=5000
SENDER_NAME: Name of user who is sending 
SENDER_EMAIL: Email of user who is sending 
```