import React, { useState } from 'react';
import CustomButton from '../../components/CustomButton';
import { API_BASE } from '../../utils/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        setStatus({ type: 'success', text: data.message });
        setForm({ name: '', email: '', subject: '', message: '' });
      })
      .catch(() => setStatus({ type: 'danger', text: 'Could not send your message. Try again later.' }))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container py-5" style={{ maxWidth: '600px' }}>
      <h2 className="fw-bold text-warning text-center mb-1">Get In Touch</h2>
      <p className="text-muted text-center mb-4">Questions, feedback, or just want to say hi? Drop us a line.</p>

      {status && <div className={`alert alert-${status.type}`}>{status.text}</div>}

      <form onSubmit={handleSubmit} className="card p-4">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="mb-3">
          <label className="form-label">Subject</label>
          <input type="text" className="form-control" placeholder="Optional" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea className="form-control" rows="4" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
        <CustomButton label={loading ? 'Sending...' : 'Send Message'} variant="gold" type="submit" disabled={loading} />
      </form>
    </div>
  );
}
