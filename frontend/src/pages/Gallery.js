import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:4000';

const CATEGORIES = [
  { value: 'all',     label: 'All' },
  { value: 'tshirts', label: 'T-Shirts' },
  { value: 'kurtis',  label: 'Kurtis' },
  { value: 'shirts',  label: 'Shirts' },
  { value: 'pants',   label: 'Pants' },
  { value: 'dresses', label: 'Dresses' },
];

export default function Gallery() {
  const [dresses, setDresses]   = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError('');
    const url = category !== 'all'
      ? `${API}/api/dresses?category=${category}`
      : `${API}/api/dresses`;
    axios.get(url)
      .then(r => setDresses(r.data.data))
      .catch(() => setError('Backend not reachable. Is it running on port 4000?'))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <div className="gallery-hero-left">
          <div className="gallery-label">Collection</div>
          <h1 className="gallery-title">
            Browse &<br /><em>Try On</em>
          </h1>
        </div>
        <div className="gallery-count">{dresses.length < 10 ? `0${dresses.length}` : dresses.length}</div>
      </div>

      <div className="filter-bar">
        {CATEGORIES.map(c => (
          <button
            key={c.value}
            className={`filter-tab ${category === c.value ? 'active' : ''}`}
            onClick={() => setCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="gallery-body">
        {error && (
          <div style={{ padding: '2rem', background: '#FFF5F5', border: '1px solid #FECACA', color: '#B91C1C', fontSize: '.85rem', marginBottom: '2rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-screen">
            <div className="spinner" />
            <p>Loading collection</p>
          </div>
        ) : (
          <div className="dress-grid">
            {dresses.map(dress => (
              <div
                className="dress-card"
                key={dress.id}
                onClick={() => navigate(`/tryon/${dress.id}`)}
              >
                <div className="dress-card-img">
                  <img
                    src={dress.image}
                    alt={dress.name}
                    onError={e => {
                      e.target.src = `https://placehold.co/400x533/0D1B3E/FFFFFF?text=${encodeURIComponent(dress.name)}`;
                    }}
                  />
                  <div className="dress-card-overlay">
                    <div className="overlay-btn">Try This On</div>
                  </div>
                </div>
                <div className="dress-card-info">
                  <div className="dress-card-category">{dress.category}</div>
                  <div className="dress-card-name">{dress.name}</div>
                  <div className="dress-card-bottom">
                    <span className="dress-card-price">{dress.price}</span>
                    <div className="dress-card-tags">
                      {dress.tags.slice(0, 2).map(t => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}