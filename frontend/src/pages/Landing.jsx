import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MdWarehouse,
  MdLocalShipping,
  MdSecurity,
  MdArrowForward,
  MdLightMode,
  MdDarkMode,
} from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';
import './Landing.css';
import logo from '../assets/logo.png';
import warehouseImg1 from '../assets/warehouseimg.jpg';
import warehouseImg2 from '../assets/warehouseimg2.jpg';
import warehouseImg3 from '../assets/warehouseimg3.jpg';

export default function Landing() {
  const { isDark, toggleTheme } = useTheme();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [warehouseImg1, warehouseImg2, warehouseImg3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="landing-page">
      <div
        className="landing-bg-photo"
        style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
      />
      <div className="landing-bg-overlay" />

      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand">
            <img src={logo} alt="Warehouse LMS" className="landing-brand-logo" />
            <span className="landing-brand-name">Warehouse LMS</span>
          </Link>

          <div className="landing-nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="landing-icon-btn"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle theme"
            >
              {isDark ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
            </button>
            <Link to="/login" className="landing-btn-ghost">
              Sign in
            </Link>
            <Link to="/register" className="landing-btn-primary">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="landing-hero">
        <div className="landing-badge">
          <span className="landing-badge-dot" />
          AES-256-GCM Encrypted Logistics Portal
        </div>

        <h1 className="landing-title">
          Modern warehouse &amp; fleet operations,{' '}
          <span className="landing-title-accent">under control.</span>
        </h1>

        <p className="landing-subtitle">
          Manage authorized warehouse hubs, track shipments in real time, and
          protect sensitive driver records with authenticated encryption — all
          from one streamlined dashboard.
        </p>

        <div className="landing-cta-row">
          <Link to="/register" className="landing-cta-primary">
            Create manager account
            <MdArrowForward size={18} />
          </Link>
          <Link to="/login" className="landing-cta-secondary">
            Sign in to workspace
          </Link>
        </div>

        <section className="landing-features">
          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <MdWarehouse size={20} />
            </div>
            <h3>Warehouse Hubs</h3>
            <p>
              Organize storage locations, monitor hub capacity, and link active
              fleet and shipments.
            </p>
          </div>

          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <MdLocalShipping size={20} />
            </div>
            <h3>Live Shipments</h3>
            <p>
              Track dispatch status from queued to delivered with visual item
              records and backlog queues.
            </p>
          </div>

          <div className="landing-feature-card">
            <div className="landing-feature-icon">
              <MdSecurity size={20} />
            </div>
            <h3>Encrypted Fleet</h3>
            <p>
              Driver licenses and contact numbers are encrypted at rest with
              AES-256-GCM.
            </p>
          </div>
        </section>

        <footer className="landing-footer">
          Warehouse Logistics Management System · Group 3
        </footer>
      </main>
    </div>
  );
}
