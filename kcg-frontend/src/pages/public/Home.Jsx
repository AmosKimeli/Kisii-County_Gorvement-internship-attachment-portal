// src/pages/public/Home.jsx
import { Link } from "react-router-dom";
import { Briefcase, FileText, Users, ArrowRight, CheckCircle } from "lucide-react";
import logo from "../../assets/logo.png";

import './Home.css';



export default function Home() {
  return (
    
      <div className="portal-container">
        <div className="logo">
  



      {/* Nav */}
      <nav className="Navbar">
        <div className="Navbar-inner">
          <div className="logo-title">
          <img src={logo} alt="county logo" className="portal-logo" />
          <div className="logo-text">
          <h1 className="portal-title">Kisii County Government</h1>
    <p className="portal-subtitle">Internship & Attachment Portal</p>
  </div>
</div>

          <div className="Navlinks">
            <Link to="/login" className="btn-secondary">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">County Government of Kisii</span>
          <h2 className="hero-title">Internship & Attachment Opportunities</h2>
          <p className="hero-text">
            Apply for internship and attachment placements across county government departments — all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-header">
          <h3 className="features-title">How it works</h3>
          <p className="features-subtitle">A simple process from application to placement</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon green">
              <Briefcase size={20} />
            </div>
            <h4 className="feature-title">Browse Opportunities</h4>
            <p className="feature-text">
              Explore open positions across county departments and apply directly online — no paperwork required.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon blue">
              <FileText size={20} />
            </div>
            <h4 className="feature-title">Track Applications</h4>
            <p className="feature-text">
              Monitor your application status in real time, from submission through to final placement.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple">
              <Users size={20} />
            </div>
            <h4 className="feature-title">Departmental Review</h4>
            <p className="feature-text">
              Department officers review, shortlist, and confirm candidates efficiently through the portal.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="trust-strip">
        <div className="trust-inner">
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            Official county government platform
          </div>
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            Free to apply
          </div>
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            Transparent selection process
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="Footer">
        © {new Date().getFullYear()} County Government of Kisii. All rights reserved.
      </footer>
    </div>
    </div>
  );
}
