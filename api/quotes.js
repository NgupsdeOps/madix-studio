import mysql from 'mysql2/promise';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const STUDIO_EMAIL = process.env.NOTIFY_EMAIL || process.env.STUDIO_EMAIL || 'madixstudio@gmail.com';
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'MADIX Studio Quotes <onboarding@resend.dev>';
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
    const phone = String(body.phone || 'Not provided').trim();
    const businessName = body.companyName || body.businessName ? String(body.companyName || body.businessName).trim() : null;
    const projectType = String(body.serviceType || body.projectType || '').trim();
    const budgetRange = body.budgetRange || body.budget ? String(body.budgetRange || body.budget).trim() : null;
    const timeline = body.timeline || body.targetTimeline ? String(body.timeline || body.targetTimeline).trim() : null;
    const description = String(body.projectDetails || body.description || '').trim();
    const privacyConsent = body.privacyConsent === false ? 0 : 1;

    if (!fullName || !email || !projectType || !description) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, project type, and project details are required.',
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO project_quotes
       (full_name, email, phone, business_name, company_name, project_type, service_type, budget_range, target_timeline, timeline, description, project_details, privacy_consent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        email,
        phone,
        businessName,
        businessName,
        projectType,
        projectType,
        budgetRange,
        timeline,
        timeline,
        description,
        description,
        privacyConsent,
      ]
    );

    if (process.env.RESEND_API_KEY) {
      // 1. Internal notification to MADIX Studio
      await resend.emails.send({
        from: FROM_EMAIL,
        to: [STUDIO_EMAIL],
        replyTo: email,
        subject: `New Quote Request: ${projectType} — ${fullName}`,
        html: `
          <h2>New Quote Request</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Business:</strong> ${businessName || 'N/A'}</p>
          <p><strong>Project Type:</strong> ${projectType}</p>
          <p><strong>Budget:</strong> ${budgetRange || 'N/A'}</p>
          <p><strong>Timeline:</strong> ${timeline || 'N/A'}</p>
          <p><strong>Details:</strong><br/>${description.replace(/\n/g, '<br/>')}</p>
          <p><small>TiDB Quote ID: #${result.insertId}</small></p>
        `,
      });

      // 2. Client quote receipt & scoping roadmap
      try {
        await resend.emails.send({
          from: FROM_EMAIL,
          to: [email],
          replyTo: STUDIO_EMAIL,
          subject: `Quote Request Received (#QTE-${result.insertId}) — MADIX Studio`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6; max-width: 600px;">
              <h2 style="margin-bottom: 8px;">Hi ${fullName},</h2>
              <p>Thank you for requesting a fixed-scope quote from <strong>MADIX Studio</strong>. We've logged your brief and started reviewing your requirements.</p>
              <div style="background: #f6f6f6; padding: 14px 16px; border-radius: 8px; margin: 16px 0;">
                <p style="margin: 4px 0;"><strong>Quote Reference:</strong> #QTE-${result.insertId}</p>
                <p style="margin: 4px 0;"><strong>Project Type:</strong> ${projectType}</p>
                <p style="margin: 4px 0;"><strong>Estimated Budget:</strong> ${budgetRange || 'To be scoped'}</p>
                <p style="margin: 4px 0;"><strong>Target Timeline:</strong> ${timeline || 'Flexible'}</p>
              </div>
              <h3 style="margin-bottom: 6px;">What happens next:</h3>
              <ol style="padding-left: 20px; margin-top: 4px;">
                <li><strong>Scope Review:</strong> We review your brief and check domain/technical needs.</li>
                <li><strong>Written Proposal (within 24 business hours):</strong> You receive a fixed ZAR price, deliverables list, and build schedule.</li>
                <li><strong>Kickoff &amp; Build:</strong> Work starts once you approve the scope and 50% kickoff deposit.</li>
              </ol>
              <p>If you have wireframes, brand assets, or reference links to add, reply directly to this email.</p>
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
              <p style="font-size: 13px; color: #555;">
                <strong>MADIX Studio</strong> — Web Design, Full-Stack Development &amp; AI Automation<br/>
                18 Milner Drive, Kibler Park, Johannesburg South<br/>
                <a href="${SITE_URL}/terms">Terms of Service</a> &middot; <a href="${SITE_URL}/refund-policy">Refund Policy</a> &middot; <a href="${SITE_URL}/privacy-policy">Privacy Policy</a>
              </p>
            </div>
          `,
        });
      } catch (autoReplyErr) {
        console.warn('Client quote auto-responder skipped:', autoReplyErr.message);
      }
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