import mysql from 'mysql2/promise';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const STUDIO_EMAIL = process.env.NOTIFY_EMAIL || process.env.STUDIO_EMAIL || 'madixstudio@gmail.com';

const pool = mysql.createPool({
  host: process.env.TIDB_HOST || process.env.DB_HOST,
  port: Number(process.env.TIDB_PORT || process.env.DB_PORT || 4000),
  user: process.env.TIDB_USER || process.env.DB_USER,
  password: process.env.TIDB_PASSWORD || process.env.DB_PASSWORD,
  database: process.env.TIDB_DATABASE || process.env.DB_NAME,
  ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  waitForConnections: true,
  connectionLimit: 5,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};
    const fullName = String(body.fullName || body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = body.phone ? String(body.phone).trim() : null;
    const subject = body.subject ? String(body.subject).trim() : 'General Enquiry';
    const message = String(body.message || '').trim();
    const privacyConsent = body.privacyConsent === false ? 0 : 1;

    if (!fullName || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required.',
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO contacts (full_name, email, phone, subject, message, privacy_consent)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [fullName, email, phone, subject, message, privacyConsent]
    );

    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'MADIX Studio <onboarding@resend.dev>',
        to: [STUDIO_EMAIL],
        replyTo: email,
        subject: `New Contact: ${subject} — ${fullName}`,
        html: `
          <h2>New Contact Submission</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
          <p><small>TiDB ID: #${result.insertId}</small></p>
        `,
      });
    }

    return res.status(201).json({
      success: true,
      id: result.insertId,
      message: 'Thank you! Your message has been received.',
    });
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return res.status(500).json({
      success: false,
      error: `Failed to save contact message (${err.code || err.message})`,
    });
  }
}