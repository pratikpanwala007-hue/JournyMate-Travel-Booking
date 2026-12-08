import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import CustomButton from '../../components/CustomButton';
import { API_BASE } from '../../utils/api';

export default function JourneyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [journey, setJourney] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ userName: '', rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadEverything = () => {
    setLoading(true);
    Promise.all([
      fetch(`${API_BASE}/api/user/journeys/${id}`).then((r) => r.json()),
      fetch(`${API_BASE}/api/reviews?journeyId=${id}`).then((r) => r.json()),
    ])
      .then(([journeyRes, reviewsRes]) => {
        setJourney(journeyRes.data || null);
        setReviews(reviewsRes.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadEverything();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    fetch(`${API_BASE}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ journeyId: id, ...reviewForm }),
    })
      .then((res) => res.json())
      .then(() => {
        setReviewForm({ userName: '', rating: 5, comment: '' });
        loadEverything(); // refresh the list so the new review shows up immediately
      })
      .catch(() => {})
      .finally(() => setSubmittingReview(false));
  };

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  if (loading) return <p className="text-center text-muted py-5">Loading journey...</p>;
  if (!journey) {
    return (
      <div className="container py-5 text-center">
        <p className="text-muted">Couldn't find that journey. It might have been deleted by an admin.</p>
        <Link to="/journeys" className="btn btn-gold">← Back to Journeys</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <button className="btn btn-outline-light btn-sm mb-3" onClick={() => navigate(-1)}>← Back</button>

      <div className="row g-4">
        <div className="col-lg-7">
          <img
            src={journey.image || '/images/gallery/Golden Triangle Heritage.jpg'}
            alt={journey.title}
            className="img-fluid rounded-3 mb-3 w-100"
            style={{ maxHeight: '380px', objectFit: 'cover' }}
          />
          <h2 className="fw-bold">{journey.title}</h2>
          <p className="text-muted mb-1">📍 {journey.location}</p>
          {avgRating && (
            <p className="mb-3">
              ⭐ {avgRating} / 5 <span className="text-muted small">({reviews.length} review{reviews.length > 1 ? 's' : ''})</span>
            </p>
          )}
          <p className="text-muted">
            {journey.category ? `Category: ${journey.category}. ` : ''}
            A carefully curated trip bookable straight through JournyMate — pick your travel mode
            and seats on the booking page.
          </p>

          <hr />

          {/* Reviews */}
          <h5 className="fw-bold mb-3">Traveller Reviews</h5>
          {reviews.length === 0 ? (
            <p className="text-muted small">No reviews yet — be the first to share your experience!</p>
          ) : (
            <div className="d-flex flex-column gap-3 mb-4">
              {reviews.map((r) => (
                <div className="card p-3" key={r.id}>
                  <div className="d-flex justify-content-between">
                    <strong>{r.userName}</strong>
                    <span>{'⭐'.repeat(r.rating)}</span>
                  </div>
                  <p className="small text-muted mb-0 mt-1">{r.comment}</p>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleReviewSubmit} className="card p-3">
            <h6 className="fw-bold mb-2">Leave a Review</h6>
            <div className="row g-2">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your name"
                  required
                  value={reviewForm.userName}
                  onChange={(e) => setReviewForm({ ...reviewForm, userName: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>{'⭐'.repeat(n)} ({n})</option>
                  ))}
                </select>
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="2"
                  placeholder="How was the trip?"
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-2">
              <CustomButton label={submittingReview ? 'Posting...' : 'Post Review'} variant="teal" type="submit" disabled={submittingReview} />
            </div>
          </form>
        </div>

        {/* Booking side card */}
        <div className="col-lg-5">
          <div className="card p-4" style={{ position: 'sticky', top: '90px' }}>
            <h4 className="fw-bold text-warning">₹{Number(journey.price).toLocaleString('en-IN')} <span className="fs-6 text-muted">/ person</span></h4>
            <p className="text-muted small">Select your travel mode &amp; seats on the next page.</p>
            <CustomButton label="Book Now" variant="gold" onClick={() => navigate(`/booking?journeyId=${journey.id}`)} />
          </div>
        </div>
      </div>
    </div>
  );
}
