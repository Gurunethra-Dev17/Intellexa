import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // In a real application, you would send an email here using nodemailer, SendGrid, etc.
  // Or save to a database.
  console.log('--- New Contact Form Submission ---');
  console.log(`Name:    ${name}`);
  console.log(`Email:   ${email}`);
  console.log(`Subject: ${subject}`);
  console.log(`Message: ${message}`);
  console.log('-----------------------------------');

  // Respond with success to the frontend
  res.status(200).json({ success: true, message: 'Message received successfully.' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
