import { useState } from 'react';

const STATUS_OPTIONS = [
  'Pending Review',
  'Proposal Sent',
  'Deposit Paid',
  'In Build',
  'Delivered',
  'Archived',
];

export default function Admin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('quotes');
  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchLeads(adminPass) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/leads', {
        headers: { 'x-admin-password': adminPass },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to load leads');
      }
      setQuotes(data.quotes || []);
      setContacts(data.contacts || []);
      setAuthenticated(true);
    } catch (err) {
      setError(err.message);
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e) {
    e.preventDefault();
    fetchLeads(password);
  }

  async function handleStatusChange(quoteId, newStatus) {
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ id: quoteId, status: newStatus }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQuotes((prev) =>
          prev.map((q) => (q.id === quoteId ? { ...q, status: newStatus } : q))
        );
      }
    } catch (err) {
      alert('Could not update status.');
    }
  }

  if (!authenticated) {
    return (
      <main className="contact-page" style={{ minHeight: '75vh', padding: '5rem 1.5rem' }}>
        <div className="container" style={{ maxWidth: '420px' }}>
          <p className="eyebrow">INTERNAL OPERATIONS</p>
          <h1>MADIX Studio Admin</h1>
          <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
            Enter your studio admin password to manage incoming quotes and enquiries.
          </p>

          {error && (
            <div className="form-alert error" style={{ marginBottom: '1rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="quote-form-card">
            <div className="form-group">
              <label htmlFor="adminPass">Admin Password</label>
              <input
                id="adminPass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Unlocking...' : 'Unlock Dashboard'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page" style={{ padding: '4rem 1.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <p className="eyebrow">STUDIO PIPELINE</p>
            <h1 style={{ margin: 0 }}>Lead &amp; Quote Manager</h1>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fetchLeads(password)}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : '↻ Refresh Leads'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            className={`btn ${activeTab === 'quotes' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('quotes')}
          >
            Project Quotes ({quotes.length})
          </button>
          <button
            type="button"
            className={`btn ${activeTab === 'contacts' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('contacts')}
          >
            General Contacts ({contacts.length})
          </button>
        </div>

        {activeTab === 'quotes' ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {quotes.length === 0 && <p style={{ color: '#9ca3af' }}>No quote requests yet.</p>}
            {quotes.map((q) => (
              <div key={q.id} className="quote-form-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div>
                    <span style={{ color: '#c8f31d', fontWeight: 700, fontSize: '0.82rem' }}>
                      #QTE-{q.id} · {q.project_type || q.service_type}
                    </span>
                    <h3 style={{ margin: '0.2rem 0' }}>
                      {q.full_name} {q.business_name ? `(${q.business_name})` : ''}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: '#9ca3af' }}>
                      <a href={`mailto:${q.email}?subject=Proposal%20%23QTE-${q.id}%20—%20MADIX%20Studio`} style={{ color: '#e5e7eb' }}>
                        {q.email}
                      </a>{' '}
                      · {q.phone || 'No phone'} · Budget: <strong>{q.budget_range || 'N/A'}</strong> · Timeline: {q.target_timeline || q.timeline || 'Flexible'}
                    </p>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>
                      Pipeline Status
                    </label>
                    <select
                      value={q.status || 'Pending Review'}
                      onChange={(e) => handleStatusChange(q.id, e.target.value)}
                      style={{ padding: '0.45rem 0.7rem', borderRadius: '8px', background: '#181b20', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '0.92rem', color: '#d1d5db', whiteSpace: 'pre-wrap' }}>
                  {q.description || q.project_details}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {contacts.length === 0 && <p style={{ color: '#9ca3af' }}>No contact messages yet.</p>}
            {contacts.map((c) => (
              <div key={c.id} className="quote-form-card" style={{ padding: '1.25rem' }}>
                <span style={{ color: '#c8f31d', fontWeight: 700, fontSize: '0.82rem' }}>
                  #CNT-{c.id} · {c.subject || 'General Enquiry'}
                </span>
                <h3 style={{ margin: '0.2rem 0' }}>{c.full_name}</h3>
                <p style={{ margin: '0 0 0.6rem', fontSize: '0.88rem', color: '#9ca3af' }}>
                  <a href={`mailto:${c.email}?subject=Re:%20${encodeURIComponent(c.subject || 'MADIX Studio Enquiry')}`} style={{ color: '#e5e7eb' }}>
                    {c.email}
                  </a>{' '}
                  · {c.phone || 'No phone'}
                </p>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#d1d5db', whiteSpace: 'pre-wrap' }}>
                  {c.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}