/** @format */

import { Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="map-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 2C12.268 2 6 8.268 6 16c0 11.046 14 22 14 22s14-10.954 14-22c0-7.732-6.268-14-14-14z"
                  fill="#2563eb"
                />
                <circle cx="20" cy="16" r="4" fill="white" />
                <path
                  d="M35 35l-5-5"
                  stroke="#ff6b6b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="logo-text">Road Management</span>
          </div>
          <div className="nav-links">
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/signup" className="nav-link">
              Sign Up
            </Link>
            <button
              className="nav-cta"
              onClick={() => (window.location.href = "/login")}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Manage Roads <span className="highlight">Efficiently</span> and
              Safely
            </h1>
            <p className="hero-subtitle">
              Comprehensive road management platform for monitoring,
              maintenance, and safety. Track conditions, manage incidents, and
              ensure optimal road performance.
            </p>
            <div className="hero-actions"></div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics-section">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-content">
                <div className="stat-number">5,000+</div>
                <div className="stat-label">Roads Managed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <div className="stat-number">300+</div>
                <div className="stat-label">Organizations</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Analytics Section */}
      <section className="analytics-section">
        <div className="section-container">
          <div className="analytics-content">
            <div className="analytics-info">
              <h2>Real-time Analytics Dashboard</h2>
              <p>
                Monitor road conditions, maintenance progress, and system
                performance with live data visualization. Get instant insights
                into your road infrastructure health and make data-driven
                decisions.
              </p>
              <div className="analytics-features">
                <ol className="features-list">
                  <li className="feature-item">
                    <h3>Live Data Monitoring</h3>
                    <p>
                      Track road conditions and maintenance activities in
                      real-time
                    </p>
                  </li>
                  <li className="feature-item">
                    <h3>Performance Metrics</h3>
                    <p>Analyze trends and identify areas for improvement</p>
                  </li>
                  <li className="feature-item">
                    <h3>Predictive Insights</h3>
                    <p>AI-powered predictions for maintenance scheduling</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="analytics-chart">
              <div className="chart-container">
                <div className="chart-header">
                  <h3>Road Condition Trends</h3>
                </div>
                <div className="chart-visual">
                  <div className="chart-grid">
                    <div className="chart-line" style={{ top: "20%" }}></div>
                    <div className="chart-line" style={{ top: "40%" }}></div>
                    <div className="chart-line" style={{ top: "60%" }}></div>
                    <div className="chart-line" style={{ top: "80%" }}></div>
                  </div>
                  <svg className="chart-svg" viewBox="0 0 400 250" preserveAspectRatio="none">
                    <polyline
                      className="chart-line-path"
                      points="20,200 80,120 140,170 200,60 260,100 320,80 380,110"
                    />
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffd700" stopOpacity="1" />
                        <stop offset="100%" stopColor="#ff6b6b" stopOpacity="1" />
                      </linearGradient>
                    </defs>
                    <polygon
                      className="chart-area-fill"
                      points="20,200 80,120 140,170 200,60 260,100 320,80 380,110 380,250 20,250"
                    />
                    <g className="chart-points">
                      <circle className="data-point" cx="20" cy="200" r="4" />
                      <circle className="data-point" cx="80" cy="120" r="4" />
                      <circle className="data-point" cx="140" cy="170" r="4" />
                      <circle className="data-point" cx="200" cy="60" r="4" />
                      <circle className="data-point" cx="260" cy="100" r="4" />
                      <circle className="data-point" cx="320" cy="80" r="4" />
                      <circle className="data-point" cx="380" cy="110" r="4" />
                    </g>
                  </svg>
                  <div className="chart-labels">
                    <span className="chart-label">Mon</span>
                    <span className="chart-label">Tue</span>
                    <span className="chart-label">Wed</span>
                    <span className="chart-label">Thu</span>
                    <span className="chart-label">Fri</span>
                    <span className="chart-label">Sat</span>
                    <span className="chart-label">Sun</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits">
        <div className="section-container">
          <div className="section-header">
            <h2>Why Choose Road Management?</h2>
            <p>
              Join thousands of organizations who trust us with their road
              infrastructure management
            </p>
          </div>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Reduce Maintenance Time</h3>
              <p>
                Our platform reduces average road maintenance response time by
                75%, ensuring faster repairs and better road conditions.
              </p>
            </div>
            <div className="benefit-item">
              <h3>Improve Infrastructure</h3>
              <p>
                Stay compliant with automated maintenance tracking, audit
                trails, and regulatory requirement monitoring.
              </p>
            </div>
            <div className="benefit-item">
              <h3>Cost Savings</h3>
              <p>
                Reduce operational costs by up to 60% with predictive
                maintenance and optimized resource allocation.
              </p>
            </div>
            <div className="benefit-item">
              <h3>Better Road Safety</h3>
              <p>
                Promote proactive road safety with real-time condition
                monitoring and predictive maintenance insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="section-container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <p>Trusted by road management professionals worldwide</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Road Management transformed our infrastructure monitoring
                  process. What used to take hours now takes minutes."
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Sarah Johnson</strong>
                  <span>Road Maintenance Manager, City Works Dept</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "The mobile app is incredible. Our field teams can update road
                  conditions instantly, improving our maintenance dramatically."
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Mike Chen</strong>
                  <span>Operations Director, Highway Authority</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Finally, a management system that actually makes
                  infrastructure planning easier. The automated reports save us
                  countless hours."
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Emily Rodriguez</strong>
                  <span>Infrastructure Manager, Transportation Dept</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-text">Road Management</span>
              </div>
              <p>
                Streamlining road management for safer infrastructure worldwide.
              </p>
            </div>
            <div className="footer-section">
              <h4>Product</h4>
              <ul>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <a href="#integrations">Integrations</a>
                </li>
                <li>
                  <a href="#api">API</a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#careers">Careers</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
                <li>
                  <a href="#blog">Blog</a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#help">Help Center</a>
                </li>
                <li>
                  <a href="#docs">Documentation</a>
                </li>
                <li>
                  <a href="#status">System Status</a>
                </li>
                <li>
                  <a href="#security">Security</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Road Management. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
