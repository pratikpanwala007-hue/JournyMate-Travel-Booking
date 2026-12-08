import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import CustomButton from '../../components/CustomButton';
import { useAuth } from '../../context/AuthContext';
import { API_BASE } from '../../utils/api';

const FALLBACK_JOURNEYS = [
  { id: 1, title: 'Alpine Trail Expedition', location: 'Swiss Alps', price: 1200 },
  { id: 2, title: 'Coastal Sun Escape', location: 'Bali, Indonesia', price: 850 },
  { id: 3, title: 'Kyoto Cultural Discovery', location: 'Kyoto, Japan', price: 1100 },
  { id: 4, title: 'Serengeti Wildlife Safari', location: 'Tanzania', price: 1600 },
];

const TRAVEL_MODES = [
  { id: 'flight', label: '✈️ Flight', extra: 200 },
  { id: 'train', label: '🚆 Train', extra: 50 },
  { id: 'bus', label: '🚌 Bus', extra: 0 },
  { id: 'cab', label: '🚕 Private Cab', extra: 120 },
];

// Default prices when booking a temple / destination / gallery place
const TYPE_DEFAULT_PRICE = {
  journey: 1000,
  temple: 450,
  destination: 650,
  gallery: 400,
};

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  const bookingType = searchParams.get('type') || 'journey'; // journey | temple | destination | gallery
  const preselectedId = searchParams.get('id') || searchParams.get('journeyId') || '1';
  const preselectedName = searchParams.get('name') || '';
  const preselectedLocation = searchParams.get('location') || '';
  const preselectedPrice = Number(searchParams.get('price')) || TYPE_DEFAULT_PRICE[bookingType] || 500;

  const [journeys, setJourneys] = useState(FALLBACK_JOURNEYS);
  const [form, setForm] = useState({
    userName: user?.name || '',
    email: user?.email || '',
    phone: '',
    journeyId: preselectedId,
    seats: 1,
    travelDate: '',
  });
  const [travelMode, setTravelMode] = useState('bus');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [lastBookingId, setLastBookingId] = useState(null);

  // Custom selected item (for temple / destination / gallery)
  const [customItem, setCustomItem] = useState(
    bookingType !== 'journey' && preselectedName
      ? {
          id: preselectedId,
          title: preselectedName,
          location: preselectedLocation || 'India',
          price: preselectedPrice,
          type: bookingType,
        }
      : null
  );

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        userName: prev.userName || user.name || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (bookingType === 'journey') {
      fetch(`${API_BASE}/api/user/journeys`)
        .then((res) => res.json())
        .then((res) => {
          if (res.data && res.data.length) setJourneys(res.data);
        })
        .catch(() => {});
    }
  }, [bookingType]);

  // Resolve the selected package
  let selectedPackage;
  if (customItem) {
    selectedPackage = customItem;
  } else {
    const j =
      journeys.find((x) => String(x.id) === String(form.journeyId)) || journeys[0];
    selectedPackage = {
      id: j?.id,
      title: j?.title,
      location: j?.location,
      price: j?.price || 0,
      type: 'journey',
    };
  }

  const seatsCount = Math.max(1, parseInt(form.seats) || 1);
  const modeExtra = TRAVEL_MODES.find((m) => m.id === travelMode)?.extra || 0;
  const serviceFee = 25;
  const subtotal = (selectedPackage.price + modeExtra) * seatsCount;
  const grandTotal = subtotal + serviceFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleModeChange = (modeId) => setTravelMode(modeId);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const bookingPayload = {
      userName: form.userName,
      email: form.email,
      phone: form.phone,
      bookingType: selectedPackage.type || bookingType || 'journey',
      itemId: String(selectedPackage.id),
      journeyId: String(selectedPackage.id), // backward compat
      itemTitle: selectedPackage.title,
      journeyTitle: selectedPackage.title,
      itemLocation: selectedPackage.location,
      seats: seatsCount,
      travelDate: form.travelDate,
      travelMode,
      totalPrice: grandTotal,
    };

    fetch(`${API_BASE}/api/user/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingPayload),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setStatus({ type: 'error', text: data.message || 'Booking failed.' });
          return;
        }
        setLastBookingId(data.booking?.id || data.booking?._id);
        setStatus({
          type: 'success',
          text: `Booking confirmed! ID: ${data.booking?.id || data.booking?._id}. ${data.message || ''}`,
        });
      })
      .catch(() => {
        setStatus({ type: 'error', text: 'Could not reach the server. Is the backend running?' });
      })
      .finally(() => setLoading(false));
  };

  const handleCancelTransaction = () => {
    setStatus(null);
    setLastBookingId(null);
    setForm({
      userName: user?.name || '',
      email: user?.email || '',
      phone: '',
      journeyId: preselectedId,
      seats: 1,
      travelDate: '',
    });
    setTravelMode('bus');
  };

  const typeLabel = {
    journey: 'Journey Package',
    temple: 'Temple Visit',
    destination: 'Destination Trip',
    gallery: 'Gallery Experience',
  }[selectedPackage.type || bookingType] || 'Booking';

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-warning">📝 Book Your Trip</h2>
        <p className="text-muted">
          {customItem
            ? `Booking: ${customItem.title}`
            : 'Choose a package, travel mode, and confirm your seats.'}
        </p>
      </div>

      {status && (
        <div
          className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-danger'} d-flex justify-content-between align-items-center`}
        >
          <span>{status.text}</span>
          {status.type === 'success' && isLoggedIn && (
            <button className="btn btn-sm btn-outline-dark" onClick={() => navigate('/my-bookings')}>
              View My Bookings
            </button>
          )}
        </div>
      )}

      <div className="row g-4">
        <div className="col-lg-7">
          <form className="card p-4" onSubmit={handleSubmit}>
            {/* Package selector — only for pure journey bookings */}
            {!customItem && (
              <div className="mb-3">
                <label className="form-label fw-semibold">Select Journey Package</label>
                <select
                  className="form-select"
                  name="journeyId"
                  value={form.journeyId}
                  onChange={handleChange}
                  required
                >
                  {journeys.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.title} — {j.location} (${j.price})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {customItem && (
              <div className="alert alert-info py-2 mb-3">
                <strong>{typeLabel}:</strong> {customItem.title}
                {customItem.location && <> · 📍 {customItem.location}</>}
                <br />
                <span className="small">Base price: ${customItem.price} per seat</span>
              </div>
            )}

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="userName"
                  value={form.userName}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@email.com"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 ..."
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Seats</label>
                <input
                  type="number"
                  className="form-control"
                  name="seats"
                  min="1"
                  max="20"
                  value={form.seats}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Travel Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="travelDate"
                  value={form.travelDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label fw-semibold">Travel Mode (pick one)</label>
              <div className="d-flex flex-wrap gap-2">
                {TRAVEL_MODES.map((m) => (
                  <label
                    key={m.id}
                    className={`btn btn-sm ${travelMode === m.id ? 'btn-gold' : 'btn-outline-secondary'}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <input
                      type="checkbox"
                      className="d-none"
                      checked={travelMode === m.id}
                      onChange={() => handleModeChange(m.id)}
                    />
                    {m.label} {m.extra > 0 ? `(+$${m.extra})` : ''}
                  </label>
                ))}
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <CustomButton label={loading ? 'Booking...' : 'Confirm Booking'} variant="success" type="submit" disabled={loading} />
              <button type="button" className="btn btn-outline-danger" onClick={handleCancelTransaction}>
                ❌ Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="col-lg-5">
          <div className="card p-4 sticky-top" style={{ top: '80px' }}>
            <h5 className="fw-bold mb-3">Booking Summary</h5>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Type</span>
              <span className="fw-semibold">{typeLabel}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Selected</span>
              <span className="fw-semibold text-end" style={{ maxWidth: '60%' }}>
                {selectedPackage.title}
              </span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Location</span>
              <span className="fw-semibold">📍 {selectedPackage.location}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Price per seat</span>
              <span className="fw-semibold">${selectedPackage.price}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Travel Mode</span>
              <span className="fw-semibold">
                {TRAVEL_MODES.find((m) => m.id === travelMode)?.label}{' '}
                ({modeExtra > 0 ? `+$${modeExtra}` : 'Included'})
              </span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Seats</span>
              <span className="fw-semibold">{seatsCount}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Subtotal</span>
              <span className="fw-semibold">${subtotal}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">Service Fee</span>
              <span className="fw-semibold">${serviceFee}</span>
            </div>
            <div
              className="d-flex justify-content-between align-items-center pt-2 mt-2"
              style={{ borderTop: '2px dashed var(--color-steel)' }}
            >
              <span className="fw-bold">Total Cost</span>
              <span className="fw-bold text-warning fs-4">${grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
