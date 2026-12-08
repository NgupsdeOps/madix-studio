import mysql from 'mysql2/promise';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const STUDIO_EMAIL = process.env.NOTIFY_EMAIL || process.env.STUDIO_EMAIL || 'madixstudio@gmail.com';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'MADIX Studio <onboarding@resend.dev>';
const SITE_URL = 'https://madix-studio.vercel.app';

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
      // 1. Internal notification to MADIX Studio
      await resend.emails.send({
        from: FROM_EMAIL,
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

      // 2. Client auto-responder (non-blocking so external domain limits never break form submission)
      try {
        await resend.emails.send({
          from: FROM_EMAIL,
          to: [email],
          replyTo: STUDIO_EMAIL,
          subject: `We've received your message — MADIX Studio`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6; max-width: 600px;">
              <h2 style="margin-bottom: 8px;">Hi ${fullName},</h2>
              <p>Thanks for reaching out to <strong>MADIX Studio</strong>. We've received your enquiry regarding <strong>${subject}</strong> and will get back to you within <strong>24 business hours</strong> (Mon–Thu, 8:30 AM – 4:30 PM SAST).</p>
              <p><strong>Your Reference ID:</strong> #CNT-${result.insertId}</p>
              <p>In the meantime, feel free to explore our <a href="${SITE_URL}/services">Services</a> or view recent builds in our <a href="${SITE_URL}/portfolio">Portfolio</a>.</p>
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
              <p style="font-size: 13px; color: #555;">
                <strong>MADIX Studio</strong> — Web Design, Full-Stack Development &amp; AI Automation<br/>
                18 Milner Drive, Kibler Park, Johannesburg South<br/>
                Email: <a href="mailto:${STUDIO_EMAIL}">${STUDIO_EMAIL}</a>
              </p>
            </div>
          `,
        });
      } catch (autoReplyErr) {
        console.warn('Client auto-responder skipped:', autoReplyErr.message);
      }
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