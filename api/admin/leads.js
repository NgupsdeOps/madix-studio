import mysql from 'mysql2/promise';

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

function isAuthorized(req) {
  const expected = process.env.ADMIN_PASSWORD;
  const provided = req.headers['x-admin-password'];
  return Boolean(expected && provided && provided === expected);
}

export default async function handler(req, res) {
  if (!isAuthorized(req)) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid admin password.' });
  }

  try {
    if (req.method === 'GET') {
      const [quotes] = await pool.execute(
        `SELECT * FROM project_quotes ORDER BY id DESC LIMIT 100`
      );
      const [contacts] = await pool.execute(
        `SELECT * FROM contacts ORDER BY id DESC LIMIT 100`
      );

      return res.status(200).json({
        success: true,
        quotes,
        contacts,
      });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      if (!id || !status) {
        return res.status(400).json({ success: false, error: 'Quote ID and status are required.' });
      }

      await pool.execute(
        `UPDATE project_quotes SET status = ? WHERE id = ?`,
        [String(status).trim(), Number(id)]
      );

      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ success: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('Admin leads API error:', err);
    return res.status(500).json({
      success: false,
      error: `Database error (${err.code || err.message})`,
    });
  }
}