import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="navbar" style={scrolled ? { background: 'rgba(248,247,244,0.97)' } : {}}>
      <Link to="/" className="navbar-logo">
        Fashion<span>Vault</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" style={location.pathname === '/' ? { color: 'var(--navy)' } : {}}>Home</Link>
        <Link to="/gallery" style={location.pathname === '/gallery' ? { color: 'var(--navy)' } : {}}>Collection</Link>
        <button className="nav-cta" onClick={() => navigate('/gallery')}>Try Now</button>
      </div>
    </nav>
  );
}