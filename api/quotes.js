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
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  },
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
    const companyName = body.companyName || body.company ? String(body.companyName || body.company).trim() : null;
    const serviceType = String(body.serviceType || body.projectType || '').trim();
    const budgetRange = body.budgetRange || body.budget ? String(body.budgetRange || body.budget).trim() : null;
    const timeline = body.timeline ? String(body.timeline).trim() : null;
    const projectDetails = String(body.projectDetails || body.details || '').trim();

    if (!fullName || !email || !serviceType || !projectDetails) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, project type, and project details are required.',
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO project_quotes
       (full_name, email, phone, company_name, service_type, budget_range, timeline, project_details)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [fullName, email, phone, companyName, serviceType, budgetRange, timeline, projectDetails]
    );

    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'MADIX Studio Quotes <onboarding@resend.dev>',
        to: [STUDIO_EMAIL],
        replyTo: email,
        subject: `New Quote Request: ${serviceType} — ${fullName}`,
        html: `
          <h2>New Quote Request</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
          <p><strong>Service:</strong> ${serviceType}</p>
          <p><strong>Budget:</strong> ${budgetRange || 'N/A'}</p>
          <p><strong>Timeline:</strong> ${timeline || 'N/A'}</p>
          <p><strong>Details:</strong><br/>${projectDetails.replace(/\n/g, '<br/>')}</p>
          <p><small>TiDB Quote ID: #${result.insertId}</small></p>
        `,
      });
    }

    return res.status(201).json({
      success: true,
      id: result.insertId,
      message: 'Thank you! Your project quote request has been received.',
    });
  } catch (err) {
    console.error('POST /api/quotes error:', err);
    return res.status(500).json({
      success: false,
      error: `Failed to save quote request (${err.code || err.message})`,
    });
  }
}