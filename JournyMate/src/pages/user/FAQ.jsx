import React, { useEffect, useState } from 'react';
import { API_BASE } from '../../utils/api';

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/faq`)
      .then((res) => res.json())
      .then((res) => setFaqs(res.data || []))
      .catch(() => setFaqs([]));
  }, []);

  return (
    <div className="container py-5" style={{ maxWidth: '700px' }}>
      <h2 className="fw-bold text-warning text-center mb-4">Frequently Asked Questions</h2>

      <div className="d-flex flex-column gap-2">
        {faqs.map((f) => (
          <div className="card" key={f.id}>
            <button
              className="btn text-start d-flex justify-content-between align-items-center w-100 p-3"
              style={{ color: 'var(--color-cloud)' }}
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
            >
              <span className="fw-semibold">{f.question}</span>
              <span>{openId === f.id ? '−' : '+'}</span>
            </button>
            {openId === f.id && (
              <div className="px-3 pb-3 small text-muted">{f.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
