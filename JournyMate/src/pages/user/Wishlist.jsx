import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../utils/api';

const WISHLIST_KEY = 'jm_wishlist_v2';

const FALLBACK_JOURNEYS = [
  {
    id: 1,
    title: 'Himalayan Escape',
    location: 'Kedarnath • Badrinath, Uttarakhand',
    price: 8999,
    category: 'Mountain & Temple',
    image: '/images/gallery/Kedarnath Temple.jpg',
  },
  {
    id: 2,
    title: 'Gujarat Heritage Trail',
    location: 'Somnath • Dwarka • Rann of Kutch, Gujarat',
    price: 7499,
    category: 'Heritage',
    image: '/images/destination/Rann of Kutch, Gujarat.jpg',
  },
  {
    id: 3,
    title: 'Rajasthan Royal Journey',
    location: 'Jaipur • Jodhpur • Udaipur, Rajasthan',
    price: 9999,
    category: 'Royal Heritage',
    image: '/images/destination/Rajasthan.jpg',
  },
  {
    id: 4,
    title: 'Goa Coastal Escape',
    location: 'North Goa • South Goa, Goa',
    price: 6999,
    category: 'Beach',
    image: '/images/destination/Goa.jpg',
  },
  {
    id: 5,
    title: 'Golden Triangle Journey',
    location: 'Delhi • Agra • Jaipur',
    price: 8999,
    category: 'Heritage',
    image: '/images/gallery/Golden Triangle Heritage.jpg',
  },
  {
    id: 6,
    title: 'Kerala Nature Escape',
    location: 'Munnar • Alleppey • Kochi, Kerala',
    price: 10999,
    category: 'Nature',
    image: '/images/gallery/Kerala Backwaters.jpg',
  },
];

export default function Wishlist() {
  const navigate = useNavigate();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [journeys, setJourneys] = useState([]);

  const loadWishlist = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
      setWishlistIds(saved);
    } catch {
      setWishlistIds([]);
    }
  };

  useEffect(() => {
    loadWishlist();

    fetch(`${API_BASE}/api/user/journeys`)
      .then((res) => res.json())
      .then((res) => {
        const data =
          res?.data && res.data.length
            ? res.data
            : FALLBACK_JOURNEYS;

        setJourneys(data);
      })
      .catch(() => {
        setJourneys(FALLBACK_JOURNEYS);
      });

    const handleWishlistChange = () => {
      loadWishlist();
    };

    window.addEventListener(
      'jm_wishlist_changed',
      handleWishlistChange
    );

    return () => {
      window.removeEventListener(
        'jm_wishlist_changed',
        handleWishlistChange
      );
    };
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlistIds.filter(
      (wishlistId) => String(wishlistId) !== String(id)
    );

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    setWishlistIds(updated);

    window.dispatchEvent(new Event('jm_wishlist_changed'));
  };

  const savedJourneys = journeys.filter((journey) =>
    wishlistIds.some(
      (wishlistId) => String(wishlistId) === String(journey.id)
    )
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-warning mb-1">
            ❤️ My Wishlist
          </h2>
          <p className="text-muted mb-0">
            Your saved journeys in one place.
          </p>
        </div>

        <span
          className="badge"
          style={{ backgroundColor: 'var(--color-coral)' }}
        >
          {savedJourneys.length} Saved
        </span>
      </div>

      {savedJourneys.length === 0 ? (
        <div className="text-center py-5">
          <div style={{ fontSize: '4rem' }}>💔</div>

          <h4 className="fw-bold mt-3">
            Your wishlist is empty
          </h4>

          <p className="text-muted">
            Find a journey you love and tap the ❤️ button to save it.
          </p>

          <button
            className="btn btn-gold"
            onClick={() => navigate('/journeys')}
          >
            Explore Journeys
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {savedJourneys.map((journey) => (
            <div
              key={journey.id}
              className="col-md-6 col-lg-4"
            >
              <div className="place-card">
                <img
                  src={journey.image}
                  alt={journey.title}
                  className="place-card-img"
                />

                <div className="place-card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">
                      {journey.title}
                    </h5>

                    <button
                      className="btn btn-sm border-0 bg-transparent p-0 fs-5"
                      title="Remove from wishlist"
                      onClick={() =>
                        removeFromWishlist(journey.id)
                      }
                    >
                      ❤️
                    </button>
                  </div>

                  <p className="small text-muted mb-2">
                    📍 {journey.location}
                  </p>

                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-warning fs-5">
                      ₹
                      {Number(journey.price).toLocaleString(
                        'en-IN'
                      )}
                    </span>

                    <button
                      className="btn btn-gold btn-sm"
                      onClick={() =>
                        navigate(
                          `/booking?journeyId=${journey.id}`
                        )
                      }
                    >
                      Book Now
                    </button>
                  </div>

                  <button
                    className="btn btn-link btn-sm text-teal p-0 mt-2"
                    style={{
                      color: 'var(--color-teal)',
                      textDecoration: 'none',
                    }}
                    onClick={() =>
                      navigate(`/journeys/${journey.id}`)
                    }
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}