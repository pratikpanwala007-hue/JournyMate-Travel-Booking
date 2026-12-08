import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../utils/api';

const FALLBACK = {
  mixed: [{ id: 1, name: 'Kashmir', tag: 'Mountains', description: "Srinagar, Dal Lake and India's most spectacular mountain scenery.", image: '/images/destination/Kashmir.jpg' }],
  random: [{ id: 1, name: 'Leh, Ladakh', tag: 'Mountains', description: 'Dramatic mountains, monasteries and unreal landscapes.', image: '/images/destination/leh.jpg' }],
};

const TAG_COLORS = {
  Mountains: 'primary', Temples: 'danger', Beach: 'info', Islands: 'info',
  Desert: 'warning', Heritage: 'secondary', Nature: 'success', Wildlife: 'success',
  Hills: 'success', Culture: 'dark', 'Desert Mountains': 'warning', 'Beach & Temples': 'info',
  'Mountains & Temples': 'primary', Mixed: 'secondary',
};

// drop a pin on a map, and a selection bar slides up with a Cancel ❌
// button in case you change your mind. No actual <canvas> map here — we
// kept it a grid, because SVG map-of-India hitboxes are a whole project
// on their own. Maybe next semester. 😅
export default function Destinations() {
  const navigate = useNavigate();
  const [active, setActive] = useState('mixed');
  const [data, setData] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/destinations`)
      .then((res) => res.json())
      .then((res) => setData({ mixed: res.mixed || [], random: res.random || [] }))
      .catch(() => setData(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const list = active === 'mixed' ? data.mixed : data.random;

  const handleSelect = (place) => {
    setSelected(place);
  };

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-warning">🗺️ Explore India — Destinations</h2>
        <p className="text-muted">
          Tap a place to "pin" it. Hover any card for a quick photo preview.
        </p>
      </div>

      <div className="d-flex justify-content-center gap-2 mb-4">
        <button className={`btn ${active === 'mixed' ? 'btn-gold' : 'btn-outline-secondary'}`} onClick={() => setActive('mixed')}>
          🔥 Ultimate Mixed List
        </button>
        <button className={`btn ${active === 'random' ? 'btn-gold' : 'btn-outline-secondary'}`} onClick={() => setActive('random')}>
          🎲 Random + Beautiful
        </button>
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading destinations...</p>
      ) : (
        <div className="row g-4 pb-5">
          {list.map((place) => (
            <div className="col-md-6 col-lg-4" key={`${active}-${place.id}`}>
              <div
                className={`place-card ${selected?.name === place.name ? 'selected' : ''}`}
                onClick={() => handleSelect(place)}
              >
                <img src={place.image} alt={place.name} className="place-card-img" />
                <div className="place-card-body">
                  <span className={`badge bg-${TAG_COLORS[place.tag] || 'secondary'} mb-2 align-self-start`}>
                    {place.tag}
                  </span>
                  <h5 className="fw-bold mb-1">{place.name}</h5>
                  <p className="small mb-0">{place.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pinned destination + the all-important Cancel ❌ button */}
      {selected && (
        <div className="selection-bar py-3 px-3 rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <span className="text-muted small d-block">📍 Pinned destination</span>
            <strong>{selected.name}</strong>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-gold" onClick={() => navigate(`/booking?type=destination&id=${selected.id}&name=${encodeURIComponent(selected.name)}&location=${encodeURIComponent(selected.location || selected.name || '')}&price=650`)}>
              Book a Trip Here →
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
