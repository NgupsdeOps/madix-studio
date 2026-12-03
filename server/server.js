require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  ...(process.env.DB_SSL === 'true'
    ? {
        ssl: {
          minVersion: 'TLSv1.2',
          rejectUnauthorized: true,
        },
      }
    : {}),
});
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendNotificationEmail({ subject, html, replyTo }) {
  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'MADIX Studio <onboarding@resend.dev>',
        to: [process.env.NOTIFY_EMAIL || 'madixstudio@gmail.com'],
        reply_to: replyTo,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Resend API error:', errText);
    }
    return;
  }

  // Local fallback using Nodemailer SMTP
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    replyTo,
    subject,
    html,
  });
}

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (err) {
    console.error('Health check failed:', err);
    return res.status(500).json({ status: 'error', database: 'disconnected' });
  }
});

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  try {
    const {
      fullName,
      full_name,
      email,
      subject,
      message,
      privacyConsent,
      privacy_consent,
    } = req.body;

    const resolvedName = (fullName ?? full_name ?? '').trim();
    const resolvedEmail = (email ?? '').trim();
    const resolvedSubject = (subject ?? '').trim();
    const resolvedMessage = (message ?? '').trim();
    const resolvedConsent = Boolean(privacyConsent ?? privacy_consent);

    if (!resolvedName || !resolvedEmail || !resolvedSubject || !resolvedMessage || !resolvedConsent) {
      return res.status(400).json({
        error: 'Full name, email, subject, message, and privacy consent are required.',
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO contacts (full_name, email, subject, message, privacy_consent)
       VALUES (?, ?, ?, ?, ?)`,
      [resolvedName, resolvedEmail, resolvedSubject, resolvedMessage, resolvedConsent ? 1 : 0]
    );

    await sendNotificationEmail({
      subject: `[MADIX Studio Contact] ${resolvedSubject}`,
      html: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${resolvedName}</p>
        <p><strong>Email:</strong> ${resolvedEmail}</p>
        <p><strong>Subject:</strong> ${resolvedSubject}</p>
        <p><strong>Message:</strong><br/>${resolvedMessage.replace(/\n/g, '<br/>')}</p>
      `,
    });

    return res.status(201).json({
      success: true,
      id: result.insertId,
      message: 'Thank you! Your message has been received. We will get back to you shortly.',
    });
  } catch (err) {
    console.error('Contact submission error:', err);
    return res.status(500).json({
      error: 'Server error processing contact submission.',
    });
  }
});

// POST /api/quotes
app.post('/api/quotes', async (req, res) => {
  try {
    const {
      fullName,
      full_name,
      email,
      phone,
      country,
      businessName,
      business_name,
      projectType,
      project_type,
      hasExistingWebsite,
      has_existing_website,
      existingUrl,
      existing_url,
      features,
      pageCount,
      page_count,
      budgetRange,
      budget_range,
      currency,
      targetTimeline,
      target_timeline,
      description,
      referenceSites,
      reference_sites,
      privacyConsent,
      privacy_consent,
    } = req.body;

    const resolvedName = (fullName ?? full_name ?? '').trim();
    const resolvedEmail = (email ?? '').trim();
    const resolvedPhone = (phone ?? '').trim();
    const resolvedProjectType = (projectType ?? project_type ?? '').trim();
    const resolvedDescription = (description ?? '').trim();
    const resolvedConsent = Boolean(privacyConsent ?? privacy_consent);

    if (!resolvedName || !resolvedEmail || !resolvedPhone || !resolvedProjectType || !resolvedDescription || !resolvedConsent) {
      return res.status(400).json({
        error: 'Required quote fields or privacy consent are missing.',
      });
    }

    const formattedFeatures = Array.isArray(features)
      ? features.join(', ')
      : String(features || '');

    const [result] = await pool.execute(
      `INSERT INTO project_quotes (
        full_name, email, phone, country, business_name, project_type,
        has_existing_website, existing_url, features, page_count,
        budget_range, currency, target_timeline, description,
        reference_sites, privacy_consent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        resolvedName,
        resolvedEmail,
        resolvedPhone,
        country || 'South Africa',
        businessName ?? business_name ?? null,
        resolvedProjectType,
        hasExistingWebsite ?? has_existing_website ?? null,
        existingUrl ?? existing_url ?? null,
        formattedFeatures,
        pageCount ?? page_count ?? null,
        budgetRange ?? budget_range ?? null,
        currency || 'ZAR',
        targetTimeline ?? target_timeline ?? null,
        resolvedDescription,
        referenceSites ?? reference_sites ?? null,
        resolvedConsent ? 1 : 0,
      ]
    );

    await sendNotificationEmail({
      subject: `[MADIX Studio Quote Request] ${resolvedProjectType} — ${resolvedName}`,
      html: `
        <h2>New Project Quote Request</h2>
        <p><strong>Name:</strong> ${resolvedName}</p>
        <p><strong>Email:</strong> ${resolvedEmail}</p>
        <p><strong>Phone:</strong> ${resolvedPhone}</p>
        <p><strong>Business:</strong> ${businessName ?? business_name ?? 'N/A'}</p>
        <p><strong>Project Type:</strong> ${resolvedProjectType}</p>
        <p><strong>Budget:</strong> ${budgetRange ?? budget_range ?? 'N/A'} (${currency || 'ZAR'})</p>
        <p><strong>Timeline:</strong> ${targetTimeline ?? target_timeline ?? 'N/A'}</p>
        <p><strong>Features:</strong> ${formattedFeatures || 'None selected'}</p>
        <p><strong>Description:</strong><br/>${resolvedDescription.replace(/\n/g, '<br/>')}</p>
      `,
    });

    return res.status(201).json({
      success: true,
      id: result.insertId,
      message: 'Thank you! Your project quote request has been received for scoping.',
    });
  } catch (err) {
    console.error('Quote submission error:', err);
    return res.status(500).json({
      error: 'Server error processing quote request.',
    });
  }
});

// POST /api/payments/initialize
app.post('/api/payments/initialize', async (req, res) => {
  try {
    if (!process.env.PAYSTACK_SECRET_KEY) {
      return res.status(500).json({ error: 'Paystack secret key is not configured on server.' });
    }

    const { email, fullName, full_name, amountZar, amount_zar, quoteId, quote_id } = req.body;
    const resolvedEmail = (email ?? '').trim();
    const resolvedName = String(fullName ?? full_name ?? '').trim();
    const numericAmountZar = Number(amountZar ?? amount_zar);
    const resolvedQuoteId = quoteId ?? quote_id ?? null;

    if (!resolvedEmail || !Number.isFinite(numericAmountZar) || numericAmountZar <= 0) {
      return res.status(400).json({
        error: 'Valid email address and positive ZAR amount are required.',
      });
    }

    const amountCents = Math.round(numericAmountZar * 100);
    const reference = `MADIX-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const clientOrigin = req.headers.origin || 'http://localhost:5173';

    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: resolvedEmail,
        amount: amountCents,
        currency: 'ZAR',
        reference,
        callback_url: `${clientOrigin}/get-quote`,
        metadata: {
          fullName: resolvedName,
          quoteId: resolvedQuoteId,
        },
      }),
    });

    const paystackData = await paystackRes.json();

    if (!paystackRes.ok || !paystackData.status || !paystackData.data?.authorization_url) {
      return res.status(502).json({
        error: paystackData.message || 'Failed to initialize Paystack transaction.',
      });
    }

    await pool.execute(
      `INSERT INTO payments (reference, full_name, email, amount_cents, currency, status, quote_id)
       VALUES (?, ?, ?, ?, 'ZAR', 'initialized', ?)`,
      [reference, resolvedName || null, resolvedEmail, amountCents, resolvedQuoteId]
    );

    return res.status(201).json({
      success: true,
      reference,
      authorizationUrl: paystackData.data.authorization_url,
      accessCode: paystackData.data.access_code,
    });
  } catch (err) {
    console.error('Paystack initialize error:', err);
    return res.status(500).json({
      error: 'Server error initializing Paystack payment.',
    });
  }
});

// GET /api/payments/verify/:reference
app.get('/api/payments/verify/:reference', async (req, res) => {
  try {
    if (!process.env.PAYSTACK_SECRET_KEY) {
      return res.status(500).json({ error: 'Paystack secret key is not configured on server.' });
    }

    const { reference } = req.params;
    if (!reference) {
      return res.status(400).json({ error: 'Payment reference is required.' });
    }

    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const verifyData = await verifyRes.json();

    if (!verifyRes.ok || !verifyData.status || !verifyData.data) {
      return res.status(502).json({
        error: verifyData.message || 'Failed to verify Paystack transaction.',
      });
    }

    const txStatus = verifyData.data.status;
    const paidAmount = verifyData.data.amount;
    const paidCurrency = verifyData.data.currency;

    const [[dbPayment]] = await pool.execute(
      'SELECT amount_cents, currency FROM payments WHERE reference = ?',
      [reference]
    );

    const amountMatches =
      dbPayment &&
      Number(paidAmount) === Number(dbPayment.amount_cents) &&
      paidCurrency === dbPayment.currency;

    const finalStatus =
      txStatus === 'success' && amountMatches ? 'success' : txStatus || 'failed';

    await pool.execute('UPDATE payments SET status = ? WHERE reference = ?', [
      finalStatus,
      reference,
    ]);

    return res.status(200).json({
      success: true,
      verified: finalStatus === 'success',
      status: finalStatus,
      reference,
    });
  } catch (err) {
    console.error('Paystack verify error:', err);
    return res.status(500).json({
      error: 'Server error verifying Paystack payment.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`MADIX Studio backend server running on port ${PORT}`);
});

const allowedOrigins = [
  'https://madix-studio.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (e.g., curl, server-to-server, mobile apps)
      if (!origin) return callback(null, true);

      const isAllowed =
        allowedOrigins.includes(origin) ||
        /^https:\/\/madix-studio[a-z0-9-]*\.vercel\.app$/i.test(origin) ||
        /^https:\/\/madix-studio-[a-z0-9-]+-ngupsdeops-projects\.vercel\.app$/i.test(origin);

      if (isAllowed) {
        return callback(null, true);
      }

      console.warn('Blocked CORS origin:', origin);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);