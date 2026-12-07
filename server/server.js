const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const { Resend } = require('resend');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);
const STUDIO_EMAIL = process.env.STUDIO_EMAIL || 'madixstudio@gmail.com';

const host = process.env.TIDB_HOST || process.env.DB_HOST;
const port = Number(process.env.TIDB_PORT || process.env.DB_PORT || 4000);
const user = process.env.TIDB_USER || process.env.DB_USER;
const password = process.env.TIDB_PASSWORD || process.env.DB_PASSWORD;
const database = process.env.TIDB_DATABASE || process.env.DB_NAME;

console.log('MySQL connection target:', { host, port, user, database });

if (!host || host === 'localhost' || host === '127.0.0.1') {
  console.error('INVALID DB HOST:', JSON.stringify(host), '— set TIDB_HOST or DB_HOST in Render Environment to your TiDB Cloud cluster hostname.');
}

const pool = mysql.createPool({
  host,
  port,
  user,
  password,
  database,
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  },
  waitForConnections: true,
  connectionLimit: 10,
});

async function initTables() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(180) NOT NULL,
      phone VARCHAR(60),
      subject VARCHAR(180),
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS project_quotes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(180) NOT NULL,
      phone VARCHAR(60),
      company_name VARCHAR(180),
      service_type VARCHAR(180) NOT NULL,
      budget_range VARCHAR(100),
      timeline VARCHAR(120),
      project_details TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('TiDB tables verified.');
}

initTables().catch((err) => {
  console.error('TiDB init error:', err.code, err.message);
});

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  try {
    const { fullName, email, phone, subject, message } = req.body;

    if (!fullName || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required.',
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO contacts (full_name, email, phone, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [
        fullName.trim(),
        email.trim(),
        phone ? phone.trim() : null,
        subject ? subject.trim() : 'General Enquiry',
        message.trim(),
      ]
    );

    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'MADIX Studio <onboarding@resend.dev>',
        to: [STUDIO_EMAIL],
        replyTo: email.trim(),
        subject: `New Contact: ${subject || 'General Enquiry'} — ${fullName}`,
        html: `
          <h2>New Contact Submission</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Subject:</strong> ${subject || 'General Enquiry'}</p>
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
    console.error('Route error:', err);
    return res.status(500).json({
      success: false,
      error: `Failed to save request (${err.code || err.message})`,
    });
  }
});

// POST /api/quotes
app.post('/api/quotes', async (req, res) => {
  try {
    const fullName = (req.body.fullName || req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const phone = (req.body.phone || '').trim() || null;
    const companyName = (req.body.companyName || req.body.company || '').trim() || null;
    const serviceType = (req.body.serviceType || req.body.projectType || '').trim();
    const budgetRange = (req.body.budgetRange || req.body.budget || '').trim() || null;
    const timeline = (req.body.timeline || '').trim() || null;
    const projectDetails = (req.body.projectDetails || req.body.details || '').trim();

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
    console.error('Route error:', err);
    return res.status(500).json({
      success: false,
      error: `Failed to save request (${err.code || err.message})`,
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));