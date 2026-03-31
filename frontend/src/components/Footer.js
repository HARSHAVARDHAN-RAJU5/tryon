import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">Fashion<span>Vault</span></div>
          <p className="footer-brand-desc">
            AI-powered virtual try-on. See how outfits look on you before you buy —
            no returns, no guessing. Built for Indian fashion.
          </p>
        </div>
        <div className="footer-col">
          <h4>Navigate</h4>
          <Link to="/">Home</Link>
          <Link to="/gallery">Collection</Link>
        </div>
        <div className="footer-col">
          <h4>Shop Online</h4>
          <a href="https://myntra.com" target="_blank" rel="noreferrer">Myntra</a>
          <a href="https://flipkart.com" target="_blank" rel="noreferrer">Flipkart</a>
          <a href="https://amazon.in" target="_blank" rel="noreferrer">Amazon India</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 FashionVault · Made in India 🇮🇳</span>
        <span>AI Try-On · All rights reserved</span>
      </div>
    </footer>
  );
}