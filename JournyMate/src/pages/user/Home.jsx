import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomButton from '../../components/CustomButton';

// Mock data for featured journeys & categories
const FEATURED_JOURNEYS = [
  { id: 1, title: 'Himalayan Escape', category: 'Mountain & Temple', duration: '5 Days', price: '₹8,999' },
  { id: 3, title: 'Rajasthan Royal Journey', category: 'Royal Heritage', duration: '6 Days', price: '₹9,999' },
  { id: 4, title: 'Goa Coastal Escape', category: 'Beach', duration: '4 Days', price: '₹6,999' },
];

const CATEGORIES = ['All', 'Beach', 'Mountain & Temple', 'Royal Heritage'];

export default function Home() {
  const navigate = useNavigate();
  
  // Feature 1: Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Feature 2: Active category filter state
  const [activeCategory, setActiveCategory] = useState('All');

  // Handle Search Submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/journeys?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Filter featured journeys based on category
  const filteredJourneys = activeCategory === 'All'
    ? FEATURED_JOURNEYS
    : FEATURED_JOURNEYS.filter(j => j.category === activeCategory);

  return (
    <div className="container text-center py-5">
      {/* Hero Section */}
      <h1 className="display-4 fw-bold mb-3">Explore the World with JourneyMate</h1>
      <p className="lead text-muted mb-4">Discover tailored travel routes, book seamlessly, and start your trip today.</p>

      {/* Feature 1: Interactive Search Bar */}
      <form onSubmit={handleSearch} className="row justify-content-center mb-5">
        <div className="col-md-6 d-flex gap-2">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Where do you want to go?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <CustomButton label="Search" variant="warning" onClick={handleSearch} />
        </div>
      </form>

      {/* Feature 2: Quick Category Filters */}
      <div className="d-flex justify-content-center gap-2 mb-4">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            className={`btn btn-${activeCategory === category ? 'warning' : 'outline-secondary'} btn-sm`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Feature 3: Featured Journeys Preview */}
      <div className="row mb-5">
        {filteredJourneys.map((journey) => (
          <div key={journey.id} className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <span className="badge bg-secondary mb-2">{journey.category}</span>
                  <h5 className="card-title fw-bold">{journey.title}</h5>
                  <p className="card-text text-muted">Duration: {journey.duration}</p>
                </div>
                <div className="mt-3">
                  <p className="fw-bold mb-2">{journey.price}</p>
                  <CustomButton 
                    label="View Details" 
                    variant="outline-warning" 
                    onClick={() => navigate(`/journeys/${journey.id}`)} 
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature: Temples & Destinations Promo */}
      <div className="row g-4 mb-5 text-start">
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm card-dark-soft">
            <div className="card-body">
              <h4 className="fw-bold">🛕 Temples Worth Visiting</h4>
              <p className="text-muted">
                From Kedarnath in the Himalayas to Meenakshi Amman in Madurai — explore 20 of
                India's most iconic temples.
              </p>
              <CustomButton label="Browse Temples" variant="outline-danger" onClick={() => navigate('/temples')} />
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm card-dark-soft">
            <div className="card-body">
              <h4 className="fw-bold">🗺️ Curated Destinations</h4>
              <p className="text-muted">
                Mountains, deserts, beaches and hidden gems — mix and match a trip from our
                curated India destination lists.
              </p>
              <CustomButton label="Explore Destinations" variant="outline-primary" onClick={() => navigate('/destinations')} />
            </div>
          </div>
        </div>
      </div>

      {/* Feature 4: Platform Stats Highlights */}
      <div className="row border-top pt-4 mb-4 text-muted">
        <div className="col-4">
          <h3 className="fw-bold text-warning mb-0">10k+</h3>
          <small>Happy Travelers</small>
        </div>
        <div className="col-4">
          <h3 className="fw-bold text-warning mb-0">500+</h3>
          <small>Curated Routes</small>
        </div>
        <div className="col-4">
          <h3 className="fw-bold text-warning mb-0">4.9★</h3>
          <small>Average Rating</small>
        </div>
      </div>

      {/* Primary CTA */}
      <CustomButton label="Browse All Journeys" variant="warning" onClick={() => navigate('/journeys')} />
    </div>
  );
}