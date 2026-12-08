import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../utils/api';

const FALLBACK_TEMPLES = [
  { id: 1, name: 'Kedarnath', location: 'Uttarakhand', description: 'One of the most dramatic temple settings in India, surrounded by the Himalayas.', image: '/images/gellery/Kedarnath Temple.jpg' },
  { id: 2, name: 'Badrinath', location: 'Uttarakhand', description: 'Ancient Vishnu temple in a spectacular Himalayan valley.', image: '/images/gellery/Kedarnath Temple.jpg' },
];

export default function Temples() {
  const navigate = useNavigate();
  const [temples, setTemples] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null); // the "map pin" the user tapped

  useEffect(() => {
    setLoading(true);
    const url = search
      ? `${API_BASE}/api/temples?search=${encodeURIComponent(search)}`
      : `${API_BASE}/api/temples`;

    fetch(url)
      .then((res) => res.json())
      .then((res) => setTemples(res.data || []))
      .catch(() => {
        const q = search.toLowerCase();
        setTemples(!q ? FALLBACK_TEMPLES : FALLBACK_TEMPLES.filter((t) => t.name.toLowerCase().includes(q)));
      })
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-warning">🛕 Temples Worth Visiting</h2>
        <p className="text-muted">
          Hover a card to preview the temple. Tap one to select it — you can always cancel below.
        </p>
      </div>

      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search by temple name or state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading temples...</p>
      ) : temples.length === 0 ? (
        <p className="text-center text-muted">No temples match your search.</p>
      ) : (
        <div className="row g-4 pb-5">
          {temples.map((temple) => (
            <div className="col-md-6 col-lg-4" key={temple.id}>
              <div
                className={`place-card ${selected?.id === temple.id ? 'selected' : ''}`}
                onClick={() => setSelected(temple)}
              >
                <img src={temple.image} alt={temple.name} className="place-card-img" />
                <div className="place-card-body">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span style={{ fontSize: '1.4rem' }}>🛕</span>
                    <h5 className="fw-bold mb-0">{temple.name}</h5>
                  </div>
                  <p className="small text-muted mb-1">📍 {temple.location}</p>
                  <p className="small mb-0">{temple.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selection bar: shows up once a temple is tapped, with a Cancel ❌ button */}
      {selected && (
        <div className="selection-bar py-3 px-3 rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <span className="text-muted small d-block">Selected temple</span>
            <strong>🛕 {selected.name}, {selected.location}</strong>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-gold" onClick={() => navigate(`/booking?type=temple&id=${selected.id}&name=${encodeURIComponent(selected.name)}&location=${encodeURIComponent(selected.location || '')}&price=450`)}>
              Plan a Visit →
            </button>
            <button className="btn btn-outline-danger" onClick={() => setSelected(null)}>
              ❌ Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
