import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../utils/api';

// Fallback data in case the backend decided to take an unscheduled nap.
const FALLBACK_JOURNEYS = [
  { id: 1, title: 'Himalayan Escape', location: 'Kedarnath • Badrinath, Uttarakhand', price: 8999, category: 'Mountain & Temple', image: '/images/gallery/Kedarnath Temple.jpg' },
  { id: 2, title: 'Gujarat Heritage Trail', location: 'Somnath • Dwarka • Rann of Kutch, Gujarat', price: 7499, category: 'Heritage', image: '/images/destination/Rann of Kutch, Gujarat.jpg' },
  { id: 3, title: 'Rajasthan Royal Journey', location: 'Jaipur • Jodhpur • Udaipur, Rajasthan', price: 9999, category: 'Royal Heritage', image: '/images/destination/Rajasthan.jpg' },
  { id: 4, title: 'Goa Coastal Escape', location: 'North Goa • South Goa, Goa', price: 6999, category: 'Beach', image: '/images/destination/Goa.jpg' },
  { id: 5, title: 'Golden Triangle Journey', location: 'Delhi • Agra • Jaipur', price: 8999, category: 'Heritage', image: '/images/gallery/Golden Triangle Heritage.jpg' },
  { id: 6, title: 'Kerala Nature Escape', location: 'Munnar • Alleppey • Kochi, Kerala', price: 10999, category: 'Nature', image: '/images/gallery/Kerala Backwaters.jpg' },
];

const WISHLIST_KEY = 'jm_wishlist_v2';

export default function Journeys() {
  const navigate = useNavigate();
  const [journeys, setJourneys] = useState([]);
  const [filteredJourneys, setFilteredJourneys] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);

  // Wishlist survives page refreshes now, because losing your dream trip
  // to a Ctrl+R would be genuinely tragic.
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/api/user/journeys`)
      .then((res) => res.json())
      .then((res) => {
        const data = res.data && res.data.length ? res.data : FALLBACK_JOURNEYS;
        setJourneys(data);
        setFilteredJourneys(data);
      })
      .catch(() => {
        setJourneys(FALLBACK_JOURNEYS);
        setFilteredJourneys(FALLBACK_JOURNEYS);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...journeys];

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        (item) => item.title.toLowerCase().includes(query) || item.location.toLowerCase().includes(query)
      );
    }

    if (sortBy === 'low-to-high') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'high-to-low') result.sort((a, b) => b.price - a.price);

    setFilteredJourneys(result);
  }, [searchTerm, sortBy, journeys]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event('jm_wishlist_changed'));
      return updated;
    });
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <h2 className="fw-bold text-warning mb-0">Available Journeys</h2>
        <span className="badge" style={{ backgroundColor: 'var(--color-coral)' }}>
          ❤️ Wishlist ({favorites.length})
        </span>
      </div>

      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="form-select form-select-lg">
            <option value="default">Sort by: Featured</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-muted py-5">Loading available journeys...</p>
      ) : filteredJourneys.length === 0 ? (
        <p className="text-center text-muted py-5">No journeys found matching your query.</p>
      ) : (
        <div className="row g-4">
          {filteredJourneys.map((item) => {
            const isFav = favorites.includes(item.id);
            return (
              <div key={item.id} className="col-md-6 col-lg-4">
                {/* Hover this card to reveal a preview photo — pure CSS magic */}
                <div className="place-card">
                  <img src={item.image} alt={item.title} className="place-card-img" />
                  <div className="place-card-body">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h5 className="fw-bold mb-0">{item.title}</h5>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                        className="btn btn-sm border-0 bg-transparent p-0 fs-5"
                        title={isFav ? 'Remove from wishlist' : 'Add to wishlist'}
                      >
                        {isFav ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <p className="small mb-2 text-muted">📍 {item.location}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold text-warning fs-5">₹{Number(item.price).toLocaleString('en-IN')}</span>
                      <button
                        className="btn btn-gold btn-sm"
                        onClick={() => navigate(`/booking?journeyId=${item.id}`)}
                      >
                        Book Now
                      </button>
                    </div>
                    <button
                      className="btn btn-link btn-sm text-teal p-0 mt-2"
                      style={{ color: 'var(--color-teal)', textDecoration: 'none' }}
                      onClick={() => navigate(`/journeys/${item.id}`)}
                    >
                      View Details &amp; Reviews →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
