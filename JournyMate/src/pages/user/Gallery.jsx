import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../utils/api';

const CATEGORIES = ['All', 'Temples', 'Heritage', 'Nature', 'Mountains', 'Culture', 'Desert', 'Beach'];

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/api/gallery?category=${category}`)
      .then((res) => res.json())
      .then((res) => setImages(res.data || []))
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-warning">📸 Photo Gallery</h2>
        <p className="text-muted">A glimpse of what&apos;s waiting for you. Click a photo to book an experience.</p>
      </div>

      <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`btn btn-sm ${category === c ? 'btn-gold' : 'btn-outline-secondary'}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading photos...</p>
      ) : (
        <div className="row g-3">
          {images.map((img) => (
            <div className="col-6 col-md-4 col-lg-3" key={img.id}>
              <div
                className={`place-card ${selected?.id === img.id ? 'selected' : ''}`}
                style={{ minHeight: '160px', cursor: 'pointer' }}
                onClick={() => setSelected(img)}
              >
                <img src={img.url} alt={img.title} className="place-card-img" style={{ opacity: 1, transform: 'none' }} />
                <div className="place-card-body" style={{ background: 'transparent' }}>
                  <span className="badge bg-dark bg-opacity-75 small">{img.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="selection-bar py-3 px-3 rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-2 mt-4">
          <div>
            <span className="text-muted small d-block">Selected gallery place</span>
            <strong>📸 {selected.title}</strong>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-gold"
              onClick={() =>
                navigate(
                  `/booking?type=gallery&id=${selected.id}&name=${encodeURIComponent(selected.title)}&location=${encodeURIComponent(selected.category || 'India')}&price=400`
                )
              }
            >
              Book Experience →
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
